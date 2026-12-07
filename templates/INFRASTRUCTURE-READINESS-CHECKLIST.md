# Infrastructure Readiness Checklist

Complete per project. A checked item requires evidence, not assumption.

## Architecture
- [ ] Workload type identified (static, frontend, API, full-stack, 3D, worker).
- [ ] Hosting model justified; unnecessary infrastructure excluded.
- [ ] Region/latency considered.
- [ ] Provider quotas, free-tier limits and costs verified.
- [ ] Data and asset storage boundaries documented.
- [ ] Exit/migration path considered.

## Runtime and containers
- [ ] Docker necessity explicitly decided.
- [ ] Runtime version and build reproducibility recorded.
- [ ] If containerized: multi-stage build, non-root user and .dockerignore reviewed.
- [ ] Base image update policy defined.
- [ ] Secrets are not baked into image layers.
- [ ] Persistent data is outside ephemeral container filesystem.

## Network, DNS and TLS
- [ ] DNS records and proxy status reviewed.
- [ ] HTTPS works at edge and origin.
- [ ] TLS mode and certificate renewal ownership documented.
- [ ] Cache rules distinguish immutable assets from HTML/API/private responses.
- [ ] Origin exposure and security headers reviewed.

## Deployment and release
- [ ] CI passes for exact release commit.
- [ ] Artifact/image is identifiable and immutable.
- [ ] Environment separation and secret scopes configured.
- [ ] Readiness/liveness semantics are appropriate.
- [ ] Smoke test after deployment is defined.
- [ ] Rollback procedure and trigger are documented.
- [ ] Database migrations are backward-compatible or recovery is planned.

## Monitoring and operations
- [ ] External uptime check configured.
- [ ] Logs are accessible and protected.
- [ ] Error rate and latency can be assessed.
- [ ] Resource/disk/database alerts configured where relevant.
- [ ] TLS/domain expiry alerts configured.
- [ ] Alert recipient and incident owner identified.
- [ ] Log retention and personal-data exposure reviewed.

## Backup and recovery
- [ ] RPO and RTO defined.
- [ ] Database and file/object storage backup coverage verified.
- [ ] Independent/offsite copy exists where required.
- [ ] Encryption keys and recovery credentials protected.
- [ ] Backup age/failure alerts configured.
- [ ] Restore drill completed and timed.
- [ ] Restore runbook updated after infrastructure changes.

## Evidence record
- Project/repository:
- Environment:
- Provider/region:
- Release commit/artifact:
- Health endpoint:
- Uptime monitor:
- Backup location and last successful restore:
- RPO / RTO:
- Rollback reference:
- Open risks:
- Reviewer/date:

A green deployment status alone is not a production-readiness verdict. Review security, data recovery, observability, accessibility, performance and actual project risks.
