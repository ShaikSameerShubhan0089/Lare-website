import logging

from fastapi import APIRouter, BackgroundTasks, Depends
from sqlalchemy.orm import Session

from auth import require_admin_key
from database import get_db
from email_utils import send_onboarding_ack, send_partner_ack
from models import OnboardingRequest, PartnerApplication
from schemas import Ok, OnboardingIn, PartnerApplicationIn

from security import rate_limit

router = APIRouter(prefix="/api", tags=["Partners & onboarding"])
logger = logging.getLogger(__name__)


# ── Partner applications ─────────────────────────────────────────────────────


@router.post("/partners/apply", dependencies=[Depends(rate_limit("partners_apply", 5, 600))], response_model=Ok)
def apply_partner(
    payload: PartnerApplicationIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    application = PartnerApplication(
        **{**payload.model_dump(), "email": payload.email.lower()}
    )
    db.add(application)
    db.commit()
    db.refresh(application)

    background.add_task(send_partner_ack, payload)

    return Ok(
        message="Application received. We review these properly — expect a considered response within a week.",
        id=application.id,
    )


@router.get("/partners/applications", dependencies=[Depends(require_admin_key)])
def list_partner_applications(db: Session = Depends(get_db)):
    rows = (
        db.query(PartnerApplication)
        .order_by(PartnerApplication.created_at.desc())
        .all()
    )
    return [
        {
            "id": r.id,
            "partner_type": r.partner_type,
            "organisation": r.organisation,
            "contact_name": r.contact_name,
            "email": r.email,
            "phone": r.phone,
            "website": r.website,
            "proposal": r.proposal,
            "status": r.status,
            "created_at": r.created_at,
        }
        for r in rows
    ]


# ── Onboarding (college / company / student) ──────────────────────────────────


@router.post("/onboarding", dependencies=[Depends(rate_limit("onboarding", 5, 600))], response_model=Ok)
def create_onboarding(
    payload: OnboardingIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    request = OnboardingRequest(
        **{**payload.model_dump(), "email": payload.email.lower()}
    )
    db.add(request)
    db.commit()
    db.refresh(request)

    background.add_task(send_onboarding_ack, payload)

    return Ok(
        message="Request received. We'll be in touch within one working day.",
        id=request.id,
    )


@router.get("/onboarding", dependencies=[Depends(require_admin_key)])
def list_onboarding(db: Session = Depends(get_db), kind: str | None = None):
    q = db.query(OnboardingRequest)
    if kind:
        q = q.filter(OnboardingRequest.kind == kind)

    rows = q.order_by(OnboardingRequest.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "kind": r.kind,
            "organisation": r.organisation,
            "contact_name": r.contact_name,
            "email": r.email,
            "phone": r.phone,
            "scale": r.scale,
            "products": r.products,
            "notes": r.notes,
            "status": r.status,
            "created_at": r.created_at,
        }
        for r in rows
    ]
