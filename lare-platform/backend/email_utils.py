"""
Email delivery.

Every send is wrapped so a mail failure never fails the request that triggered it —
a candidate should not lose an application because Gmail rate-limited us. When SMTP
is unconfigured, messages are logged instead, so local development works without
credentials.
"""

import logging
import smtplib
from email.message import EmailMessage
from typing import Optional

import config

logger = logging.getLogger(__name__)


def _send(to: str, subject: str, body: str, reply_to: Optional[str] = None) -> bool:
    if not config.EMAIL_ENABLED:
        logger.info("[email disabled] To: %s | Subject: %s\n%s", to, subject, body)
        return False

    msg = EmailMessage()
    msg["From"] = f"{config.SITE_NAME} <{config.FROM_EMAIL}>"
    msg["To"] = to
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(body)

    try:
        if config.SMTP_PORT == 465:
            with smtplib.SMTP_SSL(config.SMTP_HOST, config.SMTP_PORT, timeout=20) as smtp:
                smtp.login(config.SMTP_USER, config.SMTP_PASSWORD)
                smtp.send_message(msg)
        else:
            with smtplib.SMTP(config.SMTP_HOST, config.SMTP_PORT, timeout=20) as smtp:
                smtp.starttls()
                smtp.login(config.SMTP_USER, config.SMTP_PASSWORD)
                smtp.send_message(msg)
        return True
    except Exception as exc:
        # Logged, never raised — callers treat email as best-effort.
        logger.error("Email to %s failed: %s", to, exc)
        return False


def notify_internal(subject: str, body: str, reply_to: Optional[str] = None) -> None:
    if config.NOTIFICATION_EMAIL:
        _send(config.NOTIFICATION_EMAIL, f"[LARE] {subject}", body, reply_to=reply_to)


# ── Contact ──────────────────────────────────────────────────────────────────


def send_contact_emails(data) -> None:
    notify_internal(
        f"Contact: {data.subject}",
        f"""New contact enquiry.

Name:         {data.first_name} {data.last_name}
Email:        {data.email}
Phone:        {data.phone or "—"}
Organisation: {data.company or "—"}
Subject:      {data.subject}

Message:
{data.message}
""",
        reply_to=data.email,
    )

    _send(
        data.email,
        "We've received your message",
        f"""Hello {data.first_name},

Thanks for getting in touch. Your message about "{data.subject}" has reached the
team who handles it, and you should have a reply within one working day.

If it's urgent, reply to this email and it will be escalated.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


# ── Newsletter ───────────────────────────────────────────────────────────────


def send_newsletter_welcome(email: str) -> None:
    _send(
        email,
        "You're subscribed",
        f"""You're on the list.

We send occasional notes on skilling, hiring and what we're learning in the field.
No more than monthly, and every email has a one-click unsubscribe link.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


# ── Leads ────────────────────────────────────────────────────────────────────

_INTENT_LABEL = {
    "demo": "Demo request",
    "callback": "Callback request",
    "proposal": "Proposal request",
    "meeting": "Meeting request",
    "brochure": "Document request",
}


def send_lead_emails(data) -> None:
    label = _INTENT_LABEL.get(data.intent, "Enquiry")

    notify_internal(
        f"{label}{f' — {data.context}' if data.context else ''}",
        f"""New {label.lower()}.

Name:         {data.name}
Email:        {data.email}
Phone:        {data.phone or "—"}
Organisation: {data.organisation or "—"}
Enquiring as: {data.audience or "—"}
Context:      {data.context or "—"}

Message:
{data.message or "—"}
""",
        reply_to=data.email,
    )

    _send(
        data.email,
        f"Your {label.lower()} has been received",
        f"""Hello {data.name},

We've got your {label.lower()}{f" about {data.context}" if data.context else ""} and
will come back to you within one working day.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


# ── Events ───────────────────────────────────────────────────────────────────


def send_event_confirmation(data, event_title: str) -> None:
    notify_internal(
        f"Event registration: {event_title}",
        f"""New registration for {event_title}.

Name:         {data.name}
Email:        {data.email}
Phone:        {data.phone}
Organisation: {data.organisation}
Role:         {data.role}
Notes:        {data.notes or "—"}
""",
        reply_to=data.email,
    )

    _send(
        data.email,
        f"Registered: {event_title}",
        f"""Hello {data.name},

You're registered for {event_title}. Joining instructions and any pre-work will
follow closer to the date.

If you can no longer attend, please reply so we can release your seat — cohorts are
capped and someone else is usually waiting.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


# ── Partners & onboarding ────────────────────────────────────────────────────


def send_partner_ack(data) -> None:
    notify_internal(
        f"Partner application: {data.partner_type}",
        f"""New partner application.

Type:         {data.partner_type}
Organisation: {data.organisation}
Contact:      {data.contact_name}
Email:        {data.email}
Phone:        {data.phone or "—"}
Website:      {data.website or "—"}

Proposal:
{data.proposal}
""",
        reply_to=data.email,
    )

    _send(
        data.email,
        "Partner application received",
        f"""Hello {data.contact_name},

Thanks for applying to partner with us. We review these properly rather than
auto-replying and forgetting, so expect a considered response within a week —
including a clear no if it isn't a fit.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


def send_onboarding_ack(data) -> None:
    notify_internal(
        f"Onboarding request: {data.kind}",
        f"""New {data.kind} onboarding request.

Organisation: {data.organisation or "—"}
Contact:      {data.contact_name}
Email:        {data.email}
Phone:        {data.phone or "—"}
Scale:        {data.scale or "—"}
Products:     {data.products or "—"}
Notes:        {data.notes or "—"}
""",
        reply_to=data.email,
    )

    _send(
        data.email,
        "Onboarding request received",
        f"""Hello {data.contact_name},

We've received your onboarding request and will be in touch within one working day
to talk through scope and timelines.

— {config.SITE_NAME}
{config.SITE_URL}
""",
    )


# ── Downloads ────────────────────────────────────────────────────────────────


def send_download_link(email: str, document_id: str, available: bool) -> None:
    if available:
        body = f"""Your document is ready.

Download: {config.SITE_URL}/api/downloads/{document_id}/file

The link doesn't expire. If you need a version tailored to your procurement
process, reply and we'll prepare one.

— {config.SITE_NAME}
"""
    else:
        body = f"""Thanks — your request is logged.

The document you asked for ({document_id}) is still being finalised. We've recorded
your request and will send it to you as soon as it's published. You won't need to
ask again.

— {config.SITE_NAME}
"""
    _send(email, "Your requested document", body)


# ── Careers ──────────────────────────────────────────────────────────────────


def send_welcome_email(email: str, first_name: str) -> None:
    _send(
        email,
        "Your LARE careers account",
        f"""Hello {first_name},

Your careers account is ready. You can apply to roles and track their status from
your dashboard:

{config.SITE_URL}/auth/dashboard

Note this account is separate from LARE LMS and LARE Drive — product access is
provisioned by your institution or employer.

— {config.SITE_NAME}
""",
    )


def send_application_emails(user, profile, job_title: str) -> None:
    notify_internal(
        f"Application: {job_title}",
        f"""New job application.

Role:         {job_title}
Name:         {user.first_name} {user.last_name}
Email:        {user.email}
Phone:        {user.phone or "—"}

Degree:       {getattr(profile, "degree", None) or "—"}
Institution:  {getattr(profile, "institution", None) or "—"}
Graduation:   {getattr(profile, "graduation_year", None) or "—"}
Fresher:      {getattr(profile, "is_fresher", None)}
Experience:   {getattr(profile, "experience_years", None) or "—"} years
Company:      {getattr(profile, "current_company", None) or "—"}
Skills:       {getattr(profile, "skills", None) or "—"}
LinkedIn:     {getattr(profile, "linkedin_url", None) or "—"}
Portfolio:    {getattr(profile, "portfolio_url", None) or "—"}
Résumé:       {getattr(profile, "resume_original_name", None) or "—"}
""",
        reply_to=user.email,
    )

    _send(
        user.email,
        f"Application received: {job_title}",
        f"""Hello {user.first_name},

Your application for {job_title} has been received and will be read by a person.

We reply to every application, including rejections. Expect to hear from us within
about two weeks — and if you don't, chase us. That's a failure on our side.

Track it here: {config.SITE_URL}/auth/dashboard

— {config.SITE_NAME}
""",
    )
