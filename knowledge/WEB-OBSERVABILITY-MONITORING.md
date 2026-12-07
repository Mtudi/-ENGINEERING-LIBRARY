# Observability, Monitoring & Alerting

**Status:** PARTIALLY VERIFIED

## Core telemetry
- Metrics: numeric measurements over time (request rate, errors, latency, CPU, memory, queue depth).
- Logs: timestamped event records, ideally structured and correlated with request IDs.
- Traces: path and timing of an individual request across components.

OpenTelemetry provides vendor-neutral instrumentation and collection/export. It is not itself a storage or visualization backend.

## Monitoring layers
1. External uptime probe: public DNS/HTTP/TLS reachability from outside the host.
2. Platform health: instance status, restarts, CPU/memory and deployment state.
3. Application health: readiness, liveness, error rate, latency and dependency health.
4. Synthetic checks: safe tests of important user-facing workflows.
5. Alerting: notify an owner with actionable context.

A health endpoint returning 200 does not prove login, payment, database writes or a complete journey work.

## Starter monitoring
Static portfolio: uptime + domain/TLS checks may be sufficient. API/data service: add structured logs, latency/error visibility, database health, backup alerts and resource monitoring. Avoid a full Prometheus/Grafana/Loki stack for a tiny static site without an operational need.

## Tool roles
- OpenTelemetry: vendor-neutral instrumentation and collector pipelines.
- Prometheus: metrics collection/query model.
- Grafana: dashboards and alert visualization.
- Loki: log aggregation, often paired with Grafana.
- Uptime Kuma: self-hosted uptime/status monitoring; protect, back up and monitor the monitor itself.

## Alert quality and cost
Alert on actionable symptoms, not every noisy event. Include service, environment, severity, time, affected signal, recent deploy and runbook. Exclude secrets and personal data. Define retention and access controls. Self-hosted observability consumes CPU, RAM, disk and maintenance time; high-cardinality labels and long retention raise cost.

Start with platform logs/metrics and external uptime; add OTel and a dedicated backend when multi-service diagnosis requires it.

## Sources
- OpenTelemetry overview: https://opentelemetry.io/docs/what-is-opentelemetry/
- Signals: https://opentelemetry.io/docs/concepts/signals/
- Collector architecture: https://opentelemetry.io/docs/collector/architecture/
- Grafana Prometheus: https://grafana.com/docs/grafana/latest/datasources/prometheus/
- Grafana Loki: https://grafana.com/docs/loki/latest/
- Uptime Kuma status page: https://github.com/louislam/uptime-kuma/wiki/Status-Page

No monitoring stack or alert route was configured.
