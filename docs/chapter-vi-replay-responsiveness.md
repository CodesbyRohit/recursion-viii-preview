# Chapter VI replay responsiveness — Dec 22, 2026

## Change

The replay-with-sound button used to construct and resume a Web Audio context from its click handler before it yielded. The new handler promptly sets a visible preparing status and yields to the browser before audio setup and before resetting the scene. The pending request is guarded against duplicate clicks, cancellation and component teardown; an unavailable audio context is reported rather than hanging the request.

The landing, sound cue offsets, prize, procession, spotlight, blackout and four-flame reveal are otherwise unchanged. The chunk is versioned to avoid old cached JavaScript.

## Local Chromium checks

Public site assets were mirrored into a local test browser from the deployed build; the candidate substituted the tested JavaScript chunk. These are individual event timings, not field INP percentiles. Device and load variability remains.

| Viewport / CPU | Baseline click | Candidate click |
| --- | ---: | ---: |
| Desktop 1280px / 4× | 2136 ms (cold, heavy paint) | 88 ms |
| Phone 390px / 6× | 216 ms | 152 ms |
| Desktop, normal | Not measured | 32 ms |
| Phone, normal | Not measured | 32 ms |

The desktop and phone normal-speed replays reached complete after the spotlight, blackout and reveal; video reached 8 seconds. AudioContext was running when the oscillator was scheduled. Throttled runs verified replay started and Skip paused video. Real-hardware audio output, Safari, and field percentiles remain unverified.

## Future rebuilds

This repository is a static export, not the editable Next.js project. Carry the change into the original Chapter VI replay component when rebuilding from source. Re-run the above interactions after each export: click with sound, cancel/skip, complete reveal and reduced-motion fallback. Keep actual user measurements and aim for interaction latency below 200 ms. Do not report a site-wide INP or permanent guarantee from these lab samples.
