# Codex Integration Handover — Future Cinematic Video Layer (Phase 5I.3)

> **DO NOT IMPLEMENT YET.** Wait until actual approved video footage (POC A, POC B, and Shots 1–9) exists locally and passes product-owner visual QA. Never substitute Canvas 2D dragons, CSS flames, static PNG sprites, or placeholder loops.

**Baseline Repository:** `D:\Rohit Srivastava\Recursion-VIII-5I3-DragonRider` (`creative/5i3-dragon-rider`, base `4efb196` + zero-visual-diff backports verified at `0` changed pixels and `24/24` assertions passing).

---

## 1. Non-Negotiable Preservation
- Keep original Phase 5I.3 hero (`hero-castle-*`, `gothic-arch-*`, flanking crimson banners, golden `RECURSION VIII — GAME OF CODES` wordmark, CodeCell logo, single `ENTER THE REALM ↓` CTA). **No** dragon watermark, `Skip intro`, or secondary hero CTA.
- Keep original Great Hall (`great-hall-*`) and **all three official house banner assets** (`house-webdev.webp`, `house-blockchain.webp`, `house-aiml.webp`) intact and clickable.
- Keep all accepted backports intact: `robots: { index: false, follow: false, noarchive: true }`, URL/contact validation, RFC 5545 calendar escaping, 5-state registration config, prize validation, `Soundtrack.tsx` consent flow.

## 2. Hero Opening Video Architecture (Shots 1–4)
- **Initial paint:** Render clean static Phase 5I.3 castle LCP image immediately — zero video bytes requested before first paint/interaction.
- **Scroll-controlled playback:** Map scroll progress across Chapter I (`#summoning`) smoothly to **forward-only shot progression** (`currentTime` quantized with `requestAnimationFrame` throttling + keyframe-dense GOP encoding).
  - Stopping scroll holds the frame naturally.
  - **Backward scroll:** Use controlled shot fade / cut-to-clean-state or forward-biased re-entry — **never** blindly scrub raw wingbeats backward into unnatural reversed flight.
- **Architectural occlusion:** Layer approved foreground `gothic-arch-*` and keep wordmark/CTA above the sky plane where believable so the dragon passes behind foreground stone without permanently obscuring typography or CTAs.
- **Non-hijacking:** Never intercept wheel/touch/keyboard scrolling, never trap focus, keep chapter rail anchor jumps instantaneous.

## 3. Great Hall Sequential Reveals (Shots 5–9)
- Render official HTML/WebP banners (`house-webdev.webp`, `house-blockchain.webp`, `house-aiml.webp`) intact with dynamic warm illumination overlay synchronized to fire timestamps; never replace official banners with baked generative art.
- Trigger sequentially (**Web Dev → Blockchain → AI/ML**) with natural transition continuity between shots; allow **immediate direct banner click** to bypass cinematic playback and reveal the track brief immediately.
- Add accessible `Skip` / `Pause` controls scoped discreetly to the Great Hall sequence (not polluting the opening hero).

## 4. Responsive Encoding, Delivery & Deferred Loading
- **Separate desktop (`16:9`) and mobile (`9:16` / portrait crop)** assets — never stretch desktop widescreen onto portrait phones.
- **FFmpeg delivery targets** *(require installing `ffmpeg`)*:
  - Primary: VP9/AV1 `.webm` (keyframe interval `<= 0.5–1 s` for clean seeking, `-an` stripped audio unless synced stem chosen).
  - Fallback: H.264 `.mp4` (`-movflags +faststart`, `yuv420p`, short GOP).
  - Verify actual alpha-channel decoding across Chromium + Safari (HEVC alpha) **before** relying on transparent videos; prefer exact full-plate composites matched to `hero-castle-*` / `great-hall-*` if haloing occurs.
- Load video lazily via `IntersectionObserver` / post-LCP idle trigger (`preload="none"` initially); serve crisp poster frame fallback on error/timeout.

## 5. Accessibility & Audio Consent
- **`prefers-reduced-motion: reduce`:** Skip all video loading entirely and render the clean static Phase 5I.3 hero & Great Hall immediately.
- **Content independence:** All event info, tracks, rules, timeline, prize, FAQs, and registration state remain readable semantic HTML even if video decoding fails.
- **Audio:** Keep Foley SFX stems (wingbeats, flame roar, ember decay) **separate** from *Uprising* (`uprising-theme.{ogg,mp3}`) and **strictly gated** behind the existing header audio consent toggle — zero autoplay before explicit user consent.

## 6. Performance Verification Gates (After Footage Integration)
- Verify desktop & mobile **LCP** remains anchored to static hero castle image (zero regression from video bundle).
- Verify **CLS = 0**, zero horizontal overflow (`320–1920 px`), zero console/page errors, clean memory release when navigating off-chapter, and HTTP `206` byte-range streaming on both `.webm` and `.mp4`.
- Re-run `tsc`, scoped `eslint`, `npm run build`, `creative-gate/regression/test_5i3_data.mjs` (24 assertions), and matched desktop/mobile Playwright captures + physical-device playback check on mid-range Android before promoting to preview.
