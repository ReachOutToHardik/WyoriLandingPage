'use client'

/**
 * Render PDF pages to images in the browser with pdf.js 6.5.438 (npm: pdfjs-dist).
 * The library, its worker, cmaps and standard fonts are served from /public/vendor/pdfjs-6.5.438
 * and loaded only when a PDF is opened, so they never touch the page bundle.
 * To update: copy build/pdf.min.mjs, build/pdf.worker.min.mjs, cmaps/, standard_fonts/ and LICENSE
 * from node_modules/pdfjs-dist into a new versioned folder and change BASE.
 */

const BASE = '/vendor/pdfjs-6.5.438'

/* Minimal types for the parts of pdf.js we use. */
interface PdfViewport { width: number; height: number }
export interface PdfPage {
  getViewport(o: { scale: number }): PdfViewport
  render(o: { canvas: HTMLCanvasElement; viewport: PdfViewport; background?: string }): { promise: Promise<void> }
  cleanup(): void
}
export interface PdfDoc {
  numPages: number
  getPage(n: number): Promise<PdfPage>
  destroy(): Promise<void>
}
interface PdfjsLib {
  GlobalWorkerOptions: { workerSrc: string }
  getDocument(o: Record<string, unknown>): { promise: Promise<PdfDoc> }
}

export class PdfPasswordError extends Error {}

let libPromise: Promise<PdfjsLib> | null = null

export function loadPdfjs(): Promise<PdfjsLib> {
  if (!libPromise) {
    const url = BASE + '/pdf.min.mjs'
    libPromise = import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)
      .then((lib: PdfjsLib) => {
        lib.GlobalWorkerOptions.workerSrc = BASE + '/pdf.worker.min.mjs'
        return lib
      })
      .catch((e) => {
        libPromise = null
        throw e
      })
  }
  return libPromise
}

export async function openPdf(data: Uint8Array): Promise<PdfDoc> {
  const lib = await loadPdfjs()
  try {
    return await lib.getDocument({
      data,
      cMapUrl: BASE + '/cmaps/',
      cMapPacked: true,
      standardFontDataUrl: BASE + '/standard_fonts/',
    }).promise
  } catch (e) {
    if ((e as { name?: string })?.name === 'PasswordException') {
      throw new PdfPasswordError('This PDF is password-protected. Remove the password with Unlock PDF first, then convert it.')
    }
    throw e
  }
}

/** Render one page (1-based) to a canvas at the given scale (1 = 72 DPI). */
export async function renderToCanvas(doc: PdfDoc, pageNumber: number, scale: number): Promise<HTMLCanvasElement> {
  const page = await doc.getPage(pageNumber)
  const viewport = page.getViewport({ scale })
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  // white background so JPGs of transparent pages are not black
  await page.render({ canvas, viewport, background: 'rgb(255,255,255)' }).promise
  page.cleanup()
  return canvas
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: 'image/png' | 'image/jpeg', quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create the image'))), type, quality)
  )
}
