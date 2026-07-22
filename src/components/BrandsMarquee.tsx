'use client'

/* ─── BRAND DATA (Big logos with official brand colors) ─── */
const brands = [
  {
    name: 'Google',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
    ),
  },
  {
    name: 'Microsoft',
    svg: (
      <svg viewBox="0 0 24 24" className="h-6.5 w-6.5">
        <path d="M0 0h11.377v11.377H0z" fill="#F25022" />
        <path d="M12.623 0H24v11.377H12.623z" fill="#7FBA00" />
        <path d="M0 12.623h11.377V24H0z" fill="#00A4EF" />
        <path d="M12.623 12.623H24V24H12.623z" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#95BF47">
        <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73a.352.352 0 00-.306-.295c-.124-.014-2.708-.048-2.708-.048s-1.795-1.744-1.981-1.935a.455.455 0 00-.263-.126l-.93 22.695zM11.147 7.858s-.985-.517-2.186-.517c-1.768 0-1.856.882-1.856 1.103 0 1.21 3.158 1.675 3.158 4.516 0 2.233-1.416 3.668-3.327 3.668-2.291 0-3.461-1.427-3.461-1.427l.613-2.026s1.205 1.035 2.222 1.035a.907.907 0 00.934-.912c0-1.582-2.592-1.653-2.592-4.251 0-2.186 1.567-4.304 4.734-4.304 1.218 0 1.819.35 1.819.35l-.058 2.765z" />
      </svg>
    ),
  },
  {
    name: 'Spotify',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#1DB954">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: 'Slack',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7">
        <path d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52z" fill="#E01E5A" />
        <path d="M6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313z" fill="#E01E5A" />
        <path d="M8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834z" fill="#36C5F0" />
        <path d="M8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312z" fill="#36C5F0" />
        <path d="M18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834z" fill="#2EB67D" />
        <path d="M17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312z" fill="#2EB67D" />
        <path d="M15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52z" fill="#ECB22E" />
        <path d="M15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" fill="#ECB22E" />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#635BFF">
        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-7.076-2.19l-.893 5.575C4.746 22.77 7.772 24 12.038 24c2.59 0 4.749-.635 6.29-1.866 1.651-1.318 2.506-3.252 2.506-5.629 0-4.128-2.524-5.851-6.858-7.356z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7">
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491z" fill="#FF7262" />
        <path d="M8.148 8.981c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981H8.148z" fill="#F24E1E" />
        <path d="M8.148 17.962c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98H8.148z" fill="#A259FF" />
        <path d="M8.148 24c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.588 4.539z" fill="#0ACF83" />
        <path d="M15.852 17.962c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98h-4.588z" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: 'Airbnb',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#FF5A5F">
        <path d="M12.001 18.275c-1.353-1.697-2.148-3.398-2.553-4.49-.473-1.279-.56-2.217-.56-2.914 0-1.158.466-1.985 1.107-2.482.584-.451 1.263-.641 1.939-.663l.067-.001c.676.022 1.355.212 1.939.664.641.497 1.107 1.324 1.107 2.482 0 .697-.087 1.635-.56 2.914-.405 1.092-1.2 2.793-2.553 4.49zm9.198 1.302c-.285-1.092-.924-2.576-.924-2.576s-2.124 3.514-3.636 5.088c-.427.421-.872.763-1.361 1.017-.496.258-1.06.394-1.671.394h-.004l-.122-.004c-.576-.025-1.126-.156-1.609-.406-.489-.254-.941-.593-1.368-1.013-1.512-1.573-3.636-5.088-3.636-5.088s-.639 1.484-.924 2.576c-.156.597-.226 1.075-.226 1.521 0 1.592.698 2.835 1.588 3.727.89.892 2.08 1.551 3.394 1.929.697.191 1.448.297 2.178.297h.002c.73 0 1.481-.106 2.178-.297 1.314-.378 2.504-1.037 3.394-1.929.89-.892 1.588-2.135 1.588-3.727 0-.446-.07-.924-.226-1.521zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    name: 'Notion',
    svg: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L18.08 2.09c-.42-.326-.98-.7-2.055-.607L3.01 2.74c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.934-.56.934-1.166V6.354c0-.606-.233-.933-.747-.886l-15.177.887c-.56.046-.747.326-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.886.747-.933zM2.332 1.68l13.582-1c1.681-.14 2.101.047 2.801.56l3.874 2.7c.467.326.607.747.607 1.26v16.063c0 1.027-.373 1.633-1.68 1.726l-15.458.934c-.98.047-1.448-.094-1.962-.747l-3.13-4.06c-.56-.747-.793-1.306-.793-1.96V3.5c0-.84.374-1.54 1.168-1.82z" />
      </svg>
    ),
  },
]

/* ─── MARQUEE ROW ─── */

function MarqueeRow({ reverse = false, speed = 35 }: { reverse?: boolean; speed?: number }) {
  return (
    <div className="relative flex overflow-hidden select-none py-3">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-28 md:w-48 bg-gradient-to-r from-[var(--bg-page)] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 md:w-48 bg-gradient-to-l from-[var(--bg-page)] to-transparent z-10 pointer-events-none" />

      {/* Row 1 */}
      <div
        className={`flex shrink-0 items-center justify-around gap-12 md:gap-16 min-w-full ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ '--marquee-speed': `${speed}s` } as React.CSSProperties}
      >
        {brands.map((brand, i) => (
          <div
            key={`${brand.name}-${i}`}
            className="flex items-center gap-3 bg-card-bg/80 border border-border/80 px-6 py-3.5 rounded-2xl shadow-xs hover:border-[#FF5A00]/30 hover:shadow-md hover:scale-[1.03] transition-all duration-300 shrink-0 group cursor-default"
          >
            <span className="group-hover:scale-110 transition-transform duration-300">
              {brand.svg}
            </span>
            <span className="text-[17px] font-extrabold text-charcoal tracking-tight whitespace-nowrap">
              {brand.name}
            </span>
          </div>
        ))}
      </div>

      {/* Duplicate for seamless infinite loop */}
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-around gap-12 md:gap-16 min-w-full ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ '--marquee-speed': `${speed}s` } as React.CSSProperties}
      >
        {brands.map((brand, i) => (
          <div
            key={`${brand.name}-dup-${i}`}
            className="flex items-center gap-3 bg-card-bg/80 border border-border/80 px-6 py-3.5 rounded-2xl shadow-xs hover:border-[#FF5A00]/30 hover:shadow-md hover:scale-[1.03] transition-all duration-300 shrink-0 group cursor-default"
          >
            <span className="group-hover:scale-110 transition-transform duration-300">
              {brand.svg}
            </span>
            <span className="text-[17px] font-extrabold text-charcoal tracking-tight whitespace-nowrap">
              {brand.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── MAIN EXPORT ─── */

export default function BrandsMarquee() {
  return (
    <section className="py-16 md:py-24 overflow-hidden bg-light-gray/30 border-y border-border/60">
      <div className="max-w-4xl mx-auto px-6 text-center mb-12 md:mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/20 text-[#FF5A00] text-[11px] font-bold tracking-wider uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00] animate-pulse"></span>
          Trusted Worldwide
        </div>
        <h2 className="text-[32px] md:text-[46px] font-serif font-extrabold tracking-tight leading-[1.1] text-charcoal mb-4">
          Brands & creators love us
        </h2>
        <p className="text-[15px] md:text-[17px] text-medium-gray leading-relaxed max-w-lg mx-auto">
          Loved by the best companies and people who are serious about their links, brand identity, and conversion.
        </p>
      </div>

      <div className="space-y-6">
        <MarqueeRow speed={35} />
        <MarqueeRow reverse speed={40} />
      </div>
    </section>
  )
}
