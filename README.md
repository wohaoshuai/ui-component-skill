# UI Component Skill

A curated, agent-readable library of UI components and design guidelines extracted from
Magic Hand's main app. It is the external source of truth behind `/UILab` in
`magichand-new`: UILab syncs a snapshot of `catalog.json` and showcases these components
on its boards.

## What lives here

| Path | Purpose |
| --- | --- |
| `catalog.json` | Generated component catalog consumed by UILab (schema v1, includes tokens + previews) |
| `tokens.css` | Magic Hand light/dark tokens and preview base styles |
| `components/<id>/meta.json` | Component metadata: name, category, tags, tokens, source, notes |
| `components/<id>/preview.html` / `.css` | Self-contained live preview source |
| `build-catalog.mjs` | Rebuilds `catalog.json` from `components/*` + `tokens.css` |
| `SKILL.md` | Agent workflow for browsing, composing and adding components |
| `sources.md` | Where each highlighted component comes from in Magic Hand |

## Current highlights (first pass)

1. **Task Summary Card** — compact paper plate with status pill, prompt, footer, hover lift and yellow focus ring.
2. **Bloom Curved Connector** — 1px cubic bezier `bloomLinkPath` with spring draw-in and cool/warm/hot tones.
3. **Focus Reading Sheet** — morphing reading panel at the 130% focus scale with Copy/Close bar.
4. **Prompt Composer** — quiet glass prompt pill that expands into a focused workspace.
5. **Topbar Glass Controls** — transparent topbar with status, activity, links and the Aa text-size stepper.
6. **Procedural Task Art** — deterministic seeded paper covers (palettes + geometric SVG layouts).
7. **Design Tokens & Motion Curve** — paper/ink/surface/live/highlight tokens and `--archive-ease`.

## Adding a component

```sh
mkdir -p components/my-component
# add meta.json, preview.html, preview.css
node build-catalog.mjs
cd ../magichand-new && npm run uilab:sync
```

Keep previews self-contained (no network requests, no external assets), use tokens from
`tokens.css`, and support `[data-theme='dark']`. See `components/README.md` for the file
contract.

## Design rules distilled from Magic Hand

- **Paper first.** Warm white paper (`#fff`) and near-black ink (`#111110`) are the default;
  dark mode is true black paper with warm off-white ink.
- **Hairlines, not borders.** 1px strokes at 8–14% ink opacity separate surfaces; heavy
  outlines are reserved for focus.
- **One motion curve.** `--archive-ease: cubic-bezier(0.22, 1, 0.36, 1)` drives menu, card,
  overlay and layout transitions. Reduced motion turns transitions off.
- **Quiet chrome.** Topbar controls float in translucent glass capsules; the rest of the
  canvas stays open.
- **Compact plates, generous reading.** Board cards are dense and tabular; the focus/sheet
  view switches to a calmer, larger reading scale.
- **Status as a quiet signal.** Small dots and micro-caps pills (RUNNING / DONE / NOTE)
  carry state instead of loud banners.
