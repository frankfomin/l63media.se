# Split the dev and live databases, and adopt migrations

Status: needs-triage

## Problem

Dev and the live site share one Neon database (`ep-old-firefly…`, Postgres 18), the only `DATABASE_URL` in `.env`. The schema has only ever changed through Payload's dev "push": there is no `src/migrations/` folder, and the Dockerfile never runs `payload migrate`.

So:

- Any content edited while testing in dev is edited on the live site.
- Removing or renaming a field in the config drops live data the next time the dev server syncs. The only safeguard is a y/N prompt in the dev-server terminal.
- Scripts run with `payload run` also push the schema, because they start Payload in development mode.

## Proposal

1. Give dev its own database: a Neon branch of production, refreshed when needed.
2. Turn push off for anything that points at the live database, and create a baseline migration from the current schema (`payload migrate:create`).
3. Run `payload migrate` on deploy, either in the Dockerfile or as a release step, before the new server starts.
4. From then on, every schema change ships as a migration that is reviewed in the diff.

## Notes

- `pg_dump` must be version 18 to match Neon: use `/opt/homebrew/opt/libpq/bin/pg_dump`, since the Homebrew `postgresql@17` one refuses. Use the direct host (without `-pooler`).
- Backup taken before the gallery migration: `~/backups/l63media/2026-10-29-0040.dump`.

## Comments
