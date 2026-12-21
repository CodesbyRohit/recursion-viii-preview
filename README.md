# Recursion VIII — Game of Codes

A standalone web preview for RGIT CodeCell’s two-day hackathon. The page walks visitors through eight chapters, from the welcome and competition tracks to the Royal Treasury, FAQ, and registration updates.

**[Open the Vercel preview](https://recursion-viii-preview.vercel.app/recursion-2027)**

## Run locally

Clone this repository, then run the following from its root with Python 3:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

On Windows, use `py` if `python` isn’t available. Open [the local preview](http://127.0.0.1:4173/recursion-2027.html). No npm install or build is needed in this repository. Don’t open the HTML by double-clicking it: the page uses root-relative asset URLs.

## Repository layout

- `recursion-2027.html` — exported event page.
- `recursion-2027/` — images, audio, and cinematic assets.
- `_next/static/` — compiled JavaScript, styles, and fonts.
- `creative-gate/` — creative production references.
- `vercel.json` — redirects, clean URLs, and deployment configuration.

This is the **static preview export**, not the editable Next.js source. Treat compiled files as generated output when rebuilding from the source project.

## Review before sharing

1. Check the Chapters menu and chapter links on mobile and desktop.
2. In Chapter VI, test **Replay throne impact with sound**, silent replay, and Skip. Verify the entire reveal with reduced motion off, and check the fallback with reduced motion on.
3. Check the soundtrack toggle and credit. Sound is opt-in.
4. Confirm current dates, rules, prize details, and registration status with the organizers before treating the preview as the official event page.

`main` feeds the Vercel preview. The Chapter VI review branch has automatic Vercel deployment disabled. Keep review-only changes off `main` until they’re approved. The page carries a no-index header; that is not access control.

Music and imagery remain the property of their respective rights holders. Don’t redistribute assets outside the approved preview without permission.
