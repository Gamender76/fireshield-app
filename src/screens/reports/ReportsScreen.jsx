import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../../components/BottomNav'
import { useApp } from '../../App'

const reportTypes = [
  {
    id: 'audit-summary',
    icon: '📋',
    color: '#1d4ed8',
    title: 'Audit Summary Report',
    desc: 'Full inspection report with checklist results and photo evidence',
    roles: ['admin','manager','auditor'],
    pages: '12–18 pages',
    format: 'PDF',
    tag: 'POPULAR',
  },
  {
    id: 'capa-tracker',
    icon: '⚠️',
    color: '#d97706',
    title: 'CAPA Tracker Report',
    desc: 'All corrective actions with status, aging, and responsible parties',
    roles: ['admin','manager'],
    pages: '6–10 pages',
    format: 'PDF + Excel',
    tag: null,
  },
  {
    id: 'noc-readiness',
    icon: '📄',
    color: '#7c3aed',
    title: 'NOC Readiness Certificate',
    desc: 'Composite score with gap analysis ready to present to fire authority',
    roles: ['admin','manager'],
    pages: '4 pages',
    format: 'PDF',
    tag: 'OFFICIAL',
  },
  {
    id: 'compliance-dashboard',
    icon: '📊',
    color: '#059669',
    title: 'Compliance Dashboard',
    desc: 'Executive-level compliance KPIs, trend charts, and benchmarks',
    roles: ['admin','manager'],
    pages: '8–12 pages',
    format: 'PDF',
    tag: null,
  },
  {
    id: 'equipment-status',
    icon: '🔧',
    color: '#dc2626',
    title: 'Equipment Status Report',
    desc: 'Full fire system asset inventory with service dates and fault history',
    roles: ['admin','manager'],
    pages: '10–20 pages',
    format: 'PDF + Excel',
    tag: null,
  },
  {
    id: 'training-records',
    icon: '🎓',
    color: '#0891b2',
    title: 'Training & Drill Report',
    desc: 'Fire drill logs, training attendance, and warden certification status',
    roles: ['admin','manager'],
    pages: '5–8 pages',
    format: 'PDF',
    tag: null,
  },
  {
    id: 'risk-register',
    icon: '🛡️',
    color: '#9333ea',
    title: 'Risk Register',
    desc: 'Building-level fire risk profile with NBC 2016 gap mapping',
    roles: ['admin','manager','auditor'],
    pages: '15–25 pages',
    format: 'PDF',
    tag: 'NBC 2016',
  },
  {
    id: 'govt-submission',
    icon: '🏛️',
    color: '#1e40af',
    title: 'Govt Submission Package',
    desc: 'Formal audit report for fire NOC application per local authority format',
    roles: ['admin','manager'],
    pages: '20–35 pages',
    format: 'PDF (Signed)',
    tag: 'REGULATORY',
  },
  {
    id: 'custom',
    icon: '✏️',
    color: '#64748b',
    title: 'Custom Report',
    desc: 'Select specific sections, date range, and buildings to include',
    roles: ['admin','manager'],
    pages: 'Variable',
    format: 'PDF / Excel',
    tag: null,
  },
]

const recentReports = [
  { id:'r1', title:'Q1 2026 Audit Summary — Phoenix Tower', date:'2026-03-31', size:'4.2 MB' },
  { id:'r2', title:'NOC Readiness — Indira Hospital Campus', date:'2026-03-20', size:'1.8 MB' },
  { id:'r3', title:'CAPA Tracker — All Facilities Feb 2026', date:'2026-02-28', size:'2.1 MB' },
  { id:'r4', title:'Equipment Status — Metro Mall', date:'2026-02-15', size:'3.5 MB' },
]

export default function ReportsScreen() {
  const navigate = useNavigate()
  const { user } = useApp()
  const [generating, setGenerating] = useState(null)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(null)
  const [tab, setTab] = useState('generate')

  const generate = async (report) => {
    if (generating) return
    setGenerating(report.id)
    setDone(null)
    setProgress(0)

    const steps = [
      { pct: 20, delay: 500 },
      { pct: 45, delay: 700 },
      { pct: 70, delay: 600 },
      { pct: 90, delay: 500 },
      { pct: 100, delay: 500 },
    ]
    for (const s of steps) {
      await new Promise(r => setTimeout(r, s.delay))
      setProgress(s.pct)
    }
    setGenerating(null)
    setDone(report.id)
    setTimeout(() => setDone(null), 5000)
  }

  const role = user?.role ?? 'manager'
  const available = reportTypes.filter(r => r.roles.includes(role))

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 text-lg">‹</button>
          <div>
            <h1 className="text-base font-black text-gray-900">Reports</h1>
            <p className="text-[10px] text-gray-500">{available.length} report types available</p>
          </div>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {['generate','recent'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
              {t === 'generate' ? '⚡ Generate' : '🕐 Recent'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">

        {tab === 'generate' && (
          <div className="flex flex-col gap-3">
            {available.map(report => (
              <div key={report.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: report.color + '18' }}>
                      {report.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-gray-900">{report.title}</p>
                        {report.tag && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white"
                            style={{ backgroundColor: report.color }}>
                            {report.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">{report.desc}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                          📄 {report.pages}
                        </span>
                        <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                          📁 {report.format}
                        </span>
                      </div>
                    </div>
                  </div>

                  {generating === report.id && (
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] text-gray-500 font-medium">
                          {progress < 30 ? 'Fetching audit data...' :
                           progress < 55 ? 'Processing checklist results...' :
                           progress < 80 ? 'Compiling NBC 2016 references...' :
                           'Generating PDF...'}
                        </span>
                        <span className="text-[10px] font-bold" style={{ color: report.color }}>{progress}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%`, backgroundColor: report.color }} />
                      </div>
                    </div>
                  )}

                  {done === report.id && (
                    <div className="mt-3 pt-3 border-t border-green-50 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <span className="text-white text-[10px] font-bold">✓</span>
                        </div>
                        <span className="text-xs text-green-700 font-semibold">Report ready!</span>
                      </div>
                      <button className="text-[10px] text-white font-bold px-3 py-1.5 rounded-lg bg-green-500 active:scale-95 transition-transform">
                        Download
                      </button>
                    </div>
                  )}
                </div>

                {generating !== report.id && done !== report.id && (
                  <button onClick={() => generate(report)}
                    disabled={!!generating}
                    className="w-full py-3 border-t border-gray-50 text-xs font-bold transition-all active:opacity-70 disabled:opacity-40"
                    style={{ color: report.color }}>
                    Generate Report →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'recent' && (
          <div className="flex flex-col gap-3">
            {recentReports.map(r => (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 text-xl">📑</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-900 leading-snug">{r.title}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{r.date} · {r.size}</p>
                </div>
                <button className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-base active:scale-95 transition-transform">
                  ↓
                </button>
              </div>
            ))}

            <div className="mt-2 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
              <p className="text-xs font-bold text-yellow-800 mb-1">📂 Report Retention Policy</p>
              <p className="text-[10px] text-yellow-700 leading-relaxed">
                Reports are retained for 7 years per NBC 2016 and PESO record-keeping requirements. Govt Submission packages are stored permanently.
              </p>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
