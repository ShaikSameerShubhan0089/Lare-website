from fastapi import Depends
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

from security import rate_limit

router = APIRouter(prefix="/api/assistant", tags=["Assistant"])
logger = logging.getLogger(__name__)

# Ordered — first match wins, so put specific intents above general ones.
#
# Answers make no unverified claims (no turnaround times, figures, certifications,
# government relationships or product ownership) and link only to pages that are
# always live — never to pages that exist only once verified content is published
# (portfolio, success stories, blog, events, downloads, job detail, apply).
INTENTS: list[tuple[list[str], str, list[tuple[str, str]]]] = [
    (
        ["price", "pricing", "cost", "quote", "how much", "fees", "fee"],
        "Pricing depends on your situation. Request a proposal and you'll get scope, timeline and cost, including what we'd advise against.",
        [("Request a proposal", "/contact")],
    ),
    (
        ["demo", "trial", "walkthrough", "see it"],
        "Ask for a demo through the contact form and we'll arrange a walkthrough of the platform you're interested in.",
        [("Book a demo", "/contact"), ("Products", "/products")],
    ),
    (
        ["lms", "learning", "cohort", "readiness", "course", "student portal"],
        "LARE LMS is learning infrastructure for institutions — cohort management, project-based tracks and placement-readiness scoring rather than course completion.",
        [("LARE LMS", "/products/lare-lms"), ("Student portal", "/portals")],
    ),
    (
        ["drive", "assessment", "proctor", "hiring", "recruit", "interview", "coding test"],
        "LARE Drive is an assessment and hiring-drive engine — question generation, code execution, proctoring and interview workflow.",
        [("LARE Drive", "/products/lare-drive"), ("Recruitment services", "/cloud-solutions/services/recruitment")],
    ),
    (
        ["training", "upskill", "bootcamp", "workshop", "fdp", "faculty"],
        "LARE Cloud Solutions runs campus, corporate and faculty training. Tell us what you need and we'll suggest a programme.",
        [("Industry Training", "/cloud-solutions/services/training"), ("LARE Cloud Solutions", "/cloud-solutions")],
    ),
    (
        ["internship", "intern", "live project"],
        "Internships are run by LARE Cloud Solutions: structured tracks where students work on real problems under practitioner supervision.",
        [("Internships", "/cloud-solutions/services/internships")],
    ),
    (
        ["government", "tender", "gem", "msme", "ramp", "citd", "skill mission", "public"],
        "For government and institutional programmes, send us the tender or programme details through the contact form and the right person will reply.",
        [("Programmes", "/cloud-solutions/programs"), ("Contact us", "/contact")],
    ),
    (
        ["consult", "transformation", "cloud", "automation", "analytics", "software development"],
        "Software and engineering work is delivered by Lare Consulting and Technologies. Engagements start with a short diagnostic, priced separately, which you can stop after.",
        [("Software & engineering services", "/technologies"), ("How we work", "/technologies#approach")],
    ),
    (
        ["job", "career", "hiring you", "vacancy", "apply", "role", "work at"],
        "There are no open roles right now. Students looking for experience can start with an internship.",
        [("Careers", "/careers"), ("Internships", "/cloud-solutions/services/internships")],
    ),
    (
        ["security", "data", "privacy", "gdpr", "dpdp", "soc 2", "iso"],
        "For questions about data handling, security or compliance, ask through the contact form and the right person will answer. Our privacy policy explains how website data is used.",
        [("Privacy policy", "/legal/privacy"), ("Contact us", "/contact")],
    ),
    (
        ["login", "sign in", "portal", "password", "access"],
        "Product portals are provisioned by your institution or employer. The careers account is separate and only tracks job applications.",
        [("All portals", "/portals"), ("Sign in", "/auth/login")],
    ),
    (
        ["contact", "talk", "call", "email", "reach", "who do i"],
        "Use the contact form and say what it's about — software, training, or something else — and it will reach the right team.",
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


@router.post("", dependencies=[Depends(rate_limit("assistant", 30, 60))], response_model=AssistantOut)
def ask(payload: AssistantIn):
    return route(payload.message)
