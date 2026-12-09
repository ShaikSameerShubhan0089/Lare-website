# Next.js frontend for Cloud Run. Build context: frontend/
#
# BACKEND_URL is needed AT BUILD TIME: next.config.ts turns it into the
# /api/* rewrite, and Next fixes rewrites when it builds. NEXT_PUBLIC_SITE_ENV
# is baked into the pages too (indexing on or off). Both come from
# cloudbuild.yaml.

FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG BACKEND_URL
ARG NEXT_PUBLIC_SITE_ENV=production
ENV BACKEND_URL=$BACKEND_URL \
    NEXT_PUBLIC_SITE_ENV=$NEXT_PUBLIC_SITE_ENV
RUN test -n "$BACKEND_URL" || (echo "BACKEND_URL build argument is required" && exit 1)
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app ./
EXPOSE 8080
# `npm start` runs the prestart build check, then `next start`.
CMD ["sh", "-c", "npm start -- -p ${PORT:-8080}"]
