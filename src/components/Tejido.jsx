import { useId } from 'react'

// Rombo escalonado (motivo andino) dibujado con rectángulos
function steppedDiamond(cx, cy, r, step) {
  const rects = []
  for (let y = -r; y < r; y += step) {
    const d = Math.min(Math.abs(y), Math.abs(y + step))
    const w = 2 * (r - d)
    if (w > 0) rects.push({ x: cx - w / 2, y: cy + y, w, h: step })
  }
  return rects
}

/**
 * Muestra de tejido andino generada en SVG.
 * colors: [fondo, rombo, rombo interno, centro]
 */
export function TejidoPattern({ id, colors, size = 36 }) {
  const [bg, a, b, c] = colors
  const half = size / 2
  const outer = steppedDiamond(half, half, size * 0.42, size / 12)
  const inner = steppedDiamond(half, half, size * 0.24, size / 12)
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <rect width={size} height={size} fill={bg} />
      {outer.map((r, i) => <rect key={'o' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={a} />)}
      {inner.map((r, i) => <rect key={'i' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={b} />)}
      <rect x={half - size / 16} y={half - size / 16} width={size / 8} height={size / 8} fill={c} />
      <rect x="0" y="0" width={size / 12} height={size / 12} fill={c} />
    </pattern>
  )
}

export function Swatch({ colors, size = 36, className = '', style }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><TejidoPattern id={id} colors={colors} size={size} /></defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
    </svg>
  )
}

// Banda decorativa horizontal (separador de secciones)
export function TejidoBand({ colors = ['#1F2427', '#9E2B3F', '#C8862F', '#F5F1EA'], height = 22 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="tejido-band" width="100%" height={height} aria-hidden="true">
      <defs><TejidoPattern id={id} colors={colors} size={height} /></defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  )
}

// Vista previa de poncho/hoodie (plano) para pedidos a medida
export function PonchoPreview({ colors, trim = '#1D1C1A', hood = false, name = '', lining = false }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 240 230" className="poncho-preview" role="img" aria-label="Vista previa del diseño">
      <defs>
        <TejidoPattern id={id} colors={colors} size={30} />
        <filter id={id + 's'} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.18" />
        </filter>
      </defs>
      <g filter={`url(#${id}s)`}>
        {hood && (
          <path d="M80 40 C 80 6, 160 6, 160 40 L 150 52 L 90 52 Z" fill={`url(#${id})`} stroke={trim} strokeWidth="5" />
        )}
        <path
          d="M70 40 Q120 62 170 40 L215 90 Q222 150 196 205 Q120 222 44 205 Q18 150 25 90 Z"
          fill={lining ? '#EDE6DA' : trim}
        />
        <path
          d="M74 46 Q120 68 166 46 L208 92 Q214 148 191 198 Q120 214 49 198 Q26 148 32 92 Z"
          fill={`url(#${id})`}
        />
        <ellipse cx="120" cy="47" rx="34" ry="12" fill="#F5F1EA" stroke={trim} strokeWidth="5" />
      </g>
      {name && (
        <g>
          <rect x="70" y="160" width="100" height="26" rx="13" fill="#F5F1EA" opacity="0.92" />
          <text x="120" y="178" textAnchor="middle" fontFamily="Fraunces Variable, Georgia, serif" fontSize="15" fontWeight="600" fill={trim}>
            {name.slice(0, 12)}
          </text>
        </g>
      )}
    </svg>
  )
}
