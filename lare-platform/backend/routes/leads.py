"""Demo, callback, proposal, meeting and brochure requests — one endpoint."""

import logging

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from auth import require_admin_key
from database import get_db
from email_utils import send_lead_emails
from models import Lead
from schemas import LeadIn, Ok

from security import rate_limit

router = APIRouter(prefix="/api/leads", tags=["Leads"])
logger = logging.getLogger(__name__)

VALID_STATUSES = {"new", "contacted", "qualified", "won", "lost"}


@router.post("", dependencies=[Depends(rate_limit("leads", 8, 600))], response_model=Ok)
def create_lead(
    payload: LeadIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    lead = Lead(**payload.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)

    background.add_task(send_lead_emails, payload)

    return Ok(message="Request received. We'll be in touch within one working day.", id=lead.id)


@router.get("", dependencies=[Depends(require_admin_key)])
def list_leads(
    db: Session = Depends(get_db),
    intent: str | None = None,
    status: str | None = None,
    limit: int = 200,
):
    q = db.query(Lead)
    if intent:
        q = q.filter(Lead.intent == intent)
    if status:
        q = q.filter(Lead.status == status)

    rows = q.order_by(Lead.created_at.desc()).limit(min(limit, 1000)).all()
    return [
        {
            "id": r.id,
            "intent": r.intent,
            "context": r.context,
            "name": r.name,
            "email": r.email,
            "phone": r.phone,
            "organisation": r.organisation,
            "audience": r.audience,
            "message": r.message,
            "status": r.status,
            "admin_notes": r.admin_notes,
            "created_at": r.created_at,
        }
        for r in rows
    ]


@router.patch("/{lead_id}", dependencies=[Depends(require_admin_key)], response_model=Ok)
def update_lead(
    lead_id: int,
    status: str = Query(...),
    admin_notes: str | None = None,
    db: Session = Depends(get_db),
):
    if status not in VALID_STATUSES:
        raise HTTPException(
            status_code=400,
            detail=f"Status must be one of: {', '.join(sorted(VALID_STATUSES))}",
        )

    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found.")

    lead.status = status
    if admin_notes is not None:
        lead.admin_notes = admin_notes
    db.commit()

    return Ok(message=f"Lead {lead_id} updated to {status}.", id=lead_id)
