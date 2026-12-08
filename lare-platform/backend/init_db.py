"""
Create tables and seed the job postings.

Run once after install:  python init_db.py
Safe to re-run — postings are upserted by slug, nothing else is touched.

This is not a migration tool. Once the schema is in production, changes should go
through Alembic rather than dropping and recreating.
"""

import logging

from database import Base, SessionLocal, engine
from models import JobPosting

logging.basicConfig(level=logging.INFO, format="%(levelname)-8s %(message)s")
logger = logging.getLogger(__name__)

# Mirrors frontend/content/careers.ts. The frontend falls back to its own copy when
# the API is unreachable, so the two are intentionally duplicated.
JOBS = [
    {
        "slug": "senior-full-stack-engineer",
        "title": "Senior Full-Stack Engineer",
        "department": "Engineering",
        "location": "Hyderabad · Hybrid",
        "employment_type": "Full-time",
        "experience": "4–7 years",
        "summary": "Own significant surface area across LARE LMS and LARE Drive — from the assessment execution path to the institution-facing analytics layer.",
        "requirements": "4+ years production web apps; strong TypeScript/React and Python; practical relational database skill; experience with software that had to work on poor networks.",
    },
    {
        "slug": "technical-trainer-cloud-devops",
        "title": "Technical Trainer — Cloud & DevOps",
        "department": "Delivery",
        "location": "Hyderabad · Travel required",
        "employment_type": "Full-time",
        "experience": "3–6 years",
        "summary": "Deliver cloud and DevOps programmes on campuses and at client sites, and help keep the curriculum honest against what the market is hiring for.",
        "requirements": "3+ years hands-on cloud or DevOps work (not solely teaching); depth in AWS, Azure or GCP plus CI/CD and containers; able to explain hard things to a mixed-ability room.",
    },
    {
        "slug": "programme-manager-government",
        "title": "Programme Manager — Government Programmes",
        "department": "Programmes",
        "location": "Hyderabad",
        "employment_type": "Full-time",
        "experience": "5–9 years",
        "summary": "Run delivery and compliance for our CITD, RAMP and state skill mission engagements, where the reporting standard is as demanding as the delivery.",
        "requirements": "5+ years programme or project management, ideally public-sector; direct experience with government reporting or audit; English plus Telugu or Hindi.",
    },
    {
        "slug": "placement-partnerships-lead",
        "title": "Placement Partnerships Lead",
        "department": "Talent Solutions",
        "location": "Hyderabad · Travel required",
        "employment_type": "Full-time",
        "experience": "3–6 years",
        "summary": "Build and hold the employer relationships our drives depend on, and make sure what we train towards matches what those employers actually hire for.",
        "requirements": "3+ years in recruitment, staffing or campus partnerships; relationships that survived a bad quarter; willing to decline a drive that won't work.",
    },
    {
        "slug": "ux-engineer",
        "title": "UX Engineer",
        "department": "Engineering",
        "location": "Hyderabad · Hybrid",
        "employment_type": "Full-time",
        "experience": "2–5 years",
        "summary": "Own the interface quality of both platforms — including accessibility, which is a requirement here rather than a backlog item.",
        "requirements": "2+ years production React; real WCAG knowledge (keyboard, screen readers, contrast); design sensibility strong enough to push back on a bad spec.",
    },
    {
        "slug": "internship-engineering",
        "title": "Engineering Internship",
        "department": "Engineering",
        "location": "Hyderabad · Hybrid",
        "employment_type": "Internship",
        "experience": "Students & recent graduates",
        "summary": "A six-month paid internship on real product work, with a named reviewer and a shipped feature at the end of it.",
        "requirements": "Final-year student or recent graduate; evidence you can build something; working knowledge of JavaScript or Python.",
    },
]


_LIST_FIELDS = ("responsibilities", "requirements", "nice_to_have")


def _with_list_fields(data: dict) -> dict:
    """Postgres text[] columns need lists. A bare string used to be stored one
    character per element (['F', 'i', 'n', …]); split sentences on ';' instead."""
    out = dict(data)
    for key in _LIST_FIELDS:
        value = out.get(key)
        if isinstance(value, str):
            out[key] = [part.strip() for part in value.split(";") if part.strip()]
    return out


def main() -> None:
    logger.info("Creating tables…")
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        created = updated = 0
        for data in JOBS:
            data = _with_list_fields(data)
            existing = db.query(JobPosting).filter(JobPosting.slug == data["slug"]).first()
            if existing:
                for key, value in data.items():
                    setattr(existing, key, value)
                existing.is_active = True
                updated += 1
            else:
                db.add(JobPosting(**data, is_active=True))
                created += 1

        db.commit()
        logger.info("Job postings: %d created, %d updated.", created, updated)
        logger.info("Done. Start the API with: uvicorn main:app --reload")
    finally:
        db.close()


if __name__ == "__main__":
    main()
