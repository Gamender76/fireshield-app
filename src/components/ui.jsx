// Shared mobile-first UI components

export function StatusBadge({ status }) {
  const map = {
    IN_PROGRESS: ['bg-blue-100 text-blue-700', 'In Progress'],
    SCHEDULED: ['bg-purple-100 text-purple-700', 'Scheduled'],
    SUBMITTED: ['bg-amber-100 text-amber-700', 'Submitted'],
    APPROVED: ['bg-green-100 text-green-700', 'Approved'],
    OVERDUE: ['bg-red-100 text-red-700', 'Overdue'],
    OPEN: ['bg-orange-100 text-orange-700', 'Open'],
    CLOSED: ['bg-green-100 text-green-700', 'Closed'],
    Valid: ['bg-green-100 text-green-700', 'NOC Valid'],
    Expiring: ['bg-amber-100 text-amber-700', 'Expiring Soon'],
    Expired: ['bg-red-100 text-red-700', 'NOC Expired'],
    HIGH: ['bg-red-100 text-red-700', 'High Risk'],
    MEDIUM: ['bg-amber-100 text-amber-700', 'Medium Risk'],
    CRITICAL: ['bg-red-100 text-red-700', 'Critical'],
    MAJOR: ['bg-orange-100 text-orange-700', 'Major'],
    MINOR: ['bg-blue-100 text-blue-700', 'Minor'],
  }
  const [cls, label] = map[status] || ['bg-gray-100 text-gray-600', status]
  return <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cls}`}>{label}</span>
}

export function RiskDot({ risk }) {
  const map = { CRITICAL: 'bg-red-600', HIGH: 'bg-red-400', MEDIUM: 'bg-amber-400', LOW: 'bg-green-500' }
  return <span className={`inline-block w-2 h-2 rounded-full ${map[risk] || 'bg-gray-400'}`} />
}

export function ProgressBar({ value, color = 'bg-primary' }) {
  return (
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  )
}

export function ScoreRing({ score, size = 64 }) {
  const r = 22; const circ = 2 * Math.PI * r
  const color = score >= 80 ? '#2E7D32' : score >= 60 ? '#F57F17' : '#C62828'
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E5E7EB" strokeWidth="4" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - score/100)} strokeLinecap="round" />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color }}>{score}%</span>
    </div>
  )
}

export function KpiCard({ icon, label, value, sub, color = 'text-primary', bg = 'bg-primary/10' }) {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-card border border-border">
      <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center mb-2`}>
        <span className={`text-lg ${color}`}>{icon}</span>
      </div>
      <p className="text-xl font-bold text-gray-900 leading-none">{value}</p>
      <p className="text-[11px] text-muted mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-green-600 font-medium mt-0.5">{sub}</p>}
    </div>
  )
}

export function SectionHeader({ title, action, onAction }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
      {action && <button onClick={onAction} className="text-xs font-medium text-primary">{action}</button>}
    </div>
  )
}

export function Card({ children, className = '', onClick }) {
  return (
    <div onClick={onClick} className={`bg-white rounded-2xl shadow-card border border-border ${onClick ? 'btn-touch cursor-pointer' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function TopBar({ title, subtitle, onBack, right }) {
  return (
    <div className="flex items-center gap-3 px-4 pt-12 pb-3 bg-white border-b border-border sticky top-0 z-10">
      {onBack && (
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 btn-touch">
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
        </button>
      )}
      <div className="flex-1">
        <h1 className="text-base font-semibold text-gray-900 leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  )
}

export function EmptyState({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="font-semibold text-gray-700">{title}</p>
      <p className="text-sm text-muted mt-1">{subtitle}</p>
    </div>
  )
}

export function FAB({ onClick, icon = '+', label }) {
  return (
    <button onClick={onClick}
      className="fixed bottom-24 right-4 z-20 bg-primary text-white shadow-lg rounded-2xl px-4 h-14 flex items-center gap-2 btn-touch">
      <span className="text-xl font-light">{icon}</span>
      {label && <span className="text-sm font-semibold">{label}</span>}
    </button>
  )
}
