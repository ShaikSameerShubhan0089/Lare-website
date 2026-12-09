import logging
from datetime import datetime, timezone

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from sqlalchemy.orm import Session

from auth import require_admin_key
from database import get_db
from email_utils import send_newsletter_welcome
from models import NewsletterSubscription
from schemas import NewsletterIn, Ok

from security import rate_limit

router = APIRouter(prefix="/api/newsletter", tags=["Newsletter"])
logger = logging.getLogger(__name__)


@router.post("/subscribe", dependencies=[Depends(rate_limit("newsletter_subscribe", 5, 600))], response_model=Ok)
def subscribe(
    payload: NewsletterIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    email = payload.email.lower()
    existing = (
        db.query(NewsletterSubscription)
        .filter(NewsletterSubscription.email == email)
        .first()
    )

    if existing:
        if existing.is_active:
            # Not an error — telling someone "you're already subscribed" is a
            # harmless disclosure and a confusing failure otherwise.
            return Ok(message="You're already subscribed.", id=existing.id)

        existing.is_active = True
        existing.unsubscribed_at = None
        db.commit()
        return Ok(message="Welcome back — you're resubscribed.", id=existing.id)

    sub = NewsletterSubscription(email=email)
    db.add(sub)
    db.commit()
    db.refresh(sub)

    background.add_task(send_newsletter_welcome, email)

    return Ok(message="Subscribed. Confirmation is on its way.", id=sub.id)


@router.post("/unsubscribe", response_model=Ok)
def unsubscribe(payload: NewsletterIn, db: Session = Depends(get_db)):
    sub = (
        db.query(NewsletterSubscription)
        .filter(NewsletterSubscription.email == payload.email.lower())
        .first()
    )
    if not sub:
        raise HTTPException(status_code=404, detail="That address isn't subscribed.")

    sub.is_active = False
    sub.unsubscribed_at = datetime.now(timezone.utc)
    db.commit()

    return Ok(message="Unsubscribed. You won't hear from us again.", id=sub.id)


@router.get("", dependencies=[Depends(require_admin_key)])
def list_subscribers(db: Session = Depends(get_db), active_only: bool = True):
    q = db.query(NewsletterSubscription)
    if active_only:
        q = q.filter(NewsletterSubscription.is_active.is_(True))

    rows = q.order_by(NewsletterSubscription.created_at.desc()).all()
    return [
        {"id": r.id, "email": r.email, "is_active": r.is_active, "created_at": r.created_at}
        for r in rows
    ]
