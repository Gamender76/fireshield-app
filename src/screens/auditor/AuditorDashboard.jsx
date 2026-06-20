import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../App'
import { StatusBadge } from '../../components/ui'
import BottomNav from '../../components/BottomNav'
import { mockAudits, mockFacilities, facilityDocuments, mockNotifications } from '../../data/mockData'

const statusColor = {
  IN_PROGRESS: '#f59e0b',
  SCHEDULED: '#3b82f6',
  SUBMITTED: '#7c3aed',
  APPROVED: '#10b981',
  OVERDUE: '#ef4444',
}

export default function AuditorDashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [tab, setTab] = useState('today') // 'today' | 'all' | 'docs'
  const unread = mockNotifications.filter(n => !n.read).length

  // Scope all audits to Phoenix Group (this auditor's org)
  const myAudits = mockAudits.filter(a => a.org === 'Phoenix Group')
  const activeAudit = myAudits.find(a => a.status === 'IN_PROGRESS') || myAudits[0]
  const activeFacility = mockFacilities.find(f => f.id === activeAudit?.facilityId) || mockFacilities[0]

  const completedCount = myAudits.filter(a => a.status === 'APPROVED' || a.status === 'SUBMITTED').length
  const scheduledCount = myAudits.filter(a => a.status === 'SCHEDULED').length
  const avgScore = myAudits.filter(a => a.score > 0).reduce((s, a) => s + a.score, 0) / Math.max(1, myAudits.filter(a => a.score > 0).length)

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* ── HEADER ── */}
      <div className="flex-shrink-0" style={{ background:'linear-gradient(135deg,#B71C1C 0%,#D32F2F 60%,#c62828 100%)' }}>
        <div className="px-5 pt-14 pb-0">
          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[9px] font-bold text-red-300 uppercase tracking-widest">Field Auditor</span>
                <span className="text-red-400 text-[8px]">·</span>
                <span className="text-[9px] font-bold text-yellow-300">Phoenix Group</span>
              </div>
              <p className="text-xl font-black text-white leading-tight">
                Hello, {user?.name?.split(' ')[0]} 👋
              </p>
              <p className="text-[10px] text-red-200 mt-0.5">
                {myAudits.length} active assignments · {activeFacility?.city}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => setNotifOpen(true)} className="relative w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <span className="text-lg">🔔</span>
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full text-[8px] font-black text-gray-900 flex items-center justify-center">{unread}</span>
                )}
              </button>
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-gray-900 font-black text-xs">{user?.initials ?? 'PN'}</span>
              </div>
            </div>
          </div>

          {/* Active audit card */}
          {activeAudit && (
            <div className="bg-white/10 rounded-2xl p-4 mb-3 cursor-pointer active:opacity-80" onClick={() => navigate('/audit')}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[9px] font-bold text-red-300 uppercase tracking-wider">Current Assignment</p>
                  <p className="text-sm font-black text-white leading-tight mt-0.5">{activeAudit.facility}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[9px] font-bold px-2 py-1 rounded-full text-white`} style={{ backgroundColor: statusColor[activeAudit.status] + 'cc' }}>
                    {activeAudit.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-2 text-[10px] text-red-200">
                <span>📋 {activeAudit.type}</span>
                <span>·</span>
                <span>📅 {activeAudit.date}</span>
                <span>·</span>
                <span>🏠 {activeAudit.rooms} rooms</span>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-red-200 mb-1.5">
                  <span>Progress</span>
                  <span>{activeAudit.done}/{activeAudit.total} items · {Math.round((activeAudit.done/activeAudit.total)*100)}%</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width:`${(activeAudit.done/activeAudit.total)*100}%` }} />
                </div>
              </div>
              <p className="text-[10px] text-yellow-300 font-bold mt-2.5">Tap to continue →</p>
            </div>
          )}

          {/* KPI chips */}
          <div className="grid grid-cols-4 gap-2 pb-4">
            {[
              { v: myAudits.length, l:'Assigned', c:'text-white' },
              { v: scheduledCount, l:'Upcoming', c:'text-blue-300' },
              { v: completedCount, l:'Completed', c:'text-green-300' },
              { v: `${Math.round(avgScore)}%`, l:'Avg Score', c:'text-yellow-300' },
            ].map(k => (
              <div key={k.l} className="bg-white/10 rounded-xl p-2.5 text-center">
                <p className={`text-base font-black ${k.c}`}>{k.v}</p>
                <p className="text-[9px] text-red-200">{k.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/15">
          {[['today','Today'],['all','All Audits'],['docs','Documents']].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-[11px] font-bold transition-colors ${tab === t ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-red-200'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 flex flex-col gap-4">

        {/* TODAY TAB */}
        {tab === 'today' && (
          <>
            {/* Quick actions */}
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Quick Actions</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon:'🔍', label:'Start Audit', color:'#D32F2F', onClick:() => navigate('/audit') },
                  { icon:'🏢', label:'Floor Map', color:'#1d4ed8', onClick:() => navigate('/audit') },
                  { icon:'🤖', label:'AI Assistant', color:'#7c3aed', onClick:() => navigate('/ai') },
                  { icon:'📁', label:'Documents', color:'#059669', onClick:() => setTab('docs') },
                  { icon:'⚠️', label:'My Findings', color:'#d97706', onClick:() => navigate('/audit') },
                  { icon:'📊', label:'Reports', color:'#0891b2', onClick:() => navigate('/reports') },
                ].map(q => (
                  <button key={q.label} onClick={q.onClick}
                    className="flex flex-col items-center gap-2 bg-white rounded-2xl py-4 px-2 shadow-sm border border-gray-100 active:scale-95 transition-transform">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shadow-sm" style={{ backgroundColor: q.color }}>
                      {q.icon}
                    </div>
                    <p className="text-[10px] font-bold text-gray-700 text-center leading-tight">{q.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Upcoming schedule */}
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Upcoming Schedule</p>
              <div className="flex flex-col gap-2.5">
                {myAudits.filter(a => a.status === 'SCHEDULED').map(a => (
                  <div key={a.id} onClick={() => navigate('/audit')}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-[9px] font-bold text-blue-600 mb-0.5">{a.no}</p>
                        <p className="text-sm font-bold text-gray-900">{a.facility}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">{a.type}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[10px] font-bold text-blue-600">{a.date}</p>
                        <p className="text-[9px] text-gray-400 mt-0.5">{a.total} items</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="text-[9px] text-gray-500">Tap to open audit brief</span>
                    </div>
                  </div>
                ))}
                {myAudits.filter(a => a.status === 'SCHEDULED').length === 0 && (
                  <div className="bg-white rounded-2xl p-5 text-center border border-gray-100">
                    <p className="text-2xl mb-2">📅</p>
                    <p className="text-sm font-bold text-gray-600">No upcoming audits</p>
                    <p className="text-[10px] text-gray-400 mt-1">New assignments will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ALL AUDITS TAB */}
        {tab === 'all' && (
          <div className="flex flex-col gap-2.5">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">All Assignments · Phoenix Group</p>
            {myAudits.map(a => {
              const progress = Math.round((a.done / a.total) * 100)
              return (
                <div key={a.id} onClick={() => navigate('/audit')}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex-1">
                      <p className="text-[9px] font-bold text-red-600 mb-0.5">{a.no}</p>
                      <p className="text-sm font-bold text-gray-900">{a.facility}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{a.type} · {a.date}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <StatusBadge status={a.status} />
                      {a.score > 0 && <span className="text-xs font-black text-blue-600">{a.score}%</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all"
                        style={{ width:`${progress}%`, backgroundColor: a.score >= 80 ? '#10b981' : a.score >= 60 ? '#f59e0b' : a.status === 'SCHEDULED' ? '#93c5fd' : '#ef4444' }} />
                    </div>
                    <span className="text-[10px] font-semibold text-gray-500">{a.done}/{a.total}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {tab === 'docs' && (
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <p className="text-sm font-black text-gray-900 mb-0.5">{activeFacility?.name}</p>
              <p className="text-[10px] text-gray-500">{activeFacility?.city}, {activeFacility?.state} · Facility Documents</p>
            </div>
            {facilityDocuments.map(d => (
              <div key={d.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${d.status === 'VALID' ? 'bg-green-50' : 'bg-red-50'}`}>
                    {d.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900">{d.name}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Uploaded: {d.uploadDate} · {d.pages} pages</p>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${d.status === 'VALID' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {d.status}
                  </span>
                </div>
                <button onClick={() => navigate('/audit')}
                  className="mt-3 w-full h-9 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 active:scale-95 transition-transform">
                  👁 View Document
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notifications drawer */}
      {notifOpen && (
        <div className="fixed inset-0 z-[200]" style={{ maxWidth:393, margin:'0 auto' }} onClick={() => setNotifOpen(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <p className="font-black text-gray-900">Notifications</p>
                <p className="text-[10px] text-gray-500">{unread} unread</p>
              </div>
              <button onClick={() => setNotifOpen(false)} className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">✕</button>
            </div>
            <div className="overflow-y-auto max-h-80 no-scrollbar">
              {mockNotifications.map(n => (
                <div key={n.id} className={`px-4 py-3 border-b border-gray-50 flex items-start gap-3 ${!n.read ? 'bg-blue-50/50' : ''}`}>
                  <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-base flex-shrink-0 mt-0.5">
                    {n.type === 'AUDIT_DUE' ? '📋' : n.type === 'NOC_ALERT' ? '📄' : n.type === 'CRITICAL_FINDING' ? '⚠️' : n.type === 'AUDIT_ASSIGNED' ? '✅' : '🔔'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold ${!n.read ? 'text-gray-900' : 'text-gray-700'}`}>{n.title}</p>
                    <p className="text-[10px] text-gray-500 leading-relaxed mt-0.5">{n.body}</p>
                    <p className="text-[9px] text-gray-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
