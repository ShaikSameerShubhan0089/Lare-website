"""Central configuration. Everything the app needs from the environment lands here."""

import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).parent

# utf-8-sig because Windows editors like to leave a BOM on .env files, which
# otherwise turns the first key into "﻿DATABASE_URL" and silently breaks it.
load_dotenv(dotenv_path=BASE_DIR / ".env", encoding="utf-8-sig")


def _str(name: str, default: str = "") -> str:
    """
    A commented-out or blank line in .env (`DATABASE_URL=`) should mean "unset", not
    "the empty string" — otherwise os.getenv returns "" and the default never applies.
    """
    value = os.getenv(name)
    return value.strip() if value and value.strip() else default


def _bool(name: str, default: bool = False) -> bool:
    return _str(name, str(default)).lower() in {"1", "true", "yes", "on"}


def _int(name: str, default: int) -> int:
    try:
        return int(_str(name, str(default)))
    except ValueError:
        return default


def _list(name: str, default: str = "") -> list[str]:
    return [item.strip() for item in _str(name, default).split(",") if item.strip()]


# ── Application ──────────────────────────────────────────────────────────────
APP_NAME = "LARE Platform API"
APP_VERSION = "1.0.0"
DEBUG = _bool("DEBUG", False)

# ── Database ─────────────────────────────────────────────────────────────────
# SQLite by default so a fresh clone runs with no external dependency.
# Set DATABASE_URL to a Postgres URL in production.
# as_posix() so Windows backslashes don't corrupt the sqlite:/// URL.
DATABASE_URL = _str("DATABASE_URL", f"sqlite:///{(BASE_DIR / 'lare.db').as_posix()}")

# ── CORS ─────────────────────────────────────────────────────────────────────
# Driven entirely by env — no hardcoded production origin, and localhost is only
# added when DEBUG is on.
CORS_ORIGINS = _list("CORS_ORIGINS", "http://localhost:3000")
if DEBUG:
    CORS_ORIGINS = list({*CORS_ORIGINS, "http://localhost:3000", "http://127.0.0.1:3000"})

# ── Auth ─────────────────────────────────────────────────────────────────────
JWT_SECRET = _str("JWT_SECRET")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = _int("JWT_EXPIRE_MINUTES", 10080)  # 7 days
MIN_PASSWORD_LENGTH = 8

# ── Admin ────────────────────────────────────────────────────────────────────
ADMIN_API_KEY = _str("ADMIN_API_KEY")

# ── Email ────────────────────────────────────────────────────────────────────
SMTP_HOST = _str("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = _int("SMTP_PORT", 465)
SMTP_USER = _str("SMTP_USER")
SMTP_PASSWORD = _str("SMTP_PASSWORD")
FROM_EMAIL = _str("FROM_EMAIL", SMTP_USER)
NOTIFICATION_EMAIL = _str("NOTIFICATION_EMAIL", SMTP_USER)
EMAIL_ENABLED = bool(SMTP_USER and SMTP_PASSWORD)

# ── Uploads ──────────────────────────────────────────────────────────────────
UPLOAD_DIR = BASE_DIR / "uploads"
RESUME_DIR = UPLOAD_DIR / "resumes"
DOWNLOAD_DIR = BASE_DIR / "documents"
MAX_RESUME_BYTES = 5 * 1024 * 1024

SITE_NAME = "LARE Cloud Solutions"
SITE_URL = _str("SITE_URL", "https://lareitcloudsolutions.com")


def validate() -> list[str]:
    """
    Returns a list of configuration problems. Called at startup so misconfiguration
    surfaces as a clear log line rather than a 500 on the first login attempt.
    """
    problems: list[str] = []

    if not JWT_SECRET:
        problems.append(
            "JWT_SECRET is not set. Auth endpoints will refuse to issue tokens. "
            "Generate one with: python -c \"import secrets; print(secrets.token_urlsafe(48))\""
        )
    elif len(JWT_SECRET) < 32:
        problems.append("JWT_SECRET is shorter than 32 characters — use a longer secret.")

    if not ADMIN_API_KEY:
        problems.append("ADMIN_API_KEY is not set. Admin endpoints will reject every request.")

    if not EMAIL_ENABLED:
        problems.append(
            "SMTP_USER / SMTP_PASSWORD are not set. Notification emails will be "
            "logged instead of sent."
        )

    if not DEBUG and any(o.startswith("http://localhost") for o in CORS_ORIGINS):
        problems.append("CORS_ORIGINS contains localhost while DEBUG is off.")

    return problems
