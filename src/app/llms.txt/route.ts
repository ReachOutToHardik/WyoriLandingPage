import { TOOL_CATEGORIES } from '@/lib/toolsCatalog'
import { POSTS } from '@/lib/blogPosts'

// /llms.txt — a plain-text map of the site for AI assistants and crawlers (llmstxt.org format).
export const dynamic = 'force-static'

const SITE = 'https://www.wyori.app'

export function GET() {
  const lines: string[] = [
    '# Wyori',
    '',
    '> Free online tools that run entirely in the browser: audio cutting, speed and pitch changes, volume and bass boosting, MP3 conversion, PDF tools (including AES-256 password protection) and image compression. Files are processed on the user\'s device and never uploaded. No signup, no watermark.',
    '',
    'Key facts:',
    '- Audio exports are real MP3 (128/192/320 kbps) or WAV files.',
    '- The speed changer time-stretches audio, so pitch stays the same from 0.25x to 4x.',
    '- Protect PDF encrypts with AES-256 (PDF security handler V5/R6) using qpdf compiled to WebAssembly.',
    '- All processing happens client-side; nothing is sent to a server.',
    '',
  ]

  for (const cat of TOOL_CATEGORIES) {
    lines.push(`## ${cat.name}`, '')
    for (const t of cat.tools) lines.push(`- [${t.name}](${SITE}${t.href}): ${t.desc}`)
    lines.push('')
  }

  lines.push('## Guides', '')
  for (const [slug, p] of Object.entries(POSTS)) {
    if (!p.tool) continue
    lines.push(`- [${p.title}](${SITE}/blog/${slug}): ${p.answer ?? p.description}`)
  }
  lines.push('')

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
