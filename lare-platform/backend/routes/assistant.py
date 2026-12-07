"""
Site assistant — keyword router, NOT a language model.

This is deliberately a stub. It matches the incoming message against a small table
of intents and returns the pages that answer them. The frontend falls back to its
own local content search if this endpoint is unavailable, so the panel works either way.

To make this a real assistant, replace `route()` with a call to the Claude API,
grounded in the frontend content registry. Keep the refusal behaviour: the assistant
should route and explain, never invent a price, a metric, or a commitment.
"""

import logging
import re

from fastapi import APIRouter

from schemas import AssistantIn, AssistantLink, AssistantOut

router = APIRouter(prefix="/api/assistant", tags=["Assistant"])
logger = logging.getLogger(__name__)

# Ordered — first match wins, so put specific intents above general ones.
INTENTS: list[tuple[list[str], str, list[tuple[str, str]]]] = [
    (
        ["price", "pricing", "cost", "quote", "how much", "fees", "fee"],
        "Published pricing is indicative. For a real number against your actual cohort or hiring volume, request a proposal — you'll get scope, timeline and cost, including what we'd advise against.",
        [
            ("LARE LMS pricing", "/products/lare-lms#pricing"),
            ("LARE Drive pricing", "/products/lare-drive#pricing"),
            ("Request a proposal", "/contact"),
        ],
    ),
    (
        ["demo", "trial", "walkthrough", "see it"],
        "A demo is thirty minutes in a working environment with your own scenario loaded — not a slide deck. If it's a bad fit we'll say so in the call.",
        [("Book a demo", "/contact"), ("Compare the platforms", "/products#compare")],
    ),
    (
        ["lms", "learning", "cohort", "readiness", "course", "student portal"],
        "LARE LMS is our learning infrastructure for institutions — cohort management, project-based tracks and placement-readiness scoring rather than course completion.",
        [("LARE LMS", "/products/lare-lms"), ("Student portal", "/portals")],
    ),
    (
        ["drive", "assessment", "proctor", "hiring", "recruit", "interview", "coding test"],
        "LARE Drive is the assessment and hiring-drive engine — question generation, real code execution, defensible proctoring, interview workflow and a report inside forty-eight hours.",
        [("LARE Drive", "/products/lare-drive"), ("Recruitment services", "/cloud-solutions/services/recruitment")],
    ),
    (
        ["training", "upskill", "bootcamp", "workshop", "fdp", "faculty"],
        "We deliver corporate, campus, faculty-development, AI and government training. Programmes are built backwards from live job descriptions rather than from a syllabus.",
        [("Industry Training", "/cloud-solutions/services/training"), ("Events & bootcamps", "/cloud-solutions/events")],
    ),
    (
        ["internship", "intern", "live project"],
        "Our internship tracks put students on real problems under practitioner supervision, and the output is a reviewed artefact the student owns — not a completion certificate.",
        [("Internships", "/cloud-solutions/services/internships")],
    ),
    (
        ["government", "tender", "gem", "msme", "ramp", "citd", "skill mission", "public"],
        "We deliver under central and state mandate — CITD Hyderabad under the Ministry of MSME, and MSME RAMP with World Bank support. Send us a tender document and we'll give you a straight answer on eligibility within a week.",
        [
            ("Government programmes", "/cloud-solutions/programs"),
            ("CITD Hyderabad", "/cloud-solutions/programs/citd-hyderabad"),
            ("MSME RAMP", "/cloud-solutions/programs/msme-ramp"),
        ],
    ),
    (
        ["consult", "transformation", "cloud", "automation", "analytics", "software development"],
        "Consulting engagements start with a two-week fixed-price diagnostic you can stop after. The people who assess the problem are the people who implement the fix.",
        [("Software & engineering services", "/technologies"), ("Portfolio", "/technologies/portfolio")],
    ),
    (
        ["job", "career", "hiring you", "vacancy", "apply", "role", "work at"],
        "We're hiring across engineering, delivery, programmes and talent solutions. Every listing states the experience band and whether it involves travel.",
        [("Open roles", "/careers"), ("Apply", "/careers/apply")],
    ),
    (
        ["security", "data", "privacy", "gdpr", "dpdp", "soc 2", "iso"],
        "Data is stored in India, encrypted in transit and at rest, with role-based access and audit logging. We are not currently SOC 2 or ISO 27001 certified and don't claim to be — if your procurement requires it, tell us early.",
        [("Security & compliance", "/products#security"), ("Privacy policy", "/legal/privacy")],
    ),
    (
        ["login", "sign in", "portal", "password", "access"],
        "Product portals are provisioned by your institution or employer. The careers account is separate and only tracks job applications.",
        [("All portals", "/portals"), ("Sign in", "/auth/login")],
    ),
    (
        ["contact", "talk", "call", "email", "reach", "who do i"],
        "Enquiries route to whoever handles that subject rather than a shared inbox. Sales, institutions, government, support, careers and media each have a named route.",
        [("Contact us", "/contact")],
    ),
]

FALLBACK = (
    "I can point you at pages, but I'm not able to answer that one. The team will give "
    "you a better answer than I can — the contact form routes to whoever handles it.",
    [("Contact us", "/contact"), ("Search the site", "/search")],
)


def route(message: str) -> AssistantOut:
    text = message.lower()

    for keywords, reply, links in INTENTS:
        # Word-boundary match so "cost" doesn't fire on "costume".
        if any(re.search(rf"\b{re.escape(k)}", text) for k in keywords):
            return AssistantOut(
                reply=reply,
                links=[AssistantLink(label=lbl, href=href) for lbl, href in links],
            )

    reply, links = FALLBACK
    return AssistantOut(
        reply=reply,
        links=[AssistantLink(label=lbl, href=href) for lbl, href in links],
    )


@router.post("", response_model=AssistantOut)
def ask(payload: AssistantIn):
    return route(payload.message)
