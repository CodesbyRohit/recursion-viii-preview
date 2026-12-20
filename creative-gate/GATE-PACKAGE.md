# Phase 5I.3 Creative Acceptance Gate — Dragon & Rider Enhancement

**Locked Baseline:** Candidate D — **Phase 5I.3** (`4efb196356656ab8971a21acebdd39f574a34ba4` / preview `4464da7`)  
**Isolated Candidate Workspace:** `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider` (branch `creative/5i3-dragon-rider`, `origin` push `DISABLED`)  
**Bundle Verification:** `Recursion-VIII-Phase-5I3-4efb196.bundle` — `SHA-256: 4ad040bd0e13fb874f8c357b1163e2ef477a90aa2f368bfdf07c896f697a1cd7` (**MATCHED**, `git bundle verify: okay`)  
**Local Preview Command:**
```powershell
python -m http.server 3216 --directory "D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider\creative-gate\preview-5i3"
```
Open: `http://127.0.0.1:3216/recursion-2027.html`

---

## 1. Fresh Verified Baseline Screenshots (`creative-gate/screenshots/`)
- `5i3-01-hero-1440.png` — Original castle, gothic arch, crimson banners, golden wordmark, CodeCell logo, single `ENTER THE REALM ↓` CTA
- `5i3-02-courtyard-1440.png` — Original fortress courtyard
- `5i3-03-great-hall-1440.png` — **Primary target stage:** Original Great Hall with the 3 official banners (Web Dev direwolf, Blockchain lion, AI/ML three-headed dragon)
- `5i3-04-decree-1440.png` — Original Royal Decree
- `5i3-05-treasury-1440.png` — Original `₹3,00,000` Royal Treasury
- `5i3-06-summons-1440.png` — Original FAQ & Registration Pending panel
- `5i3-07-hero-390.png` / `5i3-08-great-hall-390.png` — Mobile baselines

---

## 2. Selective Engineering Backport Plan (`4efb196` → `creative/5i3-dragon-rider`)

| Improvement | Source | Visual Impact on 5I.3? | Decision |
|---|---|---|---|
| `robots: { index: false, follow: false, noarchive: true }` + `webLink` canonical/OG guards | `layout.tsx` | **None** | **BACKPORT** |
| `external` link safety (`target="_blank" rel="noopener noreferrer"`) on open registration | `ChapterNavigation.tsx` | **None** | **BACKPORT** |
| Chapter rail `data-label` topic tooltips (`Home`, `About`, `Domains`, ...) | `ChapterNavigation.tsx` | Minimal, hover-only | **OPTIONAL** |
| `validateEventConfig()`, `escapeICS()`, `contactLink()`, 5-state `registrationView()` | `src/data/recursion-2027.ts` | **None** | **BACKPORT** |
| Confirmed prize `breakdown` / `conditions` support (inactive while `status: "artwork"`) | `Prize.tsx` | **None** | **BACKPORT** |
| Phase 5I.2/5I.3 opt-in *Uprising* audio (`HTTP 206`) | Already in `4efb196` | **Preserved** | **KEEP** |
| Phase 5K dragon head behind arch, 2nd hero CTA, `SKIP INTRO`, `ENTER KINGDOM →` modal | Phase 5K/5K.1 | **Changes approved hero/hall** | **DO NOT BACKPORT** |
| Canvas 2D mesh dragon rig (`ArticulatedDragon.tsx`) & Project Westeros | Phase 5K.1 / Westeros | **Rejected** | **DO NOT BACKPORT** |

---

## 3. Five Approved Concept Frames — Quota Status (BLOCKED)
- **Single Probe Result (`Frame 1 — The Dragon Rider`):**  
  `RESOURCE_EXHAUSTED (HTTP 429): You have exhausted your capacity on this model. Your quota will reset after 1h45m35s` (checked ~16:53 IST → **approx reset ~18:38 IST**).
- Zero retries performed; zero inferior placeholder substitutes generated.
- **Ready-to-Run Consistency Chain (once quota resets ~18:38 IST):**
  1. Generate **Frame 1** (Dragon + Rider above original `5i3-01-hero-1440` castle) → lock exact dragon scale/horn/wing & rider cloak/saddle silhouette as master reference.
  2. Reference Frame 1 + `5i3-03-great-hall-1440` to generate **Frame 2** (Arrival at Great Hall), **Frame 3** (First Fire Breath aimed straight at **Web Development direwolf banner**), **Frame 4** (Intact banner lit warmly with smoke/embers + readable track reveal), **Frame 5** (Departure into upper Great Hall vaults).

---

## 4. Three Kingdoms Storyboard (Original Great Hall Preserved)
1. **Beat A — Arrival:** Dragon + visibly seated armored/cloaked rider enter naturally from upper-left shadowed gothic arch; weighty wingbeats establish massive scale.
2. **Beat B — Web Development (Ivory Direwolf Banner):** Dragon banks before left banner, turns head toward it, jaws open, short turbulent flame stream emits from mouth illuminating stone columns & ivory fabric; banner stays intact as Web Dev brief reveals beneath.
3. **Beat C — Blockchain (Crimson Lion Banner):** Continuous flight reposition (no teleport!) across hall to center banner; synchronized fire breath, warm glow & roar; Blockchain brief reveals.
4. **Beat D — AI/ML (Charcoal Three-Headed Dragon Banner):** Sweeps smoothly to right banner; varied camera framing + third fire breath; AI/ML brief reveals.
5. **Beat E — Departure:** Dragon + rider depart upward into vaulted shadows; atmosphere calms back to original Great Hall.

---

## 5. Production Video / 3D Asset Requirements & Strategy
- **Recommended Pipeline:** Pre-rendered **cinematic video compositing** (`.webm` VP9/AV1 alpha + `.mp4` fallback) generated via **Veo / Runway / Kling / Blender Cycles** using the 5 approved concept frames as start/end keyframes, composited strictly inside Chapter III (`#houses`) — delivers true film-grade dragon anatomy, rider cloth physics, volumetric fire turbulence, smoke dissipation, and real warm stone bounce lighting without `8–15 MB` real-time WebGL mobile GPU risk.
- **Required Production Assets (All Missing Locally):**
  - 5 matched seamless video clips (`beat-a-arrival`, `beat-b-webdev-fire`, `beat-c-blockchain-fire`, `beat-d-aiml-fire`, `beat-e-departure`) OR 1 rigged Blender **GLB** dragon+rider (`fly_loop`, `bank_left`, `bank_right`, `hover_breathe_fire`, `depart`).
  - Realistic turbulent fire plume VFX & smoke/ember overlays (if composited separately).
  - Licensed/original Foley stems (weighty wingbeats, jaw ignition/roar, warm crackle — separate from *Uprising*).
- **UX & Accessibility Guarantees:** Direct banner click bypasses animation immediately, `Skip` / `Pause` / `Mute` controls, and instant clean static Phase 5I.3 reveal under `prefers-reduced-motion` or no-WebGL.

---

## 6. Stop Gate — Awaiting Product-Owner Approval
Zero commits, pushes, merges, deployments, or dragon-sequence implementation performed.
