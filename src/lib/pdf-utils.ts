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
export async function imagesToPDF(imageItems: { buffer: ArrayBuffer; type: string }[]): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.create()
  for (const item of imageItems) {
    let embeddedImg
    if (item.type.includes('png')) {
      embeddedImg = await pdfDoc.embedPng(item.buffer)
    } else {
      embeddedImg = await pdfDoc.embedJpg(item.buffer)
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
export async function addPageNumbersToPDF(pdfBuffer: ArrayBuffer, formatStr: string = 'Page {n} of {total}'): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const pages = pdfDoc.getPages()
  const total = pages.length

  pages.forEach((page, idx) => {
    const { width } = page.getSize()
    const pageNumText = formatStr.replace('{n}', String(idx + 1)).replace('{total}', String(total))
    page.drawText(pageNumText, {
      x: width / 2 - 40,
      y: 20,
      size: 10,
      color: rgb(0.3, 0.3, 0.3),
    })
  })
  return await pdfDoc.save()
}

/**
 * Add text watermark to PDF pages.
 */
export async function addTextWatermarkToPDF(pdfBuffer: ArrayBuffer, watermarkText: string): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  const pages = pdfDoc.getPages()
  pages.forEach((page) => {
    const { width, height } = page.getSize()
    page.drawText(watermarkText, {
      x: width / 4,
      y: height / 2,
      size: 42,
      color: rgb(1, 0.35, 0), // Wyori orange (#FF5A00)
      opacity: 0.25,
      rotate: degrees(45),
    })
  })
  return await pdfDoc.save()
}

/**
 * Encrypt PDF with password using pdf-lib permissions.
 */
export async function encryptPDF(pdfBuffer: ArrayBuffer, userPassword: string): Promise<Uint8Array> {
  const { PDFDocument, rgb, degrees } = await loadPdfLib()
  const pdfDoc = await PDFDocument.load(pdfBuffer)
  return await pdfDoc.save({
    userPassword,
    ownerPassword: userPassword + '_owner',
  } as any)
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
