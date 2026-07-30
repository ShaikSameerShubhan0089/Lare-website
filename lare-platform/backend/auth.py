"""Password hashing, JWT issue/verify, and the auth dependencies."""

import base64
import hashlib
import hmac
import logging
from uuid import UUID
from datetime import datetime, timedelta, timezone
from typing import Optional

import bcrypt
import jwt
from fastapi import Depends, Header, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt import InvalidTokenError
from sqlalchemy.orm import Session

import config
from database import get_db
from models import User

logger = logging.getLogger(__name__)

bearer = HTTPBearer(auto_error=False)


def _prehash(raw: str) -> bytes:
    """
    bcrypt silently ignores anything past the first 72 bytes, which would make two
    long passwords sharing a 72-byte prefix interchangeable. SHA-256 first, then
    base64, so the whole password stays significant and the result is 44 bytes.
    """
    digest = hashlib.sha256(raw.encode("utf-8")).digest()
    return base64.b64encode(digest)


def hash_password(raw: str) -> str:
    return bcrypt.hashpw(_prehash(raw), bcrypt.gensalt()).decode("ascii")


def verify_password(raw: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(_prehash(raw), hashed.encode("ascii"))
    except (ValueError, TypeError):
        # Malformed hash in the database — treat as a failed login, don't 500.
        logger.warning("Malformed password hash encountered during verification.")
        return False


def create_access_token(user_id) -> str:
    if not config.JWT_SECRET:
        # Fail loudly rather than signing with an empty key, which would produce
        # tokens anyone could forge.
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication is not configured on this server.",
        )

    now = datetime.now(timezone.utc)
    payload = {
        "sub": str(user_id),
        "iat": now,
        "exp": now + timedelta(minutes=config.JWT_EXPIRE_MINUTES),
    }
    return jwt.encode(payload, config.JWT_SECRET, algorithm=config.JWT_ALGORITHM)


def get_current_user(
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Not authenticated.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    if creds is None or not config.JWT_SECRET:
        raise unauthorized

    try:
        payload = jwt.decode(
            creds.credentials,
            config.JWT_SECRET,
            algorithms=[config.JWT_ALGORITHM],
        )
        # uuid, not int: profile ids are uuids now. UUID() validates the
        # shape so a malformed subject is a 401 rather than a 500 in the query.
        user_id = UUID(payload["sub"])
    except (InvalidTokenError, KeyError, ValueError):
        raise unauthorized

    user = db.query(User).filter(User.id == user_id).first()
    if user is None or not user.is_active:
        raise unauthorized

    return user


def require_admin_key(x_api_key: str = Header(..., alias="X-API-Key")) -> None:
    """
    Admin endpoints are gated by a shared key rather than a role on User — these are
    internal-operations endpoints, not a customer-facing admin surface.
    """
    if not config.ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Admin access is not configured on this server.",
        )

    # Constant-time comparison so the key can't be recovered by timing responses.
    if not hmac.compare_digest(x_api_key, config.ADMIN_API_KEY):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Invalid API key.")
