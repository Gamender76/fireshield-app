import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../App'
import BottomNav from '../../components/BottomNav'
import { TopBar } from '../../components/ui'
import { mockFacilities, allOrgAudits } from '../../data/mockData'

// ─── Dummy data scoped to Phoenix Group ────────────────────────────────────
const PHOENIX_ORG = {
  name: 'Phoenix Group',
  id: 'O01',
  industry: 'Retail & Commercial',
  gst: '29AACCP1234M1Z5',
  pan: 'AACCP1234M',
  cin: 'U52100KA2001PLC028765',
  nocExpiry: '2027-03-31',
  nocStatus: 'VALID',
  riskCategory: 'C — High Risk',
  nbcGroup: 'F — Mercantile',
  state: 'Karnataka',
}

const FACILITIES = [
  { id:'F01', name:'Phoenix Marketcity Bengaluru', city:'Bengaluru', state:'Karnataka', type:'Shopping Mall', area:'750,000 sqft', floors:4, basements:3, fri:82, noc:'VALID', nocExpiry:'27 Mar 2027', lastAudit:'12 Jun 2026', status:'OPERATIONAL', openFindings:4, critical:1 },
  { id:'F02', name:'Phoenix Marketcity Pune', city:'Pune', state:'Maharashtra', type:'Shopping Mall', area:'610,000 sqft', floors:4, basements:2, fri:74, noc:'VALID', nocExpiry:'14 Nov 2026', lastAudit:'02 May 2026', status:'OPERATIONAL', openFindings:7, critical:2 },
  { id:'F03', name:'Palladium Mumbai', city:'Mumbai', state:'Maharashtra', type:'Mixed Use', area:'420,000 sqft', floors:6, basements:3, fri:91, noc:'VALID', nocExpiry:'01 Sep 2027', lastAudit:'28 May 2026', status:'OPERATIONAL', openFindings:1, critical:0 },
  { id:'F04', name:'Mall of Asia Bengaluru', city:'Bengaluru', state:'Karnataka', type:'Shopping Mall', area:'1,200,000 sqft', floors:5, basements:4, fri:67, noc:'EXPIRING', nocExpiry:'30 Jul 2026', lastAudit:'15 Apr 2026', status:'OPERATIONAL', openFindings:11, critical:3 },
  { id:'F05', name:'Citadel Indore', city:'Indore', state:'Madhya Pradesh', type:'Shopping Mall', area:'380,000 sqft', floors:3, basements:2, fri:88, noc:'VALID', nocExpiry:'20 Dec 2026', lastAudit:'05 Jun 2026', status:'OPERATIONAL', openFindings:2, critical:0 },
]

const TEAM_MEMBERS = [
  { id:'U10', name:'Arjun Sharma',    role:'Safety Manager', facility:'Phoenix Marketcity Bengaluru', email:'arjun.sharma@phoenix.com', status:'ACTIVE', audits:12 },
  { id:'U11', name:'Meera Pillai',    role:'Safety Manager', facility:'Phoenix Marketcity Pune',      email:'meera.pillai@phoenix.com',  status:'ACTIVE', audits:8  },
  { id:'U12', name:'Sanjay Reddy',    role:'Safety Manager', facility:'Palladium Mumbai',              email:'sanjay.reddy@phoenix.com',  status:'ACTIVE', audits:14 },
  { id:'U13', name:'Kavitha Nair',    role:'Safety Manager', facility:'Mall of Asia Bengaluru',        email:'kavitha.nair@phoenix.com',  status:'ACTIVE', audits:6  },
  { id:'U14', name:'Rohit Verma',     role:'Safety Manager', facility:'Citadel Indore',               email:'rohit.verma@phoenix.com',   status:'ACTIVE', audits:9  },
  { id:'U15', name:'Priya Nair',      role:'Auditor',        facility:'All Phoenix Facilities',        email:'priya.nair@auditcorp.in',   status:'ACTIVE', audits:31 },
  { id:'U16', name:'Vikash Kumar',    role:'Auditor',        facility:'Phoenix Marketcity Bengaluru', email:'vikash.kumar@auditcorp.in', status:'ACTIVE', audits:18 },
  { id:'U17', name:'Deepa Rajan',     role:'Auditor',        facility:'Phoenix Marketcity Pune',      email:'deepa.rajan@auditcorp.in',  status:'ACTIVE', audits:15 },
  { id:'U18', name:'Amol Patil',      role:'Auditor',        facility:'Palladium Mumbai',              email:'amol.patil@auditcorp.in',   status:'ACTIVE', audits:22 },
  { id:'U19', name:'Sumit Gupta',     role:'Auditor',        facility:'Mall of Asia Bengaluru',        email:'sumit.gupta@auditcorp.in',  status:'ACTIVE', audits:11 },
]

const RECENT_AUDITS = [
  { id:'A001', no:'PA-BLR-2026-041', facility:'Phoenix Marketcity Bengaluru', type:'Comprehensive NBC Audit', date:'12 Jun 2026', auditor:'Priya Nair', score:82, status:'COMPLETED' },
  { id:'A002', no:'PA-MUM-2026-039', facility:'Palladium Mumbai',              type:'Fire NOC Renewal',        date:'28 May 2026', auditor:'Amol Patil', score:91, status:'COMPLETED' },
  { id:'A003', no:'PA-BLR-2026-038', facility:'Mall of Asia Bengaluru',        type:'Quarterly Inspection',    date:'15 Apr 2026', auditor:'Sumit Gupta', score:67, status:'ACTION REQD' },
  { id:'A004', no:'PA-PUN-2026-037', facility:'Phoenix Marketcity Pune',       type:'Corrective Action Review', date:'02 May 2026', auditor:'Deepa Rajan', score:74, status:'COMPLETED' },
  { id:'A005', no:'PA-IDR-2026-036', facility:'Citadel Indore',                type:'Comprehensive NBC Audit', date:'05 Jun 2026', auditor:'Vikash Kumar', score:88, status:'COMPLETED' },
]

const COMPLIANCE_ACTIONS = [
  { id:'CA01', facility:'Mall of Asia Bengaluru',   finding:'Exit staircase partially obstructed — 3rd floor west wing', severity:'CRITICAL', due:'20 Jun 2026', assignee:'Kavitha Nair', status:'OVERDUE'     },
  { id:'CA02', facility:'Mall of Asia Bengaluru',   finding:'Sprinkler system — 14 heads blocked by renovation debris',  severity:'CRITICAL', due:'22 Jun 2026', assignee:'Kavitha Nair', status:'IN PROGRESS' },
  { id:'CA03', facility:'Phoenix Marketcity Pune',  finding:'Emergency lighting — 2 units failed battery test',          severity:'HIGH',     due:'25 Jun 2026', assignee:'Meera Pillai', status:'IN PROGRESS' },
  { id:'CA04', facility:'Phoenix Marketcity Pune',  finding:'Fire NOC expiring in 143 days — renewal process pending',   severity:'HIGH',     due:'14 Nov 2026', assignee:'Meera Pillai', status:'PENDING'     },
  { id:'CA05', facility:'Phoenix Marketcity Blr',   finding:'AMC certificate for hydrant system expires Jun 30',         severity:'MEDIUM',   due:'30 Jun 2026', assignee:'Arjun Sharma', status:'IN PROGRESS' },
]

const NOC_STATUS = [
  { facility:'Phoenix Marketcity Bengaluru', expiry:'27 Mar 2027', daysLeft:282, status:'VALID'     },
  { facility:'Phoenix Marketcity Pune',      expiry:'14 Nov 2026', daysLeft:149, status:'VALID'     },
  { facility:'Palladium Mumbai',              expiry:'01 Sep 2027', daysLeft:440, status:'VALID'     },
  { facility:'Mall of Asia Bengaluru',        expiry:'30 Jul 2026', daysLeft: 42, status:'EXPIRING'  },
  { facility:'Citadel Indore',                expiry:'20 Dec 2026', daysLeft:185, status:'VALID'     },
]

// ─── Helper components ──────────────────────────────────────────────────────
function FriGauge({ score }) {
  const color = score >= 85 ? '#16a34a' : score >= 70 ? '#d97706' : '#dc2626'
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-9 h-9">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#f3f4f6" strokeWidth="3" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={color} strokeWidth="3"
            strokeDasharray={`${score * 0.942} 94.2`} strokeLinecap="round" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black" style={{ color }}>{score}</span>
      </div>
    </div>
  )
}

function SevBadge({ sev }) {
  const map = { CRITICAL:'bg-red-100 text-red-700', HIGH:'bg-orange-100 text-orange-700', MEDIUM:'bg-amber-100 text-amber-700', LOW:'bg-blue-100 text-blue-700' }
  return <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${map[sev] ?? map.LOW}`}>{sev}</span>
}

function StatusBadge({ status }) {
  const map = {
    'VALID':'bg-green-100 text-green-700', 'EXPIRING':'bg-amber-100 text-amber-700',
    'EXPIRED':'bg-red-100 text-red-700', 'OPERATIONAL':'bg-green-100 text-green-700',
    'COMPLETED':'bg-green-100 text-green-700', 'ACTION REQD':'bg-red-100 text-red-700',
    'OVERDUE':'bg-red-100 text-red-700', 'IN PROGRESS':'bg-blue-100 text-blue-700',
    'PENDING':'bg-gray-100 text-gray-600', 'ACTIVE':'bg-green-100 text-green-700',
  }
  return <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${map[status] ?? 'bg-gray-100 text-gray-600'}`}>{status}</span>
}

// ─── Sub-tabs ────────────────────────────────────────────────────────────────
function OverviewTab({ onFacilityClick }) {
  const avgFri = Math.round(FACILITIES.reduce((s, f) => s + f.fri, 0) / FACILITIES.length)
  const totalFindings = FACILITIES.reduce((s, f) => s + f.openFindings, 0)
  const totalCritical = FACILITIES.reduce((s, f) => s + f.critical, 0)
  const expiringSoon = NOC_STATUS.filter(n => n.daysLeft <= 60).length

  return (
    <div className="flex flex-col gap-4 pb-28">
      {/* Org Header */}
      <div className="rounded-2xl p-4 text-white" style={{ background:'linear-gradient(135deg,#1a3a5c,#0f2340)' }}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] text-blue-300 font-semibold uppercase tracking-wider">Organisation Admin</p>
            <h2 className="text-lg font-black mt-0.5">{PHOENIX_ORG.name}</h2>
            <p className="text-xs text-blue-200 mt-0.5">{PHOENIX_ORG.industry}</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <span className="text-2xl">🏛️</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-3 gap-3">
          {[
            { label:'Facilities', value: FACILITIES.length },
            { label:'Avg FRI',    value: `${avgFri}%`      },
            { label:'NBC Group',  value: 'F'               },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-[9px] text-blue-300 uppercase tracking-wider">{label}</p>
              <p className="text-base font-black">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label:'Facilities', value: FACILITIES.length,  icon:'🏢', color:'text-blue-600',   bg:'bg-blue-50'   },
          { label:'Avg FRI',    value:`${avgFri}%`,         icon:'📊', color:'text-emerald-600', bg:'bg-emerald-50'},
          { label:'Open Findings', value:totalFindings,    icon:'⚠️', color:'text-amber-600',  bg:'bg-amber-50'  },
          { label:'Critical',   value: totalCritical,       icon:'🚨', color:'text-red-600',    bg:'bg-red-50'    },
        ].map(({ label, value, icon, color, bg }) => (
          <div key={label} className={`${bg} rounded-xl p-2.5 text-center`}>
            <div className="text-lg mb-0.5">{icon}</div>
            <p className={`text-lg font-black ${color}`}>{value}</p>
            <p className="text-[9px] text-gray-500 leading-tight">{label}</p>
          </div>
        ))}
      </div>

      {/* NOC Alert */}
      {expiringSoon > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-amber-600 text-sm">⏰</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-amber-800">{expiringSoon} NOC expiring within 60 days</p>
            <p className="text-[10px] text-amber-600">Mall of Asia Bengaluru — 42 days remaining. Initiate renewal.</p>
          </div>
        </div>
      )}

      {/* Facility FRI Overview */}
      <div>
        <h3 className="text-sm font-bold text-gray-900 mb-2">Facility Compliance — FRI Scores</h3>
        {FACILITIES.map(f => (
          <div key={f.id} onClick={() => onFacilityClick(f)}
            className="bg-white rounded-xl p-3 mb-2 shadow-sm border border-gray-100 flex items-center gap-3 cursor-pointer active:scale-[0.99] transition-transform">
            <FriGauge score={f.fri} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-bold text-gray-900 truncate">{f.name}</p>
                {f.critical > 0 && <span className="text-[8px] bg-red-100 text-red-700 font-bold px-1 py-0.5 rounded flex-shrink-0">🚨 {f.critical}</span>}
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5">{f.city} · {f.type} · {f.area}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width:`${f.fri}%`, background: f.fri >= 85 ? '#16a34a' : f.fri >= 70 ? '#d97706' : '#dc2626' }} />
                </div>
                <StatusBadge status={f.noc} />
              </div>
            </div>
            <span className="text-gray-400 text-sm flex-shrink-0">›</span>
          </div>
        ))}
      </div>

      {/* Critical Corrective Actions */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-900">Critical Actions</h3>
          <span className="text-[10px] text-blue-600 font-semibold">{COMPLIANCE_ACTIONS.length} open</span>
        </div>
        {COMPLIANCE_ACTIONS.slice(0, 3).map(ca => (
          <div key={ca.id} className="bg-white rounded-xl p-3 mb-2 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <SevBadge sev={ca.severity} />
                  <StatusBadge status={ca.status} />
                </div>
                <p className="text-xs font-semibold text-gray-900 leading-tight">{ca.finding}</p>
                <p className="text-[10px] text-gray-500 mt-1">{ca.facility} · Due {ca.due} · {ca.assignee}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Org Details */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h3 className="text-xs font-bold text-gray-700 mb-3">Organisation Details</h3>
        {[
          ['GST Number', PHOENIX_ORG.gst],
          ['PAN', PHOENIX_ORG.pan],
          ['CIN', PHOENIX_ORG.cin],
          ['Risk Category', PHOENIX_ORG.riskCategory],
          ['NBC Occupancy Group', PHOENIX_ORG.nbcGroup],
          ['Primary State', PHOENIX_ORG.state],
        ].map(([k, v]) => (
          <div key={k} className="flex items-start justify-between py-1.5 border-b border-gray-50 last:border-0">
            <span className="text-[10px] text-gray-500">{k}</span>
            <span className="text-[10px] font-semibold text-gray-800 text-right max-w-[55%]">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function FacilitiesTab() {
  const [selected, setSelected] = useState(null)
  if (selected) return <FacilityDetail facility={selected} onBack={() => setSelected(null)} />
  return (
    <div className="flex flex-col gap-3 pb-28">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">{FACILITIES.length} facilities across India</p>
        <button className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">+ Add Facility</button>
      </div>
      {FACILITIES.map(f => (
        <div key={f.id} onClick={() => setSelected(f)}
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 cursor-pointer active:scale-[0.99] transition-transform">
          <div className="flex items-start gap-3">
            <FriGauge score={f.fri} />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-gray-900">{f.name}</p>
                <StatusBadge status={f.noc === 'EXPIRING' ? 'EXPIRING' : 'VALID'} />
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5">{f.city}, {f.state} · {f.type}</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { label:'Area', value: f.area },
                  { label:'Floors', value: `${f.floors}F + B${f.basements}` },
                  { label:'Findings', value: f.openFindings },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-1.5">
                    <p className="text-[8px] text-gray-400 uppercase">{label}</p>
                    <p className="text-[11px] font-bold text-gray-800">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <p className="text-[10px] text-gray-400">Last audit: {f.lastAudit}</p>
                {f.critical > 0 && <span className="text-[9px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">{f.critical} CRITICAL</span>}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function FacilityDetail({ facility: f, onBack }) {
  const noc = NOC_STATUS.find(n => n.facility.startsWith(f.name.slice(0, 15)))
  const audits = RECENT_AUDITS.filter(a => a.facility === f.name)
  const actions = COMPLIANCE_ACTIONS.filter(ca => ca.facility.includes(f.city) || ca.facility.includes(f.name.slice(0, 10)))
  return (
    <div className="flex flex-col gap-3 pb-28">
      <button onClick={onBack} className="flex items-center gap-1 text-xs text-blue-600 font-semibold mb-1">
        ‹ Back to Facilities
      </button>
      {/* Header */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-start gap-3">
          <FriGauge score={f.fri} />
          <div className="flex-1">
            <h3 className="text-sm font-black text-gray-900">{f.name}</h3>
            <p className="text-[10px] text-gray-500">{f.city}, {f.state}</p>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={f.status} />
              <StatusBadge status={f.noc} />
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {[
            ['Type', f.type.split(' ').map(w => w[0]).join('')],
            ['Area', f.area.replace(',000 sqft','k sqft')],
            ['Floors', f.floors + 'F'],
            ['Basement', 'B' + f.basements],
          ].map(([k, v]) => (
            <div key={k} className="bg-gray-50 rounded-lg p-2">
              <p className="text-[9px] text-gray-400">{k}</p>
              <p className="text-xs font-bold text-gray-800">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NOC */}
      {noc && (
        <div className={`rounded-xl p-3 border ${noc.daysLeft <= 60 ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-900">Fire NOC</p>
              <p className="text-[10px] text-gray-500">Expires {noc.expiry} · {noc.daysLeft} days remaining</p>
            </div>
            <StatusBadge status={noc.status} />
          </div>
        </div>
      )}

      {/* Actions */}
      {actions.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-2">Open Corrective Actions</h4>
          {actions.map(ca => (
            <div key={ca.id} className="bg-white rounded-xl p-3 mb-2 shadow-sm border border-gray-100">
              <div className="flex items-center gap-1.5 mb-1">
                <SevBadge sev={ca.severity} />
                <StatusBadge status={ca.status} />
              </div>
              <p className="text-xs text-gray-800 leading-tight">{ca.finding}</p>
              <p className="text-[9px] text-gray-400 mt-1">Due {ca.due} · {ca.assignee}</p>
            </div>
          ))}
        </div>
      )}

      {/* Recent audits */}
      {audits.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-2">Recent Audits</h4>
          {audits.map(a => (
            <div key={a.id} className="bg-white rounded-xl p-3 mb-2 shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-900">{a.type}</p>
                <p className="text-[10px] text-gray-500">{a.date} · {a.auditor}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-black ${a.score >= 85 ? 'text-green-600' : a.score >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{a.score}%</span>
                <StatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function UsersTab() {
  const [roleFilter, setRoleFilter] = useState('All')
  const [showAddUser, setShowAddUser] = useState(false)
  const filtered = roleFilter === 'All' ? TEAM_MEMBERS : TEAM_MEMBERS.filter(u => u.role === roleFilter)

  return (
    <div className="flex flex-col gap-3 pb-28">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">{TEAM_MEMBERS.length} team members</p>
        <button onClick={() => setShowAddUser(true)}
          className="text-[10px] font-semibold text-white bg-blue-600 px-3 py-1 rounded-lg">+ Add User</button>
      </div>

      {/* Role filter pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {['All', 'Safety Manager', 'Auditor'].map(r => (
          <button key={r} onClick={() => setRoleFilter(r)}
            className={`flex-shrink-0 text-[10px] font-semibold px-3 py-1 rounded-full transition-all ${roleFilter === r ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            {r}
          </button>
        ))}
      </div>

      {filtered.map(u => (
        <div key={u.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${u.role === 'Safety Manager' ? 'bg-blue-600' : 'bg-red-500'}`}>
            {u.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-bold text-gray-900">{u.name}</p>
              <StatusBadge status={u.status} />
            </div>
            <p className="text-[10px] text-gray-500">{u.role}</p>
            <p className="text-[10px] text-gray-400 truncate">{u.facility}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-sm font-black text-gray-800">{u.audits}</p>
            <p className="text-[9px] text-gray-400">audits</p>
          </div>
        </div>
      ))}

      {showAddUser && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ maxWidth:393, margin:'0 auto' }}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddUser(false)} />
          <div className="relative bg-white w-full rounded-t-3xl p-6">
            <h3 className="text-base font-black text-gray-900 mb-4">Add Team Member</h3>
            <div className="flex flex-col gap-3">
              {[
                { label:'Full Name', placeholder:'e.g. Ramesh Gupta', type:'text' },
                { label:'Email', placeholder:'ramesh.gupta@phoenix.com', type:'email' },
              ].map(({ label, placeholder, type }) => (
                <div key={label}>
                  <label className="text-[10px] font-semibold text-gray-600 mb-1 block">{label}</label>
                  <input type={type} placeholder={placeholder}
                    className="w-full h-10 border border-gray-200 rounded-lg px-3 text-xs outline-none focus:border-blue-400" />
                </div>
              ))}
              <div>
                <label className="text-[10px] font-semibold text-gray-600 mb-1 block">Role</label>
                <select className="w-full h-10 border border-gray-200 rounded-lg px-3 text-xs outline-none">
                  <option>Safety Manager</option>
                  <option>Auditor</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-semibold text-gray-600 mb-1 block">Assign Facility</label>
                <select className="w-full h-10 border border-gray-200 rounded-lg px-3 text-xs outline-none">
                  {FACILITIES.map(f => <option key={f.id}>{f.name}</option>)}
                </select>
              </div>
              <button onClick={() => setShowAddUser(false)}
                className="w-full h-11 bg-blue-600 text-white font-bold rounded-xl text-sm mt-1">
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function AuditsTab() {
  return (
    <div className="flex flex-col gap-3 pb-28">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">{RECENT_AUDITS.length} recent audits</p>
        <button className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">View All</button>
      </div>
      {/* Compliance trend bar chart */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <p className="text-xs font-bold text-gray-900 mb-3">Facility FRI Comparison</p>
        <div className="flex items-end gap-2 h-20">
          {FACILITIES.map(f => (
            <div key={f.id} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full rounded-t-sm" style={{ height:`${f.fri * 0.75}px`, background: f.fri >= 85 ? '#16a34a' : f.fri >= 70 ? '#d97706' : '#dc2626' }} />
              <p className="text-[8px] text-gray-500 text-center leading-tight">{f.name.split(' ').slice(-1)[0]}</p>
              <p className="text-[9px] font-bold" style={{ color: f.fri >= 85 ? '#16a34a' : f.fri >= 70 ? '#d97706' : '#dc2626' }}>{f.fri}%</p>
            </div>
          ))}
        </div>
      </div>

      {RECENT_AUDITS.map(a => (
        <div key={a.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-blue-600">{a.no}</span>
            <StatusBadge status={a.status} />
          </div>
          <p className="text-sm font-bold text-gray-900">{a.facility}</p>
          <p className="text-xs text-gray-500 mt-0.5">{a.type}</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-[10px] text-gray-400">{a.date} · {a.auditor}</p>
            <span className={`text-base font-black ${a.score >= 85 ? 'text-green-600' : a.score >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{a.score}%</span>
          </div>
          <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width:`${a.score}%`, background: a.score >= 85 ? '#16a34a' : a.score >= 70 ? '#d97706' : '#dc2626' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Main OrgAdminDashboard ──────────────────────────────────────────────────
const TABS = ['Overview', 'Facilities', 'Team', 'Audits']
const TAB_ICONS = ['⊞', '🏢', '👥', '📋']

export default function OrgAdminDashboard({ tab: initialTab }) {
  const { user } = useApp()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(
    initialTab === 'facilities' ? 1 : initialTab === 'users' ? 2 : 0
  )
  const [facilityDetail, setFacilityDetail] = useState(null)

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Top Bar */}
      <div className="flex-shrink-0 px-4 pt-14 pb-0 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">Phoenix Group</p>
            <h1 className="text-lg font-black text-gray-900">{user?.name ?? 'Vikram Mehta'}</h1>
            <p className="text-[10px] text-gray-500">Organisation Admin · All Facilities</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
              {user?.initials ?? 'VM'}
            </div>
          </div>
        </div>
        {/* Tab bar */}
        <div className="flex gap-0">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setActiveTab(i)}
              className={`flex-1 py-2.5 text-[11px] font-semibold transition-all border-b-2 ${activeTab === i ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent'}`}>
              <span className="mr-1">{TAB_ICONS[i]}</span>{t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 screen-enter">
        {activeTab === 0 && <OverviewTab onFacilityClick={f => { setFacilityDetail(f); setActiveTab(1) }} />}
        {activeTab === 1 && (
          facilityDetail
            ? <FacilityDetail facility={facilityDetail} onBack={() => setFacilityDetail(null)} />
            : <FacilitiesTab />
        )}
        {activeTab === 2 && <UsersTab />}
        {activeTab === 3 && <AuditsTab />}
      </div>

      <BottomNav />
    </div>
  )
}
