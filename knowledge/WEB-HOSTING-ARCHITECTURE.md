# Hosting Architecture & Provider Selection

**Status:** PARTIALLY VERIFIED

## Start with workload shape
1. Static output (HTML/CSS/JS/assets): static hosting + CDN.
2. Server-rendered or long-running app: managed web service or container platform.
3. API: web service with explicit runtime, health endpoint and secrets.
4. Stateful data: managed database or durable storage, not ephemeral app filesystem.
5. Large media/3D assets: object/static storage + CDN with versioned URLs and cache policy.

## Platform categories
- Static hosting: serves built files with low operational overhead.
- Managed application platform: manages routing and deployment lifecycle.
- Container platform: runs OCI images and offers runtime control.
- Virtual machine: maximum control; operator owns patching, firewall, backups and monitoring.
- Kubernetes: useful for complex orchestration/platform teams, usually excessive for a small portfolio or single API.

## Compare actual provider behavior
Runtime, build model, region, cold starts, quotas, egress, storage, health checks, rollback, TLS, custom domains, secrets, private networking, observability, backup support, data export and exit path. Verify current plans and limits before selection.

## Provider-specific caveats
Render documents ephemeral default filesystems and persistent disk constraints; disk-backed services have different scaling and deployment behavior. Railway documents health checks as a pre-traffic readiness gate, not continuous monitoring after go-live. These behaviors are platform-specific and may change.

## Decision rule
Choose the least complex architecture that meets the workload. Static sites do not need containers or databases. Stateful APIs need durable data and recovery. 3D websites often need asset optimization and caching more than a powerful backend.

## Sources
- Render deploys: https://render.com/docs/deploys
- Render disks: https://render.com/docs/disks
- Render FAQ: https://render.com/docs/faq
- Railway health checks: https://docs.railway.com/deployments/healthchecks
- GitHub deployment environments: https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments

No provider account or deployment was changed.
