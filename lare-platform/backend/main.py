import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import config
from routes.assistant import router as assistant_router
from routes.auth_routes import router as auth_router
from routes.contact import router as contact_router
from routes.downloads import router as downloads_router
from routes.events import router as events_router
from routes.jobs import router as jobs_router
from routes.leads import router as leads_router
from routes.newsletter import router as newsletter_router
from routes.partners import router as partners_router

logging.basicConfig(
    level=logging.DEBUG if config.DEBUG else logging.INFO,
    format="%(asctime)s %(levelname)-8s %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

# The schema is owned by supabase/migrations/, applied with tools/migrate.py.
# create_all is deliberately not called: against a migrated database it would
# create a second, conflicting set of tables, and it cannot express enums,
# partial indexes, check constraints or RLS — all of which this schema relies on.
#
#     python tools/migrate.py --status

app = FastAPI(
    title=config.APP_NAME,
    description=(
        "Backend for the LARE Cloud Solutions platform: enquiries, lead capture, "
        "events, partners, onboarding, downloads and the careers pipeline."
    ),
    version=config.APP_VERSION,
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-API-Key"],
)

for router in (
    contact_router,
    newsletter_router,
    leads_router,
    auth_router,
    jobs_router,
    events_router,
    partners_router,
    downloads_router,
    assistant_router,
):
    app.include_router(router)


@app.on_event("startup")
def startup() -> None:
    config.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    config.RESUME_DIR.mkdir(parents=True, exist_ok=True)
    config.DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)

    # Surface misconfiguration as clear log lines at boot rather than as a 500 on
    # the first login attempt.
    problems = config.validate()
    if problems:
        logger.warning("Configuration warnings (%d):", len(problems))
        for p in problems:
            logger.warning("  · %s", p)
    else:
        logger.info("Configuration OK.")

    logger.info("%s v%s ready. CORS: %s", config.APP_NAME, config.APP_VERSION, config.CORS_ORIGINS)


@app.get("/api/health", tags=["Meta"])
def health():
    """
    Liveness probe. Deliberately reports only whether subsystems are configured —
    never which environment variables exist or what they are named.
    """
    return {
        "status": "ok",
        "service": config.APP_NAME,
        "version": config.APP_VERSION,
        "email_configured": config.EMAIL_ENABLED,
        "auth_configured": bool(config.JWT_SECRET),
        "admin_configured": bool(config.ADMIN_API_KEY),
    }
