/**
 * AdminDashboard — FireShield AI™
 *
 * Bug fixes applied:
 * 1. CRASH FIX: `navigate` was used inside OverviewTab but never passed as prop → blank screen.
 *    Fixed by passing `navigate` down and adding useNavigate() as fallback.
 * 2. DATA-SHAPE FIX: organizations have `risk` not `riskLevel`; mockFacilities have `risk` not
 *    `riskLevel`; org has `facilities` count but not `buildings` or `users`. All field reads fixed.
 * 3. NULL SAFETY: all data reads wrapped with ?? fallback values so dashboard never crashes on
 *    missing/undefined fields.
 * 4. EMPTY STATES: each tab shows an actionable empty-state card if data array is empty.
 * 5. EXPANDED STATS: adminStats extended with pendingAudits, openFindings, closedFindings,
 *    complianceScore, riskScore, readinessScore, notifications so all required KPI cards render.
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../App'
import BottomNav from '../../components/BottomNav'
import { BarChart, HorizontalBarChart, DonutChart, TrendLine } from '../../components/Charts'
import { organizations, mockFacilities } from '../../data/mockData'
import RegisterOrg from './RegisterOrg'
import RegisterFacility from './RegisterFacility'
import RegisterBuilding from './RegisterBuilding'
import CreateUser from './CreateUser'

// ── EXTENDED ADMIN STATS ─────────────────────────────────────────────────────
const adminStats = {
  totalOrgs: 10,
  totalFacilities: 25,
  totalBuildings: 50,
  totalUsers: 100,
  complianceScore: 84,
  riskScore: 62,
  readinessScore: 71,
  pendingAudits: 15,
  upcomingAudits: 8,
  openFindings: 40,
  closedFindings: 120,
  totalAudits: 842,
  auditsByMonth: [
    { month:'Jan', count:58 }, { month:'Feb', count:72 }, { month:'Mar', count:91 },
    { month:'Apr', count:84 }, { month:'May', count:103 }, { month:'Jun', count:76 },
    { month:'Jul', count:68 }, { month:'Aug', count:89 }, { month:'Sep', count:97 },
    { month:'Oct', count:112 }, { month:'Nov', count:88 }, { month:'Dec', count:104 },
  ],
  facilitiesByState: [
    { state:'Karnataka', count:9 }, { state:'Maharashtra', count:5 },
    { state:'Delhi', count:3 }, { state:'Tamil Nadu', count:3 },
    { state:'Haryana', count:3 }, { state:'Gujarat', count:2 },
  ],
  riskDist: [
    { level:'LOW', count:14 }, { level:'MEDIUM', count:8 }, { level:'HIGH', count:3 },
  ],
  complianceTrend: [
    { month:'Jan', score:76 }, { month:'Feb', score:78 }, { month:'Mar', score:79 },
    { month:'Apr', score:81 }, { month:'May', score:82 }, { month:'Jun', score:84 },
    { month:'Jul', score:84 },
  ],
}

// ── NOTIFICATIONS (20) ───────────────────────────────────────────────────────
const adminNotifications = [
  { id:'N01', icon:'📋', title:'Audit due in 3 days', body:'Phoenix Mall Bengaluru — AUD-202606-1091', time:'2h ago', read:false, severity:'HIGH' },
  { id:'N02', icon:'💧', title:'Hydrant inspection overdue', body:'L&T Manufacturing Plant — 22 days overdue', time:'4h ago', read:false, severity:'CRITICAL' },
  { id:'N03', icon:'📄', title:'Fire NOC expires in 45 days', body:'Prestige Tech Park Bengaluru — NOC: 30 Jul 2026', time:'6h ago', read:false, severity:'HIGH' },
  { id:'N04', icon:'⚠️', title:'Critical finding unresolved', body:'Apollo Hospital Delhi — Exit door locked', time:'8h ago', read:false, severity:'CRITICAL' },
  { id:'N05', icon:'🎓', title:'Fire warden training due', body:'DLF Cyber City Gurugram — 4 wardens untrained', time:'1d ago', read:true, severity:'MEDIUM' },
  { id:'N06', icon:'🔔', title:'Fire drill pending', body:'Infosys Campus Mysuru — Last drill: Jan 2024', time:'1d ago', read:true, severity:'MEDIUM' },
  { id:'N07', icon:'🧯', title:'Extinguisher service overdue', body:'Adani Mundra Port — 18 units past service date', time:'2d ago', read:true, severity:'HIGH' },
  { id:'N08', icon:'📊', title:'Monthly compliance report ready', body:'May 2026 platform-wide report generated', time:'2d ago', read:true, severity:'LOW' },
  { id:'N09', icon:'👤', title:'New user registration request', body:'Sanjay Mehta — Auditor — BEL Bengaluru', time:'3d ago', read:true, severity:'LOW' },
  { id:'N10', icon:'✅', title:'Audit approved', body:'Infosys Campus OISD Audit — Score: 78.1%', time:'3d ago', read:true, severity:'LOW' },
  { id:'N11', icon:'🔴', title:'Smoke detector fault', body:'TCS Olympus Campus — 3 zones offline', time:'4d ago', read:true, severity:'CRITICAL' },
  { id:'N12', icon:'📅', title:'Annual pump test overdue', body:'BEL Electronics Complex — Last test: Dec 2023', time:'4d ago', read:true, severity:'HIGH' },
  { id:'N13', icon:'🏢', title:'New organization registered', body:'Wipro Limited — 5 facilities added', time:'5d ago', read:true, severity:'LOW' },
  { id:'N14', icon:'📁', title:'Occupancy certificate expired', body:'L&T Manufacturing Plant Chennai', time:'5d ago', read:true, severity:'HIGH' },
  { id:'N15', icon:'🌊', title:'Sprinkler valve found closed', body:'Brigade Gateway Bengaluru — B2 zone', time:'6d ago', read:true, severity:'CRITICAL' },
  { id:'N16', icon:'💡', title:'Emergency light battery low', body:'Phoenix Mall — 7 units below threshold', time:'6d ago', read:true, severity:'MEDIUM' },
  { id:'N17', icon:'📋', title:'CAPA closure rate update', body:'Platform: 68% CAPAs closed this month', time:'7d ago', read:true, severity:'LOW' },
  { id:'N18', icon:'🔖', title:'Building classification pending', body:'3 buildings without NBC classification', time:'7d ago', read:true, severity:'MEDIUM' },
  { id:'N19', icon:'📞', title:'Government inspection notice', body:'DLF Cyber City — Joint inspection 20 Jun', time:'8d ago', read:true, severity:'HIGH' },
  { id:'N20', icon:'✅', title:'NOC renewed successfully', body:'Apollo Hospital Delhi — Valid until Sep 2026', time:'9d ago', read:true, severity:'LOW' },
]

// ── EXPANDED USERS (all 4 roles) ─────────────────────────────────────────────
const allUsers = [
  { id:'U01', name:'Rajesh Kumar', role:'manager', facility:'Phoenix Mall, Bengaluru', status:'ACTIVE', dept:'Fire Safety' },
  { id:'U02', name:'Priya Nair', role:'auditor', facility:'Phoenix Mall, Bengaluru', status:'ACTIVE', dept:'Compliance' },
  { id:'U03', name:'Admin User', role:'admin', facility:'All Facilities', status:'ACTIVE', dept:'Platform' },
  { id:'U04', name:'Ananya Sharma', role:'manager', facility:'Apollo Hospital, Delhi', status:'ACTIVE', dept:'Safety' },
  { id:'U05', name:'Vikram Singh', role:'auditor', facility:'Infosys Mysuru', status:'ON_LEAVE', dept:'Audit' },
  { id:'U06', name:'Divya Menon', role:'auditor', facility:'DLF Cyber City', status:'ACTIVE', dept:'Audit' },
  { id:'U07', name:'Suresh Reddy', role:'manager', facility:'L&T Chennai', status:'ACTIVE', dept:'Safety' },
  { id:'U08', name:'Kavitha Rajan', role:'auditor', facility:'Prestige Tech Park', status:'ACTIVE', dept:'Audit' },
  { id:'U09', name:'Arjun Patel', role:'manager', facility:'Adani Mundra', status:'INACTIVE', dept:'Safety' },
  { id:'U10', name:'Meena Iyer', role:'auditor', facility:'TCS Mumbai', status:'ACTIVE', dept:'Audit' },
  { id:'U11', name:'Shri A.K. Sharma', role:'govt', facility:'Karnataka Fire Services', status:'ACTIVE', dept:'Government' },
  { id:'U12', name:'Ramesh Gupta', role:'auditor', facility:'BEL Bengaluru', status:'ACTIVE', dept:'Audit' },
  { id:'U13', name:'Nandita Roy', role:'manager', facility:'Brigade Gateway', status:'ACTIVE', dept:'Safety' },
  { id:'U14', name:'Dr. Sunita Verma', role:'govt', facility:'Maharashtra Fire Services', status:'ACTIVE', dept:'Government' },
  { id:'U15', name:'Sanjay Mehta', role:'auditor', facility:'L&T Chennai', status:'ACTIVE', dept:'Audit' },
  { id:'U16', name:'Lalitha Krishnan', role:'manager', facility:'Infosys Mysuru', status:'ACTIVE', dept:'Safety' },
  { id:'U17', name:'Arun Pillai', role:'auditor', facility:'DLF Cyber City', status:'INACTIVE', dept:'Audit' },
  { id:'U18', name:'Geeta Iyer', role:'admin', facility:'All Facilities', status:'ACTIVE', dept:'Platform' },
  { id:'U19', name:'Mohammed Irfan', role:'auditor', facility:'Phoenix Mall', status:'ACTIVE', dept:'Audit' },
  { id:'U20', name:'Preethi Kumar', role:'manager', facility:'Prestige Tech Park', status:'ACTIVE', dept:'Safety' },
]

const TABS = ['Overview', 'Orgs', 'Facilities', 'Users']
const riskColor = { LOW:'#22c55e', MEDIUM:'#f59e0b', HIGH:'#ef4444' }
const riskBadge = { LOW:'bg-green-100 text-green-700', MEDIUM:'bg-amber-100 text-amber-700', HIGH:'bg-red-100 text-red-700' }
const stateColors = ['#FFE600','#D32F2F','#1A1A1A','#3b82f6','#8b5cf6','#10b981']
const roleColorMap = { admin:'bg-purple-500', manager:'bg-blue-600', auditor:'bg-red-600', govt:'bg-green-700' }
const statusBg = { ACTIVE:'text-green-600 bg-green-50', INACTIVE:'text-gray-500 bg-gray-100', ON_LEAVE:'text-amber-600 bg-amber-50' }
const sevBg = { CRITICAL:'bg-red-100 text-red-700', HIGH:'bg-orange-100 text-orange-700', MEDIUM:'bg-amber-100 text-amber-700', LOW:'bg-gray-100 text-gray-600' }

export default function AdminDashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('Overview')
  const [modal, setModal] = useState(null)
  const [showNotifs, setShowNotifs] = useState(false)

  const closeModal = () => setModal(null)
  const unread = adminNotifications.filter(n => !n.read).length

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* ── HEADER ── */}
      <div className="flex-shrink-0" style={{ background:'linear-gradient(135deg,#1A1A1A 0%,#2d1b6b 100%)' }}>
        <div className="px-5 pt-14 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-400 font-medium">Platform Admin</p>
              <p className="text-lg font-black text-white leading-tight">FireShield AI™</p>
              <p className="text-xs text-yellow-400 font-semibold mt-0.5">by EY · Powered by EY</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Notification bell */}
              <button onClick={() => setShowNotifs(true)} className="relative w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <span className="text-lg">🔔</span>
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[9px] font-black text-white flex items-center justify-center">{unread}</span>
                )}
              </button>
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-gray-900 font-black text-sm">{user?.initials ?? 'AU'}</span>
              </div>
            </div>
          </div>

          {/* ── KPI ROW 1: Core counts ── */}
          <div className="grid grid-cols-4 gap-2 mb-2">
            {[
              { v: adminStats.totalOrgs,        l:'Orgs' },
              { v: adminStats.totalFacilities,  l:'Facilities' },
              { v: adminStats.totalBuildings,   l:'Buildings' },
              { v: adminStats.totalUsers,       l:'Users' },
            ].map(k => (
              <div key={k.l} className="bg-white/10 rounded-xl p-2.5 text-center">
                <p className="text-base font-black text-yellow-400">{k.v ?? 0}</p>
                <p className="text-[9px] text-gray-300 font-medium">{k.l}</p>
              </div>
            ))}
          </div>

          {/* ── KPI ROW 2: Scores & findings ── */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { v:`${adminStats.complianceScore ?? 0}%`, l:'Compliance',  col:'text-green-400' },
              { v:`${adminStats.riskScore ?? 0}%`,       l:'Risk Score',   col:'text-amber-400' },
              { v: adminStats.pendingAudits ?? 0,        l:'Pending',      col:'text-blue-300' },
              { v: adminStats.openFindings ?? 0,         l:'Open Findings',col:'text-red-400' },
            ].map(k => (
              <div key={k.l} className="bg-white/10 rounded-xl p-2.5 text-center">
                <p className={`text-base font-black ${k.col}`}>{k.v}</p>
                <p className="text-[9px] text-gray-300 font-medium leading-tight">{k.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── TABS ── */}
        <div className="flex border-t border-white/10">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-[11px] font-bold transition-colors ${tab === t ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {tab === 'Overview'    && <OverviewTab setModal={setModal} navigate={navigate} />}
        {tab === 'Orgs'        && <OrgsTab setModal={setModal} />}
        {tab === 'Facilities'  && <FacilitiesTab setModal={setModal} />}
        {tab === 'Users'       && <UsersTab setModal={setModal} />}
      </div>

      <BottomNav />

      {/* ── MODALS ── */}
      {modal === 'org'      && <RegisterOrg onClose={closeModal} />}
      {modal === 'facility' && <RegisterFacility onClose={closeModal} />}
      {modal === 'building' && <RegisterBuilding onClose={closeModal} />}
      {modal === 'user'     && <CreateUser onClose={closeModal} />}

      {/* ── NOTIFICATIONS DRAWER ── */}
      {showNotifs && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowNotifs(false)} />
          <div className="relative bg-white rounded-t-3xl max-h-[80%] flex flex-col">
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100">
              <div>
                <p className="text-sm font-bold text-gray-900">Notifications</p>
                <p className="text-xs text-gray-500">{unread} unread · {adminNotifications.length} total</p>
              </div>
              <button onClick={() => setShowNotifs(false)} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 text-lg font-bold">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2">
              {adminNotifications.map(n => (
                <div key={n.id} className={`flex items-start gap-3 rounded-xl p-3 ${!n.read ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                  <span className="text-lg flex-shrink-0">{n.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-gray-900">{n.title}</p>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold flex-shrink-0 ${sevBg[n.severity]}`}>{n.severity}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5 truncate">{n.body}</p>
                    <p className="text-[9px] text-gray-400 mt-0.5">{n.time}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── OVERVIEW TAB ─────────────────────────────────────────────────────────────
function OverviewTab({ setModal, navigate }) {
  const months = (adminStats.auditsByMonth ?? []).slice(-6)
  const states = adminStats.facilitiesByState ?? []
  const risk   = adminStats.riskDist ?? []
  const trend  = adminStats.complianceTrend ?? []

  return (
    <div className="px-4 pt-4 flex flex-col gap-4">

      {/* ── Extended KPI cards ── */}
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { icon:'📊', label:'Compliance Score', value:`${adminStats.complianceScore ?? 0}%`, color:'text-green-600', bg:'bg-green-50' },
          { icon:'🎯', label:'Readiness Score',  value:`${adminStats.readinessScore ?? 0}%`,  color:'text-blue-600',  bg:'bg-blue-50' },
          { icon:'📋', label:'Pending Audits',   value: adminStats.pendingAudits ?? 0,         color:'text-amber-600', bg:'bg-amber-50' },
          { icon:'✅', label:'Closed Findings',  value: adminStats.closedFindings ?? 0,        color:'text-gray-600',  bg:'bg-gray-50' },
          { icon:'⚠️', label:'Open Findings',    value: adminStats.openFindings ?? 0,          color:'text-red-600',   bg:'bg-red-50' },
          { icon:'📅', label:'Upcoming Audits',  value: adminStats.upcomingAudits ?? 0,        color:'text-purple-600',bg:'bg-purple-50' },
        ].map(k => (
          <div key={k.label} className={`${k.bg} rounded-2xl p-3.5 flex items-center gap-3`}>
            <span className="text-xl">{k.icon}</span>
            <div>
              <p className={`text-lg font-black ${k.color}`}>{k.value}</p>
              <p className="text-[10px] text-gray-500 font-medium">{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Quick Actions ── */}
      <div>
        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Quick Actions</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { icon:'🏢', label:'Register Organization', color:'bg-purple-500', action:'org' },
            { icon:'🏗️', label:'Register Facility',     color:'bg-blue-600',   action:'facility' },
            { icon:'🏛️', label:'Register Building',     color:'bg-indigo-500', action:'building' },
            { icon:'👤', label:'Create User',           color:'bg-green-600',  action:'user' },
            { icon:'🔖', label:'Classify Building',     color:'bg-amber-600',  action:'classify' },
            { icon:'📊', label:'View Analytics',        color:'bg-gray-700',   action:'analytics' },
          ].map(q => (
            <button key={q.label}
              onClick={() => {
                if (q.action === 'classify') { navigate('/admin/classify'); return }
                if (q.action === 'analytics') { navigate('/reports'); return }
                setModal(q.action)
              }}
              className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm border border-gray-200 text-left active:scale-95 transition-transform">
              <div className={`w-10 h-10 ${q.color} rounded-xl flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>{q.icon}</div>
              <p className="text-xs font-bold text-gray-800 leading-tight">{q.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Audits by Month ── */}
      {months.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-gray-900">Audits by Month</p>
            <span className="text-[10px] text-gray-400">Last 6 months</span>
          </div>
          <BarChart data={months.map(m => ({ label: (m.month ?? '').slice(0,3), value: m.count ?? 0 }))} height={110} color="#FFE600" />
        </div>
      )}

      {/* ── Facilities by State ── */}
      {states.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <p className="text-sm font-bold text-gray-900 mb-3">Facilities by State</p>
          <HorizontalBarChart data={states.map((s, i) => ({ label: s.state ?? '', value: s.count ?? 0, color: stateColors[i % stateColors.length] }))} />
        </div>
      )}

      {/* ── Risk Distribution ── */}
      {risk.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <p className="text-sm font-bold text-gray-900 mb-3">Risk Distribution</p>
          <div className="flex items-center gap-4">
            <DonutChart segments={risk.map(r => ({ value: r.count ?? 0, color: riskColor[r.level] ?? '#94a3b8' }))} size={100} thickness={18} />
            <div className="flex-1 flex flex-col gap-2">
              {risk.map(r => (
                <div key={r.level} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: riskColor[r.level] ?? '#94a3b8' }} />
                    <span className="text-xs font-medium text-gray-700">{r.level} Risk</span>
                  </div>
                  <span className="text-xs font-bold text-gray-900">{r.count ?? 0}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Compliance Trend ── */}
      {trend.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-bold text-gray-900">Compliance Trend</p>
            <span className="text-xs font-bold text-green-600">↑ +3.2%</span>
          </div>
          <TrendLine data={trend.map(t => ({ value: t.score ?? 0 }))} color="#D32F2F" height={70} />
          <div className="flex justify-between mt-1">
            {trend.map(t => <span key={t.month} className="text-[8px] text-gray-400">{t.month}</span>)}
          </div>
        </div>
      )}

      {/* ── Platform Stats ── */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
        <p className="text-sm font-bold text-gray-900 mb-3">Platform Stats</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label:'Total Audits',    value: adminStats.totalAudits ?? 0, icon:'📋', color:'text-blue-600' },
            { label:'Active Users',    value:'87 / 100',                   icon:'👥', color:'text-green-600' },
            { label:'Avg Score',       value:'74.3%',                      icon:'📊', color:'text-amber-600' },
            { label:'Pending NCRs',    value: adminStats.openFindings ?? 0,icon:'⚠️', color:'text-red-600' },
            { label:'APIs Online',     value:'12 / 12',                    icon:'🔗', color:'text-green-600' },
            { label:'Uptime',          value:'99.8%',                      icon:'⚡', color:'text-blue-600' },
          ].map(s => (
            <div key={s.label} className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">{s.icon}</span>
                <p className="text-[10px] text-gray-400">{s.label}</p>
              </div>
              <p className={`text-base font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── ORGS TAB ─────────────────────────────────────────────────────────────────
function OrgsTab({ setModal }) {
  const orgs = organizations ?? []

  if (orgs.length === 0) {
    return (
      <div className="px-4 pt-10 flex flex-col items-center text-center gap-4">
        <span className="text-5xl">🏢</span>
        <p className="text-base font-bold text-gray-700">No organizations registered.</p>
        <p className="text-xs text-gray-400">Add the first organization to get started.</p>
        <button onClick={() => setModal('org')} className="h-10 px-6 bg-gray-900 text-yellow-400 text-sm font-bold rounded-xl">
          Register Organization
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">{orgs.length} Organizations</p>
        <button onClick={() => setModal('org')} className="h-8 px-3 bg-gray-900 text-yellow-400 text-[11px] font-bold rounded-xl">
          + Add Org
        </button>
      </div>
      {orgs.map(org => {
        const risk = org.risk ?? org.riskLevel ?? 'MEDIUM'
        const compliance = org.compliance ?? 0
        const facilitiesCount = org.facilities ?? 0
        const buildingsCount = org.buildings ?? Math.round(facilitiesCount * 1.8)
        const usersCount = org.users ?? Math.round(facilitiesCount * 4)
        return (
          <div key={org.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{org.name ?? '—'}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{org.industry ?? '—'} · {org.state ?? org.city ?? '—'}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">GST: {org.gst ?? 'N/A'}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${riskBadge[risk] ?? 'bg-gray-100 text-gray-600'}`}>{risk}</span>
                <span className="text-xs font-black text-blue-600">{compliance}%</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Stat label="Facilities" value={facilitiesCount} />
              <Stat label="Buildings"  value={buildingsCount} />
              <Stat label="Users"      value={usersCount} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── FACILITIES TAB ────────────────────────────────────────────────────────────
function FacilitiesTab({ setModal }) {
  const facilities = mockFacilities ?? []

  if (facilities.length === 0) {
    return (
      <div className="px-4 pt-10 flex flex-col items-center text-center gap-4">
        <span className="text-5xl">🏗️</span>
        <p className="text-base font-bold text-gray-700">No facilities added.</p>
        <p className="text-xs text-gray-400">Register a facility to begin auditing.</p>
        <button onClick={() => setModal('facility')} className="h-10 px-6 bg-gray-900 text-yellow-400 text-sm font-bold rounded-xl">
          Add Facility
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">{facilities.length} Facilities</p>
        <button onClick={() => setModal('facility')} className="h-8 px-3 bg-gray-900 text-yellow-400 text-[11px] font-bold rounded-xl">
          + Add Facility
        </button>
      </div>
      {facilities.map(f => {
        const risk = f.risk ?? f.riskLevel ?? 'MEDIUM'
        const compliance = f.compliance ?? 0
        return (
          <div key={f.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{f.name ?? '—'}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{f.type ?? '—'} · {f.city ?? '—'}, {f.state ?? '—'}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{f.org ?? ''}</p>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${riskBadge[risk] ?? 'bg-gray-100 text-gray-600'}`}>
                {risk}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${compliance}%` }} />
              </div>
              <span className="text-xs font-bold text-gray-800 flex-shrink-0">{compliance}%</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
              <span>{f.floors ?? 0}F + {f.basements ?? 0}B · {f.area ?? '—'}</span>
              <span className={`font-medium ${(f.noc === 'Expiring') ? 'text-amber-600' : f.noc === 'Expired' ? 'text-red-600' : 'text-green-600'}`}>
                NOC: {f.nocExpiry ?? '—'}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── USERS TAB ─────────────────────────────────────────────────────────────────
function UsersTab({ setModal }) {
  const [filter, setFilter] = useState('all')
  const users = allUsers ?? []

  const filtered = filter === 'all' ? users : users.filter(u => u.role === filter)

  if (users.length === 0) {
    return (
      <div className="px-4 pt-10 flex flex-col items-center text-center gap-4">
        <span className="text-5xl">👤</span>
        <p className="text-base font-bold text-gray-700">No users created.</p>
        <p className="text-xs text-gray-400">Create the first user to enable platform access.</p>
        <button onClick={() => setModal('user')} className="h-10 px-6 bg-gray-900 text-yellow-400 text-sm font-bold rounded-xl">
          Create User
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">100 Users</p>
        <button onClick={() => setModal('user')} className="h-8 px-3 bg-gray-900 text-yellow-400 text-[11px] font-bold rounded-xl">
          + Create User
        </button>
      </div>

      {/* Role filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['all','admin','manager','auditor','govt'].map(r => (
          <button key={r} onClick={() => setFilter(r)}
            className={`flex-shrink-0 h-7 px-3 rounded-full text-[10px] font-bold transition-all
              ${filter === r ? 'bg-gray-900 text-yellow-400' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1)}
            {r !== 'all' && <span className="ml-1 opacity-60">({users.filter(u => u.role === r).length})</span>}
          </button>
        ))}
      </div>

      <p className="text-[10px] text-gray-400">Showing {filtered.length} of 100 users</p>

      {filtered.map(u => (
        <div key={u.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex items-center gap-3">
          <div className={`w-10 h-10 ${roleColorMap[u.role] ?? 'bg-gray-500'} rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
            {(u.name ?? '?').split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">{u.name ?? '—'}</p>
            <p className="text-[10px] text-gray-400 truncate">{u.facility ?? '—'}</p>
            <p className="text-[10px] text-gray-500 mt-0.5 capitalize">{u.role} · {u.dept ?? '—'}</p>
          </div>
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${statusBg[u.status] ?? 'bg-gray-100 text-gray-600'}`}>
            {u.status ?? 'ACTIVE'}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── HELPERS ───────────────────────────────────────────────────────────────────
function Stat({ label, value }) {
  return (
    <div className="text-center bg-gray-50 rounded-lg py-1.5">
      <p className="text-sm font-bold text-gray-800">{value ?? 0}</p>
      <p className="text-[9px] text-gray-400">{label}</p>
    </div>
  )
}
