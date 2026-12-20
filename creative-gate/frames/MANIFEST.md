# Phase 5I.3 Cinematic Production Reference Manifest & 9-Shot Plan

**Isolated Workspace:** `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider` (`creative/5i3-dragon-rider`)  
**Scope:** Production reference masters only — zero website source edits, zero commits, zero pushes, zero deployments.

---

## 1. Master Asset Inventory

| Asset | Path (under `creative-gate/`) | Dimensions | Size (bytes) | SHA-256 | Status |
|---|---|---:|---:|---|---|
| **Frame 1 V1** (preserved) | `frame-1/frame-1-dragon-rider-master.jpg` | `1344×756` | `504,632` | `81f004b07220d8e7ccf57bcd2b2c48e92f75c2c805d99a89144146ecd0adb5db` | Preserved |
| **Frame 1 V2** (**approved master**) | `frame-1/frame-1-dragon-rider-v2-master.jpg` | `1344×756` | `520,420` | `55bf593ec7b332a2e37035a0b1c5c8227053f91c20f4bdf5679f4243668cc30d` | **LOCKED** |
| **Frame 2** — Fortress Approach | `frames/frame-2-fortress-approach.jpg` | `1344×756` | `624,265` | `76ae49931f8afa32499f1413e461f3d9f8b487ff2dcf4764d182c1e382369a62` | Generated |
| **Frame 3** — Great Hall Approach | `frames/frame-3-great-hall-approach.jpg` | `1344×756` | `755,480` | `00d1ed53fc281b794bbfc67392a7351fd7b187dd05fef65ca14ae9189b26749f` | Generated |
| **Frame 4** — Dragon Fire (Web Dev) | `frames/frame-4-dragon-fire-webdev.jpg` | `1344×756` | `785,232` | `ec919d2add83be056b51c7acb7be229d719a44627553260994ae4c8eb74f2319` | Generated |
| **Frame 5** — Cinematic Departure | `frames/frame-5-cinematic-departure.jpg` | `1344×756` | `680,000` | `d26ad742d45dcb4cd73468b87794cc5a877767728ac669b5d46904caaeeafa92` | **Generated** |
| **Combined Storyboard** | `frames/cinematic-storyboard.jpg` | `2112×964` | `499,974` | *(contact sheet)* | **Complete (5/5)** |

### Historical Frame 5 Attempt Log
- Attempt 1 (`2026-12-20 18:52:12 IST`): stopped immediately on `HTTP 503 UNAVAILABLE` (`gemini-nano-banana-3`), zero retries.
- Authorized Retry (`2026-12-20 18:56 IST`): **succeeded** on single attempt (`frame-5-cinematic-departure.jpg`, `1344×756`, `680,000` B).

---

## 2. Exact Generation Prompts Recorded
- **Frame 1 V2:** Direct refinement from `frame-1-dragon-rider-master.jpg` (see `creative-gate/FRAME-1-MASTER-PROMPT.md`).
- **Frame 2 (Fortress Approach):** Referenced `frame-1-dragon-rider-v2-master.jpg` + `public/recursion-2027/environments/hero-castle-desktop.webp`. 35mm wide aerial shot, dragon gliding diagonally downward/leftward from upper-right storm clouds toward the fortress, rider visible, zero fire.
- **Frame 3 (Great Hall Approach):** Referenced `frame-1-dragon-rider-v2-master.jpg` + `public/recursion-2027/environments/great-hall-desktop.webp`. Distant far gothic stone wall opened into a colossal storm-lit mountain archway so the dragon banks inward credibly without cramped ceiling scale; cold lancet moonlight shafts, wet flagstones, sparse warm wall torches.
- **Frame 4 (Dragon Fire — Web Dev):** Referenced `frame-1-dragon-rider-v2-master.jpg` + `great-hall-desktop.webp` + `public/recursion-2027/houses/house-webdev.webp`. Low 3/4 angle, intact ivory direwolf banner on right-center, dragon hovering left-center breathing turbulent volumetric orange-amber flame directly from open mouth with dynamic warm stone/flagstone/scale bounce light vs cold lancet moonlight.
- **Frame 5 (Cinematic Departure — generated):** Referenced `frame-1-dragon-rider-v2-master.jpg` + `hero-castle-desktop.webp`. Rear/side angle of the same fortress keep, helmeted armored rider and wyvern dragon ascending toward upper-left pale cloud break over misty mountain ridges.
- **Note on Minor Continuity Drift (Frame 5):** Dragon reads in slight left-side profile ascending toward the pale break rather than pure tail-on rear view — reads naturally as a sweeping departure turn.

---

## 3. Dragon-and-Rider Continuity Assessment

- **Consistent across Frames 1 V2, 2, 3, 4:**
  - Exact wyvern anatomy (2 wings, 2 hind legs, zero extra forelegs).
  - Charcoal-obsidian scales, curved horns, dark-crimson veined inner wing membranes, long tapering tail.
  - Exact fortress architecture (`hero-castle-desktop.webp`) across Frames 1 V2 & 2; exact Great Hall architecture (`great-hall-desktop.webp`) across Frames 3 & 4.
  - Official Web Development ivory direwolf banner (`house-webdev.webp`) faithfully preserved intact and unburned in Frame 4.
  - Coherent cold steel-blue moonlight grading and believable warm volumetric fire bounce in Frame 4.
- **Minor Continuity Gaps Flagged for Video Production:**
  1. **Frame 2 scale:** Dragon appears ~50–55% of Frame 1 V2's visual span rather than ~33% — very readable as a wide start frame, though Shot 1 video should begin even farther back in the haze before hitting Frame 2.
  2. **Frame 3 wing-vs-arch width:** Dragon's left wingtip overlaps the rear left column cleanly (foreground perspective), though keeping the camera wide prevents cramped clearance during Shot 5.
  3. **Frame 4 rider helmet & back wall:** Rider appears **bare-headed / unhelmeted** compared to the dark-steel helm in Frames 1–3, and the Great Hall far wall reverts from Frame 3's **open storm archway** back to Frame 3's reference **closed stone wall**. Fix via reference locking / VFX plate continuity when generating video clips (and composite the real Phase 5I.3 `house-webdev.webp` / `house-blockchain.webp` / `house-aiml.webp` PNG/WebP banners intact!).
  4. **Resolution:** All generated references are **`1344×756` JPEG** (suitable for keyframes/style lock, not native 4K hero plates).

---

## 4. Actual Video-Generation Capabilities Audit (Read-Only Check)

| Capability / Tool | Local Availability | Notes |
|---|---|---|
| **Antigravity built-in video gen** | **Not available** | No video generation tool exposed in this session (only `image-generator`). |
| **Google Veo** | **Not configured locally** | `GEMINI_API_KEY`, `GOOGLE_API_KEY`, `GOOGLE_CLOUD_PROJECT` are all `UNSET`; `gcloud` CLI is `MISSING`. Requires external Google AI Studio / Vertex AI account & quota. |
| **Runway** | **Not configured locally** | `RUNWAYML_API_SECRET` is `UNSET`. Requires external account & credits. |
| **Kling** | **Not configured locally** | `KLING_API_KEY` is `UNSET`. Requires external account & credits. |
| **OpenAI / Replicate** | **Not configured locally** | `OPENAI_API_KEY`, `REPLICATE_API_TOKEN` are `UNSET`. |
| **Blender Cycles** | **Not installed locally** | `blender` CLI is `MISSING`. |
| **FFmpeg encoding** | **Not installed locally** | `ffmpeg` CLI is `MISSING` (required later to transcode VP9/AV1 WebM + faststart H.264 MP4). |
| **Python 3.13** | Installed | `C:\Program Files\Python313\python.exe` (image/manifest inspection only). |

*Note:* Zero accounts purchased, zero APIs called, zero video clips generated. Exact tier availability, pricing, watermark/licensing terms, max clip duration, and alpha-channel export support for **Veo / Runway / Kling** must be checked live in the organizer's chosen account before purchasing or starting Shot 1.

---

## 5. Nine-Shot Cinematic Video Production Plan

> **Rule:** Feed `frame-1-dragon-rider-v2-master.jpg` as identity anchor + exact start/end keyframe lock into every shot; composite official Phase 5I.3 banner assets intact (`house-webdev.webp`, `house-blockchain.webp`, `house-aiml.webp`) rather than relying on generative emblems.

| Shot | Sequence | Duration | Anchor Reference(s) | Continuity & Scroll Role |
|---|---|---:|---|---|
| **1** | Distant dragon arrival | 4–5 s | `hero-castle-desktop.webp` → Frame 2 | Emerges softly from storm haze on far upper-right ridge; opening scroll beat. |
| **2** | Fortress approach | 4–5 s | Frame 2 → Frame 1 V2 | Weighty downstrokes descending diagonally toward the basalt keep. |
| **3** | Cinematic foreground flight | 5–6 s | Frame 1 V2 | Clear scales, wing load, armored rider, reins, and cloak motion above towers. |
| **4** | Banking & arch occlusion | 4–5 s | Frame 1 V2 + `gothic-arch-desktop.webp` | Heavy banked turn descending behind outer battlements/archway into Chapter II transition. |
| **5** | Great Hall arrival | 5–6 s | Frame 3 | Enters through monumental open-air rear archway into moonlight shafts; rider braced. |
| **6** | Web Development fire breath | 5–6 s | Frame 4 + `house-webdev.webp` | Mouth-originated turbulent fire illuminates intact ivory direwolf banner; reveals Web Dev brief. |
| **7** | Blockchain fire breath | 5–6 s | End of Shot 6 + `house-blockchain.webp` | Continuous wingbeat reposition (no teleport!); fire illuminates intact crimson golden-lion banner. |
| **8** | AI/ML fire breath | 5–6 s | End of Shot 7 + `house-aiml.webp` | Continuous sweep; fire illuminates intact charcoal red three-headed dragon banner. |
| **9** | Cinematic departure | 5–6 s | End of Shot 8 + **Frame 5** | Heavy upstroke banking away out the archway & over the misty mountain horizon; smoke dissipates. |

### Encoding & Integration Prerequisites (When Approved)
1. *(Complete)* **All 5 master references saved & hashed** (Frames 1 V1, 1 V2, 2, 3, 4, 5).
2. Run **POC A** (`video-production/POC-A-DRAGON-FLIGHT.md`) and **POC B** (`video-production/POC-B-DRAGON-FIRE.md`) on the chosen external pipeline (**Veo 3.1 / Kling AI / Runway**).
3. Install `ffmpeg` locally to encode `24 fps` keyframe-dense **VP9/AV1 `.webm`** + **`H.264 -movflags +faststart .mp4`** (desktop `16:9` + separately framed mobile `9:16` / crops).
4. Verify actual alpha-channel support vs full-plate compositing matching Phase 5I.3 environment plates (`hero-castle-*`, `great-hall-*`).
5. License/record **separate Foley SFX stems** (wingbeats, ignition roar, ember crackle), gated strictly under the existing audio consent toggle (never mixed into *Uprising*).
6. Enforce scroll-scrub safety: never hijack native scroll, never reverse-play unnatural flight, preserve direct chapter jumps, and ship clean static Phase 5I.3 fallback for `prefers-reduced-motion` / video errors.
