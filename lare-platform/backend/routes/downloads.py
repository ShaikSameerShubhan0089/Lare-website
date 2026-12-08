import logging

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

import config
from auth import require_admin_key
from database import get_db
from email_utils import send_download_link
from models import DownloadRequest
from schemas import DownloadIn, Ok

from security import rate_limit

router = APIRouter(prefix="/api/downloads", tags=["Downloads"])
logger = logging.getLogger(__name__)

# Allow-list of document ids → filename on disk. An allow-list rather than taking a
# filename from the request: otherwise `document_id` becomes a path-traversal hole.
DOCUMENTS = {
    "company-profile": "lare-company-profile.pdf",
    "lare-lms-brochure": "lare-lms-brochure.pdf",
    "lare-drive-brochure": "lare-drive-brochure.pdf",
    "campus-programmes": "lare-campus-programmes.pdf",
    "government-capability": "lare-government-capability.pdf",
    "media-kit": "lare-media-kit.zip",
}


@router.post("/request", dependencies=[Depends(rate_limit("downloads_request", 8, 600))], response_model=Ok)
def request_document(
    payload: DownloadIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.is_spam:  # honeypot filled — pretend success, store nothing
        return Ok(message="Thanks — received.")
    if payload.document_id not in DOCUMENTS:
        raise HTTPException(status_code=404, detail="Unknown document.")

    available = (config.DOWNLOAD_DIR / DOCUMENTS[payload.document_id]).exists()

    record = DownloadRequest(
        document_slug=payload.document_id,
        email=payload.email.lower(),
        name=payload.name,
        organisation=payload.organisation,
        fulfilled=available,
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    background.add_task(
        send_download_link, record.email, payload.document_id, available
    )

    message = (
        "Check your inbox — it's on the way."
        if available
        else "Request logged. That document is being finalised; we'll send it as soon as it's published."
    )
    return Ok(message=message, id=record.id)


@router.get("/{document_id}/file")
def serve_document(document_id: str):
    filename = DOCUMENTS.get(document_id)
    if not filename:
        raise HTTPException(status_code=404, detail="Unknown document.")

    path = config.DOWNLOAD_DIR / filename
    if not path.exists():
        raise HTTPException(
            status_code=404,
            detail="That document hasn't been published yet. Request it and we'll email it when it is.",
        )

    return FileResponse(path, filename=filename)


@router.get("", dependencies=[Depends(require_admin_key)])
def list_requests(db: Session = Depends(get_db), document_id: str | None = None):
    q = db.query(DownloadRequest)
    if document_id:
        q = q.filter(DownloadRequest.document_slug == document_id)

    rows = q.order_by(DownloadRequest.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "document_id": r.document_slug,
            "email": r.email,
            "name": r.name,
            "organisation": r.organisation,
            "fulfilled": r.fulfilled,
            "created_at": r.created_at,
        }
        for r in rows
    ]
