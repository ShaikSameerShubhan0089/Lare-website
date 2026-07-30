#!/usr/bin/env python3
"""
Applies supabase/migrations/*.sql to a Postgres database, in order, once each.

    python tools/migrate.py                    # apply everything pending
    python tools/migrate.py --status           # show what would run
    python tools/migrate.py --dry-run          # parse and roll back
    python tools/migrate.py --database-url ... # override $DATABASE_URL

Works against Supabase, AWS RDS, or a local Postgres. psycopg2 is already a
backend dependency, so this adds nothing to install.

Why not just `psql -f` in a loop:

  * Applied migrations are recorded, so re-running is safe and cheap rather than
    depending on every file being written idempotently.
  * Each file runs in ONE transaction and rolls back as a unit. A loop leaves a
    half-applied migration behind on failure, which is the worst state to debug.
  * Checksums are stored, so editing a migration that has already run is caught
    at deploy time rather than becoming a silent drift between environments.
"""

from __future__ import annotations

import argparse
import hashlib
import os
import re
import sys
import time
from pathlib import Path

try:
    import psycopg2
    from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
except ImportError:
    sys.exit(
        "psycopg2 is not installed.\n"
        "    pip install psycopg2-binary\n"
        "(it is already in backend/requirements.txt)"
    )

MIGRATIONS_DIR = Path(__file__).resolve().parent.parent / "supabase" / "migrations"

LEDGER = """
create table if not exists public.schema_migrations (
  version      text primary key,
  name         text not null,
  checksum     text not null,
  applied_at   timestamptz not null default now(),
  execution_ms integer not null
);

comment on table public.schema_migrations is
  'Applied migrations. Managed by tools/migrate.py — do not edit by hand.';
"""


def checksum(text: str) -> str:
    # Normalise line endings first: a checkout on Windows must not read as a
    # different migration from the same file checked out on Linux.
    return hashlib.sha256(text.replace("\r\n", "\n").encode("utf-8")).hexdigest()


# Transaction control at the top level of a migration file. Matched only at the
# start of a line and outside $$-quoted bodies, so the `begin`/`end` of a
# PL/pgSQL block is not mistaken for one.
TXN_CONTROL = re.compile(
    r"^\s*(begin|commit|rollback|start\s+transaction|end)\s*(;|\s+work|\s+transaction)",
    re.IGNORECASE | re.MULTILINE,
)
DOLLAR_QUOTED = re.compile(r"\$(\w*)\$.*?\$\1\$", re.DOTALL)


def stray_transaction_control(sql: str) -> list[str]:
    """
    A migration that manages its own transaction silently defeats the runner's.

    This is not hypothetical: a generated seed file carrying `begin; ... commit;`
    committed the runner's open transaction from inside, so a --dry-run reported
    a rollback that never happened and wrote to a production database. Cheap to
    detect, expensive to discover afterwards.
    """
    return [m.group(0).strip() for m in TXN_CONTROL.finditer(DOLLAR_QUOTED.sub("", sql))]


def discover() -> list[tuple[str, str, Path, str]]:
    """Return (version, name, path, sql) for every migration, in order."""
    out = []
    for path in sorted(MIGRATIONS_DIR.glob("*.sql")):
        version, _, rest = path.stem.partition("_")
        if not version.isdigit():
            sys.exit(f"Migration filename must start with digits: {path.name}")
        out.append((version, rest or path.stem, path, path.read_text(encoding="utf-8")))

    versions = [v for v, _, _, _ in out]
    duplicates = {v for v in versions if versions.count(v) > 1}
    if duplicates:
        sys.exit(f"Duplicate migration version(s): {', '.join(sorted(duplicates))}")

    offenders = [
        (path.name, found)
        for _, _, path, sql in out
        if (found := stray_transaction_control(sql))
    ]
    if offenders:
        print("Migrations must not manage their own transactions:\n")
        for name, found in offenders:
            print(f"  {name}: {', '.join(found)}")
        print(
            "\nThe runner wraps each file in a transaction. A COMMIT inside one\n"
            "ends that transaction early, so a failure part-way through cannot be\n"
            "rolled back and --dry-run stops meaning anything. Remove them."
        )
        sys.exit(1)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--database-url", default=os.environ.get("DATABASE_URL"))
    ap.add_argument("--status", action="store_true", help="list state and exit")
    ap.add_argument(
        "--dry-run",
        action="store_true",
        help="apply then roll back — proves the SQL parses and runs, changes nothing",
    )
    ap.add_argument(
        "--allow-changed",
        action="store_true",
        help="re-apply a migration whose checksum no longer matches (use with care)",
    )
    args = ap.parse_args()

    if not args.database_url:
        sys.exit("Set DATABASE_URL or pass --database-url.")

    migrations = discover()
    if not migrations:
        sys.exit(f"No migrations found in {MIGRATIONS_DIR}")

    conn = psycopg2.connect(args.database_url)
    conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)

    with conn.cursor() as cur:
        cur.execute(LEDGER)
        cur.execute("select version, checksum from public.schema_migrations")
        applied = dict(cur.fetchall())

    # ── Drift check ─────────────────────────────────────────────────────────
    drifted = [
        (v, n)
        for v, n, _, sql in migrations
        if v in applied and applied[v] != checksum(sql)
    ]
    if drifted and not args.allow_changed:
        print("These migrations have been edited since they were applied:\n")
        for v, n in drifted:
            print(f"  {v}_{n}")
        print(
            "\nEditing an applied migration means this database and a freshly\n"
            "built one no longer agree. Write a new migration instead, or pass\n"
            "--allow-changed if you are certain."
        )
        return 1

    pending = [m for m in migrations if m[0] not in applied]

    # With --allow-changed, a drifted migration is re-applied rather than merely
    # tolerated — otherwise the ledger keeps a checksum that matches nothing on
    # disk, which is the drift it exists to catch. Safe here because every
    # migration in this set is written to be re-runnable; that is a property of
    # this repository, not of migrations generally.
    if drifted and args.allow_changed:
        redo = {v for v, _ in drifted}
        pending = [m for m in migrations if m[0] in redo or m[0] not in applied]
        pending.sort(key=lambda m: m[0])
        print(f"Re-applying {len(redo)} changed migration(s): {', '.join(sorted(redo))}\n")

    if args.status:
        print(f"{len(applied)} applied, {len(pending)} pending\n")
        for version, name, _, sql in migrations:
            if version in applied:
                mark = "ok  " if applied[version] == checksum(sql) else "EDIT"
            else:
                mark = "    "
            state = "applied" if version in applied else "pending"
            print(f"  [{mark}] {version}_{name:<28} {state}")
        return 0

    if not pending:
        print(f"Up to date — {len(applied)} migrations applied, nothing pending.")
        return 0

    print(f"Applying {len(pending)} migration(s) to {redact(args.database_url)}\n")

    conn.set_isolation_level(psycopg2.extensions.ISOLATION_LEVEL_READ_COMMITTED)

    for version, name, path, sql in pending:
        started = time.monotonic()
        try:
            with conn.cursor() as cur:
                cur.execute(sql)
                elapsed = int((time.monotonic() - started) * 1000)
                cur.execute(
                    """
                    insert into public.schema_migrations
                        (version, name, checksum, execution_ms)
                    values (%s, %s, %s, %s)
                    on conflict (version) do update set
                        checksum     = excluded.checksum,
                        applied_at   = now(),
                        execution_ms = excluded.execution_ms
                    """,
                    (version, name, checksum(sql), elapsed),
                )
            # A dry run holds ONE transaction open across every migration and
            # rolls back at the end. Rolling back after each would undo 0001's
            # enums before 0002 needed them, and report failures that only exist
            # because of the dry run itself.
            if not args.dry_run:
                conn.commit()
        except Exception as exc:  # noqa: BLE001 — report and stop, whatever it is
            conn.rollback()
            print(f"  {version}_{name}  FAILED\n")
            print(f"    {exc}")
            print(f"\n  in {path}")
            print("\n  Rolled back. Nothing from this migration was applied.")
            return 1

        print(f"  {version}_{name:<30} {elapsed:>6} ms")

    if args.dry_run:
        conn.rollback()
    conn.close()

    if args.dry_run:
        print(f"\nDry run — {len(pending)} migration(s) applied and rolled back.")
    else:
        print(f"\nApplied {len(pending)} migration(s).")
    return 0


def redact(url: str) -> str:
    """Strip the password so this can be printed into a deploy log."""
    if "@" not in url:
        return url
    head, _, tail = url.rpartition("@")
    if ":" in head:
        scheme_user, _, _ = head.rpartition(":")
        return f"{scheme_user}:****@{tail}"
    return f"{head}@{tail}"


if __name__ == "__main__":
    raise SystemExit(main())
