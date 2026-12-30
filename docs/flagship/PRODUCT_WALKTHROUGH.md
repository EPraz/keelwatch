# Keelwatch in 90 seconds

[Watch or download the video](./media/product/product-story.mp4) ·
[Chapter player](./media/product/product-player.html) ·
[English captions](./media/product/product-story.en.vtt) ·
[Case study](./CASE_STUDY.md)

One vessel, from "this needs attention" to a safe change that is recorded in its
history. The video is silent, with English captions below the picture. The transcript
gives the same information without it.

It leaves out the AI suggestion for maintenance orders, which is off in the public
demo. The older [2:24 Maintenance video](./MAINTENANCE_VIDEO.md) covers the edit
conflict in more depth but shows the interface before the vessel tabs.

## Chapters

| Start | Chapter                                                       |
| ----- | ------------------------------------------------------------- |
| 00:00 | [What needs attention](#what-needs-attention)                 |
| 00:12 | [One vessel workspace](#one-vessel-workspace)                 |
| 00:30 | [Two people, one order](#two-people-one-order)                |
| 01:07 | [History and read-only access](#history-and-read-only-access) |

The MP4 contains the same chapters. The chapter player is a small HTML page: open it
from a local checkout, because GitHub shows its source instead of running it.

## Transcript

### What needs attention

The video opens on the sign-in page. Demo Manager signs in without a password and
Overview reports that three vessels need attention: one certificate is missing, one
has expired and one expires soon. Each entry gives the reason and links to its
vessel. The Manager opens MV Demo Beacon, whose certificate expires in 14 days.

### One vessel workspace

A vessel has five tabs: Summary, Certificates, Crew, Maintenance and Activity. The
Certificates tab shows "Expiring soon", worked out from the recorded dates. The Crew
tab compares the current plan with the crew member's qualifications and shows that a
required one is missing for the whole plan. This is advice: it does not block the plan
or certify that anyone is fit to work.

### Two people, one order

Two signed-in sessions have the same maintenance order open at revision 4. Editor A
types a new title but does not save. Editor B types a different title and saves
first, which creates revision 5. When Editor A saves, the server rejects the older
revision with `409`. The page keeps A's draft and shows the previous title, the
current title and the draft. A continues with the reviewed values and saves again,
which creates revision 6. Continuing alone saves nothing.

Both sessions use the shared Demo Manager account.

### History and read-only access

Activity shows the two saved changes. The rejected save added no entry. The Manager
signs out and Demo Auditor opens the same order: the final title is there, but the
edit form is not. Outside the picture, the recording script also sends an update as
the Auditor; the API answers `403` and the order stays the same.

## How it was recorded

- Recorded on **2026-12-30 00:41 UTC** from application commit
  `a9613d2ccc03f4f859bde5788324ccb473bd7e80`: 89.5 seconds, 13 captions,
  2.8 MiB, 1280 × 928, no audio.
- It shows the real web application, API and PostgreSQL running locally, with
  synthetic data. No response is simulated. It does not prove that the public demo is
  available or how much traffic it can handle.
- The database was new and separate. The script checked that the existing local tables
  did not change.
- The pointer, click rings and outlines were added for the recording. Pauses are there
  for reading and are not response times.
- The script stops unless the browser's three saves return `200`, `409` and `200`,
  Activity contains the new changes and the Auditor's update is refused.
- Playback, captions, chapter buttons and page widths from 320 to 1440 px were checked
  in Chrome/159.0.8154.113 and Edg/159.0.4402.78, with no accessibility
  violations found by axe. Safari, Firefox and phones were not tested.

The [machine-readable evidence](./media/product/video-evidence.json) has the file hash,
caption times and browser results. This replaces the 4:48 walkthrough of 2026-10-16,
which remains in Git history.

## Record it again

Use the [local capture prerequisites](./MAINTENANCE_JOURNEY.md#reproduce-locally) and
the FFmpeg tool from the
[Maintenance notes](./MAINTENANCE_VIDEO.md#reproduce-this-recording). `CAPTURE_CHROME`,
`CAPTURE_EDGE` and `CAPTURE_FFMPEG` select other executables.

In one terminal:

```text
npm run build
node scripts/maintenance-capture-env.mjs prepare
node scripts/maintenance-capture-env.mjs serve
```

In a second terminal:

```text
node scripts/product-capture.mjs
node scripts/check-maintenance-video.mjs --product
node scripts/maintenance-capture-env.mjs verify
```

Add `--rehearse` to the first command to test the steps without recording. A rehearsal
changes the order, so stop the servers and run `prepare` and `serve` again before the
real recording. Then review the video and update the times on this page.
