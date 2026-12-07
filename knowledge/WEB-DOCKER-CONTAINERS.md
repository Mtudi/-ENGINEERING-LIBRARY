# Docker & Container Deployment

**Status:** PARTIALLY VERIFIED

## When Docker is justified
Use containers for reproducible runtime packaging, native dependencies, multiple local services or portability. Skip Docker for static output and platform-native deployments where it adds no value.

## Image design
- Prefer multi-stage builds; keep compilers/dev dependencies out of runtime images.
- Use maintained base images and review security updates.
- Pin base image versions; use digests where reproducibility warrants it.
- Use .dockerignore to exclude Git metadata, local dependencies, secrets and unrelated files.
- Run as a non-root user where possible.
- Keep containers stateless; durable data belongs in managed databases or explicit volumes.
- Never bake credentials into image layers, build arguments or build-time environment variables.

## Illustrative multi-stage Node frontend
Adapt paths and runtime to the actual project.

    FROM node:22-alpine AS build
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci
    COPY . .
    RUN npm run build

    FROM nginx:alpine AS runtime
    COPY --from=build /app/dist /usr/share/nginx/html
    EXPOSE 80

This is a teaching example, not a production-ready drop-in. Review image pinning, runtime configuration, non-root support, security updates and SPA fallback behavior.

## Secrets
Docker BuildKit secret or SSH mounts are appropriate when build-time access is required. Docker warns that build arguments and environment variables are inappropriate for build secrets because they can persist in the final image. Inject runtime secrets through the deployment environment or secret manager.

## Docker Compose
Useful for local development and small multi-container systems. Production requires deliberate configuration:
- Separate production overrides where appropriate.
- Remove source-code bind mounts.
- Set restart policies, health checks, resource limits and log rotation.
- Use named volumes only for persistent data.
- Keep secrets out of committed compose files.
- Plan upgrades and schema compatibility.

Compose on one host is not high availability. A single host, disk or region can still fail.

## Common mistakes
Mutable latest tags without controlled updates; root execution unnecessarily; user uploads in container layers; secrets copied into images; assuming restart policy repairs corrupted state; forgotten volume backups; overengineering a static site.

## Sources
- Docker build best practices: https://docs.docker.com/build/building/best-practices/
- Multi-stage builds: https://docs.docker.com/build/building/multi-stage/
- Build secrets: https://docs.docker.com/build/building/secrets/
- Compose production: https://docs.docker.com/compose/how-tos/production/

No image was built or scanned.
