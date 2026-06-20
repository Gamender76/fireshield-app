import { useState } from 'react'
import { getComplianceProfile, BUILDING_TYPES, INDUSTRY_TYPES } from '../../data/complianceEngine'

const OCCUPANCY_GROUPS = [
  { code:'A', label:'Group A — Residential' },
  { code:'B', label:'Group B — Educational' },
  { code:'C', label:'Group C — Institutional (Healthcare)' },
  { code:'D', label:'Group D — Assembly' },
  { code:'E', label:'Group E — Business / Office' },
  { code:'F', label:'Group F — Mercantile / Retail' },
  { code:'G', label:'Group G — Industrial' },
  { code:'H', label:'Group H — Storage / Warehouse' },
  { code:'I', label:'Group I — Hazardous' },
]

const RISK_CATEGORIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

const ALL_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal',
  // Union Territories
  'Andaman & Nicobar Islands', 'Chandigarh', 'Dadra & Nagar Haveli and Daman & Diu',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

const FIRE_REQUIREMENTS = [
  'Automatic Sprinkler System', 'Wet Riser / Hydrant System', 'Addressable Fire Alarm',
  'Fire Control Room (FCC)', 'Fire Lift', 'Staircase Pressurisation', 'Smoke Extraction',
  'Emergency Lighting', 'Exit Signage', 'Fire Extinguishers', 'Fire Pump Room',
  'FACP with Battery Backup', 'Public Address System', 'Refuge Areas',
]

const STEPS = ['Basic Info', 'Contact & Legal', 'Classification', 'Address']

export default function RegisterOrg({ onClose }) {
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    // Step 0 — Basic
    name: '', industry: '', category: '',
    // Step 1 — Contact & Legal
    gst: '', pan: '', email: '', website: '', emergencyContact: '', authorizedRep: '', emergencyCoordinator: '',
    // Step 2 — Classification
    occupancy: '', risk: '', authority: '', requirements: [],
    // Step 3 — Address
    corporateAddress: '', headOfficeAddress: '', state: '', district: '', city: '', pin: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const toggleReq = r => set('requirements', form.requirements.includes(r) ? form.requirements.filter(x => x !== r) : [...form.requirements, r])

  // Auto-populate requirements from complianceEngine when building type changes
  const handleBuildingTypeChange = (v) => {
    set('category', v)
    const profile = getComplianceProfile(v)
    if (profile) {
      set('requirements', profile.fireSystems)
      if (profile.nbcGroup) set('occupancy', OCCUPANCY_GROUPS.find(g => g.code === profile.nbcGroup)?.label ?? form.occupancy)
      if (profile.nocAuthority) set('authority', profile.nocAuthority)
    }
  }

  const complianceProfile = form.category ? getComplianceProfile(form.category) : null

  const canNext = [
    form.name && form.industry && form.category,
    form.gst && form.email && form.authorizedRep,
    form.occupancy && form.risk && form.authority,
    form.corporateAddress && form.state && form.city && form.pin,
  ]

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => { setSaving(false); setDone(true) }, 2000)
  }

  if (done) {
    const orgId = `ORG-${Math.floor(Math.random() * 90000) + 10000}`
    return (
      <div className="fixed inset-0 z-[300] flex items-end justify-center" style={{ maxWidth: 393, margin: '0 auto', background: 'rgba(0,0,0,0.55)' }}>
        <div className="w-full bg-white rounded-t-3xl p-6 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(135deg,#D32F2F,#B71C1C)' }}>
            <span className="text-3xl">🏛️</span>
          </div>
          <p className="text-lg font-black text-gray-900">{form.name}</p>
          <p className="text-sm text-gray-500 mt-1">has been registered successfully</p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full">{orgId}</span>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">{form.risk} RISK</span>
          </div>
          <div className="mt-4 bg-gray-50 rounded-2xl p-4 text-left">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Registration Summary</p>
            {[
              ['Industry', form.industry],
              ['Occupancy Group', form.occupancy],
              ['Authority', form.authority],
              ['State', form.state],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-1 border-b border-gray-100 last:border-0">
                <span className="text-[10px] text-gray-500">{k}</span>
                <span className="text-[10px] font-bold text-gray-800">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 mt-3">Next step: Register facilities under this organisation.</p>
          <button onClick={onClose} className="mt-5 w-full h-12 bg-gray-900 text-yellow-400 font-bold rounded-2xl active:scale-95 transition-transform">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" style={{ maxWidth: 393, margin: '0 auto', background: '#f8f9fa' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5 flex-shrink-0" style={{ background: 'linear-gradient(135deg,#1a1225,#0f0f1a)' }}>
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg">‹</button>
          <div className="flex-1">
            <p className="text-white font-black text-base">Register Organisation</p>
            <p className="text-gray-400 text-[10px]">{STEPS[step]} · Step {step + 1} of {STEPS.length}</p>
          </div>
          <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center">
            <span className="text-[10px] font-black text-gray-900">EY</span>
          </div>
        </div>
        {/* Progress */}
        <div className="flex gap-1.5">
          {STEPS.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
              style={{ backgroundColor: i <= step ? '#facc15' : 'rgba(255,255,255,0.15)' }} />
          ))}
        </div>
        <p className="text-[10px] text-yellow-400/80 font-semibold mt-2">{STEPS[step]}</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4">

        {/* STEP 0 — Basic Info */}
        {step === 0 && (
          <div className="flex flex-col gap-3">
            <SectionLabel>Organisation Details</SectionLabel>
            <Field label="Organisation Name *" value={form.name} onChange={v => set('name', v)} placeholder="e.g. Phoenix Group Pvt Ltd" />
            <SelectField label="Industry Type *" value={form.industry} onChange={v => set('industry', v)} options={INDUSTRY_TYPES} />
            <SelectField label="Primary Building Type *" value={form.category} onChange={handleBuildingTypeChange} options={BUILDING_TYPES} placeholder="Select building type" />
            <InfoBox>
              The industry type and organisation category determine the applicable fire safety codes, NBC 2016 occupancy group, and regulatory authority for this organisation.
            </InfoBox>
          </div>
        )}

        {/* STEP 1 — Contact & Legal */}
        {step === 1 && (
          <div className="flex flex-col gap-3">
            <SectionLabel>Legal Information</SectionLabel>
            <Field label="GST Number *" value={form.gst} onChange={v => set('gst', v)} placeholder="e.g. 29AABCP1234A1Z5" upper />
            <Field label="PAN Number" value={form.pan} onChange={v => set('pan', v)} placeholder="e.g. AABCP1234A" upper />
            <Field label="Corporate Email *" value={form.email} onChange={v => set('email', v)} placeholder="safety@organisation.com" type="email" />
            <Field label="Website" value={form.website} onChange={v => set('website', v)} placeholder="https://www.organisation.com" />
            <SectionLabel>Key Contacts</SectionLabel>
            <Field label="Authorised Representative *" value={form.authorizedRep} onChange={v => set('authorizedRep', v)} placeholder="Name, Designation" />
            <Field label="Emergency Contact" value={form.emergencyContact} onChange={v => set('emergencyContact', v)} placeholder="+91 98765 43210" type="tel" />
            <Field label="Emergency Coordinator" value={form.emergencyCoordinator} onChange={v => set('emergencyCoordinator', v)} placeholder="Name of Fire Safety Officer" />
          </div>
        )}

        {/* STEP 2 — Classification */}
        {step === 2 && (
          <div className="flex flex-col gap-3">
            {complianceProfile && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                <p className="text-[10px] font-bold text-emerald-800 mb-1.5">✓ Auto-populated from complianceEngine — {form.category}</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    ['NBC Group', `Group ${complianceProfile.nbcGroup}`],
                    ['Risk Category', complianceProfile.risk],
                    ['NOC Authority', complianceProfile.nocAuthority?.split('&')[0].trim()],
                    ['Fire Systems', `${complianceProfile.fireSystems.length} applicable`],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-white rounded-lg p-1.5">
                      <p className="text-[8px] text-gray-400 uppercase">{k}</p>
                      <p className="text-[10px] font-bold text-gray-800">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <SectionLabel>Building Classification</SectionLabel>
            <SelectField label="Applicable Occupancy Category (NBC 2016) *" value={form.occupancy} onChange={v => set('occupancy', v)} options={OCCUPANCY_GROUPS.map(o => o.label)} />
            <SelectField label="Risk Category *" value={form.risk} onChange={v => set('risk', v)} options={RISK_CATEGORIES} />
            <Field label="Applicable Fire Authority *" value={form.authority} onChange={v => set('authority', v)} placeholder="e.g. State Fire Department" />

            {complianceProfile?.standards?.length > 0 && (
              <>
                <SectionLabel>Applicable Standards</SectionLabel>
                <div className="flex flex-wrap gap-1.5">
                  {complianceProfile.standards.map(s => (
                    <span key={s} className="text-[9px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </>
            )}

            <SectionLabel>Applicable Fire Safety Systems</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {(complianceProfile?.fireSystems ?? []).concat(
                form.requirements.filter(r => !complianceProfile?.fireSystems?.includes(r))
              ).map(r => (
                <button key={r} onClick={() => toggleReq(r)}
                  className={`text-[10px] font-semibold px-3 py-1.5 rounded-full border transition-all ${form.requirements.includes(r) ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-200'}`}>
                  {r}
                </button>
              ))}
            </div>
            <InfoBox>
              Systems auto-populated from NBC 2016 compliance profile for <strong>{form.category || 'selected building type'}</strong>. Toggle to customise. Applicable standards shown above are non-editable regulatory requirements.
            </InfoBox>
          </div>
        )}

        {/* STEP 3 — Address */}
        {step === 3 && (
          <div className="flex flex-col gap-3">
            <SectionLabel>Corporate Address</SectionLabel>
            <Field label="Corporate / Registered Address *" value={form.corporateAddress} onChange={v => set('corporateAddress', v)} placeholder="Plot / Building / Street / Area" multiline />
            <Field label="Head Office Address" value={form.headOfficeAddress} onChange={v => set('headOfficeAddress', v)} placeholder="If different from corporate address" multiline />
            <SectionLabel>Location</SectionLabel>
            <SelectField label="State *" value={form.state} onChange={v => set('state', v)} options={ALL_STATES} />
            <Field label="District *" value={form.district} onChange={v => set('district', v)} placeholder="e.g. Bengaluru Urban" />
            <Field label="City *" value={form.city} onChange={v => set('city', v)} placeholder="e.g. Bengaluru" />
            <Field label="PIN Code *" value={form.pin} onChange={v => set('pin', v)} placeholder="560001" type="number" />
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
            className="flex-1 h-12 bg-gray-900 text-yellow-400 font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            Next →
          </button>
        ) : (
          <button onClick={handleSave} disabled={saving || !canNext[step]}
            className="flex-1 h-12 bg-red-600 text-white font-bold rounded-2xl text-sm disabled:opacity-40 active:scale-95 transition-transform">
            {saving ? 'Registering...' : 'Register Organisation'}
          </button>
        )}
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{children}</p>
}

function InfoBox({ children }) {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
      <p className="text-[10px] text-blue-700 leading-relaxed">{children}</p>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', multiline, upper }) {
  const cls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-300"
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

function SelectField({ label, value, onChange, options, placeholder = 'Select...' }) {
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-600 mb-1 block">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-blue-400 transition-colors">
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}
