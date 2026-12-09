# FastAPI backend for Cloud Run. Build context: backend/
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

# .dockerignore keeps .env, venv, the local SQLite file and uploads out of the image.
COPY . .

# Cloud Run sets PORT (8080). All configuration comes from environment
# variables and Secret Manager at deploy time; nothing secret is in the image.
CMD exec uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}
