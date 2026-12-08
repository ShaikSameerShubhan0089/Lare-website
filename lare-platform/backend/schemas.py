"""Pydantic request/response models."""

from datetime import datetime
from uuid import UUID
from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

import config


class FormIn(BaseModel):
    """Base for public form payloads: adds the honeypot (see security.py)."""

    fax_number: Optional[str] = Field(default=None, max_length=200)

    @property
    def is_spam(self) -> bool:
        return bool(self.fax_number and self.fax_number.strip())

    def model_dump(self, **kwargs):  # type: ignore[override]
        # The honeypot never reaches a database row.
        exclude = kwargs.get("exclude") or set()
        kwargs["exclude"] = set(exclude) | {"fax_number"}
        return super().model_dump(**kwargs)


class Ok(BaseModel):
    success: bool = True
    message: str
    # uuid since the schema moved to uuid primary keys.
    id: Optional[UUID] = None


# ── Contact ──────────────────────────────────────────────────────────────────


class ContactIn(FormIn):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=50)
    company: Optional[str] = Field(default=None, max_length=255)
    subject: str = Field(min_length=1, max_length=255)
    message: str = Field(min_length=10, max_length=5000)


# ── Newsletter ───────────────────────────────────────────────────────────────


class NewsletterIn(FormIn):
    email: EmailStr


# ── Leads ────────────────────────────────────────────────────────────────────

LeadIntent = Literal["demo", "callback", "proposal", "meeting", "brochure"]


class LeadIn(FormIn):
    intent: LeadIntent
    context: Optional[str] = Field(default=None, max_length=255)
    name: str = Field(min_length=1, max_length=200)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=50)
    organisation: Optional[str] = Field(default=None, max_length=255)
    audience: Optional[str] = Field(default=None, max_length=100)
    message: Optional[str] = Field(default=None, max_length=5000)


# ── Downloads ────────────────────────────────────────────────────────────────


class DownloadIn(FormIn):
    document_id: str = Field(min_length=1, max_length=100)
    email: EmailStr
    name: Optional[str] = Field(default=None, max_length=200)
    organisation: Optional[str] = Field(default=None, max_length=255)


# ── Events ───────────────────────────────────────────────────────────────────


class EventRegistrationIn(FormIn):
    event_slug: str = Field(min_length=1, max_length=150)
    name: str = Field(min_length=1, max_length=200)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=50)
    organisation: str = Field(min_length=1, max_length=255)
    role: str = Field(min_length=1, max_length=100)
    notes: Optional[str] = Field(default=None, max_length=2000)


# ── Partners ─────────────────────────────────────────────────────────────────


class PartnerApplicationIn(FormIn):
    partner_type: str = Field(min_length=1, max_length=80)
    organisation: str = Field(min_length=1, max_length=255)
    contact_name: str = Field(min_length=1, max_length=200)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=50)
    website: Optional[str] = Field(default=None, max_length=500)
    proposal: str = Field(min_length=20, max_length=5000)


# ── Onboarding ───────────────────────────────────────────────────────────────


class OnboardingIn(FormIn):
    kind: Literal["college", "company", "student"]
    organisation: Optional[str] = Field(default=None, max_length=255)
    contact_name: str = Field(min_length=1, max_length=200)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=50)
    scale: Optional[str] = Field(default=None, max_length=100)
    # text[] in the database. Accepts a list or a comma-separated string, so an
    # existing caller sending "lare-lms,lare-drive" keeps working.
    products: list[str] = Field(default_factory=list)
    notes: Optional[str] = Field(default=None, max_length=5000)

    @field_validator("products", mode="before")
    @classmethod
    def split_products(cls, v):
        if v is None:
            return []
        if isinstance(v, str):
            return [item.strip() for item in v.split(",") if item.strip()]
        return v


# ── Auth ─────────────────────────────────────────────────────────────────────


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    email: EmailStr
    # Nullable in the database: an account can exist before a name is known.
    first_name: Optional[str]
    last_name: Optional[str]
    phone: Optional[str]
    created_at: datetime


class RegisterIn(BaseModel):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=30)
    password: str

    @field_validator("password")
    @classmethod
    def check_password(cls, v: str) -> str:
        if len(v) < config.MIN_PASSWORD_LENGTH:
            raise ValueError(
                f"Password must be at least {config.MIN_PASSWORD_LENGTH} characters."
            )
        return v


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ── Jobs ─────────────────────────────────────────────────────────────────────


class JobPostingOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    slug: str
    title: str
    department: Optional[str]
    location: Optional[str]
    employment_type: Optional[str]
    experience: Optional[str]
    summary: Optional[str]
    description: Optional[str]
    # text[] in the database, so a list rather than a blob of text.
    responsibilities: list[str] = []
    requirements: list[str] = []
    nice_to_have: list[str] = []
    created_at: datetime


class ApplicationOut(BaseModel):
    id: UUID
    status: str
    applied_at: datetime
    job_title: str
    cover_letter: Optional[str]


# ── Assistant ────────────────────────────────────────────────────────────────


class AssistantIn(BaseModel):
    message: str = Field(min_length=1, max_length=2000)


class AssistantLink(BaseModel):
    label: str
    href: str


class AssistantOut(BaseModel):
    reply: str
    links: list[AssistantLink] = []
