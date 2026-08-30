/**
 * High-performance client-side image compression engine with binary search
 * to hit exact target file sizes in KB without uploading to any server.
 */

export interface CompressedImageResult {
  id: string
  file: File
  originalSize: number
  compressedSize: number
  blob: Blob
  url: string
  originalUrl: string
  quality: number
  originalWidth: number
  originalHeight: number
  compressedWidth: number
  compressedHeight: number
  savedPercent: number
  format: 'image/jpeg' | 'image/webp' | 'image/png'
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = (e) => {
      URL.revokeObjectURL(url)
      reject(e)
    }
    img.src = url
  })
}

export async function compressImageToTargetKB(
  file: File,
  targetKB: number,
  format: 'image/jpeg' | 'image/webp' | 'image/png' = 'image/jpeg'
): Promise<CompressedImageResult> {
  const targetBytes = targetKB * 1024
  const img = await loadImage(file)

  const originalWidth = img.naturalWidth
  const originalHeight = img.naturalHeight
  const originalSize = file.size
  const originalUrl = URL.createObjectURL(file)

  let currentWidth = originalWidth
  let currentHeight = originalHeight

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: false })!

  let bestBlob: Blob | null = null
  let bestQ = 0.85

  // If PNG is selected and target is very small, we automatically use WebP or JPEG with white background
  const actualFormat = format === 'image/png' && targetKB < 200 ? 'image/webp' : format

  // Binary search over dimensions and quality
  // Up to 4 dimension reduction passes if resolution is too massive for the target KB
  for (let pass = 0; pass < 4; pass++) {
    canvas.width = currentWidth
    canvas.height = currentHeight
    ctx.clearRect(0, 0, currentWidth, currentHeight)

    // White background for JPEG conversion
    if (actualFormat === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, currentWidth, currentHeight)
    }
    ctx.drawImage(img, 0, 0, currentWidth, currentHeight)

    let minQ = 0.05
    let maxQ = 0.98

    for (let iter = 0; iter < 7; iter++) {
      const q = (minQ + maxQ) / 2
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, actualFormat, q))
      if (!blob) break

      if (blob.size <= targetBytes) {
        bestBlob = blob
        bestQ = q
        minQ = q // Try higher quality
      } else {
        maxQ = q // Exceeded target, lower quality
      }
    }

    // If we achieved a file under targetBytes, we have our answer
    if (bestBlob && bestBlob.size <= targetBytes) {
      break
    }

    // Downscale dimensions by 25% if image is physically too large to compress into target KB
    currentWidth = Math.max(100, Math.round(currentWidth * 0.75))
    currentHeight = Math.max(100, Math.round(currentHeight * 0.75))
  }

  // Fallback if still slightly over
  if (!bestBlob) {
    bestBlob = (await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, actualFormat, 0.1))) || file
  }

  const compressedSize = bestBlob.size
  const savedPercent = Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))

  return {
    id: `${file.name}-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    file,
    originalSize,
    compressedSize,
    blob: bestBlob,
    url: URL.createObjectURL(bestBlob),
    originalUrl,
    quality: Math.round(bestQ * 100),
    originalWidth,
    originalHeight,
    compressedWidth: currentWidth,
    compressedHeight: currentHeight,
    savedPercent,
    format: actualFormat,
  }
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}
