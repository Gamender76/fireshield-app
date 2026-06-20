import { useState } from 'react'
import { mockFacilities } from '../../data/mockData'

const USAGE = ['Mixed Use', 'Retail', 'Office', 'Parking', 'Food Court', 'Entertainment', 'Medical', 'Residential', 'Warehouse', 'Data Centre']
const CONSTRUCTION = ['RCC Frame', 'Steel Frame', 'Load Bearing', 'Pre-Engineered', 'Composite']

export default function RegisterBuilding({ onClose }) {
  const [form, setForm] = useState({ facility:'', name:'', usage:'', construction:'', floors:'', basements:'', height:'', area:'', yearBuilt:'', sprinklered:'yes', alarmType:'Addressable', remarks:'' })
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => { setSaving(false); setDone(true) }, 1600)
  }

  if (done) return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full bg-white rounded-t-3xl p-6 text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-3xl">🏛️</span></div>
        <p className="text-lg font-black text-gray-900">{form.name || 'Building'}</p>
        <p className="text-sm text-muted mt-1">registered successfully</p>
        <p className="text-xs text-indigo-600 font-bold mt-2">BLD-{Math.floor(Math.random()*90000)+10000}</p>
        <button onClick={onClose} className="mt-6 w-full h-12 bg-ey-dark text-ey-yellow font-bold rounded-2xl btn-touch">Done</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" style={{ maxWidth:393, margin:'0 auto', background:'#f8f9fa' }}>
      <div className="bg-indigo-700 px-5 pt-14 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg btn-touch">‹</button>
          <p className="text-white font-black text-base">Register Building</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4 flex flex-col gap-3">
        <div>
          <label className="text-[11px] font-bold text-gray-600 mb-1 block">Facility *</label>
          <select value={form.facility} onChange={e => set('facility', e.target.value)}
            className="w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none">
            <option value="">Select facility...</option>
            {mockFacilities.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>
        <Field label="Building Name *" value={form.name} onChange={v => set('name',v)} placeholder="e.g. Tower A - Main Block" />
        <SField label="Primary Usage" value={form.usage} onChange={v => set('usage',v)} options={USAGE} />
        <SField label="Construction Type" value={form.construction} onChange={v => set('construction',v)} options={CONSTRUCTION} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Above-Ground Floors" value={form.floors} onChange={v => set('floors',v)} type="number" placeholder="6" />
          <Field label="Basements" value={form.basements} onChange={v => set('basements',v)} type="number" placeholder="2" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Height (m)" value={form.height} onChange={v => set('height',v)} type="number" placeholder="e.g. 28" />
          <Field label="Floor Area (sqm)" value={form.area} onChange={v => set('area',v)} type="number" placeholder="e.g. 4500" />
        </div>
        <Field label="Year of Construction" value={form.yearBuilt} onChange={v => set('yearBuilt',v)} type="number" placeholder="e.g. 2012" />
        <div>
          <label className="text-[11px] font-bold text-gray-600 mb-2 block">Sprinkler System</label>
          <div className="flex gap-2">
            {['yes','no','partial'].map(v => (
              <button key={v} onClick={() => set('sprinklered', v)}
                className={`flex-1 h-9 rounded-xl text-xs font-bold border btn-touch ${form.sprinklered === v ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 border-border'}`}>
                {v === 'yes' ? 'Full' : v === 'no' ? 'None' : 'Partial'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-gray-600 mb-2 block">Alarm System Type</label>
          <div className="flex gap-2">
            {['Addressable','Conventional','None'].map(v => (
              <button key={v} onClick={() => set('alarmType', v)}
                className={`flex-1 h-9 rounded-xl text-xs font-bold border btn-touch ${form.alarmType === v ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 border-border'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <Field label="Remarks" value={form.remarks} onChange={v => set('remarks',v)} placeholder="Additional notes..." multiline />
      </div>

      <div className="px-4 pb-6 pt-3 flex gap-3 flex-shrink-0 border-t border-border bg-white">
        <button onClick={onClose} className="flex-1 h-12 border border-border rounded-2xl text-sm font-bold text-gray-700 btn-touch">Cancel</button>
        <button onClick={handleSave} disabled={saving || !form.name || !form.facility}
          className="flex-1 h-12 bg-indigo-700 text-white font-bold rounded-2xl text-sm btn-touch disabled:opacity-40">
          {saving ? 'Saving...' : 'Register Building'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type='text', multiline }) {
  const cls = "w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-indigo-500 placeholder-gray-300"
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      {multiline
        ? <textarea rows={3} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls + ' resize-none'} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      }
    </div>
  )
}
function SField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none">
        <option value="">Select...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}
