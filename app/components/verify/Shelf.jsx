// Illustrated kirana shelf drawn on a 480 × 300 grid. Detection overlays share the same grid.

const JARS = [34, 54, 74, 94, 114]
const FACING = [179, 200, 221, 242, 263, 284]
const BOTTLES = [318, 332, 346, 360, 374, 388, 402, 416, 430]
const ROW2 = [
  [30, 22, 30, 'gold'], [54, 18, 24, 'pearl'], [74, 26, 34, 'oxide'], [102, 18, 26, 'amber'],
  [122, 22, 32, 'pearl'], [146, 26, 28, 'gold'], [174, 18, 34, 'teal'], [194, 24, 26, 'pearl'],
  [220, 20, 30, 'gold'], [242, 26, 34, 'oxide'], [270, 18, 24, 'amber'], [290, 22, 30, 'pearl'],
  [314, 26, 28, 'teal'], [342, 18, 32, 'gold'], [362, 24, 26, 'pearl'], [388, 20, 34, 'oxide'],
  [410, 24, 28, 'gold'], [436, 16, 24, 'pearl'],
]
const ROW3 = [
  [30, 34, 38, 'oxide'], [68, 30, 32, 'gold'], [102, 36, 40, 'teal'], [142, 30, 34, 'pearl'],
  [176, 34, 38, 'gold'], [214, 30, 30, 'oxide'], [248, 36, 40, 'amber'], [288, 30, 34, 'teal'],
  [322, 34, 38, 'gold'], [360, 30, 32, 'pearl'], [394, 36, 40, 'oxide'], [434, 20, 30, 'gold'],
]
const SACHETS = Array.from({ length: 7 }, (_, i) => i)

export function Shelf({ id, banner = true }) {
  return (
    <svg className="vf-svg" viewBox="0 0 480 300" aria-hidden="true">
      <defs>
        <pattern id={`${id}-rib`} width="480" height="5" patternUnits="userSpaceOnUse">
          <rect className="s-shutter" width="480" height="5" />
          <rect className="s-rib" y="4" width="480" height="1" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="50%" cy="0%" r="75%">
          <stop offset="0" stopColor="#f0c88a" stopOpacity="0.32" />
          <stop offset="1" stopColor="#f0c88a" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
        </filter>
      </defs>

      <rect className="s-facade" width="480" height="300" />
      <rect className="s-back" x="18" y="68" width="444" height="196" />
      <rect x="18" y="68" width="444" height="196" fill={`url(#${id}-glow)`} />

      <rect width="480" height="22" fill={`url(#${id}-rib)`} />
      <rect className="s-edge" y="20" width="480" height="4" />

      <rect className="s-amber" x="20" y="28" width="440" height="32" rx="3" />
      <text className="s-sign" x="240" y="49" textAnchor="middle">SRI VENKATESHWARA GENERAL STORES</text>
      <rect className="s-tube" x="160" y="63" width="160" height="3" rx="1.5" />

      {banner && (
        <g>
          <path className="s-string" d="M178 68v10M302 68v10" />
          <rect className="s-oxide" x="170" y="78" width="140" height="22" rx="2" />
          <text className="s-banner" x="240" y="92.5" textAnchor="middle">ESTATE TEA · NEW PACK</text>
        </g>
      )}

      {[150, 200, 250].map((y) => <rect className="s-wood" key={y} x="22" y={y} width="436" height="5" />)}

      {JARS.map((x) => (
        <g key={x}>
          <rect className="s-glass" x={x} y="126" width="15" height="24" rx="4" />
          <rect className="s-amber" x={x + 1} y="122" width="13" height="5" rx="1" />
        </g>
      ))}

      {FACING.map((x) => (
        <g key={x}>
          <rect className="s-amber" x={x} y="122" width="17" height="28" rx="1.5" />
          <rect className="s-ink" x={x} y="129" width="17" height="4" />
          <circle className="s-pearl" cx={x + 8.5} cy="141" r="3" />
        </g>
      ))}

      {BOTTLES.map((x) => (
        <g key={x}>
          <rect className="s-teal" x={x} y="124" width="10" height="26" rx="3" />
          <rect className="s-teal" x={x + 3} y="118" width="4" height="7" />
        </g>
      ))}

      {ROW2.map(([x, w, h, c]) => <rect className={`s-${c}`} key={x} x={x} y={200 - h} width={w} height={h} rx="1.5" />)}

      <rect className="s-amber" x="120" y="198" width="200" height="9" />
      <text className="s-strip" x="220" y="204.8" textAnchor="middle">ESTATE TEA · ₹10 OFF · ESTATE TEA</text>

      {ROW3.map(([x, w, h, c]) => <rect className={`s-${c}`} key={x} x={x} y={250 - h} width={w} height={h} rx="5" />)}

      {[24, 446].map((x) =>
        SACHETS.map((i) => (
          <rect className={i % 2 ? 's-gold' : 's-amber'} key={`${x}-${i}`} x={x} y={72 + i * 11} width="10" height="10" rx="1" />
        )),
      )}

      <rect className="s-counter" y="262" width="480" height="38" />
      <rect className="s-wood" y="262" width="480" height="5" />
      <rect className="s-desk" x="196" y="274" width="88" height="18" rx="2" />
      <text className="s-counter-t" x="240" y="286" textAnchor="middle">UPI · CASH</text>

      <rect width="480" height="300" filter={`url(#${id}-grain)`} opacity="0.14" />
    </svg>
  )
}

const STREETS = 'M0 62H480M0 168H480M0 246H480M96 0V300M214 0V300M352 0V300M0 300L250 0M300 300L480 108'

export function GeoMap({ ring, pinX, pinY, pinDrop }) {
  return (
    <svg className="vf-svg" viewBox="0 0 480 300" aria-hidden="true">
      <rect className="s-ink" width="480" height="300" />
      {[[10, 10, 76, 42], [110, 10, 94, 42], [228, 10, 114, 42], [366, 10, 104, 42], [10, 76, 76, 82], [110, 76, 94, 82],
        [228, 76, 114, 82], [366, 76, 104, 82], [10, 182, 76, 54], [110, 182, 94, 54], [228, 182, 114, 54], [366, 182, 104, 54],
        [10, 258, 76, 34], [110, 258, 94, 34], [228, 258, 114, 34], [366, 258, 104, 34]].map(([x, y, w, h]) => (
        <rect className="m-block" key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" />
      ))}
      <path className="m-street" d={STREETS} />
      <circle className="m-fence-fill" cx="282" cy="118" r="44" style={{ opacity: ring * 0.9 }} />
      <circle className="m-fence" cx="282" cy="118" r="44" pathLength="1" style={{ strokeDashoffset: 1 - ring }} />
      <circle className="m-target" cx="282" cy="118" r="3" />
      <g style={{ transform: `translate(${pinX}px, ${pinY}px)` }}>
        <ellipse className="m-shadow" cx="0" cy="0" rx={6 + pinDrop * 2} ry="2.5" />
        <path className="m-pin" d="M0 0c-8-12-12-17-12-23a12 12 0 0 1 24 0c0 6-4 11-12 23z" style={{ transform: `translateY(${(1 - pinDrop) * -46}px)` }} />
      </g>
    </svg>
  )
}
