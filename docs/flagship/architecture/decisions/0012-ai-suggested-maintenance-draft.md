# ADR-0012: AI-suggested maintenance draft within included API credit

- Status: accepted direction (owner chose option A on 2026-12-29). The server endpoint
  and the form exist and are disabled by default. They have been tested only with a
  simulated provider; accuracy measurement and live use are pending.
- Date: 2026-12-29
- Amends the no-added-cost rule in the
  [portfolio strategy](../../../portfolio-strategy.md) and the first-release AI
  exclusion in the [product brief](../../PRODUCT_BRIEF.md), only for this feature.

## Context

A user who notices a problem must translate it into a maintenance title, category
and priority. An AI model can suggest those values from the user's own words. For
an evaluator, this shows how Keelwatch handles an unreliable external dependency:
validation, permissions, human review, failure and measured accuracy.

The demo is public, so any visitor can trigger a request that uses credit. The
owner accepts no extra payment. The owner's existing Claude Max subscription is
[documented](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)
to include monthly Claude API credit; the owner must still claim it and confirm
that it appears before any live use.

## Decision

- Add one optional text box to the existing new maintenance order form and one
  NestJS endpoint inside the Maintenance module. The endpoint calls the model and
  returns a MaintenanceSuggestion. It never writes to the database.
- Accept only title, category, priority and a target date that the text states
  explicitly. Validate the model's output on the server with the same limits as a
  normal order; reject anything else. Never suggest a responsible user.
- A person reviews and edits the suggestion, then saves through the existing
  create endpoint. Its permissions, validation, transaction and AuditEvent do not
  change. The original text is not stored or logged, so no migration is needed.
- Require the same permissions as creating an order. Auditor is denied by the server.
- Keep the feature disabled by default through server configuration. If it is
  disabled, slow, over its limit or returns invalid output, the normal form
  remains fully usable and retains the user's input.
- Use synthetic text only. The form tells visitors that the text is sent to an AI
  provider and that they must not enter real or personal data.
- Start with Claude Haiku 5.5. Keep it only if about 40 synthetic reports, with
  expected answers written before the prompt, show acceptable accuracy. Publish
  the method, results and mistakes.

## Cost controls

1. The Claude Console workspace for Keelwatch has a USD 5 monthly spend limit.
   This provider-side limit is the real ceiling.
2. The Console organization has no payment method, purchased credit or
   auto-reload. When the included credit ends, requests fail instead of billing.
3. The API limits text length, response size, waiting time and the number of
   suggestions per time window. This limit applies to every account and is
   separate from the demo write quota.

The third control lives in process memory, like the quotas in
[ADR-0008](./0008-public-demo-access.md), and resets when Render restarts the API.
It slows abuse but cannot guarantee a monthly maximum; the first two controls do.

At prices checked on 2026-12-29 (USD 0.10 per million input tokens and USD 0.50 per
million output tokens), an estimated suggestion of 1,500 input and 500 output
tokens costs about USD 0.0004. This is an estimate, not a measurement.

## Alternatives

| Alternative                                    | Reason not chosen                                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Saved examples in the demo; live AI only local | Evaluators could not try the real behavior. It remains the fallback if the credit is unavailable.     |
| Buy prepaid credit                             | Adds a cost that the included credit avoids.                                                          |
| Let the AI create the order                    | Removes the human decision and would record a model's guess as an operational change.                 |
| Call the model from the browser                | Exposes the API key and bypasses server permissions and limits.                                       |
| Store usage counts in PostgreSQL               | Survives restarts, but adds a migration and writes while the provider limit already sets the ceiling. |

## Consequences

- Keelwatch gains an external dependency that can fail, change or be retired. The
  core maintenance workflow must never depend on it.
- Heavy use by one visitor can exhaust the shared limit for everyone. This is
  accepted for a demo.
- Cancelling the subscription ends new credit; the feature is then switched off.
- The API key exists only in the ignored local `.env` and in Render's server
  configuration. It never receives a `VITE_` prefix.
- This decision does not authorize a chatbot, automatic decisions, maritime safety
  advice, other AI features, a paid plan or new infrastructure.
