# syntax=docker/dockerfile:1
# Built by .github/workflows/deploy.yml and pulled by Coolify, so the VPS never runs `next build`.
# Needs `output: 'standalone'` in next.config.ts.

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN corepack enable

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# The build renders pages from the CMS, so it needs the production env. It is mounted as a
# BuildKit secret so it never ends up in an image layer; the rm makes sure Next didn't copy it either
RUN --mount=type=secret,id=env,target=/app/.env \
  pnpm build && rm -f .next/standalone/.env

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
  NEXT_TELEMETRY_DISABLED=1 \
  PORT=3000 \
  HOSTNAME=0.0.0.0

# ffmpeg converts video uploads to MP4 (src/hooks/transcodeVideo.ts)
RUN apk add --no-cache ffmpeg \
  && addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
