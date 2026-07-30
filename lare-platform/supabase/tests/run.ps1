<#
    Applies every migration to a throwaway Postgres container and runs the
    verification suite against the result.

        powershell -File supabase/tests/run.ps1

    This exercises the real deployment path: migration 0000 creates the auth
    schema and roles, and tools/migrate.py is the same runner used against RDS.
    Nothing test-only is injected, so a pass here means the set applies to a
    plain Postgres — which is what AWS RDS gives you.

    Requires Docker and psycopg2 (pip install psycopg2-binary).
#>

# Deliberately NOT "Stop": psql and docker write progress to stderr, and Windows
# PowerShell turns any native-command stderr into a terminating
# NativeCommandError under Stop. Exit codes are checked explicitly instead.
$ErrorActionPreference = "Continue"

$here      = Split-Path -Parent $MyInvocation.MyCommand.Path
$supabase  = Split-Path -Parent $here
$root      = Split-Path -Parent $supabase
$container = "lare-pgtest"
$image     = "postgres:17-alpine"
$port      = 55432

# ── Container ───────────────────────────────────────────────────────────────
$running = docker ps -q -f "name=^$container$"
if (-not $running) {
    docker rm -f $container 2>$null | Out-Null
    Write-Host "Starting $image on port $port ..."
    docker run -d --name $container -p "${port}:5432" `
        -e POSTGRES_PASSWORD=test -e POSTGRES_DB=lare $image | Out-Null
    # Probe TCP, not the Unix socket. During initdb the image runs a temporary
    # server that listens on the socket only, so a socket-based pg_isready
    # reports ready, then the server shuts down to restart with TCP bound — and
    # anything that connected in that window dies mid-statement.
    $ready = $false
    for ($i = 0; $i -lt 90; $i++) {
        docker exec $container pg_isready -h 127.0.0.1 -p 5432 -U postgres -d lare 2>$null | Out-Null
        if ($LASTEXITCODE -eq 0) { $ready = $true; break }
        Start-Sleep -Seconds 1
    }
    if (-not $ready) { Write-Host "Postgres never became ready"; exit 1 }
}

# ── Clean slate ─────────────────────────────────────────────────────────────
docker exec $container psql -U postgres -q `
    -c "drop database if exists lare;" -c "create database lare;" postgres | Out-Null

# Roles live outside the database, so dropping it does not remove them.
foreach ($r in @("anon", "authenticated", "service_role")) {
    docker exec $container psql -U postgres -q -c "drop role if exists $r;" postgres | Out-Null
}

$env:DATABASE_URL = "postgresql://postgres:test@localhost:$port/lare"

# ── Apply, via the same runner used in production ───────────────────────────
Write-Host ""
python "$root\tools\migrate.py"
if ($LASTEXITCODE -ne 0) { Write-Host "`nMIGRATION FAILED"; exit 1 }

# Re-running must be a no-op. If it is not, a migration is not idempotent and
# the ledger is not doing its job.
Write-Host ""
$second = python "$root\tools\migrate.py"
if ($LASTEXITCODE -ne 0) { Write-Host "`nSECOND RUN FAILED"; exit 1 }
if ($second -notmatch "Up to date") {
    Write-Host "Second run was not a no-op:"; $second; exit 1
}
Write-Host "  re-run is a no-op                            OK"

# ── Verify ──────────────────────────────────────────────────────────────────
Write-Host ""
docker exec $container rm -rf /tmp/tests
docker cp "$here" "${container}:/tmp/tests" | Out-Null
docker exec $container psql -U postgres -d lare -v ON_ERROR_STOP=1 -f /tmp/tests/01_verify.sql
if ($LASTEXITCODE -ne 0) { Write-Host "`nVERIFICATION FAILED"; exit 1 }

Write-Host "`nAll migrations applied and verified. Container '$container' left running."
Write-Host "Tear down with: docker rm -f $container"
