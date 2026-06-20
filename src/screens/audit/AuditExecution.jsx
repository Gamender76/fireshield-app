import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { checklistCategories } from '../../data/checklist'
import { nbcChecklistItems, generateChecklist } from '../../data/referenceData'
import { phoenixMallFloors, mockAudits, facilityDocuments } from '../../data/mockData'
import { ScoreRing } from '../../components/ui'

// Phoenix Mall building profile — drives dynamic NBC checklist
const PHOENIX_PROFILE = { heightMetres: 22, nbcGroup: 'F-1', hasBasement: true, hasSprinkler: true, buildingType: 'Regional Shopping Mall' }

const TABS = ['Overview', 'Floor Map', 'Checklist', 'Docs', 'Summary']

export default function AuditExecution() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('Overview')
  const [responses, setResponses] = useState({})
  const [selectedFloor, setSelectedFloor] = useState(null)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [declaration, setDeclaration] = useState(false)

  const audit = mockAudits[0]
  const allItems = checklistCategories.flatMap(c => c.items)
  const answered = Object.keys(responses).length
  const yesCount = Object.values(responses).filter(v => v === 'YES').length
  const noCount = Object.values(responses).filter(v => v === 'NO').length
  const score = answered > 0 ? Math.round((yesCount / answered) * 100) : 0

  const handleSubmit = () => {
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 2500)
  }

  if (submitted) return <SubmitSuccess navigate={navigate} score={score} />

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Header */}
      <div className="flex-shrink-0 bg-gray-900">
        <div className="px-5 pt-14 pb-4">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white btn-touch">‹</button>
            <div className="flex-1">
              <p className="text-white font-black text-sm leading-tight">Fire Safety Audit</p>
              <p className="text-gray-400 text-[10px]">{audit.no} · Phoenix Mall, Bengaluru</p>
            </div>
            <div className="text-right">
              <p className="text-ey-yellow font-black text-base">{answered}/{allItems.length}</p>
              <p className="text-gray-400 text-[9px]">answered</p>
            </div>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-ey-yellow rounded-full transition-all" style={{ width:`${(answered/allItems.length)*100}%` }} />
          </div>
        </div>
        <div className="flex border-t border-white/10">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2.5 text-[10px] font-bold transition-colors ${tab === t ? 'text-ey-yellow border-b-2 border-ey-yellow' : 'text-gray-400'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6 screen-enter">
        {tab === 'Overview' && <OverviewTab audit={audit} navigate={navigate} setTab={setTab} />}
        {tab === 'Floor Map' && <FloorMapTab floors={phoenixMallFloors} selected={selectedFloor} setSelected={setSelectedFloor} selectedRoom={selectedRoom} setSelectedRoom={setSelectedRoom} responses={responses} />}
        {tab === 'Checklist' && <ChecklistTab categories={checklistCategories} responses={responses} setResponses={setResponses} />}
        {tab === 'Docs' && <DocsTab />}
        {tab === 'Summary' && <SummaryTab score={score} answered={answered} total={allItems.length} yesCount={yesCount} noCount={noCount} categories={checklistCategories} responses={responses} declaration={declaration} setDeclaration={setDeclaration} submitting={submitting} onSubmit={handleSubmit} />}
      </div>

      {/* Bottom Action */}
      {tab !== 'Summary' && (
        <div className="flex-shrink-0 px-4 pb-6 pt-3 border-t border-border bg-white flex gap-2">
          {tab !== 'Overview' && (
            <button onClick={() => setTab(TABS[TABS.indexOf(tab)-1])} className="flex-1 h-11 border border-border rounded-2xl text-sm font-bold text-gray-700 btn-touch">← Back</button>
          )}
          <button onClick={() => setTab(TABS[TABS.indexOf(tab)+1])}
            className="flex-1 h-11 bg-gray-900 text-ey-yellow font-bold rounded-2xl text-sm btn-touch">
            {tab === 'Checklist' ? 'View Documents →' : tab === 'Docs' ? 'Review Summary →' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  )
}

function OverviewTab({ audit, navigate, setTab }) {
  return (
    <div className="px-4 pt-4 flex flex-col gap-4">
      {/* Audit Info */}
      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Audit Details</p>
        {[
          ['Audit No.', audit.no],
          ['Facility', 'Phoenix Mall, Bengaluru'],
          ['Type', audit.type],
          ['Standards', 'NBC 2016 · IS 2189 · IS 2190'],
          ['Scheduled Date', audit.date],
          ['Auditor', 'Priya Nair'],
        ].map(([k,v]) => (
          <div key={k} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
            <span className="text-[11px] text-muted">{k}</span>
            <span className="text-[11px] font-bold text-gray-800">{v}</span>
          </div>
        ))}
      </div>

      {/* Facility Docs */}
      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Verify Documents</p>
        <div className="flex flex-col gap-2">
          {facilityDocuments.slice(0,5).map(d => (
            <div key={d.id} className="flex items-center gap-3">
              <span className="text-base">{d.icon}</span>
              <span className="flex-1 text-xs text-gray-700 truncate">{d.name}</span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${d.status === 'VALID' ? 'text-green-600 bg-green-50' : d.status === 'EXPIRED' ? 'text-red-600 bg-red-50' : 'text-gray-500 bg-gray-100'}`}>{d.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scope */}
      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Audit Scope</p>
        <div className="grid grid-cols-2 gap-2">
          {phoenixMallFloors.map(f => (
            <div key={f.id} className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs font-bold text-gray-800">{f.name}</p>
              <p className="text-[9px] text-muted">{f.rooms_data?.length || 0} rooms</p>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => setTab('Floor Map')}
        className="w-full h-12 bg-gray-900 text-ey-yellow font-bold rounded-2xl text-sm btn-touch flex items-center justify-center gap-2">
        🏢 Start Floor-by-Floor Audit →
      </button>
    </div>
  )
}

function FloorMapTab({ floors, selected, setSelected, selectedRoom, setSelectedRoom, responses }) {
  const floor = floors.find(f => f.id === selected)
  const critColor = { HIGH:'bg-red-500', MEDIUM:'bg-amber-400', LOW:'bg-green-400' }

  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <p className="text-xs font-bold text-muted uppercase tracking-wider">Select Floor</p>
      {/* Floor Buttons */}
      <div className="flex flex-col gap-2">
        {floors.map(f => {
          const audited = f.rooms_data?.filter(r => r.audited).length || 0
          const total = f.rooms_data?.length || 1
          return (
            <button key={f.id} onClick={() => { setSelected(f.id); setSelectedRoom(null) }}
              className={`flex items-center gap-3 p-4 rounded-2xl border btn-touch text-left ${selected === f.id ? 'bg-gray-900 border-gray-900' : 'bg-white border-border'}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${selected === f.id ? 'bg-ey-yellow' : 'bg-gray-100'}`}>
                {f.icon}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-bold ${selected === f.id ? 'text-white' : 'text-gray-900'}`}>{f.name}</p>
                <p className={`text-[10px] ${selected === f.id ? 'text-gray-300' : 'text-muted'}`}>{f.area} sqm · {total} rooms</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width:`${(audited/total)*100}%` }} />
                  </div>
                  <span className={`text-[9px] font-bold ${selected === f.id ? 'text-green-300' : 'text-muted'}`}>{audited}/{total}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Rooms for selected floor */}
      {floor && (
        <div className="mt-2">
          <p className="text-xs font-bold text-muted uppercase tracking-wider mb-2">{floor.name} — Rooms</p>
          <div className="grid grid-cols-1 gap-2">
            {floor.rooms_data?.map(room => (
              <div key={room.id} onClick={() => setSelectedRoom(selectedRoom?.id === room.id ? null : room)}
                className={`bg-white rounded-2xl p-4 shadow-card border btn-touch cursor-pointer ${selectedRoom?.id === room.id ? 'border-primary' : 'border-border'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-8 rounded-full flex-shrink-0 ${room.audited ? 'bg-green-500' : 'bg-gray-200'}`} />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{room.name}</p>
                    <p className="text-[10px] text-muted">{room.type}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${room.criticality === 'HIGH' ? 'bg-red-50 text-red-600' : room.criticality === 'MEDIUM' ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'}`}>
                      {room.criticality}
                    </span>
                    {room.audited && <p className="text-[9px] text-green-600 font-bold mt-0.5">{room.compliance}%</p>}
                  </div>
                </div>
                {selectedRoom?.id === room.id && (
                  <div className="mt-3 grid grid-cols-4 gap-2 pt-3 border-t border-gray-100">
                    {[
                      { icon:'🧯', label:'Exting.', val: room.assets?.extinguishers },
                      { icon:'🔍', label:'Detect.', val: room.assets?.detectors },
                      { icon:'🚪', label:'Exits', val: room.assets?.exits },
                      { icon:'💧', label:'Hydrant', val: room.assets?.hydrants || 0 },
                    ].map(a => (
                      <div key={a.label} className="text-center bg-gray-50 rounded-xl p-2">
                        <span className="text-base">{a.icon}</span>
                        <p className="text-sm font-black text-gray-900">{a.val}</p>
                        <p className="text-[8px] text-muted">{a.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ChecklistTab({ categories, responses, setResponses }) {
  const [nbcMode, setNbcMode] = useState(false)
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const [activeNbcGroup, setActiveNbcGroup] = useState('Building Info')
  const [expanded, setExpanded] = useState(null)
  const [nbcResponses, setNbcResponses] = useState({})

  const nbcItems = useMemo(() => generateChecklist(PHOENIX_PROFILE), [])
  const nbcGroups = useMemo(() => [...new Set(nbcItems.map(i => i.group))], [nbcItems])
  const nbcGroupItems = nbcItems.filter(i => i.group === activeNbcGroup)

  const setResponse = (itemId, val) => setResponses(r => ({ ...r, [itemId]: val }))
  const setNbcResponse = (itemId, val) => setNbcResponses(r => ({ ...r, [itemId]: val }))
  const cat = categories.find(c => c.id === activeCategory)

  const sevColor = { CRITICAL:'text-red-600 bg-red-50', HIGH:'text-orange-600 bg-orange-50', MAJOR:'text-amber-600 bg-amber-50', MEDIUM:'text-blue-600 bg-blue-50', MINOR:'text-green-600 bg-green-50', LOW:'text-green-600 bg-green-50' }
  const answerColor = { YES:'bg-green-500 text-white border-green-500', NO:'bg-red-500 text-white border-red-500', NA:'bg-gray-400 text-white border-gray-400' }

  return (
    <div className="flex flex-col h-full">
      {/* Mode toggle */}
      <div className="flex-shrink-0 px-4 pt-3 pb-2 border-b border-border flex items-center justify-between">
        <span className="text-[11px] font-bold text-muted uppercase tracking-wider">{nbcMode ? `NBC 2016 — ${nbcItems.length} items` : `Standard — 53 items`}</span>
        <div className="flex rounded-full border border-border overflow-hidden text-[10px] font-bold">
          <button onClick={() => setNbcMode(false)} className={`px-3 py-1 transition-all ${!nbcMode ? 'bg-gray-900 text-ey-yellow' : 'text-gray-500 bg-white'}`}>Standard</button>
          <button onClick={() => setNbcMode(true)} className={`px-3 py-1 transition-all ${nbcMode ? 'bg-orange-600 text-white' : 'text-gray-500 bg-white'}`}>NBC 2016</button>
        </div>
      </div>

      {/* NBC MODE */}
      {nbcMode && (
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="px-4 pt-2 pb-0 flex-shrink-0">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {nbcGroups.map(g => {
                const gAnswered = nbcItems.filter(i => i.group === g && nbcResponses[i.id]).length
                const gTotal = nbcItems.filter(i => i.group === g).length
                return (
                  <button key={g} onClick={() => setActiveNbcGroup(g)}
                    className={`flex-shrink-0 h-8 px-3 rounded-full text-[10px] font-bold btn-touch border transition-colors ${activeNbcGroup === g ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-gray-600 border-border'}`}>
                    {g.split(' ')[0]} {gAnswered > 0 && `${gAnswered}/${gTotal}`}
                  </button>
                )
              })}
            </div>
            <div className="pb-1 text-[11px] text-muted">{activeNbcGroup} — {nbcGroupItems.length} requirements</div>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 space-y-2">
            {nbcGroupItems.map((item, idx) => {
              const ans = nbcResponses[item.id]
              return (
                <div key={item.id} className="bg-white rounded-2xl border border-border shadow-sm">
                  <button className="w-full text-left p-3" onClick={() => setExpanded(expanded === `nbc-${idx}` ? null : `nbc-${idx}`)}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{item.id}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${sevColor[item.risk] || 'text-gray-600 bg-gray-50'}`}>{item.risk}</span>
                        {item.height && <span className="text-[9px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">≥{item.height}m</span>}
                      </div>
                    </div>
                    <p className="text-xs font-medium text-gray-800 leading-relaxed">{item.q}</p>
                    <p className="text-[10px] text-muted mt-1">{item.std}</p>
                  </button>
                  {expanded === `nbc-${idx}` && item.doc && (
                    <div className="border-t border-border px-3 py-2 bg-gray-50 rounded-b-2xl">
                      <p className="text-[10px] text-muted">Required Evidence: <span className="font-semibold text-gray-700">{item.doc}</span></p>
                      {item.aiVerifiable && <p className="text-[10px] text-purple-700 mt-0.5">✨ AI verifiable — photo evidence supported</p>}
                    </div>
                  )}
                  <div className="flex gap-2 px-3 pb-3">
                    {['YES','NO','NA'].map(v => (
                      <button key={v} onClick={() => setNbcResponse(item.id, v)}
                        className={`flex-1 h-8 rounded-xl text-xs font-bold border btn-touch transition-all ${ans === v ? answerColor[v] : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* STANDARD MODE */}
      {!nbcMode && (<>
      <div className="px-4 pt-3 pb-0 flex-shrink-0">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map(c => {
            const catAnswered = c.items.filter(i => responses[i.id]).length
            return (
              <button key={c.id} onClick={() => setActiveCategory(c.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 h-8 px-3 rounded-full text-[10px] font-bold btn-touch border transition-colors ${activeCategory === c.id ? 'bg-gray-900 text-ey-yellow border-gray-900' : 'bg-white text-gray-600 border-border'}`}>
                <span>{c.icon}</span>
                <span className="hidden">{c.title}</span>
                {catAnswered > 0 && (
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black ${catAnswered === c.items.length ? 'bg-green-500 text-white' : 'bg-ey-yellow text-ey-dark'}`}>
                    {catAnswered}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="py-2 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{cat.icon}</span>
            <p className="text-sm font-black text-gray-900">{cat.title}</p>
          </div>
          <span className="text-[10px] text-muted">{cat.items.filter(i => responses[i.id]).length}/{cat.items.length}</span>
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 flex flex-col gap-3 pb-4">
        {cat.items.map((item, idx) => {
          const resp = responses[item.id]
          const isExpanded = expanded === item.id
          return (
            <div key={item.id} className={`bg-white rounded-2xl shadow-card border transition-colors ${resp === 'NO' ? 'border-red-200' : resp === 'YES' ? 'border-green-200' : 'border-border'}`}>
              <div className="p-4">
                <div className="flex items-start gap-2 mb-3">
                  <span className="text-[10px] font-black text-gray-400 flex-shrink-0 mt-0.5">Q{item.id.replace('Q','')}</span>
                  <div className="flex-1">
                    <p className="text-[12px] font-bold text-gray-900 leading-snug">{item.q}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${sevColor[item.severity]}`}>{item.severity}</span>
                      <span className="text-[8px] text-muted">{item.std}</span>
                    </div>
                  </div>
                </div>

                {/* Answers */}
                <div className="flex gap-2">
                  {['YES','NO','NA'].map(ans => (
                    <button key={ans} onClick={() => setResponse(item.id, ans)}
                      className={`flex-1 h-9 rounded-xl text-xs font-black border btn-touch transition-all ${resp === ans ? answerColor[ans] : 'bg-gray-50 text-gray-500 border-border'}`}>
                      {ans}
                    </button>
                  ))}
                </div>

                {/* Expand for guidance */}
                <button onClick={() => setExpanded(isExpanded ? null : item.id)}
                  className="mt-2 w-full text-[10px] text-blue-600 font-bold btn-touch text-center">
                  {isExpanded ? '▲ Less' : '▼ Guidance & Evidence'}
                </button>
              </div>

              {isExpanded && (
                <div className="border-t border-gray-100 px-4 py-3 bg-blue-50/50 rounded-b-2xl">
                  <p className="text-[10px] font-bold text-blue-700 mb-1">Inspector Guidance:</p>
                  <p className="text-[10px] text-gray-700 leading-relaxed">{item.guidance}</p>
                  {item.evidence === 'PHOTO' && (
                    <button className="mt-3 flex items-center gap-2 w-full h-9 bg-white border border-border rounded-xl px-3 btn-touch text-[11px] font-bold text-gray-700">
                      📷 Capture Evidence Photo
                    </button>
                  )}
                  <textarea rows={2} placeholder="Add inspection notes..."
                    className="mt-2 w-full bg-white border border-border rounded-xl px-3 py-2 text-[11px] text-gray-800 focus:outline-none resize-none placeholder-gray-300" />
                </div>
              )}
            </div>
          )
        })}
      </div>
      </>)}
    </div>
  )
}

// ─── NBC severity rules: category keyword → severity + NBC clause ───
const FINDING_RULES = [
  { keywords: ['egress','exit','evacuation','staircase'], severity:'CRITICAL', nbc:'NBC 4.7', dept:'Safety', timeline:'24 hrs', action:'Immediately clear all egress paths and verify door hardware compliance.' },
  { keywords: ['sprinkler','suppression','hydrant','extinguish'], severity:'HIGH', nbc:'NBC 6.2', dept:'Maintenance', timeline:'7 days', action:'Inspect and test suppression systems; replace defective heads or valves.' },
  { keywords: ['detect','alarm','panel','smoke'], severity:'HIGH', nbc:'NBC 5.3', dept:'EHS', timeline:'7 days', action:'Test all detection devices and alarm circuits; repair or replace faulty units.' },
  { keywords: ['signage','emergency light','luminesc'], severity:'MEDIUM', nbc:'NBC 4.9', dept:'Facility', timeline:'15 days', action:'Install or replace emergency signage and battery-backed luminaires.' },
  { keywords: ['document','record','noc','certificate'], severity:'LOW', nbc:'NBC 1.4', dept:'Admin', timeline:'30 days', action:'Obtain and file required compliance documents before next inspection.' },
]
function classifyFinding(title = '') {
  const t = title.toLowerCase()
  for (const rule of FINDING_RULES) {
    if (rule.keywords.some(k => t.includes(k))) return rule
  }
  return { severity:'MEDIUM', nbc:'NBC 2016', dept:'Safety', timeline:'15 days', action:'Review and remediate in line with NBC 2016 requirements.' }
}

const SEV_COLOR = { CRITICAL:'text-red-700 bg-red-50 border-red-200', HIGH:'text-orange-700 bg-orange-50 border-orange-200', MEDIUM:'text-amber-700 bg-amber-50 border-amber-200', LOW:'text-blue-700 bg-blue-50 border-blue-200' }
const SEV_BADGE = { CRITICAL:'bg-red-600 text-white', HIGH:'bg-orange-500 text-white', MEDIUM:'bg-amber-400 text-gray-900', LOW:'bg-blue-500 text-white' }

// ─── Documents Tab ───────────────────────────────────────────────────
const DOC_PREVIEWS = [
  {
    id:'floor', icon:'🗺️', label:'Floor Plan', doc:'Fire Floor Plan',
    desc:'G+4 levels · 12 sheets · Approved by BBMP 2022',
    svg: (
      <svg viewBox="0 0 320 200" className="w-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="200" fill="#f8fafc" rx="8"/>
        {/* Outer walls */}
        <rect x="20" y="20" width="280" height="160" fill="none" stroke="#334155" strokeWidth="3" rx="2"/>
        {/* Internal walls */}
        <line x1="120" y1="20" x2="120" y2="180" stroke="#334155" strokeWidth="1.5"/>
        <line x1="200" y1="20" x2="200" y2="100" stroke="#334155" strokeWidth="1.5"/>
        <line x1="20" y1="100" x2="200" y2="100" stroke="#334155" strokeWidth="1.5"/>
        <line x1="200" y1="140" x2="320" y2="140" stroke="#334155" strokeWidth="1.5"/>
        {/* Rooms */}
        <text x="60" y="60" textAnchor="middle" fontSize="8" fill="#64748b">Atrium</text>
        <text x="60" y="140" textAnchor="middle" fontSize="8" fill="#64748b">Lobby</text>
        <text x="158" y="60" textAnchor="middle" fontSize="8" fill="#64748b">Retail A</text>
        <text x="158" y="140" textAnchor="middle" fontSize="8" fill="#64748b">Food Court</text>
        <text x="258" y="70" textAnchor="middle" fontSize="8" fill="#64748b">Retail B</text>
        <text x="258" y="160" textAnchor="middle" fontSize="8" fill="#64748b">Parking</text>
        {/* Fire exits */}
        <rect x="20" y="85" width="8" height="16" fill="#ef4444" rx="1"/>
        <rect x="292" y="85" width="8" height="16" fill="#ef4444" rx="1"/>
        <rect x="155" y="20" width="16" height="8" fill="#ef4444" rx="1"/>
        {/* Stairs */}
        <rect x="25" y="25" width="20" height="20" fill="#fbbf24" rx="2"/>
        <text x="35" y="38" textAnchor="middle" fontSize="7" fill="#92400e">ST</text>
        <rect x="275" y="25" width="20" height="20" fill="#fbbf24" rx="2"/>
        <text x="285" y="38" textAnchor="middle" fontSize="7" fill="#92400e">ST</text>
        {/* Legend */}
        <rect x="22" y="170" width="8" height="6" fill="#ef4444"/>
        <text x="34" y="176" fontSize="6" fill="#64748b">Fire Exit</text>
        <rect x="72" y="170" width="8" height="6" fill="#fbbf24"/>
        <text x="84" y="176" fontSize="6" fill="#64748b">Staircase</text>
        <text x="22" y="190" fontSize="6" fill="#94a3b8">Phoenix Mall, Bengaluru · Ground Floor · Sheet 1 of 12</text>
      </svg>
    )
  },
  {
    id:'fire', icon:'🔥', label:'Fire Safety Plan', doc:'Fire Safety Plan',
    desc:'Sprinkler zones · Hydrant network · Hose reel layout',
    svg: (
      <svg viewBox="0 0 320 200" className="w-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="200" fill="#fff7ed" rx="8"/>
        <rect x="20" y="20" width="280" height="160" fill="none" stroke="#c2410c" strokeWidth="2" rx="2"/>
        <line x1="120" y1="20" x2="120" y2="180" stroke="#c2410c" strokeWidth="1" strokeDasharray="4,3"/>
        <line x1="200" y1="20" x2="200" y2="100" stroke="#c2410c" strokeWidth="1" strokeDasharray="4,3"/>
        <line x1="20" y1="100" x2="200" y2="100" stroke="#c2410c" strokeWidth="1" strokeDasharray="4,3"/>
        {/* Sprinkler heads */}
        {[[50,50],[90,50],[50,80],[90,80],[145,50],[175,50],[145,80],[175,80],[145,130],[175,130],[240,55],[275,55],[240,85],[275,85]].map(([cx,cy],i) => (
          <g key={i}><circle cx={cx} cy={cy} r="4" fill="#ef4444" opacity="0.8"/>
          <line x1={cx-4} y1={cy} x2={cx+4} y2={cy} stroke="#7f1d1d" strokeWidth="0.8"/>
          <line x1={cx} y1={cy-4} x2={cx} y2={cy+4} stroke="#7f1d1d" strokeWidth="0.8"/></g>
        ))}
        {/* Hydrant points */}
        {[[25,50],[25,130],[295,50],[295,130]].map(([cx,cy],i) => (
          <rect key={i} x={cx-5} y={cy-5} width="10" height="10" fill="#1d4ed8" rx="2"/>
        ))}
        {/* Main risers */}
        <line x1="20" y1="90" x2="300" y2="90" stroke="#dc2626" strokeWidth="2" strokeDasharray="0"/>
        <text x="160" y="88" textAnchor="middle" fontSize="6" fill="#dc2626">MAIN RISER</text>
        {/* Legend */}
        <circle cx="26" cy="170" r="4" fill="#ef4444"/>
        <text x="35" y="174" fontSize="6" fill="#374151">Sprinkler</text>
        <rect x="70" y="166" width="8" height="8" fill="#1d4ed8" rx="1"/>
        <text x="82" y="174" fontSize="6" fill="#374151">Hydrant</text>
        <line x1="115" y1="170" x2="135" y2="170" stroke="#dc2626" strokeWidth="2"/>
        <text x="140" y="174" fontSize="6" fill="#374151">Main Riser</text>
        <text x="22" y="190" fontSize="6" fill="#94a3b8">Phoenix Mall · Fire Protection Layout · NBC 6.2 Compliant</text>
      </svg>
    )
  },
  {
    id:'evac', icon:'🚨', label:'Evacuation Plan', doc:'Evacuation Plan',
    desc:'Assembly points · Escape routes · Warden zones',
    svg: (
      <svg viewBox="0 0 320 200" className="w-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="200" fill="#f0fdf4" rx="8"/>
        <rect x="20" y="20" width="280" height="160" fill="none" stroke="#15803d" strokeWidth="2" rx="2"/>
        {/* Escape routes (arrows) */}
        <defs>
          <marker id="arrowG" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#16a34a"/>
          </marker>
        </defs>
        <line x1="160" y1="100" x2="25" y2="100" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowG)"/>
        <line x1="160" y1="100" x2="295" y2="100" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowG)"/>
        <line x1="160" y1="100" x2="160" y2="25" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowG)"/>
        <line x1="80" y1="100" x2="80" y2="175" stroke="#16a34a" strokeWidth="1.5" markerEnd="url(#arrowG)"/>
        <line x1="240" y1="100" x2="240" y2="175" stroke="#16a34a" strokeWidth="1.5" markerEnd="url(#arrowG)"/>
        {/* Assembly point */}
        <circle cx="20" cy="100" r="12" fill="#15803d" opacity="0.9"/>
        <text x="20" y="104" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white">AP</text>
        <circle cx="300" cy="100" r="12" fill="#15803d" opacity="0.9"/>
        <text x="300" y="104" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white">AP</text>
        {/* Warden zones */}
        <rect x="30" y="30" width="85" height="60" fill="#bbf7d0" stroke="#86efac" strokeWidth="1" rx="3" opacity="0.7"/>
        <text x="72" y="62" textAnchor="middle" fontSize="7" fill="#15803d">Zone A</text>
        <rect x="125" y="30" width="70" height="60" fill="#fef9c3" stroke="#fde047" strokeWidth="1" rx="3" opacity="0.7"/>
        <text x="160" y="62" textAnchor="middle" fontSize="7" fill="#92400e">Zone B</text>
        <rect x="205" y="30" width="90" height="60" fill="#bbf7d0" stroke="#86efac" strokeWidth="1" rx="3" opacity="0.7"/>
        <text x="250" y="62" textAnchor="middle" fontSize="7" fill="#15803d">Zone C</text>
        <rect x="30" y="110" width="280" height="60" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1" rx="3" opacity="0.7"/>
        <text x="170" y="142" textAnchor="middle" fontSize="7" fill="#0369a1">Zone D (Basement / Parking)</text>
        {/* Legend */}
        <circle cx="26" cy="170" r="5" fill="#15803d"/>
        <text x="36" y="174" fontSize="6" fill="#374151">Assembly Pt</text>
        <line x1="90" y1="170" x2="105" y2="170" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowG)"/>
        <text x="110" y="174" fontSize="6" fill="#374151">Escape Route</text>
        <text x="22" y="190" fontSize="6" fill="#94a3b8">Phoenix Mall · Evacuation Layout · IS 2189 Compliant</text>
      </svg>
    )
  },
  {
    id:'arch', icon:'🏗️', label:'Architectural Drawing', doc:'Architectural Drawing',
    desc:'Sections A-A, B-B · Elevation · Site plan',
    svg: (
      <svg viewBox="0 0 320 200" className="w-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="200" fill="#f8f7ff" rx="8"/>
        {/* Building elevation */}
        <rect x="60" y="40" width="200" height="120" fill="none" stroke="#4338ca" strokeWidth="2"/>
        {/* Floors */}
        {[40,64,88,112,136].map((y,i) => (
          <line key={i} x1="60" y1={y} x2="260" y2={y} stroke="#818cf8" strokeWidth="0.8"/>
        ))}
        {/* Windows grid */}
        {[0,1,2,3].map(row => [0,1,2,3,4].map(col => (
          <rect key={`${row}-${col}`} x={70+col*36} y={46+row*24} width="22" height="14" fill="#c7d2fe" stroke="#818cf8" strokeWidth="0.5" rx="1"/>
        )))}
        {/* Entrance */}
        <rect x="130" y="136" width="60" height="24" fill="#c7d2fe" stroke="#4338ca" strokeWidth="1.5" rx="1"/>
        <text x="160" y="150" textAnchor="middle" fontSize="7" fill="#3730a3">ENTRANCE</text>
        {/* Section lines */}
        <line x1="30" y1="40" x2="30" y2="160" stroke="#4338ca" strokeWidth="1" strokeDasharray="4,3"/>
        <text x="30" y="35" textAnchor="middle" fontSize="6" fill="#4338ca">A</text>
        <text x="30" y="170" textAnchor="middle" fontSize="6" fill="#4338ca">A</text>
        <line x1="160" y1="10" x2="160" y2="30" stroke="#4338ca" strokeWidth="1" strokeDasharray="4,3"/>
        <text x="155" y="20" fontSize="6" fill="#4338ca">B</text>
        {/* Dimensions */}
        <line x1="60" y1="170" x2="260" y2="170" stroke="#94a3b8" strokeWidth="1" markerEnd="url(#arrowG)"/>
        <text x="160" y="178" textAnchor="middle" fontSize="6" fill="#64748b">120.0 m</text>
        <text x="22" y="192" fontSize="6" fill="#94a3b8">Phoenix Mall · East Elevation · Scale 1:100</text>
      </svg>
    )
  },
]

function DocsTab() {
  const [activeDoc, setActiveDoc] = useState(null)
  const preview = DOC_PREVIEWS.find(d => d.id === activeDoc)

  if (preview) return (
    <div className="px-4 pt-4 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <button onClick={() => setActiveDoc(null)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 btn-touch text-lg">‹</button>
        <div>
          <p className="text-sm font-black text-gray-900">{preview.icon} {preview.label}</p>
          <p className="text-[10px] text-muted">{preview.desc}</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-card border border-border overflow-hidden">
        {preview.svg}
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Document Info</p>
        {facilityDocuments.filter(d => d.name === preview.doc || d.type === preview.label).slice(0,1).map(d => (
          <div key={d.id} className="flex flex-col gap-2">
            {[['Document','name'],['Uploaded','uploadDate'],['Expiry','expiry'],['Status','status'],['Pages','pages']].map(([label, key]) => d[key] && (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[11px] text-muted">{label}</span>
                <span className={`text-[11px] font-bold ${key === 'status' ? (d.status === 'VALID' ? 'text-green-600' : 'text-red-600') : 'text-gray-800'}`}>{d[key]}</span>
              </div>
            ))}
          </div>
        ))}
        {facilityDocuments.filter(d => d.name === preview.doc || d.type === preview.label).length === 0 && (
          <p className="text-[11px] text-muted">No document record found.</p>
        )}
      </div>
      <button className="h-11 bg-gray-900 text-ey-yellow font-bold rounded-2xl text-sm btn-touch">
        ⬇ Download PDF
      </button>
    </div>
  )

  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2">
        <span className="text-amber-500 text-base flex-shrink-0">⚠️</span>
        <p className="text-[11px] text-amber-800 leading-relaxed">Verify all documents before submitting the audit. Expired documents must be flagged as critical findings.</p>
      </div>
      {DOC_PREVIEWS.map(d => {
        const fdoc = facilityDocuments.find(f => f.name === d.doc || f.type === d.label)
        return (
          <button key={d.id} onClick={() => setActiveDoc(d.id)}
            className="bg-white rounded-2xl p-4 shadow-card border border-border btn-touch text-left flex items-center gap-4">
            <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border border-gray-100">
              {d.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900">{d.label}</p>
              <p className="text-[10px] text-muted truncate">{d.desc}</p>
              {fdoc && (
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${fdoc.status === 'VALID' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>{fdoc.status}</span>
                  {fdoc.expiry && <span className="text-[9px] text-muted">Exp: {fdoc.expiry}</span>}
                </div>
              )}
            </div>
            <span className="text-gray-300 text-lg flex-shrink-0">›</span>
          </button>
        )
      })}
    </div>
  )
}

function FindingsPanel({ categories, responses }) {
  const [expanded, setExpanded] = useState(null)
  const allItems = categories.flatMap(c => c.items)
  const findings = allItems
    .filter(item => responses[item.id] === 'NO')
    .map(item => ({ ...item, ...classifyFinding(item.text || item.question || item.title || '') }))
    .sort((a, b) => {
      const order = { CRITICAL:0, HIGH:1, MEDIUM:2, LOW:3 }
      return order[a.severity] - order[b.severity]
    })

  const counts = { CRITICAL: findings.filter(f=>f.severity==='CRITICAL').length, HIGH: findings.filter(f=>f.severity==='HIGH').length, MEDIUM: findings.filter(f=>f.severity==='MEDIUM').length, LOW: findings.filter(f=>f.severity==='LOW').length }

  return (
    <div className="bg-white rounded-2xl shadow-card border border-red-100 overflow-hidden">
      <div className="bg-red-600 px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-white font-black text-sm">Auto-Generated Findings</p>
          <p className="text-red-200 text-[10px]">{findings.length} non-compliant items · NBC 2016 classified</p>
        </div>
        <span className="text-2xl">⚠️</span>
      </div>
      <div className="px-4 py-3 flex gap-2 border-b border-red-50">
        {Object.entries(counts).map(([sev, cnt]) => cnt > 0 && (
          <div key={sev} className={`flex-1 text-center py-1.5 rounded-xl border ${SEV_COLOR[sev]}`}>
            <p className="text-sm font-black">{cnt}</p>
            <p className="text-[8px] font-bold uppercase">{sev}</p>
          </div>
        ))}
      </div>
      <div className="divide-y divide-gray-50">
        {findings.map((f, idx) => (
          <button key={f.id || idx} onClick={() => setExpanded(expanded === idx ? null : idx)}
            className={`w-full text-left px-4 py-3 flex items-start gap-3 btn-touch ${expanded === idx ? 'bg-gray-50' : 'bg-white'}`}>
            <span className={`text-[9px] font-black px-2 py-1 rounded-lg flex-shrink-0 mt-0.5 ${SEV_BADGE[f.severity]}`}>{f.severity}</span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-gray-900 leading-snug">{f.text || f.question || f.title}</p>
              <p className="text-[9px] text-muted mt-0.5">{f.nbc} · {f.dept} · {f.timeline}</p>
              {expanded === idx && (
                <div className="mt-2 bg-gray-50 rounded-xl p-2.5">
                  <p className="text-[10px] font-bold text-gray-700 mb-1">Recommended Action:</p>
                  <p className="text-[10px] text-gray-600 leading-relaxed">{f.action}</p>
                </div>
              )}
            </div>
            <span className="text-gray-300 text-sm flex-shrink-0 mt-0.5">{expanded === idx ? '▲' : '▼'}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function SummaryTab({ score, answered, total, yesCount, noCount, categories, responses, declaration, setDeclaration, submitting, onSubmit }) {
  const [exporting, setExporting] = useState(false)

  const handleExport = () => {
    setExporting(true)
    setTimeout(() => setExporting(false), 2000)
  }

  const catScores = categories.map(c => {
    const ans = c.items.filter(i => responses[i.id])
    const yes = c.items.filter(i => responses[i.id] === 'YES').length
    return { ...c, answered: ans.length, score: ans.length > 0 ? Math.round((yes/ans.length)*100) : 0 }
  })

  return (
    <div className="px-4 pt-4 flex flex-col gap-4 pb-6">
      {/* Score Card */}
      <div className="bg-gray-900 rounded-3xl p-5 text-center">
        <p className="text-gray-300 text-xs font-bold uppercase tracking-wider mb-3">Audit Score</p>
        <div className="flex items-center justify-center mb-3">
          <ScoreRing score={score} size={100} />
        </div>
        <p className="text-white font-black text-xl">{score}%</p>
        <p className="text-gray-400 text-xs mt-1">{answered} of {total} items answered</p>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-green-400 font-black text-base">{yesCount}</p>
            <p className="text-gray-400 text-[9px]">Compliant</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-red-400 font-black text-base">{noCount}</p>
            <p className="text-gray-400 text-[9px]">Non-comply</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-gray-300 font-black text-base">{answered - yesCount - noCount}</p>
            <p className="text-gray-400 text-[9px]">N/A</p>
          </div>
        </div>
      </div>

      {/* Auto-Generated Findings */}
      {noCount > 0 && <FindingsPanel categories={categories} responses={responses} />}

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <p className="text-sm font-bold text-gray-900 mb-3">Category Breakdown</p>
        <div className="flex flex-col gap-2.5">
          {catScores.map(c => (
            <div key={c.id}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{c.icon}</span>
                  <span className="text-xs font-medium text-gray-700">{c.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted">{c.answered}/{c.items.length}</span>
                  <span className={`text-xs font-black ${c.score >= 80 ? 'text-green-600' : c.score >= 60 ? 'text-amber-500' : c.score > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                    {c.answered > 0 ? `${c.score}%` : '-'}
                  </span>
                </div>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${c.score >= 80 ? 'bg-green-500' : c.score >= 60 ? 'bg-amber-400' : 'bg-red-500'}`}
                  style={{ width: `${c.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Declaration */}
      <button onClick={() => setDeclaration(!declaration)}
        className={`flex items-start gap-3 p-4 rounded-2xl border btn-touch text-left ${declaration ? 'bg-green-50 border-green-400' : 'bg-white border-border'}`}>
        <span className={`text-xl flex-shrink-0 mt-0.5 ${declaration ? 'text-green-600' : 'text-gray-300'}`}>{declaration ? '✅' : '⬜'}</span>
        <div>
          <p className="text-xs font-bold text-gray-900">Declaration</p>
          <p className="text-[10px] text-gray-600 mt-0.5 leading-relaxed">
            I hereby declare that this audit has been conducted in accordance with NBC 2016, IS 2189, and IS 2190 standards. All findings are accurate and based on physical inspection.
          </p>
        </div>
      </button>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button className="h-11 bg-gray-100 text-gray-700 font-bold rounded-xl text-xs btn-touch">👁 Preview</button>
        <button className="h-11 bg-blue-50 text-blue-700 font-bold rounded-xl text-xs btn-touch">💾 Save Draft</button>
        <button onClick={handleExport} disabled={exporting}
          className="h-11 bg-purple-50 text-purple-700 font-bold rounded-xl text-xs btn-touch disabled:opacity-60">
          {exporting ? 'Exporting...' : '📄 Export PDF'}
        </button>
        <button onClick={onSubmit} disabled={submitting || !declaration || answered < 10}
          className="h-11 bg-primary text-white font-bold rounded-xl text-xs btn-touch disabled:opacity-40">
          {submitting ? '⏳ Submitting...' : '✓ Submit Audit'}
        </button>
      </div>
      {answered < 10 && <p className="text-[10px] text-muted text-center">Answer at least 10 items to submit</p>}
    </div>
  )
}

function SubmitSuccess({ navigate, score }) {
  return (
    <div className="flex flex-col h-full bg-bg items-center justify-center px-6">
      <div className="w-24 h-24 bg-green-100 rounded-3xl flex items-center justify-center mb-5">
        <span className="text-5xl">✅</span>
      </div>
      <p className="text-2xl font-black text-gray-900 text-center">Audit Submitted!</p>
      <p className="text-sm text-muted text-center mt-2">Your audit report has been submitted for review.</p>
      <div className="mt-4 bg-white rounded-2xl p-4 shadow-card border border-border w-full">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">Final Score</p>
          <p className={`text-xl font-black ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-amber-500' : 'text-red-600'}`}>{score}%</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm text-muted">Status</p>
          <p className="text-sm font-bold text-blue-600">SUBMITTED</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm text-muted">Reference No.</p>
          <p className="text-sm font-bold text-gray-800">AUD-2025-{Math.floor(Math.random()*9000)+1000}</p>
        </div>
      </div>
      <button onClick={() => navigate('/auditor')} className="mt-6 w-full h-12 bg-gray-900 text-ey-yellow font-bold rounded-2xl btn-touch">
        Back to Dashboard
      </button>
    </div>
  )
}
