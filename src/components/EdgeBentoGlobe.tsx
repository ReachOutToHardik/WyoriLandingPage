'use client'

import dynamic from 'next/dynamic'

const World = dynamic(() => import('@/components/World').then((m) => m.World), {
  ssr: false,
})

const sampleArcs = [
  { order: 1, startLat: 22.5726, startLng: 88.3639, endLat: 37.7749, endLng: -122.4194, arcAlt: 0.3, color: '#FF5A00' }, // India to US
  { order: 2, startLat: 37.7749, startLng: -122.4194, endLat: 51.5074, endLng: -0.1278, arcAlt: 0.2, color: '#FF5A00' },  // US to London
  { order: 3, startLat: 51.5074, startLng: -0.1278, endLat: -33.8688, endLng: 151.2093, arcAlt: 0.4, color: '#3b82f6' },   // London to Sydney
  { order: 4, startLat: -33.8688, startLng: 151.2093, endLat: 22.5726, endLng: 88.3639, arcAlt: 0.3, color: '#3b82f6' },    // Sydney to India
]

const globeConfig = {
  ambientLight: '#ffffff',
  showAtmosphere: true,
  atmosphereColor: '#3b82f6',
  atmosphereAltitude: 0.15,
  autoRotate: true,
  autoRotateSpeed: 0.7,
}

export default function EdgeBentoGlobe() {
  return (
    <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm grid md:grid-cols-2 gap-6 items-center overflow-hidden relative group hover:border-[#FF5A00]/30 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
      {/* Artistic Glowing Backgrounds */}
      <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-[#FF5A00]/10 rounded-full blur-[60px] pointer-events-none transition-all group-hover:bg-[#FF5A00]/15 duration-700"></div>
      <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-blue-500/5 rounded-full blur-[60px] pointer-events-none"></div>
      
      {/* Floating Speed Badge removed */}

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,90,0,0.2)]">
            <svg className="w-4 h-4 text-[#FF5A00]" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2"><path d="M13 3l4 4-4 4M7 17l-4-4 4-4M11 3l-2 14"/></svg>
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-white tracking-tight">Lightning-Fast Redirects</h3>
            <p className="text-[11px] text-[#A3A3A3]">Instantly opens links for your audience</p>
          </div>
        </div>
        <p className="text-[13px] text-[#A3A3A3] leading-relaxed mb-6">
          Your short links load in milliseconds globally. Keep your visitors engaged and prevent them from leaving before your page even loads.
        </p>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/[0.01] border border-white/[0.03] rounded-xl p-3 text-center transition-all group-hover:bg-white/[0.02]">
            <div className="text-lg font-extrabold text-[#FF5A00] tracking-tight">42ms</div>
            <div className="text-[9px] text-[#737373] mt-0.5">redirect speed</div>
          </div>
          <div className="bg-white/[0.01] border border-white/[0.03] rounded-xl p-3 text-center transition-all group-hover:bg-white/[0.02]">
            <div className="text-lg font-extrabold text-white tracking-tight">99.99%</div>
            <div className="text-[9px] text-[#737373] mt-0.5">active uptime</div>
          </div>
          <div className="bg-white/[0.01] border border-white/[0.03] rounded-xl p-3 text-center transition-all group-hover:bg-white/[0.02]">
            <div className="text-lg font-extrabold text-white tracking-tight">300+</div>
            <div className="text-[9px] text-[#737373] mt-0.5">global servers</div>
          </div>
        </div>
      </div>
      <div className="relative h-[250px] w-full flex items-center justify-center overflow-hidden min-h-[220px]">
        <World globeConfig={globeConfig} data={sampleArcs} />
      </div>
    </div>
  )
}
