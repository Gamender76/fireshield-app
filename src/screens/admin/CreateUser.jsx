import { useState } from 'react'
import { mockFacilities, organizations } from '../../data/mockData'

const ROLES = [
  { id:'auditor', label:'Field Auditor', desc:'Conduct on-site fire safety audits', icon:'🔍' },
  { id:'manager', label:'Safety Manager', desc:'Manage facility safety operations', icon:'🛡️' },
  { id:'admin', label:'Platform Admin', desc:'Full platform administration access', icon:'⚙️' },
]
const DEPTS = ['Fire Safety', 'Compliance', 'Operations', 'Administration', 'Security', 'Engineering', 'EHS', 'Platform']

export default function CreateUser({ onClose }) {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', role:'', dept:'', org:'', facility:'', employeeId:'', designation:'', sendInvite:true })
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => { setSaving(false); setDone(true) }, 1800)
  }

  if (done) return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full bg-white rounded-t-3xl p-6 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">👤</span>
        </div>
        <p className="text-lg font-black text-gray-900">{form.firstName} {form.lastName}</p>
        <p className="text-sm text-muted mt-1">has been created successfully</p>
        {form.sendInvite && <p className="text-xs text-blue-600 font-semibold mt-2">Invitation sent to {form.email}</p>}
        <p className="text-xs text-green-600 font-bold mt-1">USR-{Math.floor(Math.random()*90000)+10000}</p>
        <button onClick={onClose} className="mt-6 w-full h-12 bg-ey-dark text-ey-yellow font-bold rounded-2xl btn-touch">Done</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" style={{ maxWidth:393, margin:'0 auto', background:'#f8f9fa' }}>
      <div className="bg-green-700 px-5 pt-14 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg btn-touch">‹</button>
          <p className="text-white font-black text-base">Create User</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4 flex flex-col gap-3">
        <p className="text-xs font-bold text-muted uppercase tracking-wider">Personal Details</p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="First Name *" value={form.firstName} onChange={v => set('firstName',v)} placeholder="e.g. Priya" />
          <Field label="Last Name *" value={form.lastName} onChange={v => set('lastName',v)} placeholder="e.g. Nair" />
        </div>
        <Field label="Email Address *" value={form.email} onChange={v => set('email',v)} placeholder="priya.nair@ey.com" type="email" />
        <Field label="Phone Number" value={form.phone} onChange={v => set('phone',v)} placeholder="+91 98765 43210" type="tel" />
        <Field label="Employee ID" value={form.employeeId} onChange={v => set('employeeId',v)} placeholder="e.g. EY-BLR-2891" />
        <Field label="Designation" value={form.designation} onChange={v => set('designation',v)} placeholder="e.g. Senior Fire Auditor" />

        <p className="text-xs font-bold text-muted uppercase tracking-wider mt-2">Role Assignment</p>
        <div className="flex flex-col gap-2">
          {ROLES.map(r => (
            <button key={r.id} onClick={() => set('role', r.id)}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 btn-touch text-left transition-all ${form.role === r.id ? 'border-green-600 bg-green-50' : 'border-border bg-white'}`}>
              <span className="text-xl">{r.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900">{r.label}</p>
                <p className="text-[10px] text-muted">{r.desc}</p>
              </div>
              {form.role === r.id && <span className="text-green-600 text-lg">✓</span>}
            </button>
          ))}
        </div>

        <SField label="Department" value={form.dept} onChange={v => set('dept',v)} options={DEPTS} />
        <div>
          <label className="text-[11px] font-bold text-gray-600 mb-1 block">Organization</label>
          <select value={form.org} onChange={e => set('org', e.target.value)}
            className="w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none">
            <option value="">Select organization...</option>
            {organizations.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[11px] font-bold text-gray-600 mb-1 block">Assigned Facility</label>
          <select value={form.facility} onChange={e => set('facility', e.target.value)}
            className="w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none">
            <option value="">Select facility...</option>
            {mockFacilities.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>

        <button onClick={() => set('sendInvite', !form.sendInvite)}
          className={`flex items-center gap-3 p-3.5 rounded-2xl border btn-touch ${form.sendInvite ? 'border-green-500 bg-green-50' : 'border-border bg-white'}`}>
          <span className="text-lg">{form.sendInvite ? '✅' : '⬜'}</span>
          <div>
            <p className="text-sm font-bold text-gray-800">Send Email Invitation</p>
            <p className="text-[10px] text-muted">User will receive login credentials via email</p>
          </div>
        </button>
      </div>

      <div className="px-4 pb-6 pt-3 flex gap-3 flex-shrink-0 border-t border-border bg-white">
        <button onClick={onClose} className="flex-1 h-12 border border-border rounded-2xl text-sm font-bold text-gray-700 btn-touch">Cancel</button>
        <button onClick={handleSave} disabled={saving || !form.firstName || !form.email || !form.role}
          className="flex-1 h-12 bg-green-700 text-white font-bold rounded-2xl text-sm btn-touch disabled:opacity-40">
          {saving ? 'Creating...' : 'Create User'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type='text' }) {
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full bg-gray-50 border border-border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-green-500 placeholder-gray-300" />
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
