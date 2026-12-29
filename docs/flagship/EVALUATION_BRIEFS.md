# External evaluation briefs

Prepared 2026-12-29 for [#28](https://github.com/EPraz/keelwatch/issues/28).
No external feedback has been received yet. The owner contacts reviewers; agent or
simulated answers never count as feedback.

Send one brief as written, without explaining the project first. What a reviewer
misses is part of the result.

## Recruiter brief (about 10 minutes)

> Hi [name], could you spend about 10 minutes reviewing my main portfolio project?
> I'm applying for mid-level full-stack and backend roles, and honest criticism
> helps me more than praise.
>
> 1. Open https://epraz.github.io/ and find Keelwatch. Look for about a minute,
>    then answer questions 1 and 2 before reading more.
> 2. Explore whatever interests you: the demo, the case study or the video.
>    For the demo, choose **Demo Auditor**. You don't need a password. It runs on
>    free hosting, so the first load can take up to a minute.
>
> Questions:
>
> 1. In your own words, what does Keelwatch do, and for whom?
> 2. What was my part in it?
> 3. What was the strongest evidence that I can do the job? What was missing?
> 4. Where did you get confused, wait too long or want to stop?
> 5. Based on this project, would you move me to a first call for a mid-level role?
>    Why or why not?
>
> Short answers are fine. All data in the project is synthetic.

## Engineer brief (about 25 minutes)

> Hi [name], could you spend about 25 minutes reviewing my main portfolio project
> as if I were a candidate for your team? I'd like to know what you would challenge.
>
> 1. Read the case study (5 min):
>    https://github.com/EPraz/keelwatch/blob/master/docs/flagship/CASE_STUDY.md
> 2. Try a conflicting edit (8 min): https://keelwatch-chi.vercel.app/sign-in
>    Choose **Demo Manager** in two tabs. You don't need a password, but the first
>    load can take up to a minute. In one tab, open an active vessel and create a
>    maintenance order with "Review test" in its title. Open that order in both
>    tabs, save a change in the first, then save a different change in the second.
>    The data is shared and your changes stay, so please don't enter real information.
> 3. Inspect one decision in the code (10 min):
>    - Edit and locking:
>      https://github.com/EPraz/keelwatch/blob/master/apps/api/src/maintenance/infrastructure/prisma-maintenance-editor.ts
>    - Tests:
>      https://github.com/EPraz/keelwatch/blob/master/apps/api/test/maintenance.postgres.integration.spec.ts
>
> Questions:
>
> 1. What happened in the second tab, and was it clear what to do next?
> 2. Does using both a revision check and a row lock make sense here? What would
>    you do differently?
> 3. Is saving the change and its audit event in one transaction the right
>    trade-off?
> 4. Which claim did you find weak, exaggerated or not supported by a test?
> 5. What would you ask me about this project in an interview?
>
> Short answers are fine. This is a personal project with synthetic data.

## Before sending

- Open the demo about a minute earlier to wake the API. A public check on
  2026-12-29 took about 24 seconds to answer after inactivity.
- If the demo is unavailable, the reviewer can watch the
  [walkthrough](./PRODUCT_WALKTHROUGH.md) instead. Record that they did.

## Recording the answers

Record only real responses. Use "Recruiter 1" or "Engineer 1", never a name,
company, contact detail or private message.

| Reviewer | Date | Finding | Relevant? | Correction or reason to defer |
| -------- | ---- | ------- | --------- | ----------------------------- |
| Pending  |      |         |           |                               |

A finding is relevant when it stops a reviewer from understanding the problem, my
contribution, the evidence or the next step, or when it shows that a claim is
wrong. #28 needs at least one real recruiter and one real engineer.
