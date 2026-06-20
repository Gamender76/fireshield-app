// Pure CSS/SVG chart components — no external dependencies

export function BarChart({ data, height = 120, color = '#FFE600' }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="w-full">
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-[9px] text-muted font-medium">{d.value}</span>
            <div className="w-full rounded-t-md transition-all duration-500"
              style={{ height: `${(d.value / max) * (height - 24)}px`, background: d.highlight ? '#D32F2F' : color, minHeight: 4 }} />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 mt-1.5">
        {data.map((d, i) => (
          <div key={i} className="flex-1 text-center">
            <span className="text-[8px] text-muted truncate block">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DonutChart({ segments, size = 120, thickness = 22 }) {
  const total = segments.reduce((s, d) => s + d.value, 0) || 1
  const r = (size / 2) - thickness / 2
  const circ = 2 * Math.PI * r
  let offset = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
      {segments.map((seg, i) => {
        const dash = (seg.value / total) * circ
        const gap = circ - dash
        const el = (
          <circle key={i} cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={seg.color} strokeWidth={thickness}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
          />
        )
        offset += dash
        return el
      })}
    </svg>
  )
}

export function GaugeChart({ value, max = 100, color = '#22c55e', label, size = 120 }) {
  const pct = Math.min(value / max, 1)
  const angle = pct * 180
  const r = size * 0.38
  const cx = size / 2, cy = size * 0.6

  const polarToXY = (angleDeg, radius) => {
    const a = (angleDeg - 180) * (Math.PI / 180)
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) }
  }

  const start = polarToXY(0, r)
  const end = polarToXY(angle, r)
  const largeArc = angle > 90 ? 1 : 0

  return (
    <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
      {/* Background arc */}
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none" stroke="#f0f0f0" strokeWidth={size * 0.09} strokeLinecap="round" />
      {/* Value arc */}
      {pct > 0 && (
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`}
          fill="none" stroke={color} strokeWidth={size * 0.09} strokeLinecap="round" />
      )}
      {/* Value text */}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={size * 0.2} fontWeight="800" fill="#1a1a1a">{value}</text>
      {label && <text x={cx} y={cy + 14} textAnchor="middle" fontSize={size * 0.1} fill="#888">{label}</text>}
    </svg>
  )
}

export function HorizontalBarChart({ data, color = '#FFE600' }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="flex flex-col gap-2.5 w-full">
      {data.map((d, i) => (
        <div key={i}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-medium text-gray-700">{d.label}</span>
            <span className="text-[11px] font-bold text-gray-900">{d.value}{d.suffix || ''}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(d.value / max) * 100}%`, background: d.color || color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function TrendLine({ data, color = '#D32F2F', height = 60 }) {
  const values = data.map(d => d.value)
  const min = Math.min(...values), max = Math.max(...values)
  const range = max - min || 1
  const w = 300, h = height
  const points = values.map((v, i) => ({
    x: (i / (values.length - 1)) * w,
    y: h - ((v - min) / range) * (h - 10) - 5
  }))
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const area = `${path} L ${w} ${h} L 0 ${h} Z`

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ height }}>
      <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#trendGrad)" />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />
      ))}
    </svg>
  )
}

export function PieChart({ segments, size = 100 }) {
  const total = segments.reduce((s, d) => s + d.value, 0) || 1
  let cumulative = 0
  const cx = size / 2, cy = size / 2, r = size / 2 - 2

  const polarToXY = (pct, radius) => {
    const angle = pct * 2 * Math.PI - Math.PI / 2
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {segments.map((seg, i) => {
        const startPct = cumulative / total
        cumulative += seg.value
        const endPct = cumulative / total
        const start = polarToXY(startPct, r)
        const end = polarToXY(endPct, r)
        const largeArc = seg.value / total > 0.5 ? 1 : 0
        const d = `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`
        return <path key={i} d={d} fill={seg.color} stroke="white" strokeWidth="1.5" />
      })}
    </svg>
  )
}
