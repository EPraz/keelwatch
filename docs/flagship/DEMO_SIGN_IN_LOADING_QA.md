# Demo sign-in loading feedback

Date: 2026-10-17. Follow-up to the owner's report that the identity provider
appeared to be the only entry option while public demo availability was loading.
The owner approved one unblocked slice and the existing rendered sign-in seam.

- [Specification #31](https://github.com/EPraz/keelwatch/issues/31)
- [Delivery ticket #32](https://github.com/EPraz/keelwatch/issues/32)
- [Authentication decision](./architecture/decisions/0008-public-demo-access.md)

## Delivered behavior

The former small “Checking demo access…” footnote is a compact panel above
provider entry, reusing the existing inline notice and semantic design tokens.
It has a visible spinner, “Loading demo sign-in…” and “No password needed.
Demo accounts will appear here when ready.” The status is polite and textual;
the spinner is decorative and stops for reduced-motion users.

Loading follows the existing availability request, including retries. Success
replaces it with only server-advertised roles. Errors retain their existing
retry action; an empty role list remains unavailable. Provider entry stays
usable during availability loading. No focus movement, automatic sign-in,
artificial delay, new timeout or backend change is introduced.

## Verification

- Red/green at the approved seam: the added rendered journey initially failed
  because it received the old footnote instead of the explicit loading message.
  After implementation it passes, with the ten existing demo-access tests.
- The deferred HTTP response proves pending feedback, no automatic issuance or
  redirect, explicit provider use, retained focus and advertised-role filtering.
  The existing failed-availability journey now also observes loading on retry
  before recovering and rejecting a malformed issued session.
- The related sign-in/demo suites pass 17 tests, including Manager, disabled
  demos, expiry/logout, issuance pending, provider entry and failure recovery.
- Headless Chrome rendered the real sign-in, demo provider and styles with a
  synthetic HTTP boundary and synthetic normal-auth context: 40 views across
  light/dark, 320/375/768/1024/1440 pixels and loading/ready/unavailable/error.
  Each error view also exercises retry back through loading to Auditor-only
  access. All report zero horizontal overflow, axe A/AA violations or runtime
  exceptions. Four pre-change views establish the comparison baseline.
- Keyboard Tab reaches the enabled provider action during loading, with a
  visible solid outline of at least 2 px. Returning roles preserve that focus.
  Enter activates retry and provider entry. The spinner is static with reduced
  motion and animated under normal motion; status text remains available.
- Desktop light, mobile dark, tablet light and desktop ready-state captures
  were visually inspected against the existing sign-in design. Local captures
  and detailed results remain ignored under `.scratch/demo-sign-in-loading/`;
  they are not public browser or physical-device evidence.

## Boundaries

This verifies frontend behavior with synthetic boundaries, not a new public
OIDC/issuance smoke or a screen-reader device certification. Existing server
authorization, sessions, permissions, API contracts, schema, migrations and
retained local data are unchanged. No portfolio files, videos, dependencies or
deployment configuration change. The broader Phase 7/8 decisions retain their
existing scope.

Repository gate and review outcomes are recorded in the
[durable progress record](../progress.md); full CI remains associated with the
delivery revision rather than the historical closure revision.
