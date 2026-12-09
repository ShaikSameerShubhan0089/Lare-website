import logging
import uuid
from uuid import UUID
from typing import List, Optional

from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile,
)
from sqlalchemy.orm import Session

import config
from auth import get_current_user, require_admin_key
from database import get_db
from email_utils import send_application_emails
from models import ApplicantProfile, JobApplication, JobPosting, User
from schemas import ApplicationOut, JobPostingOut, Ok

from security import rate_limit

router = APIRouter(prefix="/api/jobs", tags=["Jobs"])
logger = logging.getLogger(__name__)

VALID_STATUSES = {"submitted", "reviewing", "shortlisted", "rejected", "hired"}

# Roles open for applications. Mirrors the jobs the website publishes — those
# marked verified with a confirmed company in frontend/content/careers.ts. Every
# listed role is sample content today, so the set is empty: the API lists no
# roles and refuses applications to any specific role. Add a slug here (and
# deploy the backend) when a real role is published.
# TODO: replace with a column on job_postings once roles are managed in an admin UI.
OPEN_JOB_SLUGS: set[str] = set()


# ── Public ───────────────────────────────────────────────────────────────────


@router.get("", response_model=List[JobPostingOut])
def list_jobs(db: Session = Depends(get_db)):
    return (
        db.query(JobPosting)
        .filter(JobPosting.is_active.is_(True), JobPosting.slug.in_(OPEN_JOB_SLUGS))
        .order_by(JobPosting.created_at.desc())
        .all()
    )


# NOTE: GET /{slug} is declared at the BOTTOM of this file on purpose. FastAPI
# matches routes in declaration order, so a path parameter registered here would
# swallow every literal sibling path — /api/jobs/my-applications would be read as
# a job slug and 404.


# ── Authenticated: submit an application ─────────────────────────────────────


@router.post("/apply", dependencies=[Depends(rate_limit("jobs_apply", 5, 600))], response_model=Ok)
async def apply(
    background: BackgroundTasks,
    # Location
    city: str = Form(...),
    state: str = Form(...),
    country: str = Form("India"),
    # Personal
    dob: Optional[str] = Form(None),
    gender: Optional[str] = Form(None),
    # Education
    degree: str = Form(...),
    institution: str = Form(...),
    graduation_year: int = Form(...),
    branch: Optional[str] = Form(None),
    gpa: Optional[str] = Form(None),
    # Experience
    is_fresher: bool = Form(True),
    current_company: Optional[str] = Form(None),
    current_role: Optional[str] = Form(None),
    experience_years: Optional[float] = Form(None),
    current_ctc: Optional[float] = Form(None),
    expected_ctc: Optional[float] = Form(None),
    notice_period: Optional[int] = Form(None),
    # Skills & links
    skills: str = Form(...),
    linkedin_url: Optional[str] = Form(None),
    portfolio_url: Optional[str] = Form(None),
    how_heard: Optional[str] = Form(None),
    # Application
    cover_letter: Optional[str] = Form(None),
    job_id: Optional[UUID] = Form(None),
    job_slug: Optional[str] = Form(None),
    # File
    resume: UploadFile = File(...),
    # Auth
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    # ── Validate the file before touching the database ───────────────────────
    if not resume.filename or not resume.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Your résumé must be a PDF.")

    content = await resume.read()
    if len(content) > config.MAX_RESUME_BYTES:
        raise HTTPException(status_code=400, detail="Your résumé must be under 5 MB.")
    if not content.startswith(b"%PDF"):
        # A .pdf extension proves nothing; check the magic bytes.
        raise HTTPException(status_code=400, detail="That file isn't a valid PDF.")

    # ── Only roles that are actually open ────────────────────────────────────
    # Applying to a specific role requires it to be active AND published
    # (OPEN_JOB_SLUGS). General applications (no role) are unaffected.
    if job_id is not None or job_slug:
        q = db.query(JobPosting)
        target = (
            q.filter(JobPosting.id == job_id).first()
            if job_id is not None
            else q.filter(JobPosting.slug == job_slug).first()
        )
        if not target or not target.is_active or target.slug not in OPEN_JOB_SLUGS:
            raise HTTPException(status_code=410, detail="This role is not open for applications.")
        job_id = target.id

    # ── Reject duplicates before writing the file ────────────────────────────
    duplicate = (
        db.query(JobApplication)
        .filter(
            JobApplication.profile_id == current_user.id,
            JobApplication.job_id == job_id,
        )
        .first()
    )
    if duplicate:
        raise HTTPException(
            status_code=409,
            detail="You've already applied for this role. Check your dashboard for its status.",
        )

    if job_id is not None:
        job = db.query(JobPosting).filter(JobPosting.id == job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="That role no longer exists.")
        job_title = job.title
    else:
        job_title = "General application"

    # ── Store the résumé under a generated name ──────────────────────────────
    # The original filename is never used on disk: it could contain path
    # separators or collide with another candidate's upload.
    config.RESUME_DIR.mkdir(parents=True, exist_ok=True)
    stored_name = f"{uuid.uuid4().hex}.pdf"
    (config.RESUME_DIR / stored_name).write_bytes(content)

    # ── Upsert the profile ───────────────────────────────────────────────────
    profile = (
        db.query(ApplicantProfile)
        .filter(ApplicantProfile.profile_id == current_user.id)
        .first()
    )
    if not profile:
        profile = ApplicantProfile(profile_id=current_user.id)
        db.add(profile)

    # Empty string from an untouched form field is not a date.
    profile.date_of_birth = dob or None
    profile.gender = gender
    profile.city = city
    profile.state = state
    profile.country = country
    profile.degree = degree
    profile.branch = branch
    profile.institution = institution
    profile.graduation_year = graduation_year
    profile.gpa = gpa
    profile.is_fresher = is_fresher
    profile.current_company = current_company
    profile.current_position = current_role
    profile.experience_years = experience_years
    profile.current_ctc = current_ctc
    profile.expected_ctc = expected_ctc
    profile.notice_period_days = notice_period
    profile.skills = skills
    profile.linkedin_url = linkedin_url
    profile.portfolio_url = portfolio_url
    profile.how_heard = how_heard
    profile.resume_path = stored_name
    profile.resume_original_name = resume.filename

    application = JobApplication(
        profile_id=current_user.id,
        job_id=job_id,
        cover_letter=cover_letter,
        status="submitted",
    )
    db.add(application)
    db.commit()
    db.refresh(application)

    background.add_task(send_application_emails, current_user, profile, job_title)

    return Ok(
        message="Application submitted. We reply to every application, including rejections.",
        id=application.id,
    )


@router.get("/me/applications", response_model=List[ApplicationOut])
def my_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    apps = (
        db.query(JobApplication)
        .filter(JobApplication.profile_id == current_user.id)
        .order_by(JobApplication.applied_at.desc())
        .all()
    )
    return [
        ApplicationOut(
            id=a.id,
            status=a.status,
            applied_at=a.applied_at,
            job_title=a.job.title if a.job else "General application",
            cover_letter=a.cover_letter,
        )
        for a in apps
    ]


# Kept because the frontend dashboard calls this path.
@router.get("/my-applications", response_model=List[ApplicationOut])
def my_applications_alias(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return my_applications(current_user, db)


# ── Admin ────────────────────────────────────────────────────────────────────


@router.get("/admin/applications", dependencies=[Depends(require_admin_key)])
def list_applications(db: Session = Depends(get_db), status: str | None = None):
    q = db.query(JobApplication)
    if status:
        q = q.filter(JobApplication.status == status)

    apps = q.order_by(JobApplication.applied_at.desc()).all()
    return [
        {
            "id": a.id,
            "status": a.status,
            "applied_at": a.applied_at,
            "job_title": a.job.title if a.job else "General application",
            "applicant": {
                "id": a.user.id,
                "name": f"{a.user.first_name} {a.user.last_name}",
                "email": a.user.email,
                "phone": a.user.phone,
            },
            "profile": {
                "degree": a.user.profile.degree if a.user.profile else None,
                "branch": a.user.profile.branch if a.user.profile else None,
                "institution": a.user.profile.institution if a.user.profile else None,
                "graduation_year": a.user.profile.graduation_year if a.user.profile else None,
                "is_fresher": a.user.profile.is_fresher if a.user.profile else None,
                "experience_years": a.user.profile.experience_years if a.user.profile else None,
                "current_company": a.user.profile.current_company if a.user.profile else None,
                "expected_ctc": a.user.profile.expected_ctc if a.user.profile else None,
                "skills": a.user.profile.skills if a.user.profile else None,
                "linkedin_url": a.user.profile.linkedin_url if a.user.profile else None,
                "portfolio_url": a.user.profile.portfolio_url if a.user.profile else None,
                "resume": a.user.profile.resume_original_name if a.user.profile else None,
                "resume_file": a.user.applicant_profile.resume_path if a.user.applicant_profile else None,
            },
            "cover_letter": a.cover_letter,
            "admin_notes": a.admin_notes,
        }
        for a in apps
    ]


@router.patch(
    "/admin/applications/{app_id}",
    dependencies=[Depends(require_admin_key)],
    response_model=Ok,
)
def update_application(
    app_id: int,
    status: str,
    admin_notes: str | None = None,
    db: Session = Depends(get_db),
):
    if status not in VALID_STATUSES:
        raise HTTPException(
            status_code=400,
            detail=f"Status must be one of: {', '.join(sorted(VALID_STATUSES))}",
        )

    app = db.query(JobApplication).filter(JobApplication.id == app_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found.")

    app.status = status
    if admin_notes is not None:
        app.admin_notes = admin_notes
    db.commit()

    return Ok(message=f"Application {app_id} set to {status}.", id=app_id)


# ── Catch-all path parameter — MUST stay last ────────────────────────────────
# Every literal route above has to be registered before this one, or it will
# match them first. See the note near the top of the file.


@router.get("/{slug}", response_model=JobPostingOut)
def get_job(slug: str, db: Session = Depends(get_db)):
    job = (
        db.query(JobPosting)
        .filter(
            JobPosting.slug == slug,
            JobPosting.is_active.is_(True),
            JobPosting.slug.in_(OPEN_JOB_SLUGS),
        )
        .first()
    )
    if not job:
        raise HTTPException(status_code=404, detail="Role not found.")
    return job
