# POC B — Photorealistic Dragon Fire (Web Development Banner — Image-to-Video Package)

**Goal:** Prove film-grade mouth-originated dragon fire VFX, dynamic warm bounce lighting, rider continuity, and **intact official Web Development banner preservation** inside the Great Hall.  
**Target Duration:** **5–8 seconds**.  
**Status:** Production-ready manual upload package — **no subscriptions purchased, no API calls made**.

---

## 1. Exact Reference Files for Manual Upload

| Ref ID | Exact Local Path | SHA-256 Prefix | Role |
|---|---|---|---|
| **R1** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\frame-1\frame-1-dragon-rider-v2-master.jpg` | `55bf593e` | **Locked dragon + helmeted rider identity master** (`1344×756`, JPEG) |
| **R2** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\frames\frame-3-great-hall-approach.jpg` | `00d1ed53` | Optional context shot (shows **open storm archway** Great Hall) (`1344×756`, JPEG) |
| **R3** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\frames\frame-4-dragon-fire-webdev.jpg` | `ec919d2a` | **Primary keyframe / fire VFX benchmark** (`1344×756`, JPEG) |
| **R4** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\public\recursion-2027\environments\great-hall-desktop.webp` | *(Phase 5I.3 plate)* | Clean original Great Hall (**closed rear stone wall**) *(convert to PNG/JPG if `.webp` rejected)* |
| **R5** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\public\recursion-2027\houses\house-webdev.webp` | *(Official banner)* | **Official Web Development ivory direwolf banner** (use for VFX compositing intact over output!) |

---

## 2. Mandatory Continuity Corrections Before Running POC B
> **Two known inconsistencies from Frames 3 & 4 MUST be resolved here:**
> 1. **Rider helmet:** Frame 4 showed the rider looking bare-headed; **ALL prompts below enforce the dark matte steel bascinet helm from Frame 1 V2 (`R1`)** throughout the clip.
> 2. **Great Hall far wall (PICK ONE & LOCK):** Frame 3 has an **open storm-lit mountain archway** while Frame 4 & `R4` have the **closed stone back wall**.
>    - **For POC B standalone fire test:** Start directly from **`R3` (`frame-4-dragon-fire-webdev.jpg`)** with the **closed basalt back wall locked** so zero background morphing occurs mid-shot.
>    - **For full Shots 5–9 continuity later:** Either re-composite/lock the open storm archway consistently across Shots 5–9 OR shoot Shots 6–8 facing the side colonnade walls (away from the rear archway) so the architecture never alternates!
> 3. **Official Banner Compositing Rule:** Keep **R5 (`house-webdev.webp`)** as the ground-truth overlay composite in post-production (graded with dynamic amber firelight bounce) so the direwolf emblem never melts, shifts, or morphs.

---

## 3. Package B1 — Google Veo 3.1

- **Verified Provider Capabilities:**
  - `image` (first frame) + optional `lastFrame` **OR** `referenceImages` (up to 3; `lastFrame` ignored if `referenceImages` present).
  - `durationSeconds`: `"4"`, **`"6"`**, or **`"8"`** (`"8"` mandatory for `1080p`, `4k`, or `referenceImages`).
  - `aspectRatio`: `"16:9"` or `"9:16"`.
  - Native audio cues supported (strip/mute for consent-gated web Foley track).
- **Proposed Settings:**
  - **Option 1 — Highest Fire Fidelity (Recommended First POC):** `image` = **R3 (`frame-4-dragon-fire-webdev.jpg`)** (no `lastFrame`, no `referenceImages` conflicts).
  - **Option 2 — Locked Identity + Banner Multi-Ref Test:** `referenceImages` = `[R1 (rider+helm+dragon), R4 (Great Hall), R5 (official direwolf banner)]` (**MUST set `durationSeconds: 8`**).
  - **Aspect Ratio:** `16:9` · **Resolution:** `1080p` · **Duration:** **`6 s`** (Option 1 at `720p`) or **`8 s`** (Option 1 at `1080p` / Option 2).
  - **Camera Behavior:** Subtle locked cinematic tripod / faint slow push-in, zero shake, stone columns completely static.
  - **Export Format:** MP4 (verify exact codec; transcode later via FFmpeg).
- **Prompt (Option 1 — Animate From R3):**
  > *Photorealistic live-action dark medieval fantasy VFX film shot, ARRI Alexa 65 anamorphic 35mm, steady camera with minimal breathing drift, zero camera shake. Inside the tall vaulted dark basalt Great Hall (back wall locked continuously as solid dark stone matching the starting frame — zero wall morphing), the charcoal-obsidian wyvern dragon (two wings with dark-crimson veined membranes, two hind legs, no extra forelegs, weathered horns, long tail) hovers heavily on the left-center carrying its firmly seated, HELMETED dark matte steel-armored medieval rider wearing the closed/open-face dark steel bascinet helm, leather-iron saddle harness, and flowing dark cloak. Aiming its head steadily straight toward the tall hanging ivory direwolf banner on the right-center, the dragon exhales a realistic turbulent volumetric stream of orange-amber dragon fire erupting DIRECTLY from its open jaws with a bright white-yellow ignition core, swirling smoke curls, subtle heat-shimmer distortion, and drifting embers. Dynamic warm firelight flickers authentically across dragon scales, wing undersides, steel armor, carved basalt pillars, wet flagstones, and the ivory banner fabric against cold slate-blue moonlight shafts from high lancet windows. After ~3 seconds, the dragon smoothly closes its jaws and cuts off the flame stream; smoke rises and embers fade naturally while residual warm light settles. The hanging ivory direwolf banner stays COMPLETELY INTACT, unburned, rigid, and sharply legible with zero tearing or emblem warping. Low resonant flame roar, wing rumble, stone echo, and ember crackle only; no music.*
- **Negative Constraints:** `unhelmeted rider, missing rider, disappearing rider, extra forelegs, CSS flame look, laser beam, video game fire cone, particle explosion, burning or melted banner, distorted direwolf emblem, background wall turning into archway, flickering architecture, camera shake, text, watermark, cartoon, anime.`

---

## 4. Package B2 — Kling AI

- **Verified Provider Capabilities:**
  - Start Frame (+ optional End Frame), multi-asset / Omni Reference locking (tier-dependent), dedicated negative prompt field.
  - Standard durations: **`5 s` or `10 s`** (`5 s` fits the 5–8 s POC B target cleanly!).
  - Resolutions: `720p`, `1080p`, `4K` (tier-dependent); `16:9`, `9:16`, `1:1`; **MP4 export** (no native alpha WebM).
- **Proposed Settings:**
  - **Mode:** **Professional / High-Fidelity**, Start Frame = **R3 (`frame-4-dragon-fire-webdev.jpg`)** *(plus Element/Character lock = **R1** only if selected model tier supports combining it with Start Frame without destabilizing R3).*
  - **Aspect Ratio:** `16:9` · **Resolution:** `1080p` · **Duration:** **`5 s`** (or trim a `10 s` generation to `6–7 s` in post so flame onset + full dissipation breath naturally).
  - **Camera Behavior:** Steady subtle push-in; zero handheld jitter.
- **Prompt:**
  > *24fps live-action prestige fantasy film shot. Hovering powerfully left-of-center inside the monumental vaulted basalt Great Hall (solid dark stone back wall unchanged), the charcoal-black wyvern dragon carries a firmly seated dark matte steel-armored medieval rider wearing a dark steel bascinet helm, leather-iron saddle harness, and flowing dark cloak. Turning its horned head cleanly toward the intact ivory direwolf banner on the right-center, jaws wide open, the dragon breathes a short, physically realistic turbulent volumetric stream of orange-amber fire directly from its mouth toward the lower-middle edge of the banner — bright ignition core, curling smoke, heat haze, drifting embers, and dynamic amber bounce light reflecting across wet stone floor, pillars, scales, steel armor, and ivory fabric against cold slate-blue lancet moonlight. Flame shuts off smoothly after peaking and dissipates cleanly into rising smoke and dying embers. Banner remains completely intact, unburned, and legible with zero emblem warping.*
- **Dedicated Negative Prompt Field:**
  > `unhelmeted head, rider disappearing, floating rider, extra limbs, extra forelegs, laser fire, cone beam, cartoon flames, video game VFX, banner burning, banner tearing, mutated wolf emblem, melting stone pillars, flickering walls, sudden camera shake, morphing background, blurry, low quality, text, watermark, logo`

---

## 5. Package B3 — Runway (`gen4_turbo` / Gen-4.5)

- **Verified Provider Capabilities:**
  - **`gen4_turbo` API:** **Strictly first-frame only** (`promptImage` with `position: "first"`); outputs **`1280:720`** HD `16:9` **MP4** (no native alpha MP4).
  - Durations: **`5 s`, `8 s`, or `10 s`** (tier-dependent).
- **Proposed Settings:**
  - **Model:** **Gen-4.5** (preferred for fluid fire turbulence if available) or **`gen4_turbo`**.
  - **Upload Order:** First Frame (`position: "first"`) = **R3 (`frame-4-dragon-fire-webdev.jpg`)**.
  - **Aspect Ratio / Resolution:** `1280:720` (`16:9`) · **Duration:** **`5 s`** or **`8 s`**.
  - **Camera Behavior:** Locked tripod with imperceptible slow push-in.
- **Prompt:**
  > *Photorealistic live-action dark fantasy film VFX shot inside the vaulted basalt Great Hall (rear stone wall locked unchanged). Left-of-center, the hovering charcoal-obsidian wyvern dragon carries a firmly seated armored medieval rider wearing a dark steel bascinet helm and dark flowing cloak. Fire erupts naturally from the dragon's open jaws in a swirling turbulent volumetric stream of orange-gold flame toward the intact ivory direwolf banner hanging on the right-center — white-yellow mouth core, dark curling smoke, subtle heat distortion, drifting embers, warm amber firelight shimmering on wet flagstones, columns, obsidian scales, and ivory fabric against cold blue-slate lancet moonlight. Mid-clip the jaws close, flame cuts off smoothly, and smoke/embers dissipate gently while the banner remains completely intact, unburned, and sharp. Zero camera shake, zero morphing, zero banner distortion, zero text.*
- **Negative Constraints (if UI lacks negative box):** Avoid: unhelmeted/vanishing rider, extra forelegs, laser fire, game-style fire cone, burned/warped banner, wall turning into archway, flickering stone, plastic CGI sheen, text, watermark.

---

## 6. Post-Production VFX Checklist (Mandatory Before Website Integration)
- **Banner integrity:** Overlay clean **`R5` (`house-webdev.webp`)** with animated warm amber lighting mask matched to the fire curve so the official sigil is pixel-sharp and 100% authentic.
- **Alpha vs full-plate:** Because Veo, Kling, and Runway standard exports emit solid **MP4** (not transparent alpha WebM), plan POC B as a **full-plate Great Hall composite** matching `great-hall-desktop.webp` (or test dedicated green-screen / professional matte separation only if transparent overlay is truly needed).
- **Rider helm check:** Reject or patch any frame where the rider's bascinet helm disappears or turns bare-headed.
