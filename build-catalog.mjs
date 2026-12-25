#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const componentsDir = path.join(ROOT, 'components')
const baseCss = fs.readFileSync(path.join(ROOT, 'tokens.css'), 'utf8').trim()

const components = fs.readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(componentsDir, entry.name, 'meta.json')))
  .map((entry) => {
    const dir = path.join(componentsDir, entry.name)
    const meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'))
    const html = fs.readFileSync(path.join(dir, 'preview.html'), 'utf8').trim()
    const css = fs.readFileSync(path.join(dir, 'preview.css'), 'utf8').trim()
    if (!meta.id || meta.id !== entry.name) throw new Error(`component id mismatch: ${entry.name}`)
    return {
      id: meta.id,
      name: meta.name,
      category: meta.category,
      tagline: meta.tagline,
      description: meta.description,
      tags: meta.tags ?? [],
      tokens: meta.tokens ?? [],
      source: meta.source ?? '',
      notes: meta.notes ?? [],
      preview: { html, css },
    }
  })
  .sort((a, b) => a.name.localeCompare(b.name))

const catalog = {
  schemaVersion: 1,
  name: 'Magic Hand UI Component Skill',
  repo: 'wohaoshuai/ui-component-skill',
  description: 'Curated UI components and motion/design guidelines from the Magic Hand main app, plus recompositions created in UILab.',
  updatedAt: new Date().toISOString(),
  baseCss,
  components,
}
fs.writeFileSync(path.join(ROOT, 'catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`)
console.log(`Built catalog.json with ${components.length} components (${catalog.components.map((c) => c.id).join(', ')})`)
