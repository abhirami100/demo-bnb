FROM node:24-alpine AS base
WORKDIR /app

# sharp needs these to build/run its native binding on alpine (musl, not glibc)
RUN apk add --no-cache libc6-compat

# Copy package files first (for caching)
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# ---- Build Stage ----
FROM node:24-alpine AS builder
WORKDIR /app

ARG ELASTIC_EMAIL_SMTP_USER
ARG ELASTIC_EMAIL_SMTP_PASSWORD
ARG MAIL_FROM
ARG MAIL_TO_CONTACT

ENV ELASTIC_EMAIL_SMTP_USER=${ELASTIC_EMAIL_SMTP_USER}
ENV ELASTIC_EMAIL_SMTP_PASSWORD=${ELASTIC_EMAIL_SMTP_PASSWORD}
ENV MAIL_FROM=${MAIL_FROM}
ENV MAIL_TO_CONTACT=${MAIL_TO_CONTACT}
ENV NEXT_TELEMETRY_DISABLED=1

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./

# Copy application source code
COPY . .

# Build Next.js in standalone mode
RUN npm run build

# Remove unnecessary cache files
RUN rm -rf node_modules/.cache .next/cache

# ---- Production Stage ----
FROM node:24-alpine AS runner
WORKDIR /app

# Copy standalone Next.js build
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Set environment
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Expose port
EXPOSE 3000

# Start Next.js app
CMD HOSTNAME='0.0.0.0' node server.js
