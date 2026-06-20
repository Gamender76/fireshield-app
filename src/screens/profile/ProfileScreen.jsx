import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../App'
import BottomNav from '../../components/BottomNav'

const certData = [
  { name:'NBC 2016 Fire Safety Auditor', issuer:'Bureau of Indian Standards', date:'2025-04-10', expiry:'2027-04-10', status:'VALID' },
  { name:'IS 2189 — Fire Detection Systems', issuer:'BIS Training Centre', date:'2024-11-15', expiry:'2026-11-15', status:'VALID' },
  { name:'NEBOSH International Fire Safety', issuer:'NEBOSH UK', date:'2023-09-20', expiry:'2025-09-20', status:'EXPIRED' },
  { name:'OISD Industrial Safety Assessor', issuer:'Oil Industry Safety Directorate', date:'2025-01-08', expiry:'2027-01-08', status:'VALID' },
]

const activityFeed = [
  { icon:'🔍', text:'Completed Audit #A-2026-0118 — Phoenix Tower', time:'2 hours ago', color:'text-blue-600' },
  { icon:'⚠️', text:'Raised CRITICAL finding — Sprinkler valve closed', time:'3 hours ago', color:'text-red-600' },
  { icon:'✅', text:'Closed CAPA #C-0045 — Emergency lighting replaced', time:'1 day ago', color:'text-green-600' },
  { icon:'📋', text:'Started Audit #A-2026-0117 — Metro Mall Block C', time:'2 days ago', color:'text-purple-600' },
  { icon:'📤', text:'Submitted Audit Report #A-2026-0114', time:'3 days ago', color:'text-gray-600' },
  { icon:'🎓', text:'Completed NBC 2016 refresher training', time:'5 days ago', color:'text-yellow-600' },
]

const roleStats = {
  auditor: [
    { label:'Audits Completed', value:'42', sub:'this year', icon:'📋' },
    { label:'Findings Raised', value:'186', sub:'cumulative', icon:'⚠️' },
    { label:'CAPAs Verified', value:'94', sub:'closed by you', icon:'✅' },
    { label:'Avg Score', value:'78%', sub:'last 10 audits', icon:'📊' },
  ],
  manager: [
    { label:'Facilities Managed', value:'4', sub:'active', icon:'🏢' },
    { label:'Open CAPAs', value:'12', sub:'pending closure', icon:'⚠️' },
    { label:'Compliance Score', value:'84%', sub:'avg across sites', icon:'📊' },
    { label:'Drills Conducted', value:'8', sub:'this year', icon:'🚒' },
  ],
  admin: [
    { label:'Organisations', value:'10', sub:'active', icon:'🏛️' },
    { label:'Total Users', value:'100', sub:'on platform', icon:'👥' },
    { label:'Platform Score', value:'82%', sub:'avg compliance', icon:'📊' },
    { label:'Audits This Year', value:'842', sub:'total executed', icon:'📋' },
  ],
}

const quickLinks = {
  auditor: [
    { label:'My Audits', icon:'📋', path:'/audit' },
    { label:'Open Findings', icon:'⚠️', path:'/audit' },
    { label:'NBC Reference', icon:'📐', path:'/ai' },
    { label:'Reports', icon:'📊', path:'/reports' },
  ],
  manager: [
    { label:'NOC Readiness', icon:'📄', path:'/manager/noc' },
    { label:'Equipment', icon:'🔧', path:'/manager/equipment' },
    { label:'Training', icon:'🎓', path:'/manager/training' },
    { label:'Reports', icon:'📊', path:'/reports' },
  ],
  admin: [
    { label:'Classify Building', icon:'📐', path:'/admin/classify' },
    { label:'Analytics', icon:'📊', path:'/reports' },
    { label:'Govt Portal', icon:'🏛️', path:'/govt' },
    { label:'AI Assistant', icon:'🤖', path:'/ai' },
  ],
}

export default function ProfileScreen() {
  const navigate = useNavigate()
  const { user, logout } = useApp()
  const [tab, setTab] = useState('overview') // 'overview' | 'certs' | 'activity'
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const role = user?.role ?? 'manager'
  const stats = roleStats[role] ?? roleStats.manager
  const links = quickLinks[role] ?? quickLinks.manager

  const roleLabel = role === 'admin' ? 'Platform Admin' : role === 'auditor' ? 'Field Auditor' : 'Safety Manager'
  const roleColor = role === 'admin' ? '#7c3aed' : role === 'auditor' ? '#dc2626' : '#1d4ed8'
  const roleIcon = role === 'admin' ? '🛡️' : role === 'auditor' ? '🔍' : '📊'

  const initials = (user?.name ?? 'User').split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2)

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-md"
              style={{ background: `linear-gradient(135deg,${roleColor},${roleColor}cc)` }}>
              {initials}
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-white border-2 border-white shadow flex items-center justify-center"
              style={{ backgroundColor: roleColor }}>
              <span className="text-xs">{roleIcon}</span>
            </div>
          </div>
          {/* Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-black text-gray-900">{user?.name ?? 'Demo User'}</h2>
            <p className="text-xs font-semibold" style={{ color: roleColor }}>{roleLabel}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">{user?.facility ?? 'Phoenix Tower — Mumbai'}</p>
          </div>
          <button onClick={() => setShowLogoutConfirm(true)}
            className="flex-shrink-0 w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 text-lg">
            ⎋
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 bg-gray-100 rounded-xl p-1">
          {['overview','certs','activity'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold transition-all capitalize ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
              {t === 'overview' ? '👤 Overview' : t === 'certs' ? '🏅 Certs' : '📅 Activity'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="flex flex-col gap-4">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map(s => (
                <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                  <div className="text-xl mb-2">{s.icon}</div>
                  <p className="text-2xl font-black text-gray-900">{s.value}</p>
                  <p className="text-[11px] font-semibold text-gray-700 mt-0.5">{s.label}</p>
                  <p className="text-[10px] text-gray-400">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Quick links */}
            <div>
              <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Quick Links</p>
              <div className="grid grid-cols-4 gap-2">
                {links.map(l => (
                  <button key={l.label} onClick={() => navigate(l.path)}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
                    <span className="text-xl">{l.icon}</span>
                    <span className="text-[9px] font-semibold text-gray-600 text-center leading-tight">{l.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Account info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <p className="px-4 pt-4 pb-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Account</p>
              {[
                { label:'Email', value: user?.email ?? 'demo@fireshield.ai' },
                { label:'Organisation', value:'EY Technology Consulting' },
                { label:'State / Region', value:'Maharashtra — West Zone' },
                { label:'Account Type', value: roleLabel },
                { label:'Last Login', value:'Today, 10:42 AM' },
              ].map((row, i) => (
                <div key={row.label} className={`flex items-center justify-between px-4 py-3 ${i < 4 ? 'border-b border-gray-50' : ''}`}>
                  <span className="text-[11px] text-gray-500">{row.label}</span>
                  <span className="text-[11px] font-semibold text-gray-900 text-right max-w-[55%] truncate">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CERTIFICATIONS TAB */}
        {tab === 'certs' && (
          <div className="flex flex-col gap-3">
            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-4">
              <p className="text-xs font-bold text-blue-800 mb-1">🏅 Certification Tracker</p>
              <p className="text-[10px] text-blue-700 leading-relaxed">
                NBC 2016 requires auditors to hold a valid certification recognised by BIS or State Fire Services. Ensure renewals are completed 60 days before expiry.
              </p>
            </div>

            {certData.map(cert => {
              const expired = cert.status === 'EXPIRED'
              return (
                <div key={cert.name} className={`bg-white rounded-2xl border shadow-sm p-4 ${expired ? 'border-red-100' : 'border-gray-100'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-900 leading-snug">{cert.name}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className={`flex-shrink-0 text-[9px] font-bold px-2 py-1 rounded-full ${expired ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {cert.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase tracking-wider">Issued</p>
                      <p className="text-[11px] font-semibold text-gray-700">{cert.date}</p>
                    </div>
                    <div className="w-px h-8 bg-gray-100" />
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase tracking-wider">Expires</p>
                      <p className={`text-[11px] font-bold ${expired ? 'text-red-600' : 'text-gray-700'}`}>{cert.expiry}</p>
                    </div>
                    {expired && (
                      <button className="ml-auto text-[10px] font-bold text-white bg-red-500 px-3 py-1.5 rounded-lg active:scale-95 transition-transform">
                        Renew
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ACTIVITY TAB */}
        {tab === 'activity' && (
          <div className="flex flex-col gap-1">
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">Recent Activity</p>
            {activityFeed.map((a, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-base flex-shrink-0">{a.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold leading-snug ${a.color}`}>{a.text}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Logout confirm overlay */}
      {showLogoutConfirm && (
        <div className="absolute inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowLogoutConfirm(false)}>
          <div className="w-full bg-white rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
            <p className="text-base font-black text-gray-900 text-center mb-1">Sign Out?</p>
            <p className="text-xs text-gray-500 text-center mb-6">You will be returned to the login screen.</p>
            <button onClick={() => { logout?.(); navigate('/login') }}
              className="w-full py-4 bg-red-600 text-white font-bold rounded-2xl mb-3 active:scale-95 transition-transform">
              Sign Out
            </button>
            <button onClick={() => setShowLogoutConfirm(false)}
              className="w-full py-4 bg-gray-100 text-gray-700 font-semibold rounded-2xl">
              Cancel
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
