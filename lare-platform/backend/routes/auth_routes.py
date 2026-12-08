import logging
from datetime import datetime, timezone

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from sqlalchemy.orm import Session

from auth import create_access_token, get_current_user, hash_password, verify_password
from database import get_db
from email_utils import send_welcome_email
from models import AuthUser, User
from schemas import LoginIn, RegisterIn, TokenOut, UserOut

from security import rate_limit

router = APIRouter(prefix="/api/auth", tags=["Auth"])
logger = logging.getLogger(__name__)


@router.post("/register", dependencies=[Depends(rate_limit("auth_register", 5, 3600))], response_model=TokenOut, status_code=status.HTTP_201_CREATED)
def register(
    payload: RegisterIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    email = payload.email.lower()

    if db.query(User).filter(User.email == email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with that email already exists. Try signing in.",
        )

    # Insert the account; the on_auth_user_created trigger reads
    # raw_user_meta_data and creates the matching profiles row in the same
    # transaction, so the profile is never missing for an existing account.
    account = AuthUser(
        email=email,
        encrypted_password=hash_password(payload.password),
        raw_user_meta_data={
            "first_name": payload.first_name.strip(),
            "last_name": payload.last_name.strip(),
            "phone": payload.phone,
        },
    )
    db.add(account)
    db.commit()

    user = db.query(User).filter(User.id == account.id).first()
    if user is None:
        # The trigger is the only thing that creates profiles. If it did not
        # fire, the account exists with no profile and every later request would
        # 401 — better to fail loudly here than to hand back a broken token.
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Account created but profile was not initialised.",
        )

    background.add_task(send_welcome_email, user.email, user.first_name)

    return TokenOut(
        access_token=create_access_token(user.id),
        user=UserOut.model_validate(user),
    )


@router.post("/login", dependencies=[Depends(rate_limit("auth_login", 10, 600))], response_model=TokenOut)
def login(payload: LoginIn, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower()).first()

    # Same message whether the address is unknown or the password is wrong —
    # distinguishing them lets an attacker enumerate registered emails.
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated. Contact us if that's unexpected.",
        )

    user.last_login_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(user)

    return TokenOut(
        access_token=create_access_token(user.id),
        user=UserOut.model_validate(user),
    )


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return UserOut.model_validate(current_user)
