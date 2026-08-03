'use client'

import React, { useEffect, useState } from 'react'
import { FileText, Loader2 } from 'lucide-react'

interface PDFPreviewProps {
  file: File | null
}

export default function PDFViewerPreview({ file }: PDFPreviewProps) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    if (!file) {
      setObjectUrl(null)
      return
    }

    setLoading(true)
    const url = URL.createObjectURL(file)
    setObjectUrl(url)

    const timer = setTimeout(() => setLoading(false), 400)

    return () => {
      clearTimeout(timer)
      URL.revokeObjectURL(url)
    }
  }, [file])

  if (!file) return null

  return (
    <div className="w-full bg-light-gray/40 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-2xl overflow-hidden shadow-inner flex flex-col items-center">
      {/* Header bar */}
      <div className="w-full px-4 py-3 bg-light-gray/80 dark:bg-neutral-900 border-b border-border dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-charcoal dark:text-neutral-300">
        <div className="flex items-center gap-2 truncate">
          <FileText className="w-4 h-4 text-[#FF5A00] shrink-0" />
          <span className="truncate">{file.name}</span>
        </div>
        <span className="text-[10px] text-medium-gray dark:text-neutral-500 uppercase font-mono">
          {(file.size / 1024 / 1024).toFixed(2)} MB • PDF Preview
        </span>
      </div>

      {/* PDF Viewport Frame */}
      <div className="w-full h-[480px] relative bg-neutral-950/20 flex items-center justify-center">
        {loading && (
          <div className="absolute inset-0 bg-card-bg/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-2">
            <Loader2 className="w-7 h-7 text-[#FF5A00] animate-spin" />
            <p className="text-xs font-bold text-charcoal dark:text-white">Rendering PDF Document Preview...</p>
          </div>
        )}

        {objectUrl && (
          <iframe
            src={`${objectUrl}#toolbar=0&navpanes=0`}
            className="w-full h-full border-none rounded-b-2xl"
            title="PDF Preview Document"
          />
        )}
      </div>
    </div>
  )
}
