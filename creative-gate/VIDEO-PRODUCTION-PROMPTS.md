# Five Cinematic Video Production Prompts — The Three Kingdoms (Runway / Veo / Kling)

> **Continuity Lock:** Generate **Frame 1** first and obtain product-owner approval. Feed **Frame 1** (master dragon + rider + saddle + armor) AND **`5i3-03-great-hall-1440.png`** (locked Great Hall architecture + three banner positions) as image-to-video reference inputs into EVERY clip below.
>
> **Global Continuity Parameters (Append to Every Prompt):**  
> `Locked dark gothic medieval Great Hall with tall basalt stone columns, high lancet windows casting cold slate-blue moonlight, three hanging fabric banners left-to-right (ivory direwolf, crimson golden-lion, charcoal red-three-headed-dragon), fixed subtle wide-angle camera matching reference, exact same colossal charcoal-obsidian dragon with tattered dark-crimson wing membranes, weathered curved horns, dark leather-and-iron saddle harness, single armored human rider in dark flowing cloak seated firmly behind neck spikes. Photorealistic live-action fantasy film cinematography, natural 24fps weight, zero teleportation, zero sudden cuts, zero text, zero logos, zero UI.`

---

## Clip 1 — Dragon-and-Rider Arrival (`beat-a-arrival`, 5–6 s)
- **Start Reference:** Empty original Great Hall (`5i3-03-great-hall-1440.png`).
- **End Pose Lock:** Dragon hovering slowly in upper-left midground facing slightly right-downward toward the **ivory direwolf banner**, wings sweeping wide, rider leaning forward with reins braced.
- **Prompt:**  
  > *From the deep shadowed upper-left gothic vault archway of the dark medieval Great Hall, the colossal charcoal-obsidian dragon carrying its visibly seated armored cloaked rider enters slowly at believable heavy speed. Weighty deliberate wingbeats displace cold drifting dust and faint mist shafts in the moonlight. Scales catch cool slate rim light; the rider's cloak streams naturally backward. The dragon banks smoothly into a controlled hover left-of-center, turning its horned head calmly toward the hanging ivory direwolf banner on the left. No fire yet. Steady cinematic 24fps camera.*

## Clip 2 — Web Development Banner Fire Breath (`beat-b-webdev-fire`, 5–6 s)
- **Start Reference:** Exact last frame of Clip 1.
- **End Pose Lock:** Dragon finished exhaling, settling into a calm hover just left of center, beginning to bank rightward toward the center crimson lion banner. **Ivory direwolf banner completely intact, warm residual amber glow & dissipating embers/smoke.**
- **Prompt:**  
  > *Continuing seamlessly from the hover facing the left ivory direwolf banner: the dragon draws its muscular chest back briefly, lowers its horned head along the exact vector toward the ivory banner, jaws part revealing heat-lit inner throat, and emits a short realistic turbulent stream of orange-gold fire directly from its open mouth toward the banner's lower edge. Natural flame turbulence, trailing dark smoke, drifting embers, and dynamic warm amber firelight bouncing across the surrounding carved basalt pillars and ivory velvet fabric. The rider braces solidly in the leather-iron saddle. The fire stops naturally; the ivory direwolf banner remains completely intact and unburned, softly glowing with residual embers as the dragon begins banking smoothly rightward.*

## Clip 3 — Blockchain Banner Fire Breath (`beat-c-blockchain-fire`, 5–6 s)
- **Start Reference:** Exact last frame of Clip 2.
- **End Pose Lock:** Dragon hovering center-right after banking past the crimson lion banner, starting smooth sweep toward the right charcoal three-headed dragon banner. **Crimson lion banner completely intact, glowing warmly with fading smoke.**
- **Prompt:**  
  > *Continuing seamlessly with zero cut: the dragon and rider execute one heavy wingbeat repositioning continuously across the central Great Hall toward the center crimson golden-lion banner. The dragon turns its head down-center toward the lion sigil, jaws open, and exhales a short controlled turbulent flame stream originating directly from its mouth. Warm amber-crimson firelight washes dynamically across the gold-embroidered lion, crimson velvet folds, and tall gothic stone columns; realistic wisps of dark smoke drift upward into the cold moonlight shafts. Rider shifts weight smoothly with the dragon's recoil. The flame cuts off cleanly leaving the crimson banner intact and luminous as the dragon sweeps gracefully toward the right banner.*

## Clip 4 — AI/ML Banner Fire Breath (`beat-d-aiml-fire`, 5–6 s)
- **Start Reference:** Exact last frame of Clip 3.
- **End Pose Lock:** Dragon hovering upper-right above the charcoal three-headed dragon banner, wings lifted preparing to climb upward into the shadowed vault. **All three banners intact, softly ember-lit.**
- **Prompt:**  
  > *Continuing seamlessly with zero teleportation: the dragon and rider glide smoothly across to the right-hand charcoal-black banner bearing the crimson three-headed dragon sigil. Slight natural variation in subtle camera push-in. The dragon angles its head toward the dark banner, opens its jaws, and breathes a vivid, realistic turbulent stream of fire straight from its mouth. Fiery amber highlights reveal fine charcoal fabric texture, woven border detail, and crimson dragon embroidery without burning or obscuring the sigil. Embers spiral upward through curling smoke while cold moonlight contrasts softly from high gothic lancets. Rider stays firmly seated in the saddle. Fire ends smoothly as the dragon draws its wings up to ascend.*

## Clip 5 — Dragon-and-Rider Departure (`beat-e-departure`, 5–6 s)
- **Start Reference:** Exact last frame of Clip 4.
- **End Pose Lock:** Empty original Great Hall atmosphere — all three official banners intact and clearly legible, faint dissipating embers & smoke fading into cool moonlight.
- **Prompt:**  
  > *Continuing seamlessly: with two massive, weighty downstrokes that ripple dust through the vaulted air, the dragon and seated armored rider bank powerfully upward and away into the shadowed upper-right gothic arches of the Great Hall, receding organically into darkness until out of frame. Trailing sparks fade gently; lingering warm firelight across the stone pillars cools gradually back to the original cold slate-blue moonlight atmosphere of the Great Hall. All three hanging banners remain completely intact, softly swaying in the settling air current.*

---

### Post-Production Delivery Spec (For Web Integration)
- **Primary Web Format:** VP9/AV1 `.webm` (transparent alpha if composited over live HTML banners, OR full Great Hall plate composite matching `5i3-03-great-hall-1440.png` exactly) + H.264 `.mp4` fallback.
- **Frame Rate & Encoding:** `24 fps`, `1280×720`–`1920×1080` desktop (`≤ 2.2 MB`/clip), `720×1280` mobile (`≤ 1.2 MB`/clip), `-movflags +faststart`.
- **Audio:** Generate **separate** Foley SFX stems (heavy wingbeats, jaw ignition + fire roar, crackling ember decay) — do NOT bake music over the opt-in *Uprising* soundtrack.
- **Accessibility:** Always allow direct banner clicks, `Skip`, `Mute`, and instant static Phase 5I.3 fallback under `prefers-reduced-motion`.
