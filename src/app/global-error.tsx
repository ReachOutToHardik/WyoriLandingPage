'use client'

import React from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body style={{
        margin: 0,
        backgroundColor: '#09090b',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{
          maxWidth: '460px',
          width: '90%',
          padding: '32px',
          backgroundColor: '#111113',
          border: '1px solid #27272a',
          borderRadius: '20px',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 12px 0', color: '#ff4d00' }}>
            Wyori Application Error
          </h2>
          <p style={{ fontSize: '14px', color: '#a1a1aa', margin: '0 0 24px 0' }}>
            A critical system error occurred. Click below to reload.
          </p>
          <button
            onClick={() => reset()}
            style={{
              padding: '12px 24px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: '#ff4d00',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  )
}
