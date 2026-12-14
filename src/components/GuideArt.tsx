/**
 * Explanatory SVG diagrams for the guides. Theme-aware via the site's CSS variables,
 * so they work in light and dark mode, and weigh a few hundred bytes each.
 */

export type ArtKind = 'cut' | 'ringtone' | 'pitch' | 'pdf-lock' | 'convert' | 'extract' | 'volume' | 'speed'

const O = '#FF5A00'
const INK = 'var(--text-page)'
const MUTED = 'var(--text-muted)'
const CARD = 'var(--card-bg)'
const LINE = 'var(--border-page)'
const SOFT = 'var(--light-gray-bg)'

const wave = [10, 22, 34, 26, 44, 58, 40, 52, 70, 50, 36, 62, 80, 56, 42, 66, 48, 34, 54, 38, 26, 44, 30, 18, 28, 16, 10]

function Bars({ x, y, w, h, scale = 1, color = MUTED, opacity = 0.45, from = -1, to = -1, sel = O }: { x: number; y: number; w: number; h: number; scale?: number; color?: string; opacity?: number; from?: number; to?: number; sel?: string }) {
  const step = w / wave.length
  return (
    <g>
      {wave.map((v, i) => {
        const bh = Math.min(h, v * scale * (h / 80))
        const inSel = i >= from && i <= to
        return <rect key={i} x={x + i * step} y={y + (h - bh) / 2} width={step * 0.55} height={bh} rx={step * 0.27} fill={inSel ? sel : color} opacity={inSel ? 1 : opacity} />
      })}
    </g>
  )
}

const T = ({ x, y, children, size = 13, color = INK, weight = 700, anchor = 'middle' as 'start' | 'middle' | 'end' }: { x: number; y: number; children: React.ReactNode; size?: number; color?: string; weight?: number; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} fontFamily="ui-sans-serif, system-ui, sans-serif">
    {children}
  </text>
)

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 640 260" className="w-full h-auto" role="img" aria-label={label}>
      <rect x="1" y="1" width="638" height="258" rx="18" fill={SOFT} stroke={LINE} />
      {children}
    </svg>
  )
}

function Cut() {
  return (
    <Frame label="A waveform with the selected part between the Start and End markers highlighted in orange; only that part is exported">
      <Bars x={50} y={60} w={540} h={110} from={8} to={17} />
      <rect x={50 + 8 * 20 - 3} y={50} width={6} height={130} rx={3} fill={O} />
      <rect x={50 + 18 * 20 - 8} y={50} width={6} height={130} rx={3} fill={O} />
      <rect x={50 + 8 * 20} y={50} width={10 * 20 - 5} height={130} fill={O} opacity={0.1} />
      <T x={50 + 8 * 20} y={40} color={O}>Start 0:12.4</T>
      <T x={50 + 18 * 20 - 5} y={40} color={O}>End 0:41.0</T>
      <T x={320} y={215} size={14}>Only the orange selection is kept</T>
      <T x={320} y={236} size={12} color={MUTED} weight={500}>Drag the edges or type exact times, then export MP3</T>
    </Frame>
  )
}

function Ringtone() {
  return (
    <Frame label="A song is cut to a 30-second clip with a fade in and fade out, then saved as a phone ringtone">
      <Bars x={30} y={70} w={300} h={90} from={9} to={17} />
      <T x={180} y={50} size={12} color={MUTED} weight={600}>Full song</T>
      <path d="M345 115 h40" stroke={INK} strokeWidth={3} markerEnd="url(#ga-arrow)" />
      <defs>
        <marker id="ga-arrow" markerWidth="12" markerHeight="12" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L10,5 L0,10 z" fill={INK} />
        </marker>
      </defs>
      <rect x={410} y={30} width={140} height={200} rx={22} fill={CARD} stroke={LINE} strokeWidth={2} />
      <rect x={455} y={42} width={50} height={6} rx={3} fill={LINE} />
      {/* fade envelope */}
      <path d="M428 150 L450 105 L510 105 L532 150" fill="none" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <T x={480} y={95} size={11} color={MUTED} weight={600}>fade in · fade out</T>
      <circle cx={480} cy={185} r={18} fill={O} />
      <path d="M472 190 q8 -18 16 0 z M478 193 h4" stroke="#fff" strokeWidth={2} fill="#fff" />
      <T x={480} y={222} size={12}>30 s ringtone</T>
    </Frame>
  )
}

function Pitch() {
  const white = Array.from({ length: 14 })
  const blackAt = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12]
  return (
    <Frame label="Piano keys showing a song moved down two semitones, from E to D, while the tempo stays the same">
      {white.map((_, i) => (
        <rect key={i} x={68 + i * 36} y={50} width={34} height={130} rx={4} fill={i === 2 ? O : i === 1 ? '#FFD2B8' : CARD} stroke={LINE} />
      ))}
      {blackAt.map((i) => (
        <rect key={i} x={68 + i * 36 + 24} y={50} width={22} height={80} rx={3} fill={INK} opacity={0.85} />
      ))}
      <T x={68 + 2 * 36 + 17} y={200} color={O}>E</T>
      <T x={68 + 1 * 36 + 17} y={200} color={O} weight={600}>D</T>
      <path d={`M${68 + 2 * 36 + 17} 44 Q ${68 + 1.5 * 36 + 17} 14 ${68 + 1 * 36 + 19} 42`} fill="none" stroke={O} strokeWidth={3} markerEnd="url(#ga-arrow2)" />
      <defs>
        <marker id="ga-arrow2" markerWidth="12" markerHeight="12" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L10,5 L0,10 z" fill={O} />
        </marker>
      </defs>
      <T x={400} y={215} size={14} anchor="start">−2 semitones = 2 keys lower</T>
      <T x={400} y={236} size={12} color={MUTED} weight={500} anchor="start">Tempo and length stay the same</T>
    </Frame>
  )
}

function PdfLock() {
  return (
    <Frame label="A PDF document locked with a padlock labelled AES-256, encrypted on the device without uploading">
      <rect x={110} y={30} width={150} height={196} rx={14} fill={CARD} stroke={LINE} strokeWidth={2} />
      <rect x={110} y={30} width={150} height={40} rx={14} fill="#E5322D" />
      <rect x={110} y={56} width={150} height={14} fill="#E5322D" />
      <T x={185} y={57} size={16} color="#fff" weight={800}>PDF</T>
      {[92, 110, 128, 146, 164, 182].map((y, i) => (
        <rect key={y} x={128} y={y} width={i % 2 ? 80 : 112} height={7} rx={3.5} fill={MUTED} opacity={0.35} />
      ))}
      <g transform="translate(225 120)">
        <path d="M18 34 v-14 a22 22 0 0 1 44 0 v14" fill="none" stroke={INK} strokeWidth={7} />
        <rect x={6} y={32} width={68} height={56} rx={10} fill={O} />
        <circle cx={40} cy={56} r={7} fill="#fff" />
        <rect x={37} y={58} width={6} height={14} rx={3} fill="#fff" />
      </g>
      <T x={420} y={100} size={22} anchor="start">AES-256</T>
      <T x={420} y={126} size={13} color={MUTED} weight={500} anchor="start">Opens only with your password</T>
      <T x={420} y={160} size={13} color={MUTED} weight={500} anchor="start">Encrypted on your device,</T>
      <T x={420} y={180} size={13} color={MUTED} weight={500} anchor="start">never uploaded</T>
    </Frame>
  )
}

function FileCard({ x, label, color, sub }: { x: number; label: string; color: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={45} width={150} height={170} rx={16} fill={CARD} stroke={LINE} strokeWidth={2} />
      <rect x={x + 20} y={68} width={110} height={34} rx={8} fill={color} />
      <T x={x + 75} y={91} size={16} color="#fff" weight={800}>{label}</T>
      <Bars x={x + 18} y={118} w={118} h={50} color={color} opacity={0.6} />
      <T x={x + 75} y={196} size={12} color={MUTED} weight={600}>{sub}</T>
    </g>
  )
}

function Convert() {
  return (
    <Frame label="An M4A file such as an iPhone voice memo converted into an MP3 file that plays everywhere">
      <FileCard x={90} label="M4A" color="#7C3AED" sub="iPhone voice memo" />
      <path d="M262 130 h110" stroke={INK} strokeWidth={3} markerEnd="url(#ga-arrow3)" />
      <defs>
        <marker id="ga-arrow3" markerWidth="12" markerHeight="12" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L10,5 L0,10 z" fill={INK} />
        </marker>
      </defs>
      <T x={317} y={118} size={12} color={MUTED} weight={600}>128–320 kbps</T>
      <FileCard x={400} label="MP3" color={O} sub="plays everywhere" />
    </Frame>
  )
}

function Extract() {
  return (
    <Frame label="The audio track is taken out of a video file and saved as an MP3">
      <rect x={70} y={45} width={210} height={150} rx={14} fill={INK} opacity={0.9} />
      <path d="M160 95 l40 25 l-40 25 z" fill="#fff" />
      <rect x={70} y={170} width={210} height={25} fill={O} opacity={0.9} />
      <T x={175} y={187} size={11} color="#fff" weight={700}>audio track</T>
      <T x={175} y={222} size={12} color={MUTED} weight={600}>MP4 · WebM · MOV</T>
      <path d="M300 120 h80" stroke={INK} strokeWidth={3} markerEnd="url(#ga-arrow4)" />
      <defs>
        <marker id="ga-arrow4" markerWidth="12" markerHeight="12" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L10,5 L0,10 z" fill={INK} />
        </marker>
      </defs>
      <FileCard x={410} label="MP3" color={O} sub="just the sound" />
    </Frame>
  )
}

function Volume() {
  return (
    <Frame label="Quiet audio before boosting and louder audio after, with a limiter line that stops peaks from clipping">
      <T x={170} y={36} size={12} color={MUTED} weight={600}>Before: too quiet</T>
      <Bars x={40} y={60} w={260} h={130} scale={0.35} color={MUTED} opacity={0.7} />
      <T x={470} y={36} size={12} color={MUTED} weight={600}>After 200% + limiter</T>
      <Bars x={340} y={60} w={260} h={130} scale={1.35} color={O} opacity={1} />
      <line x1={330} y1={66} x2={610} y2={66} stroke="#16A34A" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={330} y1={184} x2={610} y2={184} stroke="#16A34A" strokeWidth={2} strokeDasharray="6 5" />
      <T x={470} y={222} size={12} color="#16A34A">Peaks held under the ceiling, so no crackle</T>
    </Frame>
  )
}

function Speed() {
  return (
    <Frame label="The same audio at normal speed and at 2x speed: half the length, same pitch">
      <T x={40} y={60} size={13} anchor="start">1×</T>
      <Bars x={80} y={36} w={520} h={60} color={MUTED} opacity={0.6} />
      <T x={40} y={150} size={13} anchor="start" color={O}>2×</T>
      <Bars x={80} y={126} w={260} h={60} color={O} opacity={1} />
      <T x={470} y={150} size={14} anchor="middle">Half the length</T>
      <T x={470} y={172} size={12} color={MUTED} weight={500}>same pitch, no chipmunk voice</T>
      <T x={320} y={232} size={12} color={MUTED} weight={600}>Time-stretching removes tiny slices of sound instead of playing it faster</T>
    </Frame>
  )
}

const MAP: Record<ArtKind, () => React.ReactElement> = {
  cut: Cut,
  ringtone: Ringtone,
  pitch: Pitch,
  'pdf-lock': PdfLock,
  convert: Convert,
  extract: Extract,
  volume: Volume,
  speed: Speed,
}

export default function GuideArt({ kind }: { kind: ArtKind }) {
  const Art = MAP[kind]
  return <Art />
}
