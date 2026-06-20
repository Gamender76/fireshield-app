import { useState } from 'react'
import { HorizontalBarChart } from '../../components/Charts'

// ─── Jurisdiction Data ───────────────────────────────────────────────────────
const OFFICER = {
  name: 'Shri A.K. Sharma', designation: 'Deputy Director — Fire & Emergency Services',
  dept: 'Karnataka State Fire & Emergency Services', empId: 'KSFES-DD-2019-047',
  jurisdiction: 'Bengaluru Urban District', state: 'Karnataka',
  phone: '+91-80-2296-0400', email: 'ak.sharma@ksfes.karnataka.gov.in',
}

const JURISDICTION_STATS = {
  totalBuildings: 2847, nocActive: 2210, nocExpired: 312, nocPending: 325,
  criticalBuildings: 48, inspectionsDue: 94, compliancePct: 78,
  auditedThisMonth: 142, noticesIssued: 23, pendingApprovals: 18,
}

// 20 realistic Bengaluru buildings
const BUILDINGS = [
  { id:'B001', name:'Phoenix Marketcity Bengaluru',    type:'Mall',         zone:'Whitefield',    noc:'VALID',    nocExpiry:'27 Mar 2027', daysLeft:282, risk:'HIGH',     lastInspection:'12 Jun 2026', score:82, floors:4, basements:3, area:'7,50,000 sqft', violations:2 },
  { id:'B002', name:'Apollo Hospital Bannerghatta Rd', type:'Hospital',     zone:'BTM Layout',   noc:'VALID',    nocExpiry:'15 Aug 2026', daysLeft:58,  risk:'HIGH',     lastInspection:'08 Jun 2026', score:91, floors:7, basements:2, area:'2,80,000 sqft', violations:0 },
  { id:'B003', name:'Prestige Tech Park Tower 4',      type:'IT Park',      zone:'Marathahalli', noc:'EXPIRING', nocExpiry:'30 Jul 2026', daysLeft:42,  risk:'MEDIUM',   lastInspection:'02 May 2026', score:88, floors:12, basements:2, area:'1,95,000 sqft', violations:1 },
  { id:'B004', name:'Garuda Mall Rajajinagar',         type:'Mall',         zone:'Rajajinagar',  noc:'EXPIRED',  nocExpiry:'30 Nov 2025', daysLeft:-200,risk:'CRITICAL',  lastInspection:'15 Jan 2026', score:61, floors:4, basements:2, area:'4,20,000 sqft', violations:7 },
  { id:'B005', name:'Manyata Tech Park Block E',       type:'IT Park',      zone:'Nagawara',     noc:'VALID',    nocExpiry:'14 Jan 2027', daysLeft:210, risk:'MEDIUM',   lastInspection:'20 May 2026', score:79, floors:8, basements:3, area:'3,10,000 sqft', violations:3 },
  { id:'B006', name:'Columbia Asia Hospital Yeshwanthpur', type:'Hospital', zone:'Yeshwanthpur', noc:'VALID',    nocExpiry:'01 Dec 2026', daysLeft:166, risk:'HIGH',     lastInspection:'05 Jun 2026', score:86, floors:6, basements:1, area:'1,60,000 sqft', violations:1 },
  { id:'B007', name:'Mantri Square Mall Malleswaram', type:'Mall',          zone:'Malleswaram',  noc:'EXPIRING', nocExpiry:'20 Aug 2026', daysLeft:63,  risk:'HIGH',     lastInspection:'28 Apr 2026', score:73, floors:4, basements:3, area:'9,24,000 sqft', violations:4 },
  { id:'B008', name:'Infosys Campus Building 12',     type:'IT Campus',    zone:'Electronic City',noc:'VALID',   nocExpiry:'10 Feb 2027', daysLeft:237, risk:'LOW',      lastInspection:'01 Jun 2026', score:93, floors:6, basements:2, area:'2,40,000 sqft', violations:0 },
  { id:'B009', name:'Brigade Gateway Phase 2',        type:'Residential',  zone:'Rajajinagar',  noc:'VALID',    nocExpiry:'30 Oct 2026', daysLeft:134, risk:'MEDIUM',   lastInspection:'18 May 2026', score:84, floors:14, basements:2, area:'3,20,000 sqft', violations:2 },
  { id:'B010', name:'Narayana Multispeciality Hospital', type:'Hospital',   zone:'HSR Layout',   noc:'EXPIRED',  nocExpiry:'31 Dec 2025', daysLeft:-170,risk:'CRITICAL',  lastInspection:'10 Feb 2026', score:58, floors:5, basements:1, area:'1,10,000 sqft', violations:9 },
  { id:'B011', name:'WTC Bengaluru Tower 1',          type:'Office',       zone:'Hebbal',        noc:'VALID',    nocExpiry:'25 Jun 2027', daysLeft:372, risk:'LOW',      lastInspection:'10 Jun 2026', score:90, floors:22, basements:4, area:'5,50,000 sqft', violations:0 },
  { id:'B012', name:'Bengaluru International Airport Terminal 2', type:'Airport', zone:'Devanahalli', noc:'VALID', nocExpiry:'31 Mar 2027', daysLeft:286, risk:'HIGH', lastInspection:'25 May 2026', score:95, floors:5, basements:2, area:'25,00,000 sqft', violations:0 },
  { id:'B013', name:'HAL Heritage Centre',            type:'Defence',      zone:'HAL Airport',   noc:'EXPIRED',  nocExpiry:'31 Mar 2026', daysLeft:-79, risk:'HIGH',     lastInspection:'15 Apr 2026', score:69, floors:3, basements:1, area:'85,000 sqft', violations:5 },
  { id:'B014', name:'Total Mall Sarjapur',            type:'Mall',         zone:'Sarjapur',      noc:'VALID',    nocExpiry:'28 Feb 2027', daysLeft:255, risk:'MEDIUM',   lastInspection:'04 Jun 2026', score:77, floors:3, basements:2, area:'3,80,000 sqft', violations:2 },
  { id:'B015', name:'BBMP Head Office',               type:'Government',   zone:'Hudson Circle', noc:'EXPIRED',  nocExpiry:'15 Nov 2025', daysLeft:-215,risk:'MEDIUM',   lastInspection:'20 Mar 2026', score:71, floors:8, basements:0, area:'1,20,000 sqft', violations:3 },
  { id:'B016', name:'Sakra World Hospital',           type:'Hospital',     zone:'Marathahalli', noc:'VALID',    nocExpiry:'20 Sep 2026', daysLeft:94,  risk:'HIGH',     lastInspection:'30 May 2026', score:87, floors:8, basements:2, area:'2,00,000 sqft', violations:1 },
  { id:'B017', name:'Bengaluru Central Prison',       type:'Government',   zone:'Parappana Agrahara', noc:'EXPIRED', nocExpiry:'30 Jun 2025', daysLeft:-353, risk:'HIGH', lastInspection:'05 May 2026', score:54, floors:4, basements:0, area:'5,60,000 sqft', violations:12 },
  { id:'B018', name:'Orion Mall Rajajinagar',         type:'Mall',         zone:'Rajajinagar',  noc:'VALID',    nocExpiry:'05 Nov 2026', daysLeft:140, risk:'MEDIUM',   lastInspection:'22 May 2026', score:81, floors:3, basements:3, area:'4,00,000 sqft', violations:2 },
  { id:'B019', name:'RV Circle Fire Station',         type:'Government',   zone:'RV Circle',    noc:'VALID',    nocExpiry:'01 Apr 2027', daysLeft:287, risk:'LOW',      lastInspection:'01 Jun 2026', score:98, floors:3, basements:0, area:'18,000 sqft', violations:0 },
  { id:'B020', name:'Phoenix Palladium Whitefield',   type:'Mall',         zone:'Whitefield',   noc:'VALID',    nocExpiry:'01 Sep 2027', daysLeft:440, risk:'MEDIUM',   lastInspection:'28 May 2026', score:91, floors:6, basements:3, area:'4,20,000 sqft', violations:1 },
]

const SUBMISSIONS = [
  { id:'S001', no:'SUB-2026-0891', building:'Prestige Tech Park Tower 4',     type:'IT Park',  submitted:'12 Jun 2026', score:88, auditor:'Priya Nair',   status:'UNDER_REVIEW', org:'Prestige Group'  },
  { id:'S002', no:'SUB-2026-0889', building:'Apollo Hospital Bannerghatta',    type:'Hospital', submitted:'08 Jun 2026', score:91, auditor:'Ravi Kumar',   status:'APPROVED',     org:'Apollo Hospitals' },
  { id:'S003', no:'SUB-2026-0884', building:'Infosys Campus Building 12',     type:'IT Campus',submitted:'01 Jun 2026', score:93, auditor:'Suresh Pillai', status:'APPROVED',    org:'Infosys Limited'  },
  { id:'S004', no:'SUB-2026-0879', building:'Phoenix Marketcity Bengaluru',   type:'Mall',     submitted:'28 May 2026', score:74, auditor:'Priya Nair',   status:'UNDER_REVIEW', org:'Phoenix Group'    },
  { id:'S005', no:'SUB-2026-0871', building:'Brigade Gateway Phase 2',        type:'Residential',submitted:'20 May 2026', score:65, auditor:'Deepa Rajan', status:'RETURNED',    org:'Brigade Group'    },
  { id:'S006', no:'SUB-2026-0865', building:'Columbia Asia Yeshwanthpur',     type:'Hospital', submitted:'15 May 2026', score:86, auditor:'Ravi Kumar',   status:'APPROVED',     org:'Columbia Asia'    },
  { id:'S007', no:'SUB-2026-0858', building:'Sakra World Hospital',           type:'Hospital', submitted:'10 May 2026', score:87, auditor:'Amol Patil',   status:'APPROVED',     org:'Sakra Healthcare' },
]

const EXPIRED_NOCS = BUILDINGS.filter(b => b.noc === 'EXPIRED' || b.noc === 'EXPIRING').sort((a, b) => a.daysLeft - b.daysLeft)

const CRITICAL_FINDINGS = [
  { id:'CF001', building:'Narayana Multispeciality Hospital', zone:'HSR Layout', finding:'Exit doors chained shut on ground floor — NBC Cl. 4.4.3 violation', severity:'CRITICAL', reported:'10 Jun 2026', status:'UNRESOLVED', daysOpen:8  },
  { id:'CF002', building:'Garuda Mall Rajajinagar',          zone:'Rajajinagar', finding:'All 3 fire pumps found non-functional — hydrant system inoperable',   severity:'CRITICAL', reported:'08 Jun 2026', status:'UNRESOLVED', daysOpen:10 },
  { id:'CF003', building:'Bengaluru Central Prison',         zone:'Parappana Agrahara', finding:'Zero fire extinguishers on Blocks C, D, E — total 12 missing',  severity:'CRITICAL', reported:'05 Jun 2026', status:'ESCALATED',  daysOpen:13 },
  { id:'CF004', building:'Prestige Tech Park Tower 4',       zone:'Marathahalli', finding:'Sprinkler control valve closed in basement B2 — IS 15105 Cl. 9.2',   severity:'HIGH',     reported:'02 Jun 2026', status:'IN PROGRESS',daysOpen:16 },
  { id:'CF005', building:'Manyata Tech Park Block E',        zone:'Nagawara',   finding:'Fire alarm panel on bypass mode for >30 days — NBC Cl. 5.3.1',         severity:'HIGH',     reported:'28 May 2026', status:'IN PROGRESS',daysOpen:21 },
  { id:'CF006', building:'HAL Heritage Centre',             zone:'HAL Airport', finding:'Emergency lighting batteries flat — 100% failure on test',              severity:'HIGH',     reported:'15 May 2026', status:'UNRESOLVED', daysOpen:34 },
]

const COMPLIANCE_BY_TYPE = [
  { label:'Healthcare',      value:88, color:'#dc2626', count:312 },
  { label:'IT / Office',    value:91, color:'#2563eb', count:487 },
  { label:'Retail / Malls', value:72, color:'#d97706', count:178 },
  { label:'Residential',    value:76, color:'#7c3aed', count:891 },
  { label:'Educational',    value:83, color:'#16a34a', count:445 },
  { label:'Industrial',     value:69, color:'#64748b', count:367 },
  { label:'Government',     value:71, color:'#0891b2', count:167 },
]

const MONTHLY_INSPECTIONS = [
  { month:'Dec', inspections:88, nocIssued:71 }, { month:'Jan', inspections:102, nocIssued:89 },
  { month:'Feb', inspections:94, nocIssued:78 }, { month:'Mar', inspections:118, nocIssued:103 },
  { month:'Apr', inspections:126, nocIssued:112 }, { month:'May', inspections:142, nocIssued:131 },
]

const ZONE_COMPLIANCE = [
  { zone:'Electronic City', buildings:341, compliant:318, pct:93, risk:'LOW'    },
  { zone:'Whitefield',      buildings:287, compliant:261, pct:91, risk:'LOW'    },
  { zone:'Marathahalli',    buildings:198, compliant:174, pct:88, risk:'LOW'    },
  { zone:'Hebbal',          buildings:156, compliant:132, pct:85, risk:'MEDIUM' },
  { zone:'Nagawara',        buildings:143, compliant:118, pct:83, risk:'MEDIUM' },
  { zone:'BTM Layout',      buildings:221, compliant:179, pct:81, risk:'MEDIUM' },
  { zone:'Malleswaram',     buildings:189, compliant:145, pct:77, risk:'MEDIUM' },
  { zone:'Rajajinagar',     buildings:234, compliant:170, pct:73, risk:'HIGH'   },
  { zone:'HSR Layout',      buildings:178, compliant:124, pct:70, risk:'HIGH'   },
  { zone:'Parappana Agrahara', buildings:89, compliant:52, pct:58, risk:'CRITICAL' },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────
const NOC_COLOR = { VALID:'bg-green-100 text-green-700', EXPIRING:'bg-amber-100 text-amber-700', EXPIRED:'bg-red-100 text-red-700' }
const RISK_COLOR = { LOW:'bg-green-50 text-green-700 border-green-200', MEDIUM:'bg-amber-50 text-amber-700 border-amber-200', HIGH:'bg-orange-50 text-orange-700 border-orange-200', CRITICAL:'bg-red-50 text-red-700 border-red-200' }
const SEV_COLOR  = { CRITICAL:'bg-red-100 text-red-700', HIGH:'bg-orange-100 text-orange-700', MEDIUM:'bg-amber-100 text-amber-700' }
const STATUS_COLOR = { APPROVED:'bg-green-100 text-green-700', UNDER_REVIEW:'bg-blue-100 text-blue-700', RETURNED:'bg-red-100 text-red-700' }
const FINDING_STATUS = { UNRESOLVED:'text-red-600', ESCALATED:'text-purple-600', 'IN PROGRESS':'text-amber-600', RESOLVED:'text-green-600' }

function Badge({ label, cls }) { return <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${cls}`}>{label}</span> }

function ScoreBar({ score }) {
  const color = score >= 85 ? '#16a34a' : score >= 70 ? '#d97706' : '#dc2626'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width:`${score}%`, background:color }} />
      </div>
      <span className="text-[10px] font-bold w-7" style={{ color }}>{score}%</span>
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────
function OverviewTab() {
  const expired = BUILDINGS.filter(b => b.noc === 'EXPIRED').length
  const expiring = BUILDINGS.filter(b => b.noc === 'EXPIRING').length

  return (
    <div className="flex flex-col gap-4 pb-8">
      {/* Compliance gauge */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Jurisdiction Compliance Score</p>
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
              <circle cx="40" cy="40" r="32" fill="none" stroke="#f3f4f6" strokeWidth="7" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="#2563eb" strokeWidth="7"
                strokeDasharray={`${JURISDICTION_STATS.compliancePct * 2.01} 201`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-base font-black text-gray-900">{JURISDICTION_STATS.compliancePct}%</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900">Buildings in Compliance</p>
            <p className="text-xs text-gray-500 mt-0.5">{JURISDICTION_STATS.nocActive.toLocaleString()} of {JURISDICTION_STATS.totalBuildings.toLocaleString()} buildings have valid NOC</p>
            <div className="mt-2 flex flex-col gap-1">
              <p className="text-[10px] text-amber-600 font-semibold">⚠ {JURISDICTION_STATS.nocPending} applications pending review</p>
              <p className="text-[10px] text-red-600 font-semibold">🚨 {JURISDICTION_STATS.criticalBuildings} buildings flagged critical</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alert banners */}
      {(expired > 0 || expiring > 0) && (
        <div className="flex flex-col gap-2">
          {expired > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 flex items-center gap-2">
              <span className="text-red-600 text-sm">🚨</span>
              <div className="flex-1">
                <p className="text-xs font-bold text-red-800">{expired} buildings operating with expired NOC</p>
                <p className="text-[10px] text-red-600">Show-cause notices should be issued. Action required within 48 hrs.</p>
              </div>
            </div>
          )}
          {expiring > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 flex items-center gap-2">
              <span className="text-amber-600 text-sm">⏰</span>
              <p className="text-xs text-amber-800 font-semibold">{expiring} NOCs expiring within 60 days — initiate renewal reminders</p>
            </div>
          )}
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label:'Audited This Month', value:JURISDICTION_STATS.auditedThisMonth, color:'text-blue-600', bg:'bg-blue-50', icon:'📋' },
          { label:'Notices Issued',     value:JURISDICTION_STATS.noticesIssued,     color:'text-red-600',  bg:'bg-red-50',  icon:'📨' },
          { label:'Pending Approvals',  value:JURISDICTION_STATS.pendingApprovals,  color:'text-amber-600',bg:'bg-amber-50',icon:'⏳' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-xl p-3 text-center`}>
            <div className="text-lg mb-0.5">{s.icon}</div>
            <p className={`text-lg font-black ${s.color}`}>{s.value}</p>
            <p className="text-[9px] text-gray-500 leading-tight">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Zone compliance heat map */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-gray-900">Zone-wise Compliance — Bengaluru Urban</p>
          <span className="text-[9px] text-gray-400">{ZONE_COMPLIANCE.length} zones</span>
        </div>
        <div className="flex flex-col gap-2">
          {ZONE_COMPLIANCE.map(z => (
            <div key={z.zone} className="flex items-center gap-2">
              <p className="text-[10px] text-gray-700 w-28 flex-shrink-0 truncate">{z.zone}</p>
              <div className="flex-1 h-4 bg-gray-100 rounded overflow-hidden">
                <div className="h-full rounded flex items-center justify-end pr-1.5"
                  style={{ width:`${z.pct}%`, background: z.pct >= 90 ? '#16a34a' : z.pct >= 80 ? '#65a30d' : z.pct >= 70 ? '#d97706' : z.pct >= 60 ? '#ea580c' : '#dc2626' }}>
                  <span className="text-[8px] font-black text-white">{z.pct}%</span>
                </div>
              </div>
              <p className="text-[9px] text-gray-400 w-10 text-right">{z.buildings}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-3 flex-wrap">
          {[['≥90%','#16a34a'],['≥80%','#65a30d'],['≥70%','#d97706'],['≥60%','#ea580c'],['<60%','#dc2626']].map(([l,c]) => (
            <div key={l} className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded" style={{ background:c }} /><span className="text-[9px] text-gray-500">{l}</span></div>
          ))}
        </div>
      </div>

      {/* Compliance by building type */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-xs font-bold text-gray-900 mb-3">Compliance by Building Type</p>
        <div className="flex flex-col gap-3">
          {COMPLIANCE_BY_TYPE.map(t => (
            <div key={t.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background:t.color }} />
              <p className="text-[10px] text-gray-700 w-24 flex-shrink-0">{t.label}</p>
              <div className="flex-1 h-3 bg-gray-100 rounded overflow-hidden">
                <div className="h-full rounded" style={{ width:`${t.value}%`, background:t.color }} />
              </div>
              <div className="text-right w-12 flex-shrink-0">
                <p className="text-[9px] font-bold text-gray-800">{t.value}%</p>
                <p className="text-[8px] text-gray-400">{t.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspections trend */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-xs font-bold text-gray-900 mb-3">Inspection & NOC Issuance Trend</p>
        <div className="flex items-end gap-2 h-20">
          {MONTHLY_INSPECTIONS.map(m => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full flex flex-col justify-end gap-0.5" style={{ height:64 }}>
                <div className="w-full bg-blue-500 rounded-t" style={{ height:`${(m.inspections/150)*60}px` }} />
              </div>
              <p className="text-[8px] text-gray-500">{m.month}</p>
              <p className="text-[9px] font-bold text-blue-600">{m.inspections}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 bg-blue-500 rounded" /><span className="text-[9px] text-gray-500">Inspections</span></div>
        </div>
      </div>

      {/* High-risk buildings */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-gray-900">High-Risk Buildings — Immediate Action Required</p>
          <span className="text-[9px] text-red-600 font-bold">{BUILDINGS.filter(b => b.risk === 'CRITICAL' || b.risk === 'HIGH').length} buildings</span>
        </div>
        {BUILDINGS.filter(b => b.risk === 'CRITICAL' || (b.risk === 'HIGH' && b.noc !== 'VALID')).slice(0, 4).map(b => (
          <div key={b.id} className={`rounded-xl border p-3 mb-2 ${RISK_COLOR[b.risk]}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs font-bold">{b.name}</p>
                <p className="text-[10px] opacity-70">{b.zone} · {b.type}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge label={b.noc} cls={NOC_COLOR[b.noc]} />
                <Badge label={b.risk} cls={`border ${RISK_COLOR[b.risk]}`} />
              </div>
            </div>
            <p className="text-[9px] opacity-70 mt-1">{b.violations} active violations · Last inspected {b.lastInspection}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function BuildingsTab() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [nocFilter, setNocFilter] = useState('All')

  const types = ['All', ...Array.from(new Set(BUILDINGS.map(b => b.type)))]
  const filtered = BUILDINGS.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.zone.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'All' || b.type === typeFilter
    const matchNoc = nocFilter === 'All' || b.noc === nocFilter
    return matchSearch && matchType && matchNoc
  })

  return (
    <div className="flex flex-col gap-3 pb-8">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search building or zone..."
          className="w-full h-10 bg-white border border-gray-200 rounded-xl pl-9 pr-4 text-xs outline-none focus:border-blue-400" />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {['All','VALID','EXPIRING','EXPIRED'].map(n => (
          <button key={n} onClick={() => setNocFilter(n)}
            className={`flex-shrink-0 text-[10px] font-bold px-3 py-1 rounded-full transition-all ${nocFilter === n ? 'bg-gray-900 text-yellow-400' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {n}
          </button>
        ))}
      </div>

      <p className="text-[10px] text-gray-500">{filtered.length} buildings</p>

      {filtered.map(b => (
        <div key={b.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-900 leading-tight">{b.name}</p>
              <p className="text-[10px] text-gray-500">{b.zone} · {b.type} · {b.floors}F + B{b.basements}</p>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <Badge label={b.noc} cls={NOC_COLOR[b.noc]} />
              <Badge label={b.risk} cls={`border ${RISK_COLOR[b.risk]}`} />
            </div>
          </div>
          <ScoreBar score={b.score} />
          <div className="flex items-center justify-between mt-1.5 text-[9px] text-gray-400">
            <span>Area: {b.area}</span>
            <span>NOC: {b.nocExpiry}</span>
            <span>Inspected: {b.lastInspection}</span>
          </div>
          {b.violations > 0 && (
            <div className="mt-2 flex items-center gap-1">
              <span className="text-[9px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">{b.violations} violation{b.violations > 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function NocTrackerTab() {
  const [selected, setSelected] = useState(null)

  const expired   = EXPIRED_NOCS.filter(b => b.daysLeft < 0)
  const critical  = EXPIRED_NOCS.filter(b => b.daysLeft >= 0 && b.daysLeft <= 30)
  const warning   = EXPIRED_NOCS.filter(b => b.daysLeft > 30 && b.daysLeft <= 90)

  const NoticeModal = ({ building, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-end" style={{ maxWidth:393, margin:'0 auto', background:'rgba(0,0,0,0.5)' }}>
      <div className="w-full bg-white rounded-t-3xl p-5">
        <p className="text-sm font-black text-gray-900 mb-1">Issue Show-Cause Notice</p>
        <p className="text-xs text-gray-500 mb-4">{building.name}</p>
        <div className="flex flex-col gap-3">
          {[
            { label:'Notice No.', value:`SCN-2026-${building.id.slice(1)}`, readOnly:true },
            { label:'Under Section', value:'Section 13(4) — Karnataka Fire Services Act, 1964', readOnly:true },
            { label:'Compliance Deadline', value:'', placeholder:'Select date', type:'date' },
          ].map(f => (
            <div key={f.label}>
              <label className="text-[10px] font-bold text-gray-600 mb-1 block">{f.label}</label>
              <input readOnly={f.readOnly} type={f.type ?? 'text'} defaultValue={f.value} placeholder={f.placeholder}
                className="w-full h-9 border border-gray-200 rounded-lg px-3 text-xs outline-none focus:border-blue-400 bg-gray-50" />
            </div>
          ))}
          <div>
            <label className="text-[10px] font-bold text-gray-600 mb-1 block">Notice Remarks</label>
            <textarea rows={2} placeholder="Enter reason for notice..." className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none resize-none focus:border-blue-400" />
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={onClose} className="flex-1 h-10 border border-gray-200 rounded-xl text-xs font-bold text-gray-600">Cancel</button>
          <button onClick={onClose} className="flex-1 h-10 bg-red-600 text-white rounded-xl text-xs font-bold">Issue Notice</button>
        </div>
      </div>
    </div>
  )

  const Section = ({ title, color, buildings, badgeClass }) => (
    buildings.length > 0 && (
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full ${color}`} />
          <p className="text-xs font-bold text-gray-900">{title}</p>
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${badgeClass}`}>{buildings.length}</span>
        </div>
        {buildings.map(b => (
          <div key={b.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 mb-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-900">{b.name}</p>
                <p className="text-[10px] text-gray-500">{b.zone} · {b.type}</p>
                <p className={`text-[10px] font-bold mt-1 ${b.daysLeft < 0 ? 'text-red-600' : b.daysLeft <= 30 ? 'text-red-500' : 'text-amber-600'}`}>
                  {b.daysLeft < 0 ? `${Math.abs(b.daysLeft)} days overdue` : `${b.daysLeft} days remaining`}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge label={b.noc} cls={NOC_COLOR[b.noc]} />
                <p className="text-[9px] text-gray-400">NOC: {b.nocExpiry}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-2.5">
              <button className="flex-1 text-[10px] border border-gray-200 text-gray-600 py-1.5 rounded-lg font-medium">View Record</button>
              <button onClick={() => setSelected(b)}
                className="flex-1 text-[10px] bg-red-600 text-white py-1.5 rounded-lg font-bold">Issue Notice</button>
            </div>
          </div>
        ))}
      </div>
    )
  )

  return (
    <div className="flex flex-col gap-4 pb-8">
      <div className="bg-red-50 border border-red-200 rounded-xl p-3">
        <p className="text-xs font-bold text-red-800">{expired.length} buildings with expired NOC · {critical.length} expiring within 30 days</p>
        <p className="text-[10px] text-red-600 mt-0.5">Immediate action required. Issue notices and schedule re-inspection.</p>
      </div>
      <Section title="Expired NOC — Immediate Action" color="bg-red-500" buildings={expired} badgeClass="bg-red-100 text-red-700" />
      <Section title="Expiring ≤ 30 Days — Critical" color="bg-orange-400" buildings={critical} badgeClass="bg-orange-100 text-orange-700" />
      <Section title="Expiring 31–90 Days — Warning" color="bg-amber-400" buildings={warning} badgeClass="bg-amber-100 text-amber-700" />
      {selected && <NoticeModal building={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

function SubmissionsTab() {
  const [approving, setApproving] = useState(null)
  const [approved, setApproved] = useState([])
  const [returned, setReturned] = useState([])

  const getStatus = (s) => approved.includes(s.id) ? 'APPROVED' : returned.includes(s.id) ? 'RETURNED' : s.status

  return (
    <div className="flex flex-col gap-3 pb-8">
      <p className="text-xs text-gray-500">Audit reports submitted by organisations for government NOC approval</p>
      <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-xl p-2.5">
        <span className="text-blue-600 text-sm">ℹ️</span>
        <p className="text-[10px] text-blue-700">{SUBMISSIONS.filter(s => s.status === 'UNDER_REVIEW').length} reports pending review · Response required within 15 working days</p>
      </div>
      {SUBMISSIONS.map(s => {
        const status = getStatus(s)
        return (
          <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-start justify-between mb-2 gap-2">
              <div className="flex-1">
                <span className="text-[9px] font-bold text-blue-600">{s.no}</span>
                <p className="text-xs font-bold text-gray-900 mt-0.5">{s.building}</p>
                <p className="text-[10px] text-gray-500">{s.type} · {s.org}</p>
              </div>
              <Badge label={status.replace('_',' ')} cls={STATUS_COLOR[status] ?? 'bg-gray-100 text-gray-600'} />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-1">
                <ScoreBar score={s.score} />
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] text-gray-400">
              <span>Submitted: {s.submitted}</span>
              <span>Auditor: {s.auditor}</span>
            </div>
            {(status === 'UNDER_REVIEW') && (
              <div className="flex gap-2 mt-3">
                <button className="flex-1 text-[10px] border border-gray-200 text-gray-600 py-1.5 rounded-lg font-medium">View Report</button>
                <button onClick={() => setApproved(a => [...a, s.id])}
                  className="flex-1 text-[10px] bg-green-700 text-white py-1.5 rounded-lg font-bold">Approve NOC</button>
                <button onClick={() => setReturned(r => [...r, s.id])}
                  className="flex-1 text-[10px] bg-red-700 text-white py-1.5 rounded-lg font-bold">Return</button>
              </div>
            )}
            {status === 'APPROVED' && (
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-green-600 text-xs">✓</span>
                <p className="text-[10px] text-green-700 font-semibold">NOC Approved — Certificate will be issued within 3 working days</p>
              </div>
            )}
            {status === 'RETURNED' && (
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-red-600 text-xs">✗</span>
                <p className="text-[10px] text-red-700 font-semibold">Returned for re-submission with corrections</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function FindingsTab() {
  const [expanded, setExpanded] = useState(null)
  const unresolved = CRITICAL_FINDINGS.filter(f => f.status !== 'RESOLVED').length

  return (
    <div className="flex flex-col gap-3 pb-8">
      <div className="bg-red-50 border border-red-200 rounded-xl p-3">
        <p className="text-xs font-bold text-red-800">{unresolved} unresolved critical violations — requiring immediate government action</p>
      </div>
      {CRITICAL_FINDINGS.map(f => (
        <div key={f.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge label={f.severity} cls={SEV_COLOR[f.severity]} />
            <span className={`text-[9px] font-bold ${FINDING_STATUS[f.status]}`}>{f.status}</span>
            <span className="text-[9px] text-gray-400 ml-auto">{f.daysOpen} days open</span>
          </div>
          <p className="text-xs font-bold text-gray-900">{f.building}</p>
          <p className="text-[10px] text-gray-500 mb-1">{f.zone} · Reported {f.reported}</p>
          <p className="text-[10px] text-gray-700 leading-relaxed">{f.finding}</p>
          <div className="flex gap-2 mt-3">
            <button onClick={() => setExpanded(expanded === f.id ? null : f.id)}
              className="flex-1 text-[10px] border border-gray-200 text-gray-600 py-1.5 rounded-lg font-medium">
              {expanded === f.id ? 'Hide Details' : 'View Audit'}
            </button>
            <button className="flex-1 text-[10px] bg-gray-900 text-yellow-400 py-1.5 rounded-lg font-bold">Escalate</button>
          </div>
          {expanded === f.id && (
            <div className="mt-3 bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] font-bold text-gray-700 mb-2">Recommended Action</p>
              <div className="flex flex-col gap-1.5">
                {[
                  { label:'NBC Reference', value:'NBC 2016 Part 4, Cl. 4.4.3 — Means of Egress' },
                  { label:'Enforcement',    value:'Section 13(4) Karnataka Fire Services Act, 1964' },
                  { label:'Closure Timeline', value:'24 hours for CRITICAL · 7 days for HIGH' },
                  { label:'Escalation',    value:'DIG Fire Services (if no response in 48 hrs)' },
                ].map(([label, value]) => typeof label === 'string' && (
                  <div key={label} className="flex gap-2">
                    <span className="text-[9px] text-gray-400 w-24 flex-shrink-0">{label}</span>
                    <span className="text-[9px] text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
const TABS = [
  { key:'overview',   label:'Overview',  icon:'⊞' },
  { key:'buildings',  label:'Buildings', icon:'🏢' },
  { key:'noc',        label:'NOC',       icon:'📄' },
  { key:'submissions',label:'Reports',   icon:'📋' },
  { key:'findings',   label:'Findings',  icon:'🚨' },
]

export default function GovtDashboard() {
  const [tab, setTab] = useState('overview')

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#1e3a5f 0%,#1a2e4a 100%)' }}>
        <div className="px-4 pt-12 pb-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
                  <span className="text-[10px] font-black text-gray-900">GOV</span>
                </div>
                <div>
                  <p className="text-[9px] text-blue-300 font-semibold uppercase tracking-wider">Government Officer</p>
                  <p className="text-xs font-bold text-white">{OFFICER.name}</p>
                </div>
              </div>
              <p className="text-[10px] text-blue-300">{OFFICER.designation}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-blue-400">Emp ID</p>
              <p className="text-[10px] font-mono font-bold text-amber-400">{OFFICER.empId}</p>
            </div>
          </div>

          {/* Jurisdiction card */}
          <div className="bg-white/10 rounded-xl px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-blue-300 uppercase tracking-wider">Jurisdiction</p>
                <p className="text-sm font-black text-white">{OFFICER.jurisdiction}</p>
                <p className="text-[10px] text-blue-300">{OFFICER.dept}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-white">{JURISDICTION_STATS.compliancePct}%</p>
                <p className="text-[9px] text-blue-300">Compliance</p>
              </div>
            </div>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[
              { label:'Total',      value:JURISDICTION_STATS.totalBuildings.toLocaleString(), color:'text-white'     },
              { label:'NOC Valid',  value:JURISDICTION_STATS.nocActive.toLocaleString(),       color:'text-green-400' },
              { label:'Expired',    value:JURISDICTION_STATS.nocExpired,                       color:'text-red-400'   },
              { label:'Critical',   value:JURISDICTION_STATS.criticalBuildings,                color:'text-orange-400'},
            ].map(k => (
              <div key={k.label} className="bg-white/10 rounded-xl p-2 text-center">
                <p className={`text-sm font-black ${k.color}`}>{k.value}</p>
                <p className="text-[9px] text-blue-300">{k.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/10 overflow-x-auto no-scrollbar">
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex-1 py-2.5 text-[10px] font-bold whitespace-nowrap transition-colors min-w-[60px] ${tab === t.key ? 'text-amber-400 border-b-2 border-amber-400' : 'text-blue-300'}`}>
              <span className="block text-sm">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4">
        {tab === 'overview'    && <OverviewTab />}
        {tab === 'buildings'   && <BuildingsTab />}
        {tab === 'noc'         && <NocTrackerTab />}
        {tab === 'submissions' && <SubmissionsTab />}
        {tab === 'findings'    && <FindingsTab />}
      </div>
    </div>
  )
}
