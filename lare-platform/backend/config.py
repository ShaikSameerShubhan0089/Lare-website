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

# ── Environment guard ────────────────────────────────────────────────────────
# APP_ENV: "development" (default), "staging" or "production".
#
# In development the database MUST be local — SQLite, or Postgres on this
# machine / a local Docker container. Anything else (in particular the live
# Supabase database) stops the process before a single query runs, so local
# testing can never read or write real people's data. Supabase's pooler host is
# shared by every project in a region, so a host allow-list could not tell a
# live project from a test one; "local only" is the rule that cannot be fooled.
#
# Staging and production must set APP_ENV explicitly. If production is deployed
# without it, the backend refuses to start — a loud failure, not a silent one.
APP_ENV = _str("APP_ENV", "development").lower()
IS_PRODUCTION = APP_ENV == "production"

_LOCAL_DB_HOSTS = {"localhost", "127.0.0.1", "::1", "host.docker.internal", "db", "postgres"}


def _database_host(url: str) -> str | None:
    """Host part of a database URL, or None for SQLite. Never returns credentials."""
    from urllib.parse import urlsplit

    if url.startswith("sqlite"):
        return None
    return (urlsplit(url).hostname or "").lower()


if APP_ENV not in {"development", "staging", "production"}:
    raise SystemExit(f'APP_ENV must be "development", "staging" or "production" (got "{APP_ENV}").')

if APP_ENV == "development":
    _host = _database_host(DATABASE_URL)
    if _host is not None and _host not in _LOCAL_DB_HOSTS:
        # Deliberately prints neither the URL nor any credential — only the
        # kind of host, so the message is safe in logs and screenshots.
        raise SystemExit(
            "Refusing to start: APP_ENV is \"development\" but DATABASE_URL points at a "
            "non-local database host. Local development must use a local or test "
            "database (see backend/README-local-db.md). If this really is a staging or "
            "production server, set APP_ENV accordingly."
        )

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
# Résumés are written here and are never served publicly (no static mount).
# Overridable so tests can write to a throwaway folder.
UPLOAD_DIR = Path(_str("UPLOAD_DIR", str(BASE_DIR / "uploads")))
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
