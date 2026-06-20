import { useState } from 'react'
import { mockCAs } from '../../data/mockData'

const sevCls = { CRITICAL:'text-red-700 bg-red-50 border-red-200', MAJOR:'text-amber-700 bg-amber-50 border-amber-200', MINOR:'text-green-700 bg-green-50 border-green-200' }
const stCls = { OPEN:'text-red-600', IN_PROGRESS:'text-amber-600', CLOSED:'text-green-600', VERIFIED:'text-blue-600' }
const statusFlow = { OPEN:'IN_PROGRESS', IN_PROGRESS:'CLOSED', CLOSED:'VERIFIED', VERIFIED:'VERIFIED' }
const nextLabel = { OPEN:'Mark In Progress', IN_PROGRESS:'Mark Closed', CLOSED:'Verify & Close', VERIFIED:'✓ Verified' }

export default function CorrectiveActions({ onClose }) {
  const [cas, setCAs] = useState(mockCAs)
  const [filter, setFilter] = useState('ALL')
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [newCA, setNewCA] = useState({ finding:'', location:'', severity:'MAJOR', dueDate:'', assignedTo:'' })
  const [saving, setSaving] = useState(false)

  const filtered = filter === 'ALL' ? cas : cas.filter(c => c.status === filter || c.severity === filter)

  const advance = (id) => {
    setCAs(cs => cs.map(c => c.id === id ? { ...c, status: statusFlow[c.status] } : c))
  }

  const handleAdd = () => {
    setSaving(true)
    setTimeout(() => {
      setCAs(cs => [...cs, { id:`CA${cs.length+1}`, ...newCA, status:'OPEN', cost:0 }])
      setSaving(false)
      setAdding(false)
      setNewCA({ finding:'', location:'', severity:'MAJOR', dueDate:'', assignedTo:'' })
    }, 1200)
  }

  return (
    <div className="fixed inset-0 z-[300] flex flex-col bg-bg" style={{ maxWidth:393, margin:'0 auto' }}>
      <div className="bg-amber-600 px-5 pt-14 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg btn-touch">‹</button>
          <div className="flex-1">
            <p className="text-white font-black text-base">Corrective Actions</p>
            <p className="text-amber-100 text-[10px]">{cas.length} total · {cas.filter(c => c.status !== 'VERIFIED' && c.status !== 'CLOSED').length} open</p>
          </div>
          <button onClick={() => setAdding(true)} className="h-8 px-3 bg-white text-amber-700 text-[11px] font-bold rounded-xl btn-touch">+ Add</button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
          {['ALL','OPEN','IN_PROGRESS','CRITICAL','MAJOR'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`flex-shrink-0 h-7 px-3 rounded-full text-[10px] font-bold btn-touch ${filter === f ? 'bg-white text-amber-700' : 'bg-white/20 text-white'}`}>
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 flex flex-col gap-3 screen-enter">
        {filtered.map(ca => (
          <div key={ca.id} className={`bg-white rounded-2xl shadow-card border ${sevCls[ca.severity]?.split(' ')[2] || 'border-border'}`}>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${sevCls[ca.severity]}`}>{ca.severity}</span>
                    <span className={`text-[9px] font-bold ${stCls[ca.status]}`}>{ca.status.replace('_',' ')}</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{ca.finding}</p>
                  <p className="text-[10px] text-muted mt-0.5">{ca.location}</p>
                  {ca.assignedTo && <p className="text-[10px] text-blue-600 mt-0.5">→ {ca.assignedTo}</p>}
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted">
                    <span>Due: {ca.dueDate}</span>
                    {ca.cost > 0 && <span>₹{ca.cost.toLocaleString()}</span>}
                    {ca.category && <span>{ca.category}</span>}
                  </div>
                </div>
              </div>
              <button onClick={() => advance(ca.id)} disabled={ca.status === 'VERIFIED'}
                className={`mt-3 w-full h-9 rounded-xl text-[11px] font-bold btn-touch disabled:opacity-40 ${ca.status === 'VERIFIED' ? 'bg-blue-50 text-blue-600' : 'bg-amber-600 text-white'}`}>
                {nextLabel[ca.status]}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add CA Sheet */}
      {adding && (
        <div className="fixed inset-0 z-[400] flex items-end" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.5)' }}>
          <div className="w-full bg-white rounded-t-3xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-base font-black text-gray-900">New Corrective Action</p>
              <button onClick={() => setAdding(false)} className="text-gray-400 btn-touch">✕</button>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block">Finding *</label>
              <textarea rows={2} value={newCA.finding} onChange={e => setNewCA(n => ({ ...n, finding: e.target.value }))}
                placeholder="Describe the non-compliance or hazard..."
                className="w-full bg-gray-50 border border-border rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none resize-none" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block">Location</label>
              <input value={newCA.location} onChange={e => setNewCA(n => ({ ...n, location: e.target.value }))}
                placeholder="e.g. Ground Floor - Food Court"
                className="w-full bg-gray-50 border border-border rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none" />
            </div>
            <div className="flex gap-2">
              {['CRITICAL','MAJOR','MINOR'].map(s => (
                <button key={s} onClick={() => setNewCA(n => ({ ...n, severity: s }))}
                  className={`flex-1 h-8 rounded-xl text-[10px] font-bold border btn-touch ${newCA.severity === s ? (s==='CRITICAL'?'bg-red-600 text-white border-red-600':s==='MAJOR'?'bg-amber-500 text-white border-amber-500':'bg-green-600 text-white border-green-600'):'bg-gray-50 text-gray-600 border-border'}`}>
                  {s}
                </button>
              ))}
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block">Due Date</label>
              <input type="date" value={newCA.dueDate} onChange={e => setNewCA(n => ({ ...n, dueDate: e.target.value }))}
                className="w-full bg-gray-50 border border-border rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none" />
            </div>
            <button onClick={handleAdd} disabled={saving || !newCA.finding}
              className="w-full h-11 bg-amber-600 text-white font-bold rounded-2xl text-sm btn-touch disabled:opacity-40">
              {saving ? 'Saving...' : 'Add Corrective Action'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
