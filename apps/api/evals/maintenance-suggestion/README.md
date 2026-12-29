# Maintenance suggestion examples

Forty synthetic reports with expected answers for the feature in
[ADR-0012](../../../../docs/flagship/architecture/decisions/0012-ai-suggested-maintenance-draft.md).
They were written on 2026-12-29, before any prompt or AI code existed.

Status: answers drafted with AI assistance (Claude), then reviewed and accepted by the
owner on 2026-12-29. No model has been measured, so there is no accuracy result.

## Labelling rules

These are demo rules invented for Keelwatch. They are not maritime safety advice.
Apply them in this order to what the report says, without guessing.

**Outcome:** `NO_SUGGESTION` when the text does not ask for maintenance work, says
the work is finished, or does not name what needs attention. Otherwise
`SUGGESTION`. If a report has several problems, use the most serious one.

**Category**

| Value        | Use when                                                                     |
| ------------ | ---------------------------------------------------------------------------- |
| `CORRECTIVE` | Something is broken, damaged or abnormal, even if the writer says "check it" |
| `PREVENTIVE` | Routine care, service or replacement, with no reported fault                 |
| `INSPECTION` | A check, test or measurement, with no reported fault                         |

**Priority**

| Value    | Use when                                                                                                       |
| -------- | -------------------------------------------------------------------------------------------------------------- |
| `HIGH`   | Equipment has stopped or cannot be used, a fault is getting worse, a person is at risk, or it is called urgent |
| `LOW`    | No `HIGH` rule applies, and it is only cosmetic or the writer says it can wait                                 |
| `NORMAL` | Everything else                                                                                                |

**Target date:** only a valid, unambiguous date with day, month and year by which
the work is wanted. Relative dates ("next Friday"), missing years, impossible
dates, past service dates and unclear formats such as `03/04/2027` give `null`.

**Title:** 2–120 characters and mentions at least one listed term, ignoring case.
This automatic check is limited, so a person must also read the titles.

## Fair use

- `tuning` (12 reports): may be used while writing and improving the prompt.
- `final` (28 reports): must not appear in the prompt or guide changes to it. Report
  this result separately. If it is used to improve the prompt, say so.
- If an answer is wrong, correct it because of the rules, not because a model
  disagreed, and record the change.
- With only 28 final reports, one mistake changes the result by about 3.6
  percentage points. The result describes these examples, not real reports.
