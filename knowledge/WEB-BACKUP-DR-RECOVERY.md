# Backup, Disaster Recovery & Restore Testing

**Status:** PARTIALLY VERIFIED

## Recovery objectives
- RPO (Recovery Point Objective): maximum acceptable data loss, expressed as time.
- RTO (Recovery Time Objective): maximum acceptable time to restore service.

These objectives determine backup frequency, replication, cost and recovery complexity.

## What to protect
Database records; user uploads/object storage; persistent volumes; configuration; encryption keys and recovery credentials stored securely; DNS/domain access; source/artifact references required to recreate service. Git source code is not a backup of the database or user uploads.

## Backup principles
- Keep multiple recovery points.
- Keep an independent copy outside the primary host/account/failure domain.
- Encrypt backups and restrict access.
- Monitor backup completion and age.
- Define retention and deletion.
- Document restore steps and dependencies.
- Test restores in an isolated environment.
- Record actual recovery time and compare with RTO.

The 3-2-1 rule is a useful baseline, not a substitute for threat-specific design.

## PostgreSQL approaches
1. Logical backup (pg_dump): portable logical export and useful for migration/selected restores; not a physical/WAL archive.
2. Physical base backup: copies database cluster files using supported procedures.
3. Continuous WAL archiving + base backup: supports point-in-time recovery (PITR), but requires a continuous, correctly retained WAL chain and tested restore.

Small projects may start with managed-provider backups plus periodic logical exports to independent storage. Higher recovery requirements may need PITR or managed recovery features. Verify provider retention, restore restrictions and costs.

## Restore drill
1. Select a recent backup and record timestamp.
2. Provision an isolated compatible service/database.
3. Restore data and required files.
4. Validate schema, records, permissions, file references and application behavior.
5. Measure recovery time.
6. Record missing data/configuration and update runbook.

A successful backup command does not prove recovery. Practitioner reports describe incomplete backup coverage and difficult restores; treat them as cautionary anecdotes, not statistical evidence.

## Sources
- PostgreSQL backup and restore: https://www.postgresql.org/docs/18/backup.html
- PostgreSQL PITR: https://www.postgresql.org/docs/18/continuous-archiving.html
- Railway volume backups: https://docs.railway.com/volumes/backups
- Render persistent disks: https://render.com/docs/disks
- Reddit restore drill: https://www.reddit.com/r/selfhosted/comments/1rz89tt/good_backup_does_not_mean_good_recovery/
- Reddit Docker volume coverage: https://www.reddit.com/r/selfhosted/comments/1tekmq8/how_do_you_verify_that_your_docker_volumes_are/

No backup was created, downloaded or restored.
