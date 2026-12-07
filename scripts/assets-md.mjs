// Generates ASSETS.md (the image shot list) from src/data/assets.ts.
// Run: npm run assets
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { stripTypeScriptTypes } from 'node:module'

const src = readFileSync(resolve('src/data/assets.ts'), 'utf8')
const js = stripTypeScriptTypes(src)
const tmp = resolve('node_modules/.tmp-assets.mjs')
writeFileSync(tmp, js)
const { assets } = await import(pathToFileURL(tmp).href)

const groups = {}
for (const [key, a] of Object.entries(assets)) {
  const folder = a.src.split('/')[2]
  ;(groups[folder] ??= []).push({ key, ...a })
}
let md = `# Image shot list\n\nGenerated from \`src/data/assets.ts\` (run \`npm run assets\` to refresh).\n\nSave each image at the exact path under \`public\`. The site picks it up automatically; until then a labelled placeholder shows.\n\n- **AI** = generate in ChatGPT with the prompt.\n- **YOUR PHOTO** = use a real photo or logo from Konnect (don't AI-generate real projects or people).\n- **Transparent PNG** = the background must be transparent (parallax layers). If ChatGPT gives a solid background, remove it (e.g. remove.bg) before saving.\n- Export JPGs at ~80% quality; keep each under ~400 KB (hero sky under ~600 KB).\n\n`
for (const [folder, list] of Object.entries(groups)) {
  md += `## ${folder}\n\n`
  for (const a of list) {
    const have = existsSync(resolve('public' + a.src)) ? ' ✅' : ''
    const kind = a.source === 'client' ? 'YOUR PHOTO' : 'AI'
    md += `### \`public${a.src}\`${have}\n${a.width}×${a.height} · ${kind}${a.transparent ? ' · **Transparent PNG**' : ''}\n\n`
    if (a.prompt) md += `> ${a.prompt}\n\n`
  }
}
writeFileSync(resolve('ASSETS.md'), md)
console.log('Wrote ASSETS.md with', Object.keys(assets).length, 'images')
