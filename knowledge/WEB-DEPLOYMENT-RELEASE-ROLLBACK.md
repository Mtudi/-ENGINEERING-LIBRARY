# Deployment, Release Management & Rollback

**Status:** PARTIALLY VERIFIED

## Release lifecycle
1. Commit source and lockfiles.
2. CI runs quality checks, tests and build.
3. Produce an identifiable artifact/image tied to an immutable commit.
4. Deploy to preview/staging when justified.
5. Run readiness and smoke checks.
6. Promote the reviewed artifact to production.
7. Verify public availability and critical behavior.
8. Keep prior known-good release for rollback.
9. Record commit, actor, timestamp, environment and outcome.

## Environments
Development uses non-production data. Preview validates a specific change. Staging is production-like when complexity warrants it. Production has protected secrets and explicit release policy.

GitHub deployment environments can enforce approvals, branch restrictions, protection rules and environment-scoped secrets.

## Health checks
- Liveness: process is alive; restart if irrecoverably stuck.
- Readiness: instance can safely receive traffic.
- Startup: initialization has completed.

Do not make liveness depend on every external dependency if this creates restart loops during a database outage. Readiness can check required dependencies but avoid expensive deep checks on every probe.

Provider semantics differ. Railway documents its deployment health check as a pre-traffic readiness gate, not continuous monitoring after go-live. Render documents recurring health checks. Add external uptime monitoring independently.

## Rollback and database migrations
Rollback restores a known-good application artifact and compatible configuration. Database changes need special care:
- Prefer backward-compatible expand/contract migrations.
- Deploy code that tolerates old and new schema during transition.
- Avoid destructive schema changes in the same release that first depends on them.
- Code rollback cannot automatically reverse data migrations safely.
- Database restore is an explicit recovery decision, not the default code rollback.

## Release safety
Use immutable artifact identifiers; keep secrets outside artifacts; require production approval where appropriate; verify health/smoke tests; define abort/rollback triggers; retain release metadata; never deploy from untrusted pull-request code.

## Sources
- GitHub deployment environments: https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments
- Render deploy lifecycle: https://render.com/docs/deploys
- Render health checks: https://render.com/docs/health-checks
- Railway health checks: https://docs.railway.com/deployments/healthchecks
- Docker Compose production: https://docs.docker.com/compose/how-tos/production/

No deployment or rollback was performed.
