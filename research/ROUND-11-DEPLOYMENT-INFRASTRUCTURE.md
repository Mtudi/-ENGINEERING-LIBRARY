# Round 11 — Deployment & Infrastructure

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07

## Objective
A reusable decision framework for moving MATUDI projects from source code to reliable live services, with proportionate security, observability and recovery.

## Architecture by project type

| Project | Starting architecture | Avoid initially |
|---|---|---|
| Static portfolio / landing page | Static hosting + CDN + HTTPS + external uptime check | Docker, database, Kubernetes |
| Frontend app | Static hosting for static output; managed service if runtime needed | Server solely to serve static files |
| API/backend | Managed web service or container + managed database | Durable data in ephemeral app filesystem |
| Full-stack product | Frontend + API + database/object storage | Coupling all tiers into one process |
| 3D experience | Static hosting + CDN for versioned GLB/KTX2/media assets | Uncached large assets and eager loading |
| Self-hosted service | VM + Docker Compose for small controlled deployments | Kubernetes before operational need |

## Hosting decision criteria
Evaluate runtime compatibility, region/latency, persistent storage, deployment/rollback, health-check semantics, logs/metrics/alerts, quotas, bandwidth/egress, cold starts, storage costs, security controls, data export and provider lock-in. Verify current pricing and free-tier limits at implementation time; do not assume they are permanent.

## Docker decision
Docker helps when reproducible runtime packaging, native dependencies, multiple local services or portability materially matter. It is not required for static sites or simple platform-native deployments. Use multi-stage builds, maintained base images, non-root execution where possible, secure secret handling and stateless containers.

## CDN, DNS and TLS
Use CDN caching for public static/versioned assets. Be conservative with HTML, APIs, cookies and personalized content. Keep TLS enabled between visitor and edge and between edge and origin. DNS, proxy status, TLS and cache rules are distinct controls.

## Deployment lifecycle
1. Commit source and lockfiles.
2. CI validates, tests and builds.
3. Produce an identifiable artifact tied to a commit.
4. Deploy to preview/staging where justified.
5. Run readiness and smoke tests.
6. Promote with environment controls.
7. Verify external availability and key behavior.
8. Keep a known-good release for rollback.
9. Record commit, actor, time and outcome.

A successful build is not a successful deployment. A successful health check is not a complete user journey test.

## Monitoring and recovery
Separate readiness, liveness, external uptime, metrics, logs and traces. Define RPO (maximum tolerable data loss) and RTO (maximum tolerable recovery time). Back up database, user files, configuration and recovery keys as appropriate. Store independent copies and perform restore drills.

For PostgreSQL, logical dumps are portable exports; physical base backups plus WAL archiving support PITR but require a continuous WAL chain and tested recovery procedure. pg_dump is not a physical/WAL backup.

## MATUDI defaults
- Static sites: static hosting + CDN + HTTPS; no Docker unless justified.
- Small APIs: managed runtime + managed database; Docker only when useful.
- Multi-service apps: separate frontend/API/data boundaries; Compose for local development and sometimes a single-host deployment.
- 3D: optimized versioned assets, caching, lazy loading and real mobile profiling.
- Data-bearing apps: backup schedule, offsite copy and tested restore.
- Production services: health/readiness, structured logs, external uptime, rollback and secret hygiene.

## Evidence and limitations
**PARTIALLY VERIFIED:** researched against official Docker, Cloudflare, GitHub, Render, Railway, PostgreSQL, OpenTelemetry and Grafana documentation. Reddit sources are practitioner anecdotes, not benchmarks. No hosting account changed, app deployed, container built, DNS/TLS changed, monitoring configured or backup restored. Provider prices/quotas/features can change.

## Primary sources
- Docker build best practices: https://docs.docker.com/build/building/best-practices/
- Docker multi-stage builds: https://docs.docker.com/build/building/multi-stage/
- Docker build secrets: https://docs.docker.com/build/building/secrets/
- Docker Compose production: https://docs.docker.com/compose/how-tos/production/
- Cloudflare cache: https://developers.cloudflare.com/cache/get-started/
- Cloudflare Cache Rules: https://developers.cloudflare.com/cache/how-to/cache-rules/
- Cloudflare SSL/TLS: https://developers.cloudflare.com/ssl/
- Cloudflare proxy status: https://developers.cloudflare.com/dns/proxy-status/
- GitHub deployment environments: https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments
- Render deploys: https://render.com/docs/deploys
- Render health checks: https://render.com/docs/health-checks
- Railway health checks: https://docs.railway.com/deployments/healthchecks
- Railway backups: https://docs.railway.com/volumes/backups
- OpenTelemetry: https://opentelemetry.io/docs/what-is-opentelemetry/
- Grafana Prometheus: https://grafana.com/docs/grafana/latest/datasources/prometheus/
- PostgreSQL backup: https://www.postgresql.org/docs/18/backup.html
- PostgreSQL PITR: https://www.postgresql.org/docs/18/continuous-archiving.html

## Community discussions (anecdotal)
- Restore testing: https://www.reddit.com/r/selfhosted/comments/1rz89tt/good_backup_does_not_mean_good_recovery/
- Docker volume backup coverage: https://www.reddit.com/r/selfhosted/comments/1tekmq8/how_do_you_verify_that_your_docker_volumes_are/
- Compose backup practices: https://www.reddit.com/r/selfhosted/comments/1hwqfm9/
Practitioner lesson: test restores, not just backup commands, and track exactly which volumes/data paths are covered.
