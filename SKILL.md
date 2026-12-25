# UI Component Skill — agent workflow

Use this skill when a user asks to browse, recreate, collect or combine UI components for a
project, or when composing a new page/demo from Magic Hand's visual language.

## 1. Read the catalog

- `catalog.json` has `baseCss`, `components[]` and metadata. Each component has `id`,
  `name`, `category`, `tagline`, `description`, `tags`, `tokens`, `source`, `notes` and a
  self-contained `preview` (`html` + `css`).
- Load only the entries you need; every preview is HTML/CSS that can be rendered directly in
  a sandboxed iframe. `tokens.css` defines the light/dark CSS variables used by previews.

## 2. Choose or compose

- **Showcase existing work:** reference components by `id` — never retype their markup.
- **Recompose:** start from catalog components and combine their DOM/CSS into a new
  component. Keep the Magic Hand tokens and use `--archive-ease` for interactive motion.
- **Build an HTML demo page:** return one self-contained `preview.html` + `preview.css`
  pair; no external network requests or remote images. Keep scripts optional and safe.

## 3. Output contract for UILab

UILab asks the Magic Hand agent for a fenced `magic-uilab` JSON block:

```json
{
  "title": "Optional new board title",
  "subtitle": "Optional subtitle",
  "add": [
    { "componentId": "task-summary-card", "caption": "Optional caption" },
    {
      "kind": "component",
      "title": "Curved Task Row",
      "description": "Task card linked by a bloom curve.",
      "tokens": ["--archive-ease", "--highlight"],
      "preview": { "html": "...", "css": "..." }
    },
    {
      "kind": "demo",
      "title": "Onboarding Demo",
      "description": "A small HTML page combining the composer and focus sheet.",
      "preview": { "html": "...", "css": "..." }
    }
  ],
  "remove": ["existing-item-id"]
}
```

`kind` defaults to `component`. `remove` is optional. `add` may mix catalog references,
new components and demo pages. Keep preview HTML/CSS compact (under ~40k chars each) and
avoid external assets.

## 4. Accumulating externally

New components should be written back to this repo under `components/<id>/` (meta + preview
files), then `node build-catalog.mjs`, commit/push, and run `npm run uilab:sync` in
`magichand-new` so UILab's snapshot is updated. Do not put user project boards here; boards
are local browser data in UILab.
