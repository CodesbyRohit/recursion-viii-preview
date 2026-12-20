# POC A — Photorealistic Dragon Flight (Image-to-Video Production Package)

**Goal:** Prove live-action *Game of Thrones* / *House of the Dragon* quality creature flight, wing physics, rider seating stability, and architectural continuity over the original Phase 5I.3 fortress.  
**Target Duration:** **8–10 seconds** (provider-constrained below).  
**Status:** Production-ready manual upload package — **no subscriptions purchased, no API calls made**.

---

## 1. Exact Reference Files for Manual Upload

| Ref ID | Exact Local Path | SHA-256 Prefix | Role |
|---|---|---|---|
| **R1** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\frames\frame-2-fortress-approach.jpg` | `76ae4993` | Opening wide position (`1344×756`, JPEG) |
| **R2** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\frame-1\frame-1-dragon-rider-v2-master.jpg` | `55bf593e` | **Locked identity master** & target mid-sky foreground pose (`1344×756`, JPEG) |
| **R3** | `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\public\recursion-2027\environments\hero-castle-desktop.webp` | *(Phase 5I.3 plate)* | Clean architectural & storm-sky continuity reference *(convert to PNG/JPG only if a provider rejects `.webp`)* |

---

## 2. Locked Continuity Corrections (Mandatory in All Clips)
- Preserve exact wyvern anatomy (**2 wings + 2 hind legs, zero extra forelegs**), charcoal-obsidian scales, curved weathered horns, dark-crimson veined inner membranes, long tapering tail.
- Preserve **helmeted** dark matte steel armored rider (dark steel bascinet helm clearly worn), sculpted dark leather saddle, riveted iron chest/neck harness, taut reins, flowing dark cloak.
- Preserve exact Phase 5I.3 basalt castle, stone bridge, jagged slate mountain valley, drifting mist, storm-cloud lighting, and tiny warm amber gatehouse glow.
- Zero morphing, zero teleportation, zero architecture warping, zero artificial camera shake, zero fire in POC A.

---

## 3. Package A1 — Google Veo 3.1

- **Verified Provider Capabilities:**
  - Accepts `image` (first frame) + optional `lastFrame` (interpolation) **OR** `referenceImages` (up to 3 images).
  - **Hard API rule:** If `referenceImages` are supplied, **`lastFrame` is ignored**.
  - `durationSeconds`: `"4"`, `"6"`, or **`"8"`** (**8 s mandatory** for `1080p`, `4k`, or `referenceImages`).
  - `aspectRatio`: `"16:9"` or `"9:16"`.
  - Native audio generation cues supported in prompt (mute/strip during web delivery so opt-in *Uprising* audio stays controlled).
- **Proposed Settings (Recommended First Test):**
  - **Mode:** **First + Last Frame Interpolation** *(preferred over `referenceImages` so exact flight trajectory locks cleanly from Frame 2 to Frame 1 V2).*
  - **Upload Order:** `image` (first frame) = **R1 (`frame-2-fortress-approach.jpg`)** · `lastFrame` (end frame) = **R2 (`frame-1-dragon-rider-v2-master.jpg`)** · *(omit `referenceImages` so `lastFrame` is honored; optional second test can use `referenceImages: [R2, R3]` without `lastFrame`).*
  - **Aspect Ratio:** `16:9` · **Resolution:** `1080p` (or `4k` if quota allows) · **Duration:** **`8` seconds** *(note: Veo 3.1 single-clip cap is 8 s; do not force 10 s unless extending a second clip).*
  - **Camera Behavior:** Locked-off slow subtle push-in (35–50mm anamorphic), zero shake, horizon level.
  - **Export Format:** MP4 (verify exact codec/bitrate in account; transcode to VP9/AV1 WebM + faststart H.264 MP4 via FFmpeg after approval).
- **Prompt:**
  > *Photorealistic live-action dark medieval fantasy film shot, ARRI Alexa 65 anamorphic 35mm, natural subtle film grain, steady slow cinematic push-in with zero camera shake. Starting exactly from the wide basalt fortress and mountain valley in the first frame, the charcoal-obsidian wyvern dragon (two leathery wings with dark-crimson veined membranes, two hind legs, no extra forelegs, curved weathered horns, long curving articulated tail) carrying its visibly seated, helmeted dark matte steel-armored medieval rider (dark steel bascinet helm, leather-iron saddle harness, taut reins, flowing dark cloak) flies smoothly and naturally from the upper-right distant storm clouds closer and diagonally downward-left across the valley toward the exact position and scale in the final frame. Deliberate, heavy, aerodynamically believable wingbeats ripple the low drifting valley mist and displace cold air. The rider shifts weight subtly and leans naturally into the bank while gripping taut reins; the dark cloak streams continuously backward in the slipstream. Identical basalt castle architecture, stone bridge, jagged slate ridges, tiny warm amber gatehouse window glow, cold steel-blue moonlight rim lighting. Ambient low storm wind and distant heavy wingbeats only; no music, no dialogue. Zero fire, zero teleportation, zero creature morphing, zero castle distortion, zero text, zero logos, zero watermarks, zero CGI game sheen.*
- **Negative Constraints:** `camera shake, teleportation, morphing wings, extra forelegs, missing rider, unhelmeted rider, shrinking dragon, warped castle towers, glowing aura, fire breath, text, watermark, cartoon, anime, stylized CGI, video game graphics.`

---

## 4. Package A2 — Kling AI

- **Verified Provider Capabilities:**
  - Supports **First Frame (Start)** + **Last Frame (End)** interpolation, multi-asset / Omni Reference locking (model-tier dependent), dedicated negative prompt field.
  - Standard clip durations: **`5 s` or `10 s`** (longer on newer tiers).
  - Resolutions: `720p`, `1080p`, `4K` (tier-dependent); Quality modes: Standard vs Professional.
  - Aspect ratios: `16:9`, `9:16`, `1:1`.
  - **Export Format:** Standard **MP4** (no native WebM/VP9 alpha channel export).
- **Proposed Settings:**
  - **Mode:** **Professional / High-Fidelity**, **Start + End Frame** interpolation.
  - **Upload Order:** Start Frame = **R1 (`frame-2-fortress-approach.jpg`)** · End Frame = **R2 (`frame-1-dragon-rider-v2-master.jpg`)** · Element/Character Reference *(only if selected model version allows combining with Start/End frames)* = **R2 (`frame-1-dragon-rider-v2-master.jpg`)**.
  - **Aspect Ratio:** `16:9` · **Resolution:** `1080p` · **Duration:** **`10 s`** (exact 8–10 s target!).
  - **Camera Behavior:** Subtle slow anamorphic drift forward; horizon locked; fortress stays structurally rigid.
- **Prompt:**
  > *Continuous 24fps live-action dark medieval fantasy shot matching HBO prestige VFX quality. From the exact opening composition, the colossal charcoal-black wyvern dragon carrying a helmeted dark matte steel-armored rider (leather saddle, riveted iron harness, taut reins, streaming dark cloak) glides steadily from the distant upper-right storm sky diagonally closer and left-center above the basalt castle towers, arriving smoothly at the exact ending pose. Heavy deliberate aerodynamic wingbeats with realistic muscle compression and crimson membrane translucency catching cold moonlight breaks. Rider remains firmly seated, leaning naturally into the bank with realistic cloak wind physics. Castle stone walls, bridge, mountain ridges, mist, and tiny warm amber gatehouse glow remain completely rigid and consistent.*
- **Dedicated Negative Prompt Field:**
  > `extra limbs, extra forelegs, creature morphing, disappearing rider, unhelmeted head, floating rider, castle distortion, melting towers, sudden cuts, teleportation, camera shake, fire, glowing effects, blurry, flickering, cartoon, anime, video game CGI, text, watermark, logo`

---

## 5. Package A3 — Runway (`gen4_turbo` / Gen-4.5)

- **Verified Provider Capabilities:**
  - **`gen4_turbo` API constraint:** **Strictly first-frame only** (`promptImage` with `position: "first"` — does **NOT** accept `position: "last"`). *(Legacy `gen3a_turbo` and newer multi-keyframe editors like Aleph 2.0 have different keyframe schemas; verify active UI/model in account before running.)*
  - Durations: **`5 s`, `8 s`, or `10 s`** depending on model tier.
  - Landscape `16:9` API resolution: **`1280:720`** (standard HD; additional ratios `1584:672`, `1104:832`).
  - **Export Format:** Standard **MP4** (no native alpha MP4 from `gen4_turbo`).
- **Proposed Settings:**
  - **Model:** **Gen-4.5** (preferred for physical realism if enabled in account) or **`gen4_turbo`**.
  - **Upload Order:** First Frame (`position: "first"`) = **R1 (`frame-2-fortress-approach.jpg`)** *(note: `gen4_turbo` cannot take R2 as `last` frame; alternatively run a second clip starting from R2 for foreground banking if needed).*
  - **Aspect Ratio / Resolution:** `1280:720` (`16:9`) · **Duration:** **`10 s`** (or `8 s` if tier-capped).
  - **Camera Behavior:** Minimal slow forward glide, locked horizon, natural anamorphic depth.
- **Prompt:**
  > *Subtle slow forward-moving live-action medieval fantasy film shot. The charcoal-obsidian wyvern dragon with dark-crimson veined wing membranes, weathered horns, long curving tail, and its clearly visible helmeted dark-steel armored medieval rider gripping leather reins flies smoothly from the upper-right distant storm clouds closer and leftward across the misty basalt mountain valley, banking gently into clear foreground flight above the castle keep. Heavy, realistic aerodynamic wingbeats showing physical weight and wind displacement in the mist; rider leans naturally while cloak streams continuously behind. Rigid basalt fortress architecture, unchanged mountain ridges, cold steel-blue moonlight, tiny warm amber gatehouse window light, natural film grain. No camera shake, no morphing, no fire, no text.*
- **Negative Constraints (include concisely if UI lacks negative field):** Avoid: extra forelegs, rider vanishing or losing helmet, teleporting, castle distortion, fast unnatural crossing, CGI plastic sheen, glowing aura, text, watermark.

---

## 6. Post-Export Acceptance Gate (Before Moving to Full 9 Shots)
- Reject any clip showing: extra forelegs, rider disappearing/floating/unhelmeted, warped castle keep, plastic sheen, unnatural speed jump, or flicker.
- Export clean **MP4** archive master, then inspect frame-by-frame at `24 fps` before approving **POC B** or **Shots 1–9**.
