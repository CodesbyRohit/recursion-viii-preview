# Phase 5I.3 Engineering Regression Evidence

This directory preserves the regression reports, before/after visual diff screenshots, and the standalone 24-assertion data/security unit test for the isolated candidate:

- **Candidate directory:** `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider`
- **Branch:** `creative/5i3-dragon-rider`
- **Base commit:** `4efb196356656ab8971a21acebdd39f574a34ba4`
- **Scope:** Zero-visual-diff engineering backports only (no Phase 5K or Project Westeros visual changes).

## Preserved Files

- `test_5i3_data.mjs` — Copied verbatim from the Antigravity session scratch directory (`00d01960-cb0f-4d2c-a833-6c39f6359cef/scratch/test_5i3_data.mjs`). Covers 24 assertions across:
  1. `webLink` & `contactLink` URL validation / protocol & credential blocking
  2. `validDates`, RFC 5545 `escapeICS`, `buildICS`, and `calendarHref`
  3. All 5 `registrationView` states (`pending`, `upcoming`, `open`, `waitlist`, `closed`) and malformed URL fallback
  4. `validateEventConfig` (`preview` vs `launch` modes) and prize state / cash-amount conflict detection
- `report-before.json` / `report-after.json` — Automated Playwright verification reports (runtime errors, robots meta, overflow across 8 viewports, soundtrack pre-consent/toggle/persistence/HTTP 206 checks, and pixel diffs).
- `before/` / `after/` — 11 matched desktop and mobile screenshots (`0` changed pixels, `max_channel_delta: 0` on all 11 pairs).

## How to Run `test_5i3_data.mjs`

Requires Node.js (tested on Node 24) and the candidate's installed `node_modules` (`typescript` is resolved via `createRequire("D:/Rohit Srivastava/Recursion-VIII-5I3-DragonRider/package.json")`).

```powershell
node "D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\regression\test_5i3_data.mjs"
```

Expected output:

```text
ALL 24 REGISTRATION, CALENDAR, PRIZE & SECURITY ASSERTIONS PASSED!
```

*Note:* If the candidate directory is relocated, update the `package.json` path passed to `createRequire(...)` and the `src/data/recursion-2027.ts` path passed to `fs.readFileSync(...)` in `test_5i3_data.mjs`.

## Pre-Existing NTFS Filename Case Collision (`Recursion-poster.png`)

Immediately after restoring the upstream baseline commit `4efb196356656ab8971a21acebdd39f574a34ba4` onto Windows NTFS (case-insensitive filesystem), `git status -s` reports:

```text
 M public/recursion/Recursion-poster.png
```

Inspection via `git ls-files -s` confirms **two distinct tracked blobs** collide in the same directory:

```text
100644 fe0b0c1bf80f1a28fd275c0029c0b4e8d6a517b6 0	public/recursion/Recursion-poster.png
100644 5f6b5054e2dd06972896bc5e5ff49e27371a6332 0	public/recursion/recursion-poster.PNG
```

- **Cause:** Case-sensitive Git tree history checked out onto a case-insensitive Windows NTFS volume. The second entry (`recursion-poster.PNG`) overwrites the single on-disk file, leaving the first entry (`Recursion-poster.png`) showing as modified (`M`).
- **Status:** Pre-existing upstream artifact. No poster artwork was edited, renamed, or deleted during Phase 5I.3 engineering backports or creative gate work.
- **Policy:** Leave untouched in this isolated candidate unless explicitly remediated in a dedicated repository-hygiene task on a case-sensitive environment or with organizer sign-off.
