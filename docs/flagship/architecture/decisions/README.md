# Architecture decision index

Original eight-decision interpretation inspected 2026-10-14 at repository `748310a`
for [#17](https://github.com/EPraz/keelwatch/issues/17). Original ADR texts retain their
dates, alternatives and historical status wording. This index distinguishes
current applicability from what was known when each decision was written.

| Decision                                                                                       | Current applicability and history                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [0001 — Independent repository and npm workspaces](./0001-single-product-repository.md)        | Accepted/current. One product repository with apps/web and apps/api; no Nx/Turborepo or shared DTO package.                                                                                                                     |
| [0002 — Modular monolith](./0002-modular-monolith.md)                                          | Accepted/current. One NestJS application, six business modules and one PostgreSQL database; transactions remain local.                                                                                                          |
| [0003 — OIDC and application RBAC](./0003-oidc-and-application-rbac.md)                        | Accepted/current for normal login and server-owned grants. Provider deferral was resolved by 0004; 0008 explicitly adds shared-demo identity without replacing RBAC.                                                            |
| [0004 — Auth0](./0004-auth0-as-hosted-oidc-provider.md)                                        | Accepted/current. Its original provisioning deferral is historical: real synthetic Auth0 access was subsequently verified. 0008 adds demo sessions; production still rejects local development authentication.                  |
| [0005 — Hosting preparation and decision gate](./0005-hosting-options-and-decision-gate.md)    | Historical accepted preparation for an all-Render paid Blueprint. It does not describe or authorize today's hosting/spending. Owner-confirmed current topology is Vercel + existing Render API + Neon Free; no additional cost. |
| [0006 — Document storage/retention](./0006-document-storage-and-retention.md)                  | Explicitly superseded by 0007 on 2026-10-06. Storage/scanner protocols and retention deadlines describe the retired experiment, not deployment requirements.                                                                    |
| [0007 — No file attachments in the demo](./0007-disable-file-attachments-in-portfolio-demo.md) | Accepted/current. Routes, services, SDK and scanner removed; applied schema/history retained without application attachment access or cleanup. Reintroduction needs a new decision.                                             |
| [0008 — Shared public DemoAccounts](./0008-public-demo-access.md)                              | Accepted/current; both roles published and owner-accepted 2026-10-11. One-hour sessions, server permissions, shared attribution and process-local quotas coexist with Auth0.                                                    |

## Maintenance protocol recorded in #18

[0009 — Maintenance revisions and scoped row locks](./0009-maintenance-revisions-and-row-locks.md)
records the accepted implementation retrospectively from `63fe9a8`. It preserves
the expected-revision/lock/conditional-write/audit protocol; the alternative
comparison is current analysis, not a claim of original unrecorded reasoning.

## Crew protocol recorded in #19

[0010 — Crew profile lock and period release](./0010-crew-profile-lock-and-period-release.md)
records the accepted implementation retrospectively from `9a83171`. It preserves
the per-profile ReadCommitted reservation/release protocol and retained final
cancellation. It explicitly distinguishes application enforcement from SQL checks
and hypothetical exclusion-constraint or retry alternatives.

The [progress record](../../../progress.md) preserves subsequent implementation,
public acceptance and CI evidence. The [Access case](../../ACCESS_CASE.md) clarifies
the current 0003/0004/0008 identity, session and quota consequences for #20 without
adopting another identity decision. The [current architecture](../../ARCHITECTURE.md)
and [deployment runbook](../../../deployment.md) explain the effective topology
and unverified provider settings. The existing Render Blueprint is historical;
its paid plans and earlier backup expectations are not current guarantees.

The original map (#17) adopted no new decision. #18 adds ADR-0009 as a record of
implemented behavior, not a change to the protocol. #19 adds ADR-0010 on the same
retrospective basis for Crew. The in-process notification runner is described
from actual source/tests in the [data guide](../../DOMAIN_MODEL.md) and recorded
below for #21. The index does not invent original
motives or imply alternatives were historically considered when no record exists.
The [evolution analysis](../../EVOLUTION.md) records hypothetical pressures and
adoption conditions for #22; it adopts no new decision. The
[package verification](../../EVIDENCE_VERIFICATION.md) checks history/status and
source agreement across these records and cases.

## Notification protocol recorded in #21

[0011 — Local runner and atomic reconciliation](./0011-local-notification-runner-and-atomic-reconciliation.md)
records the existing process chain, active partial uniqueness and atomic
condition/run completion from `e24d316`. Its comparisons are current analysis,
not invented historical motives or adoption of distributed scheduling. The
[reconciliation case](../../RECONCILIATION_CASE.md) explains explicit retriggering
and the absence of startup recovery/exclusive worker ownership. The separate
[audit rollback case](../../AUDIT_ROLLBACK_CASE.md) elaborates ADR-0002's existing
critical-write transaction; it does not need another decision for that boundary.

## AI suggestion decision recorded after Phase 7 publication

[0012 — AI-suggested maintenance draft](./0012-ai-suggested-maintenance-draft.md)
records the owner's 2026-12-29 choice of a live, human-reviewed suggestion that
uses only included API credit. Unlike 0009–0011, it precedes implementation:
no code, key or public behavior exists yet.
