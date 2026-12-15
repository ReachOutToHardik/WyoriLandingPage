// pdf-lib is ~170 KB gzipped: load it only when a PDF is actually processed, not with the page.
const loadPdfLib = () => import('pdf-lib')

/**
 * Merge multiple PDF ArrayBuffers into a single PDF Uint8Array.
 */
export async function mergePDFs(pdfBuffers: ArrayBuffer[]): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const mergedPdf = await PDFDocument.create()
  for (const buffer of pdfBuffers) {
    const pdf = await PDFDocument.load(buffer)
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
    copiedPages.forEach((page) => mergedPdf.addPage(page))
  }
  return await mergedPdf.save()
}

/**
 * Split a PDF by specific page indices (1-based array of numbers).
 */
export async function extractPDFPages(pdfBuffer: ArrayBuffer, pageNumbers: number[]): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const srcPdf = await PDFDocument.load(pdfBuffer)
  const newPdf = await PDFDocument.create()
  const pageIndices = pageNumbers.map((n) => n - 1).filter((i) => i >= 0 && i < srcPdf.getPageCount())
  const copiedPages = await newPdf.copyPages(srcPdf, pageIndices)
  copiedPages.forEach((page) => newPdf.addPage(page))
  return await newPdf.save()
}

/**
 * Convert Image ArrayBuffers (JPG/PNG) into a single PDF Uint8Array.
 */
/** Decode any browser-supported image and re-encode it as PNG bytes. */
async function toPngBytes(buffer: ArrayBuffer, type: string): Promise<ArrayBuffer> {
  const bitmap = await createImageBitmap(new Blob([buffer], { type }))
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0)
  bitmap.close()
  const png = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Image conversion failed'))), 'image/png'))
  return png.arrayBuffer()
}

export async function imagesToPDF(imageItems: { buffer: ArrayBuffer; type: string }[]): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.create()
  for (const item of imageItems) {
    let embeddedImg
    if (item.type.includes('png')) {
      embeddedImg = await pdfDoc.embedPng(item.buffer)
    } else if (item.type.includes('jpeg') || item.type.includes('jpg')) {
      embeddedImg = await pdfDoc.embedJpg(item.buffer)
    } else {
      // PDF can only embed PNG and JPEG: redraw anything else (WebP, GIF, BMP, AVIF…) as PNG first
      embeddedImg = await pdfDoc.embedPng(await toPngBytes(item.buffer, item.type))
    }
    const page = pdfDoc.addPage([embeddedImg.width, embeddedImg.height])
    page.drawImage(embeddedImg, {
      x: 0,
      y: 0,
      width: embeddedImg.width,
      height: embeddedImg.height,
    })
  }
  return await pdfDoc.save()
}

/**
 * Rotate specified pages or all pages of a PDF by degrees (90, 180, 270).
 */
export async function rotatePDFPages(pdfBuffer: ArrayBuffer, rotationDegrees: number): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const pages = pdfDoc.getPages()
  pages.forEach((page) => {
    const currentRotation = page.getRotation().angle
    page.setRotation(degrees((currentRotation + rotationDegrees) % 360))
  })
  return await pdfDoc.save()
}

/**
 * Delete specified pages (1-based index) from a PDF.
 */
export async function deletePDFPages(pdfBuffer: ArrayBuffer, pagesToDelete: number[]): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const totalPages = pdfDoc.getPageCount()
  const newPdf = await PDFDocument.create()
  const indicesToKeep = []
  for (let i = 1; i <= totalPages; i++) {
    if (!pagesToDelete.includes(i)) {
      indicesToKeep.push(i - 1)
    }
  }
  if (indicesToKeep.length === 0) {
    throw new Error('Cannot delete all pages from PDF')
  }
  const copiedPages = await newPdf.copyPages(pdfDoc, indicesToKeep)
  copiedPages.forEach((page) => newPdf.addPage(page))
  return await newPdf.save()
}

/**
 * Add page numbers to footer of PDF pages.
 */
export async function addPageNumbersToPDF(
  pdfBuffer: ArrayBuffer,
  formatStr: string = 'Page {n} of {total}',
  position: 'center' | 'right' = 'center'
): Promise<Uint8Array> {
  const { PDFDocument, rgb, StandardFonts } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const pages = pdfDoc.getPages()
  const total = pages.length
  const size = 10
  const margin = 24

  pages.forEach((page, idx) => {
    const { width } = page.getSize()
    const text = formatStr.split('{n}').join(String(idx + 1)).split('{total}').join(String(total))
    const textWidth = font.widthOfTextAtSize(text, size)
    page.drawText(text, {
      x: position === 'right' ? width - margin - textWidth : (width - textWidth) / 2,
      y: 20,
      size,
      font,
      color: rgb(0.3, 0.3, 0.3),
    })
  })
  return await pdfDoc.save()
}

/**
 * Add a diagonal text watermark, centred on every page.
 */
export async function addTextWatermarkToPDF(
  pdfBuffer: ArrayBuffer,
  watermarkText: string,
  opts: { fontSize?: number; opacity?: number } = {}
): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees, StandardFonts } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
  const size = opts.fontSize ?? 42
  const opacity = opts.opacity ?? 0.25
  const angle = Math.PI / 4
  pdfDoc.getPages().forEach((page) => {
    const { width, height } = page.getSize()
    const textWidth = font.widthOfTextAtSize(watermarkText, size)
    const textHeight = font.heightAtSize(size)
    // start point so the rotated text's centre lands on the page centre
    const x = width / 2 - (Math.cos(angle) * textWidth - Math.sin(angle) * textHeight) / 2
    const y = height / 2 - (Math.sin(angle) * textWidth + Math.cos(angle) * textHeight) / 2
    page.drawText(watermarkText, { x, y, size, font, color: rgb(1, 0.35, 0), opacity, rotate: degrees(45) })
  })
  return await pdfDoc.save()
}

/**
 * Download a Uint8Array blob in browser.
 */
export function downloadUint8Array(data: Uint8Array, filename: string) {
  const blob = new Blob([data as unknown as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
