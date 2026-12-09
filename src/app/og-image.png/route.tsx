import { ImageResponse } from 'next/og'

// Served at /og-image.png — the social preview image every page points to.
export const dynamic = 'force-static'

const bars = [18, 34, 52, 40, 70, 96, 62, 84, 120, 88, 60, 104, 140, 96, 72, 110, 80, 56, 92, 64, 44, 76, 50, 30, 46, 26, 16]

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0A0A',
          padding: '64px 72px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: '#FF5A00',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            W
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>wyori</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, display: 'flex', flexWrap: 'wrap' }}>
            Free tools that run&nbsp;<span style={{ color: '#FF5A00' }}>in your browser</span>
          </div>
          <div style={{ fontSize: 30, color: '#A3A3A3' }}>Audio · PDF · Image · Calculators — no upload, no signup</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 140 }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: 22,
                height: h,
                borderRadius: 11,
                background: i >= 7 && i <= 17 ? '#FF5A00' : '#2A2A2A',
              }}
            />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
