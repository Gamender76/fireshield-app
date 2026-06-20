import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  primaryCategories,
  secondaryCategories,
  buildingTypeMap,
  occupancyGroups,
  specialStandardsModules,
  heightRules,
  stateFireAuthorities,
} from '../../data/referenceData'

const STEP_LABELS = ['Primary Category', 'Building Type', 'Building Profile']

export default function BuildingClassification() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [primary, setPrimary] = useState('')
  const [secondary, setSecondary] = useState('')
  const [selectedType, setSelectedType] = useState(null)
  const [heightMetres, setHeightMetres] = useState('')
  const [floors, setFloors] = useState('')
  const [area, setArea] = useState('')
  const [state, setState] = useState('Karnataka')
  const [activeSpecial, setActiveSpecial] = useState([])
  const [saved, setSaved] = useState(false)

  // Step 1 secondaries
  const subs = primary ? secondaryCategories[primary] || [] : []

  // Step 2 types
  const typeKey = primary && secondary ? `${primary}|${secondary}` : ''
  const typeList = typeKey ? (buildingTypeMap[typeKey] || []) : []

  // Derived data from selected type
  const nbcGroup = selectedType?.nbc || ''
  const groupKey = nbcGroup.charAt(0)
  const groupInfo = occupancyGroups[nbcGroup]
  const authority = selectedType?.authority || ''
  const nocAuth = selectedType?.nocAuth || ''
  const riskLevel = selectedType?.risk || ''
  const specialStds = selectedType?.specialStds || []

  // Height-triggered requirements
  const h = parseFloat(heightMetres) || 0
  const triggered = heightRules.filter(r => h >= r.thresholdMetres)

  // State fire dept
  const stateDept = stateFireAuthorities.find(s => s.state === state)

  function toggleSpecial(key) {
    setActiveSpecial(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }

  const riskColors = {
    VERY_HIGH: 'bg-red-100 text-red-800 border-red-300',
    HIGH: 'bg-orange-100 text-orange-800 border-orange-300',
    EXTREME: 'bg-red-200 text-red-900 border-red-500',
    MEDIUM: 'bg-amber-100 text-amber-800 border-amber-300',
    LOW: 'bg-green-100 text-green-800 border-green-300',
  }

  function handleSave() { setSaved(true) }

  if (saved) {
    return (
      <div className="flex flex-col h-full bg-gray-50">
        <div className="bg-gray-900 text-white px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-gray-400">←</button>
          <span className="font-semibold">Building Classification</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-2xl">✓</div>
          <div className="font-bold text-xl text-gray-900">Classification Saved</div>
          <div className="text-sm text-gray-500">NBC Occupancy Group, fire authority, risk level, and applicable standards have been locked in for this building.</div>
          <div className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left space-y-2">
            <Row label="Building Type" value={selectedType?.type} />
            <Row label="NBC Occupancy" value={`${nbcGroup} — ${groupInfo?.label}`} />
            <Row label="Risk Level" value={riskLevel} valueClass={`px-2 py-0.5 rounded text-xs border font-medium ${riskColors[riskLevel] || 'bg-gray-100 text-gray-700'}`} />
            <Row label="Fire Authority" value={authority} />
            <Row label="NOC Authority" value={nocAuth} />
            {activeSpecial.length > 0 && <Row label="Special Standards" value={activeSpecial.join(', ')} />}
          </div>
          <button onClick={() => navigate('/admin')} className="w-full bg-ey-dark text-ey-yellow font-semibold py-3 rounded-xl">
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-gray-900 text-white px-4 py-3 flex items-center gap-3">
        <button onClick={() => step > 1 ? setStep(s => s - 1) : navigate(-1)} className="text-gray-400">←</button>
        <div className="flex-1">
          <div className="font-semibold text-sm">Building Classification</div>
          <div className="text-xs text-gray-400">Step {step} of 3 — {STEP_LABELS[step - 1]}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1 px-4 pt-3">
        {[1,2,3].map(n => (
          <div key={n} className={`h-1 flex-1 rounded-full transition-all ${n <= step ? 'bg-yellow-400' : 'bg-gray-200'}`} />
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* STEP 1 — Primary + Secondary Category */}
        {step === 1 && (
          <>
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Primary Category</div>
              <div className="grid grid-cols-2 gap-2">
                {primaryCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setPrimary(cat); setSecondary(''); setSelectedType(null) }}
                    className={`text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition-all
                      ${primary === cat ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 border-gray-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {primary && (
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Secondary Category</div>
                <div className="space-y-1.5">
                  {subs.map(sub => (
                    <button
                      key={sub}
                      onClick={() => setSecondary(sub)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all flex items-center justify-between
                        ${secondary === sub ? 'bg-yellow-50 border-yellow-400 text-gray-900 font-semibold' : 'bg-white text-gray-700 border-gray-200'}`}
                    >
                      {sub}
                      {secondary === sub && <span className="text-yellow-600">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!primary || !secondary}
              className="w-full bg-ey-dark text-ey-yellow font-semibold py-3 rounded-xl disabled:opacity-40"
            >
              Next: Select Building Type →
            </button>
          </>
        )}

        {/* STEP 2 — Building Type Selection */}
        {step === 2 && (
          <>
            <div className="text-xs text-gray-500 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
              <strong>{primary}</strong> › <strong>{secondary}</strong>
            </div>

            {typeList.length === 0 ? (
              <div className="text-sm text-gray-500 text-center py-8">No specific building types defined for this combination. Use "Other" below.</div>
            ) : (
              <div className="space-y-2">
                {typeList.map((bt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedType(bt)}
                    className={`w-full text-left rounded-xl border p-3 transition-all
                      ${selectedType?.type === bt.type ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-800 border-gray-200'}`}
                  >
                    <div className="font-medium text-sm">{bt.type}</div>
                    <div className="flex gap-2 mt-1.5 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium border
                        ${selectedType?.type === bt.type ? 'bg-yellow-400 text-gray-900 border-yellow-300' : `${riskColors[bt.risk] || 'bg-gray-100 text-gray-600 border-gray-200'}`}`}>
                        {bt.risk?.replace('_',' ')} RISK
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border
                        ${selectedType?.type === bt.type ? 'bg-gray-700 text-gray-300 border-gray-600' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                        NBC {bt.nbc}
                      </span>
                      {bt.specialStds.map(s => (
                        <span key={s} className={`text-xs px-2 py-0.5 rounded-full border
                          ${selectedType?.type === bt.type ? 'bg-gray-700 text-yellow-300 border-gray-600' : 'bg-purple-50 text-purple-700 border-purple-200'}`}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className={`text-xs mt-1 ${selectedType?.type === bt.type ? 'text-gray-400' : 'text-gray-500'}`}>
                      Authority: {bt.authority}
                    </div>
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => setStep(3)}
              disabled={!selectedType}
              className="w-full bg-ey-dark text-ey-yellow font-semibold py-3 rounded-xl disabled:opacity-40"
            >
              Next: Building Profile →
            </button>
          </>
        )}

        {/* STEP 3 — Building Profile + Auto-populated data */}
        {step === 3 && selectedType && (
          <>
            {/* Auto-populated classification */}
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
              <div className="px-4 py-3">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Auto-Classified</div>
                <div className="space-y-2">
                  <Row label="NBC Occupancy Group" value={`${nbcGroup} — ${groupInfo?.label || ''}`} />
                  <Row label="Group Description" value={groupInfo?.desc} />
                  <Row label="Fire Authority" value={authority} />
                  <Row label="NOC Authority" value={nocAuth} />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Risk Level</span>
                    <span className={`text-xs px-2.5 py-1 rounded-lg border font-bold ${riskColors[riskLevel] || 'bg-gray-100 text-gray-700'}`}>
                      {riskLevel?.replace('_',' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Building dimensions */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Building Dimensions</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Height (m) *</label>
                  <input type="number" value={heightMetres} onChange={e => setHeightMetres(e.target.value)}
                    placeholder="e.g. 42" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">No. of Floors *</label>
                  <input type="number" value={floors} onChange={e => setFloors(e.target.value)}
                    placeholder="e.g. 12" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Total Floor Area (sqm)</label>
                <input type="number" value={area} onChange={e => setArea(e.target.value)}
                  placeholder="e.g. 25000" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">State</label>
                <select value={state} onChange={e => setState(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white">
                  {stateFireAuthorities.map(s => <option key={s.state}>{s.state}</option>)}
                </select>
              </div>
            </div>

            {/* State fire authority */}
            {stateDept && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                <div className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">Jurisdictional Fire Authority</div>
                <div className="text-sm font-semibold text-blue-900">{stateDept.dept}</div>
                <div className="text-xs text-blue-600">{stateDept.adminDept}</div>
              </div>
            )}

            {/* Height-triggered requirements */}
            {h > 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">NBC Height-Triggered Requirements</div>
                <div className="space-y-2">
                  {triggered.map(rule => (
                    <div key={rule.id} className={`rounded-lg p-2.5 border ${rule.thresholdMetres === 0 ? 'border-gray-200 bg-gray-50' : 'border-orange-200 bg-orange-50'}`}>
                      <div className={`text-xs font-bold mb-1 ${rule.thresholdMetres === 0 ? 'text-gray-600' : 'text-orange-700'}`}>
                        {rule.thresholdMetres === 0 ? 'All Buildings' : `Above ${rule.thresholdMetres}m`}
                      </div>
                      {rule.requirements.map((r, i) => (
                        <div key={i} className="text-xs text-gray-700 flex items-start gap-1.5 mt-1">
                          <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Special standards */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Special Standards / Overlay</div>
              <div className="text-xs text-gray-500 mb-3">Auto-activated for this building type (required). Tap to add additional standards.</div>
              <div className="flex flex-wrap gap-2">
                {['NABH','PESO','OISD','CEA','AERB','DGCA'].map(key => {
                  const isReq = specialStds.includes(key)
                  const isOn = isReq || activeSpecial.includes(key)
                  return (
                    <button
                      key={key}
                      onClick={() => !isReq && toggleSpecial(key)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all
                        ${isOn ? 'bg-gray-900 text-yellow-400 border-gray-700' : 'bg-gray-100 text-gray-600 border-gray-300'}`}
                    >
                      {isReq ? `${key} ★` : key}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Special standards detail */}
            {(specialStds.concat(activeSpecial)).length > 0 && (
              <div className="space-y-2">
                {[...new Set([...specialStds, ...activeSpecial])].map(key => {
                  const mod = specialStandardsModules[key]
                  if (!mod) return null
                  return (
                    <div key={key} className="bg-purple-50 border border-purple-200 rounded-xl p-3">
                      <div className="text-xs font-bold text-purple-800 mb-2">{mod.label}</div>
                      {mod.questions.map((q, i) => (
                        <div key={i} className="text-xs text-purple-700 flex items-start gap-1.5 mt-1">
                          <span className="flex-shrink-0 mt-0.5">•</span>
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            )}

            <button
              onClick={handleSave}
              disabled={!heightMetres}
              className="w-full bg-ey-dark text-ey-yellow font-semibold py-3.5 rounded-xl disabled:opacity-40"
            >
              Save Building Classification
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function Row({ label, value, valueClass }) {
  if (!value) return null
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="text-xs text-gray-500 flex-shrink-0">{label}</span>
      {valueClass
        ? <span className={valueClass}>{value}</span>
        : <span className="text-xs font-medium text-gray-900 text-right">{value}</span>
      }
    </div>
  )
}
