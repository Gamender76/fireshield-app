import { useState } from 'react'
import { mockFacilities } from '../../data/mockData'

const AUDITORS = [
  { id:'A1', name:'Priya Nair', empId:'EY-FSA-2021-047', cert:'Certified Fire Safety Auditor L2', certBody:'BIS', quals:'B.E. Fire Engineering, NEBOSH IGC', audits:3, org:'Phoenix Group', available:true },
  { id:'A2', name:'Vikram Singh', empId:'EY-FSA-2019-023', cert:'Certified Fire Safety Auditor L3', certBody:'BIS', quals:'B.Tech Safety, OISD Certified', audits:1, org:'Phoenix Group', available:false, leaveReason:'Annual Leave till 22 Jun' },
  { id:'A3', name:'Divya Menon', empId:'EY-FSA-2022-061', cert:'Certified Fire Safety Auditor L2', certBody:'BIS', quals:'M.Sc. Safety Management, NEBOSH', audits:5, org:'Phoenix Group', available:true },
  { id:'A4', name:'Kavitha Rajan', empId:'EY-FSA-2020-038', cert:'Fire Safety Auditor L1', certBody:'State FS Dept', quals:'Diploma Safety Engineering', audits:7, org:'Phoenix Group', available:true },
  { id:'A5', name:'Sanjay Mehta', empId:'EY-FSA-2023-078', cert:'NBC 2016 Trained Auditor', certBody:'BIS Training Centre', quals:'B.E. Civil, NBC 2016 Certified', audits:2, org:'Phoenix Group', available:true },
]

const AUDIT_TYPES = [
  'Annual Fire Safety Audit', 'Pre-Inspection Audit (NOC Renewal)', 'Self Audit',
  'Follow-up Audit', 'Post-Incident Audit', 'Surprise Audit', 'NABH Compliance Audit',
  'OISD Compliance Audit', 'PESO Compliance Audit',
]

const PRIORITIES = ['NORMAL', 'HIGH', 'URGENT']

// Phoenix Group facilities for the manager
const PHOENIX_FACILITIES = mockFacilities.filter(f => f.org === 'Phoenix Group')

const BUILDING_ZONES = {
  'Shopping Mall': [
    { id:'Z1', name:'Main Building', floors:['Basement 2 (Car Park)', 'Basement 1 (Car Park)', 'Ground Floor (Retail)', 'First Floor (Food Court)', 'Second Floor (Multiplex)', 'Third Floor / Terrace'] },
    { id:'Z2', name:'Utility Block', floors:['Ground Level (Pump Room)', 'First Level (HVAC)'] },
    { id:'Z3', name:'Service Block', floors:['Ground Level (Loading)', 'First Level (Staff)'] },
  ],
  'default': [
    { id:'Z1', name:'Main Block', floors:['Basement', 'Ground Floor', 'First Floor', 'Second Floor', 'Third Floor', 'Terrace'] },
    { id:'Z2', name:'Annex Block', floors:['Ground Floor', 'First Floor'] },
  ],
}

export default function AssignAudit({ onClose }) {
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [assignMode, setAssignMode] = useState('single') // 'single' | 'multiple'

  const [form, setForm] = useState({
    facilityId: PHOENIX_FACILITIES[0]?.id || '',
    auditType: '',
    startDate: '',
    deadline: '',
    priority: 'NORMAL',
    instructions: '',
  })
  const [selectedAuditors, setSelectedAuditors] = useState([])
  const [floorAssignments, setFloorAssignments] = useState({}) // auditorId -> [floors]
  const [selectedBuilding, setSelectedBuilding] = useState('Z1')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const facility = PHOENIX_FACILITIES.find(f => f.id === form.facilityId) || PHOENIX_FACILITIES[0]
  const zones = BUILDING_ZONES['Shopping Mall']

  const toggleAuditor = (id) => {
    if (assignMode === 'single') {
      setSelectedAuditors([id])
    } else {
      setSelectedAuditors(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, x => [...prev, id]][1])
    }
  }

  const toggleFloorForAuditor = (auditorId, floor) => {
    setFloorAssignments(prev => {
      const current = prev[auditorId] || []
      return { ...prev, [auditorId]: current.includes(floor) ? current.filter(f => f !== floor) : [...current, floor] }
    })
  }

  const totalFloors = zones.find(z => z.id === selectedBuilding)?.floors || []
  const assignedFloors = Object.values(floorAssignments).flat()
  const unassignedFloors = totalFloors.filter(f => !assignedFloors.includes(f))

  const handleAssign = () => {
    setSaving(true)
    setTimeout(() => { setSaving(false); setDone(true) }, 2200)
  }

  const canNext = [
    form.facilityId && form.auditType,
    selectedAuditors.length > 0,
    form.startDate && form.deadline,
  ]

  const STEPS = ['Audit Details', 'Assign Auditors', 'Schedule & Priority']

  if (done) {
    const auditorNames = selectedAuditors.map(id => AUDITORS.find(a => a.id === id)?.name).join(', ')
    return (
      <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.55)' }}>
        <div className="w-full bg-white rounded-t-3xl p-6">
          <div className="text-center mb-5">
            <div className="w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✅</span>
            </div>
            <p className="text-lg font-black text-gray-900">Audit Assigned</p>
            <p className="text-xs font-bold text-green-600 mt-1">AUD-2026{String(Math.floor(Math.random()*9000)+1000)}</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2.5 mb-5">
            {[
              ['Facility', facility?.name],
              ['Audit Type', form.auditType],
              ['Auditor(s)', auditorNames],
              ['Start Date', form.startDate],
              ['Deadline', form.deadline],
              ['Priority', form.priority],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-[10px] text-gray-500">{k}</span>
                <span className="text-[10px] font-bold text-gray-900 text-right max-w-[55%]">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 text-center mb-4">
            {selectedAuditors.length} auditor{selectedAuditors.length > 1 ? 's have' : ' has'} been notified via email and in-app notification.
          </p>
          <button onClick={onClose} className="w-full h-12 bg-gray-900 text-yellow-400 font-bold rounded-2xl active:scale-95 transition-transform">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[300] flex flex-col bg-gray-50" style={{ maxWidth:393, margin:'0 auto' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5 flex-shrink-0" style={{ background:'linear-gradient(135deg,#166534,#15803d)' }}>
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg">‹</button>
          <div className="flex-1">
            <p className="text-white font-black text-base">Assign Audit</p>
            <p className="text-green-200 text-[10px]">{STEPS[step]} · Step {step + 1} of {STEPS.length}</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {STEPS.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
              style={{ backgroundColor: i <= step ? '#facc15' : 'rgba(255,255,255,0.2)' }} />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4">

        {/* STEP 0 — Audit Details */}
        {step === 0 && (
          <div className="flex flex-col gap-3">
            <SLabel>Facility</SLabel>
            <div className="flex flex-col gap-2">
              {PHOENIX_FACILITIES.map(f => (
                <button key={f.id} onClick={() => set('facilityId', f.id)}
                  className={`w-full text-left rounded-2xl border p-3.5 transition-all ${form.facilityId === f.id ? 'bg-green-50 border-green-500' : 'bg-white border-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 text-lg">🏬</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{f.name}</p>
                      <p className="text-[10px] text-gray-500">{f.city}, {f.state} · {f.floors} floors</p>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${f.compliance >= 85 ? 'bg-green-100 text-green-700' : f.compliance >= 70 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {f.compliance}%
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <SLabel>Audit Type</SLabel>
            <select value={form.auditType} onChange={e => set('auditType', e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select audit type...</option>
              {AUDIT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            {form.auditType && (
              <div className="bg-green-50 border border-green-100 rounded-xl p-3">
                <p className="text-[10px] font-bold text-green-800 mb-1">Applicable Standards</p>
                <p className="text-[10px] text-green-700">NBC 2016 · IS 2189 · IS 2190 · IS 3844 · IS 15105</p>
              </div>
            )}
          </div>
        )}

        {/* STEP 1 — Assign Auditors */}
        {step === 1 && (
          <div className="flex flex-col gap-3">
            {/* Assignment mode */}
            <div>
              <SLabel>Assignment Mode</SLabel>
              <div className="flex gap-2 mt-1">
                {[['single','Single Auditor'],['multiple','Multiple Auditors']].map(([m, l]) => (
                  <button key={m} onClick={() => { setAssignMode(m); setSelectedAuditors([]) }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${assignMode === m ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <SLabel>Select Auditor{assignMode === 'multiple' ? 's' : ''}</SLabel>
            <div className="flex flex-col gap-2">
              {AUDITORS.map(a => {
                const isSelected = selectedAuditors.includes(a.id)
                return (
                  <button key={a.id} onClick={() => a.available && toggleAuditor(a.id)}
                    disabled={!a.available}
                    className={`w-full text-left rounded-2xl border p-4 transition-all ${isSelected ? 'bg-green-50 border-green-500' : a.available ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-green-700 flex items-center justify-center text-white text-sm font-black flex-shrink-0">
                        {a.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-gray-900">{a.name}</p>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${a.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {a.available ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5">{a.empId} · {a.cert}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{a.quals}</p>
                        {!a.available && <p className="text-[9px] text-amber-600 mt-0.5">{a.leaveReason}</p>}
                      </div>
                      {isSelected && <span className="text-green-600 font-black flex-shrink-0">✓</span>}
                    </div>
                    {isSelected && a.available && (
                      <div className="mt-3 pt-3 border-t border-green-100">
                        <p className="text-[10px] font-bold text-gray-600 mb-2">Assign Floors / Zones to {a.name.split(' ')[0]}:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {totalFloors.map(fl => (
                            <button key={fl} onClick={e => { e.stopPropagation(); toggleFloorForAuditor(a.id, fl) }}
                              className={`text-[9px] font-bold px-2 py-1 rounded-lg border transition-all ${(floorAssignments[a.id] || []).includes(fl) ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200'}`}>
                              {fl.split(' ')[0]}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            {unassignedFloors.length > 0 && selectedAuditors.length > 0 && assignMode === 'multiple' && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                <p className="text-[10px] font-bold text-amber-800">Unassigned floors</p>
                <p className="text-[10px] text-amber-700 mt-0.5">{unassignedFloors.join(' · ')}</p>
              </div>
            )}
          </div>
        )}

        {/* STEP 2 — Schedule & Priority */}
        {step === 2 && (
          <div className="flex flex-col gap-3">
            <SLabel>Schedule</SLabel>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-gray-600 mb-1 block">Start Date *</label>
                <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-600 mb-1 block">Deadline *</label>
                <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500" />
              </div>
            </div>

            <SLabel>Priority</SLabel>
            <div className="flex gap-2">
              {PRIORITIES.map(p => (
                <button key={p} onClick={() => set('priority', p)}
                  className={`flex-1 py-2.5 rounded-xl text-[11px] font-bold border transition-all ${form.priority === p ? (p === 'URGENT' ? 'bg-red-600 text-white border-red-600' : p === 'HIGH' ? 'bg-amber-500 text-white border-amber-500' : 'bg-green-600 text-white border-green-600') : 'bg-white text-gray-600 border-gray-200'}`}>
                  {p}
                </button>
              ))}
            </div>

            <SLabel>Assignment Summary</SLabel>
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              {[
                ['Facility', facility?.name],
                ['Audit Type', form.auditType],
                ['Auditors', selectedAuditors.map(id => AUDITORS.find(a => a.id === id)?.name).join(', ')],
                ['Floors Covered', Object.values(floorAssignments).flat().length > 0 ? `${Object.values(floorAssignments).flat().length} floors assigned` : 'All floors'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between py-2 border-b border-gray-50 last:border-0 gap-2">
                  <span className="text-[10px] text-gray-500 flex-shrink-0">{k}</span>
                  <span className="text-[10px] font-bold text-gray-900 text-right">{v}</span>
                </div>
              ))}
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-600 mb-1 block">Special Instructions</label>
              <textarea rows={3} value={form.instructions} onChange={e => set('instructions', e.target.value)}
                placeholder="Add focus areas, access restrictions, or special requirements..."
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500 resize-none" />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-6 pt-3 flex gap-3 flex-shrink-0 border-t border-gray-200 bg-white">
        {step > 0 ? (
          <button onClick={() => setStep(s => s - 1)} className="flex-1 h-12 border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 active:scale-95 transition-transform">
            ← Back
          </button>
        ) : (
          <button onClick={onClose} className="flex-1 h-12 border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 active:scale-95 transition-transform">
            Cancel
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} disabled={!canNext[step]}
            className="flex-1 h-12 bg-green-700 text-white font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            Next →
          </button>
        ) : (
          <button onClick={handleAssign} disabled={saving || !canNext[step]}
            className="flex-1 h-12 bg-green-700 text-white font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            {saving ? 'Assigning...' : 'Confirm Assignment'}
          </button>
        )}
      </div>
    </div>
  )
}

function SLabel({ children }) {
  return <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{children}</p>
}
