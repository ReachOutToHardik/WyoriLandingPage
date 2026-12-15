// Write src/lib/lastmod.json: for every route, the date its source files last changed.
// The sitemap uses these instead of "now", so <lastmod> only moves when a page really changes.
// Run before committing page changes:  npm run lastmod
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

const today = new Date().toISOString().slice(0, 10)
const sh = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim()

/** Latest change date of any of the given paths: today if uncommitted, else the last commit. */
function changed(paths) {
  const existing = paths.filter((p) => fs.existsSync(p))
  if (!existing.length) return null
  const q = existing.map((p) => `"${p}"`).join(' ')
  if (sh(`git status --porcelain -- ${q}`)) return today
  const d = sh(`git log -1 --format=%cs -- ${q}`)
  return d || today
}

// Shared files that change what a whole group of pages shows
const SHARED = {
  audio: ['src/components/AudioStudioWorkspace.tsx', 'src/components/AudioToolPage.tsx', 'src/lib/audioEngine.ts'],
  pdf: ['src/components/ToolContent.tsx', 'src/lib/toolContent.ts', 'src/lib/pdf-utils.ts'],
  calc: ['src/lib/calculatorToolsData.ts', 'src/components/CalculatorLayout.tsx'],
  image: ['src/lib/imageCompressionTargets.ts', 'src/components/ImageCompressorWorkspace.tsx'],
}
const AUDIO = ['audio-trimmer', 'audio-speed-changer', 'volume-booster', 'audio-extractor', 'mp3-converter', 'pitch-changer', 'bass-booster', 'reverse-audio', 'ringtone-maker', 'voice-recorder', 'whatsapp-audio-to-mp3', 'wav-to-mp3', 'flac-to-mp3', 'ogg-to-mp3', 'mp3-to-wav']
const PDF = ['merge-pdf', 'split-pdf', 'pdf-to-image', 'image-to-pdf', 'protect-pdf', 'unlock-pdf', 'rotate-pdf', 'delete-pdf-pages', 'add-watermark', 'add-page-numbers']

const out = {}
out['/'] = changed(['src/app/page.tsx'])
out['/tools'] = changed(['src/app/tools/page.tsx', 'src/lib/toolsCatalog.ts'])

for (const dir of fs.readdirSync('src/app/tools', { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const slug = dir.name
  const group = AUDIO.includes(slug) ? SHARED.audio : PDF.includes(slug) ? SHARED.pdf : slug.includes('compress') || slug === 'image-compressor' ? SHARED.image : SHARED.calc
  out[`/tools/${slug}`] = changed([path.join('src/app/tools', slug), ...group])
}
for (const lang of ['es', 'id', 'hi']) {
  out[`/${lang}`] = changed([`src/app/${lang}`, `src/lib/i18n/${lang}.ts`, 'src/components/LocalizedHub.tsx'])
  out[`/${lang}/*`] = changed([`src/app/${lang}`, `src/lib/i18n/${lang}.ts`, 'src/components/LocalizedToolPage.tsx', ...SHARED.audio])
}
for (const p of ['blog', 'about', 'contact', 'privacy', 'terms', 'url-shortener']) out[`/${p}`] = changed([`src/app/${p}`])

fs.writeFileSync('src/lib/lastmod.json', JSON.stringify(out, null, 2) + '\n')
console.log(`lastmod: wrote ${Object.keys(out).length} routes`)
