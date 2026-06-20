import { useState } from 'react'
import { organizations } from '../../data/mockData'

const FACILITY_TYPES = [
  'Shopping Mall', 'Hospital / Healthcare Centre', 'IT Campus / Tech Park',
  'Manufacturing Plant', 'Warehouse / Logistics Centre', 'Hotel / Hospitality',
  'Educational Institute', 'Airport / Transport Hub', 'Government Office Complex',
  'Residential Complex / Society', 'Port / Marine Terminal', 'Defence Establishment',
  'Data Centre', 'Research & Development Facility', 'Commercial Office Building',
  'Pharmaceutical Plant', 'Food Processing Plant', 'Chemical Plant',
  'Power Plant / Sub-station', 'Mixed-Use Development',
]

const OWNERSHIP_TYPES = ['Owned', 'Leased', 'Government Allotted', 'Public-Private Partnership', 'Jointly Owned']

const CRITICAL_AREAS = [
  'Server Room', 'Electrical Room', 'Basement Car Park', 'Kitchen / Food Court',
  'Chemical Storage', 'Fuel Storage', 'LPG / Gas Room', 'Generator Room',
  'Boiler Room', 'Oxygen Storage', 'Cold Storage', 'Security Control Room',
  'Fire Control Room', 'High-rack Storage', 'Data Vault', 'Medical Gas Manifold',
]

const DOCUMENTS = [
  { key: 'fireNOC', label: 'Fire NOC', required: true },
  { key: 'firePlan', label: 'Approved Fire Plan', required: true },
  { key: 'archDrawing', label: 'Architectural Drawing', required: false },
  { key: 'evacPlan', label: 'Evacuation Plan', required: true },
  { key: 'occupancyCert', label: 'Occupancy Certificate', required: true },
  { key: 'erp', label: 'Emergency Response Plan', required: true },
  { key: 'electricalCert', label: 'Electrical Safety Certificate', required: true },
]

const ALL_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal', 'Andaman & Nicobar Islands', 'Chandigarh', 'Dadra & Nagar Haveli and Daman & Diu',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

const STEPS = ['Organisation & Identity', 'Construction Details', 'Contacts & Geo', 'Documents']

export default function RegisterFacility({ onClose }) {
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [docUploaded, setDocUploaded] = useState({})
  const [critAreas, setCritAreas] = useState([])

  const [form, setForm] = useState({
    org: '', name: '', code: '', type: '', ownerName: '', ownershipType: '',
    facilityHead: '', emergencyCoordinator: '',
    address: '', state: '', district: '', city: '', pin: '',
    lat: '', lng: '',
    constructionYear: '', renovationYear: '', buildings: '', floors: '', basements: '',
    builtUpArea: '', occupancyCapacity: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const toggleArea = a => setCritAreas(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a])

  const canNext = [
    form.org && form.name && form.type && form.ownershipType,
    form.floors && form.builtUpArea,
    form.state && form.city && form.facilityHead,
    true,
  ]

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => { setSaving(false); setDone(true) }, 2200)
  }

  if (done) {
    const facId = `FAC-${Math.floor(Math.random() * 90000) + 10000}`
    const org = organizations.find(o => o.id === form.org)
    return (
      <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth: 393, margin: '0 auto', background: 'rgba(0,0,0,0.55)' }}>
        <div className="w-full bg-white rounded-t-3xl p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4 border border-blue-100">
            <span className="text-3xl">🏢</span>
          </div>
          <p className="text-lg font-black text-gray-900">{form.name}</p>
          <p className="text-sm text-gray-500 mt-1">has been registered successfully</p>
          <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
            <span className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full">{facId}</span>
            {org && <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">{org.name}</span>}
          </div>
          <div className="mt-4 bg-gray-50 rounded-2xl p-4 text-left">
            {[
              ['Type', form.type],
              ['Floors', `${form.floors} floors · ${form.basements || 0} basements`],
              ['Area', form.builtUpArea ? `${form.builtUpArea} sqm` : '—'],
              ['State', form.state],
              ['Facility Head', form.facilityHead],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-1 border-b border-gray-100 last:border-0">
                <span className="text-[10px] text-gray-500">{k}</span>
                <span className="text-[10px] font-bold text-gray-800 text-right max-w-[55%]">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 mt-3">Documents can be uploaded from the facility dashboard.</p>
          <button onClick={onClose} className="mt-5 w-full h-12 bg-blue-700 text-white font-bold rounded-2xl active:scale-95 transition-transform">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" style={{ maxWidth: 393, margin: '0 auto', background: '#f8f9fa' }}>
      {/* Header */}
      <div className="bg-blue-700 px-5 pt-12 pb-5 flex-shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg">‹</button>
          <div className="flex-1">
            <p className="text-white font-black text-base">Register Facility</p>
            <p className="text-blue-200 text-[10px]">{STEPS[step]} · Step {step + 1} of {STEPS.length}</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {STEPS.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
              style={{ backgroundColor: i <= step ? '#facc15' : 'rgba(255,255,255,0.2)' }} />
          ))}
        </div>
        <p className="text-[10px] text-yellow-300/80 font-semibold mt-2">{STEPS[step]}</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4">

        {/* STEP 0 — Org & Identity */}
        {step === 0 && (
          <div className="flex flex-col gap-3">
            <SLabel>Organisation</SLabel>
            <SField label="Organisation *" value={form.org} onChange={v => set('org', v)} options={organizations.map(o => ({ value: o.id, label: o.name }))} />
            <SLabel>Facility Identity</SLabel>
            <Field label="Facility Name *" value={form.name} onChange={v => set('name', v)} placeholder="e.g. Phoenix Marketcity Bengaluru" />
            <Field label="Facility Code" value={form.code} onChange={v => set('code', v)} placeholder="e.g. PHX-BLR-01" upper />
            <SField label="Facility Type *" value={form.type} onChange={v => set('type', v)} options={FACILITY_TYPES.map(t => ({ value: t, label: t }))} />
            <SLabel>Ownership</SLabel>
            <Field label="Owner Name *" value={form.ownerName} onChange={v => set('ownerName', v)} placeholder="Individual / Company name" />
            <SField label="Ownership Type *" value={form.ownershipType} onChange={v => set('ownershipType', v)} options={OWNERSHIP_TYPES.map(o => ({ value: o, label: o }))} />
          </div>
        )}

        {/* STEP 1 — Construction Details */}
        {step === 1 && (
          <div className="flex flex-col gap-3">
            <SLabel>Construction Details</SLabel>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Construction Year" value={form.constructionYear} onChange={v => set('constructionYear', v)} placeholder="e.g. 2008" type="number" />
              <Field label="Renovation Year" value={form.renovationYear} onChange={v => set('renovationYear', v)} placeholder="e.g. 2019" type="number" />
            </div>
            <SLabel>Building Details</SLabel>
            <div className="grid grid-cols-3 gap-2">
              <Field label="Buildings *" value={form.buildings} onChange={v => set('buildings', v)} placeholder="1" type="number" />
              <Field label="Floors *" value={form.floors} onChange={v => set('floors', v)} placeholder="e.g. 6" type="number" />
              <Field label="Basements" value={form.basements} onChange={v => set('basements', v)} placeholder="0" type="number" />
            </div>
            <Field label="Built-up Area (sqm) *" value={form.builtUpArea} onChange={v => set('builtUpArea', v)} placeholder="e.g. 185000" type="number" />
            <Field label="Occupancy Capacity (persons)" value={form.occupancyCapacity} onChange={v => set('occupancyCapacity', v)} placeholder="e.g. 8000" type="number" />
            <SLabel>Critical Areas</SLabel>
            <p className="text-[10px] text-gray-500">Select all critical areas present in this facility:</p>
            <div className="flex flex-wrap gap-2">
              {CRITICAL_AREAS.map(a => (
                <button key={a} onClick={() => toggleArea(a)}
                  className={`text-[10px] font-semibold px-2.5 py-1.5 rounded-full border transition-all ${critAreas.includes(a) ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-200'}`}>
                  {a}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 — Contacts & Geo */}
        {step === 2 && (
          <div className="flex flex-col gap-3">
            <SLabel>Location</SLabel>
            <Field label="Address *" value={form.address} onChange={v => set('address', v)} placeholder="Plot / Building / Street / Area" multiline />
            <SField label="State *" value={form.state} onChange={v => set('state', v)} options={ALL_STATES.map(s => ({ value: s, label: s }))} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="District *" value={form.district} onChange={v => set('district', v)} placeholder="e.g. Bengaluru Urban" />
              <Field label="City *" value={form.city} onChange={v => set('city', v)} placeholder="e.g. Bengaluru" />
            </div>
            <Field label="PIN Code" value={form.pin} onChange={v => set('pin', v)} placeholder="560001" type="number" />
            <SLabel>Geo Coordinates</SLabel>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Latitude" value={form.lat} onChange={v => set('lat', v)} placeholder="12.9352" />
              <Field label="Longitude" value={form.lng} onChange={v => set('lng', v)} placeholder="77.6245" />
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-xs font-bold text-blue-800">Google Maps Integration</p>
                <p className="text-[10px] text-blue-600">Geo-tag will be set from coordinates. Google Maps link auto-generated on save.</p>
              </div>
            </div>
            <SLabel>Key Contacts</SLabel>
            <Field label="Facility Head *" value={form.facilityHead} onChange={v => set('facilityHead', v)} placeholder="Name, Designation" />
            <Field label="Emergency Coordinator" value={form.emergencyCoordinator} onChange={v => set('emergencyCoordinator', v)} placeholder="Fire Safety Officer name" />
          </div>
        )}

        {/* STEP 3 — Documents */}
        {step === 3 && (
          <div className="flex flex-col gap-3">
            <SLabel>Required Documents</SLabel>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-1">
              <p className="text-[10px] text-amber-700 font-semibold">Documents can be uploaded now or from the facility dashboard after registration.</p>
            </div>
            {DOCUMENTS.map(doc => (
              <div key={doc.key} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${docUploaded[doc.key] ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-dashed border-gray-300'}`}>
                  <span className="text-lg">{docUploaded[doc.key] ? '✅' : '📄'}</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-900">{doc.label}</p>
                  <p className="text-[10px] text-gray-400">{doc.required ? 'Required' : 'Optional'} · PDF / Image</p>
                </div>
                <button onClick={() => setDocUploaded(d => ({ ...d, [doc.key]: !d[doc.key] }))}
                  className={`flex-shrink-0 text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all ${docUploaded[doc.key] ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {docUploaded[doc.key] ? 'Uploaded' : 'Upload'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-6 pt-3 flex gap-3 flex-shrink-0 border-t border-gray-200 bg-white">
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} className="flex-1 h-12 border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 active:scale-95 transition-transform">
            ← Back
          </button>
        )}
        {step === 0 && (
          <button onClick={onClose} className="flex-1 h-12 border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 active:scale-95 transition-transform">
            Cancel
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} disabled={!canNext[step]}
            className="flex-1 h-12 bg-blue-700 text-white font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            Next →
          </button>
        ) : (
          <button onClick={handleSave} disabled={saving}
            className="flex-1 h-12 bg-blue-700 text-white font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            {saving ? 'Registering...' : 'Register Facility'}
          </button>
        )}
      </div>
    </div>
  )
}

function SLabel({ children }) {
  return <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{children}</p>
}

function Field({ label, value, onChange, placeholder, type = 'text', multiline, upper }) {
  const cls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-blue-500 transition-colors placeholder-gray-300"
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      {multiline
        ? <textarea rows={3} value={value} onChange={e => onChange(upper ? e.target.value.toUpperCase() : e.target.value)} placeholder={placeholder} className={cls + ' resize-none'} />
        : <input type={type} value={value} onChange={e => onChange(upper ? e.target.value.toUpperCase() : e.target.value)} placeholder={placeholder} className={cls} />
      }
    </div>
  )
}

function SField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-blue-500 transition-colors">
        <option value="">Select...</option>
        {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
      </select>
    </div>
  )
}
