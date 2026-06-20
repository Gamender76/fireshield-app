import { useState } from 'react'
import { mockFacilities } from '../../data/mockData'

const REPORT_TYPES = [
  { id:'compliance', icon:'📊', title:'Monthly Compliance Report', desc:'Full compliance scorecard with trend analysis', pages:'12-15', time:'~30 sec' },
  { id:'ncr', icon:'🔴', title:'NCR Summary Report', desc:'All non-conformances with severity breakdown', pages:'6-8', time:'~15 sec' },
  { id:'audit', icon:'📋', title:'Audit Completion Report', desc:'Detailed findings for all completed audits', pages:'20-40', time:'~45 sec' },
  { id:'risk', icon:'⚠️', title:'Risk Assessment Report', desc:'Building-wise risk rating and mitigation plan', pages:'8-10', time:'~20 sec' },
  { id:'executive', icon:'🏆', title:'Executive Summary', desc:'One-page dashboard for senior management', pages:'1-2', time:'~10 sec' },
]

export default function GenerateReport({ onClose }) {
  const [type, setType] = useState('')
  const [facility, setFacility] = useState(mockFacilities[0].id)
  const [period, setPeriod] = useState('monthly')
  const [month, setMonth] = useState('2025-06')
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)
  const [progress, setProgress] = useState(0)

  const selectedType = REPORT_TYPES.find(r => r.id === type)

  const handleGenerate = () => {
    setGenerating(true)
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setGenerating(false); setGenerated(true); return 100 }
        return p + 10
      })
    }, 200)
  }

  if (generated) return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full bg-white rounded-t-3xl p-6">
        <div className="text-center mb-5">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3"><span className="text-3xl">✅</span></div>
          <p className="text-lg font-black text-gray-900">Report Generated!</p>
          <p className="text-sm text-muted mt-1">{selectedType?.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{mockFacilities.find(f => f.id === facility)?.name}</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-muted">File Name</span>
            <span className="font-bold text-gray-800 truncate ml-2">Report_Jun2025.pdf</span>
          </div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-muted">Pages</span>
            <span className="font-bold text-gray-800">{selectedType?.pages}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">Generated at</span>
            <span className="font-bold text-gray-800">{new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' })}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 h-11 bg-primary text-white font-bold rounded-xl btn-touch text-sm">↓ Download PDF</button>
          <button className="flex-1 h-11 bg-blue-600 text-white font-bold rounded-xl btn-touch text-sm">📤 Share</button>
        </div>
        <button onClick={onClose} className="mt-2 w-full h-10 text-sm text-muted btn-touch">Close</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-[300] flex flex-col bg-bg" style={{ maxWidth:393, margin:'0 auto' }}>
      <div className="bg-purple-700 px-5 pt-14 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg btn-touch">‹</button>
          <p className="text-white font-black text-base">Generate Report</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4 flex flex-col gap-4 screen-enter">
        {/* Report Type */}
        <div>
          <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2">Report Type *</p>
          <div className="flex flex-col gap-2">
            {REPORT_TYPES.map(r => (
              <button key={r.id} onClick={() => setType(r.id)}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border btn-touch text-left ${type === r.id ? 'bg-purple-50 border-purple-500' : 'bg-white border-border'}`}>
                <span className="text-xl">{r.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-900">{r.title}</p>
                  <p className="text-[9px] text-muted">{r.desc}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[9px] text-purple-600 font-bold">{r.pages}p</p>
                  <p className="text-[9px] text-muted">{r.time}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Facility */}
        <div>
          <label className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2 block">Facility</label>
          <select value={facility} onChange={e => setFacility(e.target.value)}
            className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none">
            {mockFacilities.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>

        {/* Period */}
        <div>
          <label className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2 block">Report Period</label>
          <div className="flex gap-2 mb-3">
            {['monthly','quarterly','annual'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`flex-1 h-9 rounded-xl text-[10px] font-bold border btn-touch capitalize ${period === p ? 'bg-purple-700 text-white border-purple-700' : 'bg-white text-gray-600 border-border'}`}>
                {p}
              </button>
            ))}
          </div>
          {period === 'monthly' && (
            <input type="month" value={month} onChange={e => setMonth(e.target.value)}
              className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none" />
          )}
        </div>

        {/* Generate progress */}
        {generating && (
          <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
            <p className="text-sm font-bold text-gray-900 mb-2">Generating Report...</p>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[10px] text-muted mt-2">Processing data · {progress}% complete</p>
          </div>
        )}
      </div>

      <div className="px-4 pb-6 pt-3 flex gap-3 flex-shrink-0 border-t border-border bg-white">
        <button onClick={onClose} className="flex-1 h-12 border border-border rounded-2xl text-sm font-bold text-gray-700 btn-touch">Cancel</button>
        <button onClick={handleGenerate} disabled={generating || !type}
          className="flex-1 h-12 bg-purple-700 text-white font-bold rounded-2xl text-sm btn-touch disabled:opacity-40">
          {generating ? 'Generating...' : '📊 Generate Report'}
        </button>
      </div>
    </div>
  )
}
