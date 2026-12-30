# Keelwatch

Maritime operations software that keeps fleet records, certificates, crew plans and
maintenance work in one place, with a clear history of who changed what.

[![Keelwatch Overview: three vessels need attention, with the reason for each one](./docs/flagship/media/product/overview.png)](https://keelwatch-chi.vercel.app/sign-in)

**[Try the live demo](https://keelwatch-chi.vercel.app/sign-in)** ·
[Watch the 90-second video](#90-second-video) ·
[Read the case study](./docs/flagship/CASE_STUDY.md)

The demo needs no password. Choose **Demo Manager** to make changes or **Demo
Auditor** to look around read-only. The data is synthetic and shared by all visitors.
The first load can take up to a minute, because the free API server sleeps
when nobody uses it.

## 90-second video

No sound; the captions are in the picture. You can also
[read the transcript](./docs/flagship/PRODUCT_WALKTHROUGH.md).

https://github.com/user-attachments/assets/63a3940d-a0bf-4625-8053-fce0e63125a9

## What it does

- **Overview** shows which vessels need attention, and why.
- **Compliance** works out each certificate status from its dates: valid, expiring
  soon, expired or missing.
- **Crew** plans assignments, prevents overlapping dates and shows missing
  qualifications.
- **Maintenance** follows each order from open to closed. If two people edit the same
  order, the second one reviews the newer version before saving.
- **Activity** records critical changes and the account that made them.

## Three engineering decisions

1. **A stale edit never overwrites a newer one.** Each save says which revision the
   person reviewed. The API locks the row, compares revisions and rejects an old one
   with `409`. The form keeps the draft and shows both versions.
   [Case](./docs/flagship/MAINTENANCE_CASE.md) ·
   [Code](./apps/api/src/maintenance/infrastructure/prisma-maintenance-editor.ts) ·
   [Tests](./apps/api/test/maintenance.postgres.integration.spec.ts)
2. **A change and its history are saved together.** Both use one PostgreSQL
   transaction. If the history cannot be written, the change is rolled back.
   [Case](./docs/flagship/AUDIT_ROLLBACK_CASE.md)
3. **The server decides what each role can do.** The interface hides what a role
   cannot use, but the API checks the account and its permissions on every protected
   request.
   [Case](./docs/flagship/ACCESS_CASE.md)

## AI-assisted maintenance orders

A Manager can describe a problem in their own words, and an AI model drafts the title,
category and priority. The person always reviews and saves; the AI never writes to the
database. If it is slow, wrong or turned off, the normal form still works.

**Status:** built and tested with a simulated provider. It is off in the public demo,
and its accuracy with a real model has not been measured yet. See the
[decision record](./docs/flagship/architecture/decisions/0012-ai-suggested-maintenance-draft.md).

## How it is built

React and TypeScript on the web; NestJS, Prisma and PostgreSQL behind a REST API.

- `apps/web`: the React application.
- `apps/api`: one NestJS application split into business modules.
- `docs`: decisions, engineering cases and progress.

Every pull request runs formatting, lint, types, unit, HTTP and PostgreSQL tests,
migration checks and production builds in
[GitHub Actions](./.github/workflows/quality.yml).

**My role:** independent full-stack developer, covering the data model, API,
interface, permissions, tests and deployment. This is an original portfolio project,
unaffiliated with any employer or client.

## Run it locally

You need Node.js 24+, npm 11+ and an empty PostgreSQL 17 database.

1. Run `npm ci` and copy `.env.example` to `.env`.
2. In `.env`, set `DATABASE_URL` and `ACCESS_STORE=prisma`.
3. Prepare the database and start both applications:

   ```text
   npm run prisma:generate
   npm run prisma:migrate:deploy
   npm run prisma:seed
   npm run dev
   ```

4. Open `http://localhost:5173` and choose Operations Manager.

The [setup guide](./docs/local-setup.md) covers demo accounts, sample data, Auth0,
quality checks and deployment.

## Go deeper

- [Engineering evidence](./docs/flagship/README.md): architecture, data rules,
  decisions, tests and known limits.
- [Maintenance conflict in detail](./docs/flagship/MAINTENANCE_VIDEO.md): a 2:24 video
  recorded in October 2026, before the current navigation.
