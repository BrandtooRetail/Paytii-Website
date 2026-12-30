const ink = '#213c33'

function Pack({ x, y, s = 1, orange = false }) {
  const front = orange ? '#eb7847' : '#225649'
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 16 -9 71 -2 55 8Z" fill="#e1c794"/><path d="m55 8 16 -10 0 79 -16 11Z" fill={orange ? '#a84a29' : '#173b32'}/>
    <g transform="skewY(8)"><rect width="55" height="80" fill={front}/><path d="M0 4h55M0 75h55" stroke="#dac49b" strokeDasharray="2 2"/>
      <circle cx="27" cy="24" r="13" fill="#f3d9a1"/><path d="m14 28 9 -10 5 6 5 -8 8 13" fill={front}/>
      <text x="27" y="52" textAnchor="middle" fill="#fff0ca" fontSize="16" fontFamily="Georgia" fontWeight="bold">TEA</text>
      <text x="27" y="64" textAnchor="middle" fill="#ffebbc" fontSize="5.6" letterSpacing="2">C.T.C.</text>
    </g></g>
}

function Box({ x, y, s = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#916841" strokeWidth="1">
    <path d="M0 0 39 -24 125 -12 86 13Z" fill="#e7bd83"/><path d="M0 0 86 13v63L0 62Z" fill="#cca071"/><path d="m86 13 39 -25v62L86 76Z" fill="#af7c4c"/>
    <path d="m36 5 40 -24 13 2 -40 24v19l-13 -2Z" fill="#f3d69d" stroke="none"/>
    <g transform="skewY(9)" fill={ink} stroke="none"><text x="10" y="41" fontSize="9" fontFamily="monospace">CTC / 012</text><path d="M11 46h2v8h-2zm4 0h1v8h-1zm3 0h3v8h-3zm5 0h1v8h-1zm3 0h2v8h-2z"/></g></g>
}

export default function CounterScene({ index }) {
  const id = `plate-${index}`
  return <svg viewBox="0 0 560 370" width="100%" height="100%" focusable="false" aria-hidden="true">
    <defs>
      <pattern id={`${id}-grid`} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0v26" fill="none" stroke={ink} strokeWidth=".6" opacity=".16"/></pattern>
      <pattern id={`${id}-grain`} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#362f21" opacity=".16"/></pattern>
      <linearGradient id={`${id}-light`} x2="1" y2="1"><stop stopColor="#f5ebd4"/><stop offset="1" stopColor={['#cbceae','#a8c4ba','#c8bc9e'][index]}/></linearGradient>
    </defs>
    <rect width="560" height="370" fill={`url(#${id}-light)`}/><rect width="560" height="370" fill={`url(#${id}-grid)`}/>
    <circle cx="375" cy="118" r="101" fill="#fff1cd" opacity=".66"/>
    {index === 0 && <g>
      <path d="M0 0h330L0 172Z" fill="#f9f2d9" opacity=".6"/>
      <g transform="translate(46 60) rotate(-5)"><path d="M0 0h172v43H0z" fill="#f7edcf" stroke={ink}/><text x="86" y="28" fill={ink} textAnchor="middle" fontSize="19" fontWeight="bold" fontFamily="Georgia">PROVISION STORE</text></g>
      <path d="M0 124 185 144v6L0 130Z" fill="#898c6f"/>
      {[0,1,2,3].map((n) => <Pack key={n} x={-6+n*43} y={91+n*4} s={.42} orange={n%2===0}/>)}
    </g>}
    {index === 1 && <g transform="translate(43 53)"><rect width="151" height="98" rx="3" fill="#eadfc4" stroke="#9eac98"/><path d="m6 11 137 0m-137 72h137" stroke="#8e9a88"/><text x="14" y="32" fill={ink} fontSize="9" fontFamily="monospace">CAMPAIGN PLANNING</text><path d="M17 65 45 49 67 55 91 39 116 45" fill="none" stroke="#39725e" strokeWidth="3"/></g>}
    {index === 2 && <g><path d="M25 51h176v108H25z" fill="#b7b49e"/>{[0,1,2,3,4,5].map(n=><path key={n} d={`M29 ${60+n*17}h168`} stroke="#929581" strokeWidth="3"/>)}<text x="357" y="77" fill="#657763" fontSize="15" fontFamily="monospace">BAY / 03</text></g>}
    <path d="m-40 233 215 -103 418 61 -192 113Z" fill="#ecd4a7"/><path d="m-40 233 441 71v100L-40 335Z" fill="#376353"/><path d="m401 304 192 -113v109L401 404Z" fill="#254e43"/>
    <path d="m-40 233 441 71 192 -113" fill="none" stroke="#f6e5bb" strokeWidth="7"/>
    <path d="m-30 260 423 69m-423 -47 423 69m-423 -47 423 69" fill="none" stroke="#88a188" opacity=".55"/>
    {index === 0 && <g>
      <ellipse cx="265" cy="217" rx="173" ry="25" fill="#7d704d" opacity=".19"/>
      <Pack x={284} y={106} s={1.16}/><Pack x={354} y={122} s={.96} orange/><Pack x={306} y={158} s={.92}/>
      <g transform="matrix(.96,.15,-.15,.97,143,108)"><rect x="-3" y="3" width="87" height="139" rx="10" fill="#162e27"/><rect width="83" height="135" rx="9" fill="#314c42"/><rect x="5" y="7" width="73" height="120" rx="5" fill="#f7edce"/><path d="M8 15h67v27H8z" fill="#245746"/><text x="14" y="32" fill="#fff3d4" fontSize="11" fontWeight="bold">PAYTII</text><text x="13" y="59" fontSize="7" fill={ink}>SCHEME / 012</text><text x="12" y="81" fontSize="19" fontFamily="Georgia" fill={ink}>12 packs</text><path d="M13 90h54m-54 5h37" stroke="#a9ab8e"/><rect x="13" y="104" width="54" height="13" rx="2" fill="#f88547"/></g>
    </g>}
    {index === 1 && <g><ellipse cx="275" cy="213" rx="140" ry="21" fill="#857550" opacity=".2"/>
      <g transform="translate(161 88) skewY(8)"><path d="M77 106h11v18h27v6H49v-6h28Z" fill="#53695e"/><rect width="168" height="106" rx="5" fill="#243f35"/><rect x="6" y="6" width="156" height="94" fill="#faf0d7"/><path d="M6 6h156v21H6z" fill="#275b48"/><text x="14" y="20" fontSize="8" fill="#fff5da">PAYTII / BRAND DESK</text><text x="16" y="47" fill={ink} fontSize="9">SCHEME Nº 012</text><text x="16" y="70" fill={ink} fontSize="21" fontFamily="Georgia">12 pack minimum</text><rect x="16" y="79" width="61" height="12" fill="#e8aa74"/></g>
      <Pack x={372} y={153} s={.86} orange/></g>}
    {index === 2 && <g><Box x={240} y={157} s={1.22}/><Box x={265} y={96}/><Box x={137} y={177} s={.89}/><Pack x={390} y={154} s={.75}/></g>}
    <rect width="560" height="370" fill={`url(#${id}-grain)`}/>
  </svg>
}
