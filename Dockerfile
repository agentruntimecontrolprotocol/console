# syntax=docker/dockerfile:1

# Dev-oriented image: runs the Nuxt dev server with HMR.
# docker-compose bind-mounts the source over /app for live reloads, while the
# node_modules volume keeps the container's installed deps.
FROM node:22-slim

# pnpm via corepack (version pinned by package.json "packageManager").
RUN corepack enable

WORKDIR /app

# Install deps first for better layer caching. The "postinstall: nuxt prepare"
# hook needs the project files, so copy everything before installing.
COPY . .
RUN pnpm install

ENV HOST=0.0.0.0 \
    PORT=3000 \
    NUXT_TELEMETRY_DISABLED=1

EXPOSE 3000

CMD ["pnpm", "dev"]
