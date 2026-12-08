import logging

from fastapi import APIRouter, BackgroundTasks, Depends
from sqlalchemy.orm import Session

from auth import require_admin_key
from database import get_db
from email_utils import send_contact_emails
from models import ContactSubmission
from schemas import ContactIn, Ok

from security import rate_limit

router = APIRouter(prefix="/api/contact", tags=["Contact"])
logger = logging.getLogger(__name__)


@router.post("", dependencies=[Depends(rate_limit("contact", 5, 600))], response_model=Ok)
def submit_contact(
    payload: ContactIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    submission = ContactSubmission(**payload.model_dump())
    db.add(submission)
    db.commit()
    db.refresh(submission)

    # Email in the background so a slow SMTP handshake doesn't hold the response.
    background.add_task(send_contact_emails, payload)

    return Ok(
        message="Message received. We'll reply within one working day.",
        id=submission.id,
    )


@router.get("", dependencies=[Depends(require_admin_key)])
def list_contacts(db: Session = Depends(get_db), limit: int = 100):
    rows = (
        db.query(ContactSubmission)
        .order_by(ContactSubmission.created_at.desc())
        .limit(min(limit, 500))
        .all()
    )
    return [
        {
            "id": r.id,
            "name": f"{r.first_name} {r.last_name}",
            "email": r.email,
            "phone": r.phone,
            "company": r.company,
            "subject": r.subject,
            "message": r.message,
            "is_read": r.is_read,
            "created_at": r.created_at,
        }
        for r in rows
    ]
