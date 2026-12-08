import logging
from datetime import date, datetime, timedelta, timezone

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from sqlalchemy.orm import Session

from auth import require_admin_key
from database import get_db
from email_utils import send_event_confirmation
from models import EventRegistration
from schemas import EventRegistrationIn, Ok

from security import rate_limit

router = APIRouter(prefix="/api/events", tags=["Events"])
logger = logging.getLogger(__name__)

# Events open for registration: slug -> (seat cap, last day of the event).
# Mirrors the events the website publishes (verified in frontend/content/
# knowledge.ts). Every listed event is sample content today, so this is empty
# and every registration is refused. Add an entry (and deploy the backend) when
# a real event is published. Registration closes automatically after the last
# day, India time.
# TODO: move to a database table once events are managed through an admin UI.
OPEN_EVENTS: dict[str, tuple[int, date]] = {}

IST = timezone(timedelta(hours=5, minutes=30))

# Kept for the seats endpoint.
EVENT_CAPACITY = {slug: cap for slug, (cap, _) in OPEN_EVENTS.items()}


def _registration_closed_reason(slug: str) -> str | None:
    event = OPEN_EVENTS.get(slug)
    if event is None:
        return "Registration is not open for this event."
    _, last_day = event
    if datetime.now(IST).date() > last_day:
        return "This event has finished, so registration is closed."
    return None


@router.post("/register", dependencies=[Depends(rate_limit("events_register", 5, 600))], response_model=Ok)
def register(
    payload: EventRegistrationIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    closed = _registration_closed_reason(payload.event_slug)
    if closed:
        raise HTTPException(status_code=410, detail=closed)

    email = payload.email.lower()

    duplicate = (
        db.query(EventRegistration)
        .filter(
            EventRegistration.event_slug == payload.event_slug,
            EventRegistration.email == email,
        )
        .first()
    )
    if duplicate:
        raise HTTPException(
            status_code=409,
            detail="You're already registered for this event. Check your inbox for the confirmation.",
        )

    capacity = EVENT_CAPACITY.get(payload.event_slug)
    if capacity is not None:
        taken = (
            db.query(EventRegistration)
            .filter(
                EventRegistration.event_slug == payload.event_slug,
                EventRegistration.status == "registered",
            )
            .count()
        )
        if taken >= capacity:
            raise HTTPException(
                status_code=409,
                detail="This cohort is full. Join the newsletter and we'll tell you when the next one opens.",
            )

    registration = EventRegistration(**{**payload.model_dump(), "email": email})
    db.add(registration)
    db.commit()
    db.refresh(registration)

    event_title = payload.event_slug.replace("-", " ").title()
    background.add_task(send_event_confirmation, payload, event_title)

    return Ok(
        message="Registered. Joining instructions will follow closer to the date.",
        id=registration.id,
    )


@router.get("/{event_slug}/seats")
def seats_remaining(event_slug: str, db: Session = Depends(get_db)):
    capacity = EVENT_CAPACITY.get(event_slug)
    taken = (
        db.query(EventRegistration)
        .filter(
            EventRegistration.event_slug == event_slug,
            EventRegistration.status == "registered",
        )
        .count()
    )
    return {
        "event_slug": event_slug,
        "capacity": capacity,
        "registered": taken,
        "remaining": None if capacity is None else max(capacity - taken, 0),
    }


@router.get("", dependencies=[Depends(require_admin_key)])
def list_registrations(db: Session = Depends(get_db), event_slug: str | None = None):
    q = db.query(EventRegistration)
    if event_slug:
        q = q.filter(EventRegistration.event_slug == event_slug)

    rows = q.order_by(EventRegistration.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "event_slug": r.event_slug,
            "name": r.name,
            "email": r.email,
            "phone": r.phone,
            "organisation": r.organisation,
            "role": r.role,
            "notes": r.notes,
            "status": r.status,
            "attended": r.attended,
            "created_at": r.created_at,
        }
        for r in rows
    ]
