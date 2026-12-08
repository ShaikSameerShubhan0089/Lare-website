"""
Abuse protection for the public form endpoints. No external dependency.

Rate limiting — a sliding window per (endpoint, client IP), held in memory.
Behind the load balancer the client IP is the LAST X-Forwarded-For entry —
the one the load balancer appends. Earlier entries are supplied by the client
and could be forged to dodge the limit. (Assumes exactly one proxy hop, as on
Elastic Beanstalk with an ALB; set TRUSTED_PROXY_HOPS if that changes.)
Each backend instance counts separately, which is fine as a brake on bursts;
it is not a substitute for a WAF rule if abuse becomes sustained.

Honeypot — form schemas inherit `FormIn`, which adds a `fax_number` field that
the website renders off-screen and hidden from assistive technology. People
never fill it; naive bots do. A filled honeypot gets the normal success reply
(so the bot learns nothing) but nothing is stored or emailed.
"""

from __future__ import annotations

import os
import threading
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request

_hits: dict[tuple[str, str], deque[float]] = defaultdict(deque)
_lock = threading.Lock()


_HOPS = max(1, int(os.environ.get("TRUSTED_PROXY_HOPS", "1") or 1))


def client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        parts = [p.strip() for p in forwarded.split(",") if p.strip()]
        if parts:
            return parts[-min(_HOPS, len(parts))]
    return request.client.host if request.client else "unknown"


def rate_limit(name: str, max_requests: int, window_seconds: int):
    """FastAPI dependency: at most `max_requests` per `window_seconds` per IP."""

    def dependency(request: Request) -> None:
        key = (name, client_ip(request))
        now = time.monotonic()
        with _lock:
            q = _hits[key]
            while q and now - q[0] > window_seconds:
                q.popleft()
            if len(q) >= max_requests:
                retry = int(window_seconds - (now - q[0])) + 1
                raise HTTPException(
                    status_code=429,
                    detail="Too many requests from your connection. Please wait a few minutes and try again.",
                    headers={"Retry-After": str(retry)},
                )
            q.append(now)

    return dependency
