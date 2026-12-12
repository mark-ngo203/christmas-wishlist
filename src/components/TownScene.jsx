// Decorative night scene: sky, moon, an old snowy town along the bottom,
// and a gas street lamp. Everything is fixed behind the page content.

const SNOW = '#e9eef6'
const GROUND = 240

// Small seeded random generator so the skyline looks the same on every load.
function seeded(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function makeBuilding(rnd, key, x, w, h, roof, fill, litChance, windowColor) {
  const top = GROUND - h
  const peak = roof === 'gable' ? w * 0.45 : 0
  const parts = []

  let d
  if (roof === 'gable') {
    d = `M${x} ${GROUND} V${top} L${x + w / 2} ${top - peak} L${x + w} ${top} V${GROUND} Z`
  } else if (roof === 'step') {
    d = `M${x} ${GROUND} V${top} H${x + w * 0.2} V${top - 10} H${x + w * 0.4} V${top - 18} H${x + w * 0.6} V${top - 10} H${x + w * 0.8} V${top} H${x + w} V${GROUND} Z`
  } else {
    d = `M${x} ${GROUND} V${top} H${x + w} V${GROUND} Z`
  }
  parts.push(<path key="body" d={d} fill={fill} />)

  // Snow on the roof
  if (roof === 'gable') {
    parts.push(
      <path
        key="snow"
        d={`M${x - 2} ${top + 1} L${x + w / 2} ${top - peak - 2} L${x + w + 2} ${top + 1} L${x + w / 2} ${top - peak + 5} Z`}
        fill={SNOW}
        opacity="0.85"
      />,
    )
  } else {
    parts.push(
      <rect key="snow" x={x - 1} y={top - 2} width={w + 2} height="4" rx="2" fill={SNOW} opacity="0.8" />,
    )
  }

  // Chimney
  if (rnd() > 0.5) {
    const cx = x + w * (0.2 + rnd() * 0.5)
    const cy = top - peak * 0.7 - 16
    parts.push(<rect key="chimney" x={cx} y={cy} width="9" height="22" fill={fill} />)
    parts.push(<rect key="chimney-snow" x={cx - 1} y={cy - 2} width="11" height="3" fill={SNOW} opacity="0.8" />)
  }

  // Windows
  const cols = Math.max(1, Math.floor((w - 10) / 18))
  const rows = Math.max(1, Math.floor((h - 26) / 26))
  const gap = (w - cols * 9) / (cols + 1)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = rnd() < litChance
      parts.push(
        <rect
          key={`w${r}-${c}`}
          x={x + gap + c * (9 + gap)}
          y={top + 14 + r * 26}
          width="9"
          height="13"
          rx="1"
          fill={lit ? windowColor : '#0a0f1c'}
          opacity={lit ? 0.95 : 0.6}
        />,
      )
    }
  }

  return <g key={key}>{parts}</g>
}

function buildSkyline() {
  const rnd = seeded(7)
  const far = []
  const near = []
  const roofs = ['gable', 'flat', 'step']

  for (let x = -20, i = 0; x < 1460; i++) {
    const w = 50 + rnd() * 60
    const h = 70 + rnd() * 80
    far.push(makeBuilding(rnd, `f${i}`, x, w, h, roofs[Math.floor(rnd() * 3)], '#16223a', 0.25, '#c99a50'))
    x += w - 4
  }
  for (let x = 60, i = 0; x < 1460; i++) {
    const w = 70 + rnd() * 70
    const h = 50 + rnd() * 60
    near.push(makeBuilding(rnd, `n${i}`, x, w, h, rnd() > 0.35 ? 'gable' : 'flat', '#0a1120', 0.45, '#ffbe63'))
    x += w + rnd() * 10
  }
  return { far, near }
}

function Steeple({ x = 1010 }) {
  return (
    <g>
      <path d={`M${x} ${GROUND} V110 L${x + 22} 40 L${x + 44} 110 V${GROUND} Z`} fill="#16223a" />
      <circle cx={x + 22} cy="125" r="9" fill="#e8c97e" opacity="0.85" />
      <path d={`M${x + 22} 125 v-6 M${x + 22} 125 h5`} stroke="#16223a" strokeWidth="1.5" />
    </g>
  )
}

function StreetLamp() {
  return (
    <div className="lamp">
      <div className="lamp__glow" />
      <svg viewBox="0 0 120 600">
        <defs>
          <linearGradient id="lamp-iron" x1="0" x2="1">
            <stop offset="0" stopColor="#0b0d12" />
            <stop offset=".5" stopColor="#262a33" />
            <stop offset="1" stopColor="#0b0d12" />
          </linearGradient>
          <radialGradient id="lamp-flame" cx=".5" cy=".55" r=".6">
            <stop offset="0" stopColor="#fff4d6" />
            <stop offset=".5" stopColor="#ffc766" />
            <stop offset="1" stopColor="#e08a2a" />
          </radialGradient>
        </defs>
        {/* lantern */}
        <path d="M60 18 L80 40 L40 40 Z" fill="url(#lamp-iron)" />
        <circle cx="60" cy="14" r="4" fill="#262a33" />
        <rect x="36" y="40" width="48" height="5" fill="#1a1d24" />
        <path d="M40 45 L80 45 L74 100 L46 100 Z" fill="url(#lamp-flame)" opacity=".95" />
        <path d="M40 45 L80 45 L74 100 L46 100 Z M60 45 L60 100" fill="none" stroke="#14161c" strokeWidth="2.5" />
        <rect x="42" y="100" width="36" height="6" fill="#1a1d24" />
        <path d="M50 106 L70 106 L64 122 L56 122 Z" fill="url(#lamp-iron)" />
        <path d="M38 40 Q60 30 82 40 Q78 36 60 33 Q42 36 38 40Z" fill="#f2f5fa" />
        {/* scrollwork arms */}
        <path d="M56 140 C30 140 30 120 44 116 M64 140 C90 140 90 120 76 116" fill="none" stroke="#1a1d24" strokeWidth="3" />
        {/* post */}
        <path d="M55 122 L65 122 L64 540 L56 540 Z" fill="url(#lamp-iron)" />
        <rect x="51" y="200" width="18" height="7" rx="2" fill="#1a1d24" />
        <rect x="51" y="420" width="18" height="7" rx="2" fill="#1a1d24" />
        {/* wreath */}
        <circle cx="60" cy="250" r="15" fill="none" stroke="#2f5a3a" strokeWidth="7" />
        <circle cx="60" cy="250" r="15" fill="none" stroke="#3f7a4c" strokeWidth="3" strokeDasharray="3 4" />
        <path d="M56 262 l-6 16 M64 262 l6 16" stroke="#a8323a" strokeWidth="4" />
        <circle cx="60" cy="263" r="4" fill="#a8323a" />
        {/* base */}
        <path d="M50 540 L70 540 L78 580 L42 580 Z" fill="url(#lamp-iron)" />
        <rect x="36" y="580" width="48" height="20" fill="#14161c" />
        <ellipse cx="60" cy="582" rx="34" ry="5" fill="#eef2f8" />
      </svg>
    </div>
  )
}

// The skyline never changes, so build it once when the module loads.
const { far, near } = buildSkyline()

export default function TownScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="sky" />
      <div className="moon" />
      <div className="town">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice">
          <g>{far}</g>
          <Steeple />
          <g>{near}</g>
          <path d="M0 232 Q360 222 720 230 T1440 228 V240 H0 Z" fill="#dfe6f0" />
        </svg>
      </div>
      <StreetLamp />
    </div>
  )
}
