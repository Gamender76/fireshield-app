import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../App'
import { TopBar, ScoreRing, StatusBadge } from '../../components/ui'
import BottomNav from '../../components/BottomNav'
import { mockAudits, mockCAs, mockFacilities, organizations } from '../../data/mockData'
import UploadDocuments from './UploadDocuments'
import AssignAudit from './AssignAudit'
import CorrectiveActions from './CorrectiveActions'
import GenerateReport from './GenerateReport'

const TABS = ['Dashboard', 'Audits', 'Issues', 'Reports']

export default function ManagerDashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('Dashboard')
  const [modal, setModal] = useState(null)
  const [selectedFacilityId, setSelectedFacilityId] = useState('F001')
  const [showFacilityPicker, setShowFacilityPicker] = useState(false)

  // Facilities linked to manager's org (Phoenix Group demo)
  const managerFacilities = mockFacilities.filter(f => f.org === 'Phoenix Group')
  const facility = managerFacilities.find(f => f.id === selectedFacilityId) || managerFacilities[0]
  const org = organizations.find(o => o.name === facility?.org) || organizations[0]
  const friScore = facility?.fri ? Math.round(facility.fri) : 74

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Header */}
      <div className="flex-shrink-0" style={{ background:'linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 100%)' }}>
        <div className="px-5 pt-14 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] font-bold text-blue-300 uppercase tracking-widest">Safety Manager</span>
                <span className="text-blue-400 text-[8px]">·</span>
                <span className="text-[9px] font-bold text-yellow-300 truncate">{org?.name}</span>
              </div>
              <button onClick={() => setShowFacilityPicker(true)} className="flex items-center gap-1.5 group">
                <p className="text-sm font-black text-white leading-tight truncate max-w-[190px]">{facility?.name}</p>
                <span className="text-blue-300 text-xs group-active:text-yellow-300 transition-colors">⌄</span>
              </button>
              <p className="text-[10px] text-blue-200 mt-0.5">{facility?.city}, {facility?.state} · {managerFacilities.length} facilities</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="w-10 h-10 bg-ey-yellow rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-ey-dark font-black text-xs">{user?.initials}</span>
              </div>
            </div>
          </div>

          {/* Facility picker overlay */}
          {showFacilityPicker && (
            <div className="absolute inset-0 z-50 flex items-end" style={{ background: 'rgba(0,0,0,0.5)', top: 0 }}
              onClick={() => setShowFacilityPicker(false)}>
              <div className="w-full bg-white rounded-t-3xl p-5" onClick={e => e.stopPropagation()}>
                <p className="text-sm font-black text-gray-900 mb-1">Select Facility</p>
                <p className="text-[10px] text-gray-500 mb-4">{org?.name} · {managerFacilities.length} facilities</p>
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto no-scrollbar">
                  {managerFacilities.map(f => (
                    <button key={f.id} onClick={() => { setSelectedFacilityId(f.id); setShowFacilityPicker(false) }}
                      className={`w-full text-left rounded-xl border p-3 transition-all ${f.id === selectedFacilityId ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-gray-900">{f.name}</p>
                          <p className="text-[10px] text-gray-500">{f.city}, {f.state} · {f.type}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${f.compliance >= 85 ? 'bg-green-100 text-green-700' : f.compliance >= 70 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                            {f.compliance}%
                          </span>
                          {f.id === selectedFacilityId && <span className="text-blue-600 text-sm">✓</span>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* FRI Score */}
          <div className="bg-white/10 rounded-2xl p-4 flex items-center gap-4">
            <ScoreRing score={friScore} size={72} />
            <div className="flex-1">
              <p className="text-white font-black text-base">Fire Readiness Index</p>
              <p className="text-blue-200 text-xs mt-0.5">{facility?.name?.split(' ').slice(0,3).join(' ')} · {facility?.city}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] bg-amber-400/20 text-amber-200 font-bold px-2 py-0.5 rounded-full">MODERATE</span>
                <span className="text-[10px] text-blue-200">NOC: {facility?.nocExpiry}</span>
              </div>
            </div>
          </div>

          {/* KPIs — dynamic from selected facility */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {(() => {
              const fAudits = mockAudits.filter(a => a.facilityId === (facility?.id ?? 'F001'))
              const openAudits = fAudits.filter(a => a.status === 'IN_PROGRESS' || a.status === 'SCHEDULED').length
              const fCAs = mockCAs.filter(c => c.facilityId === (facility?.id ?? 'F001') || !c.facilityId)
              const openCAs = fCAs.filter(c => c.status === 'OPEN' || c.status === 'IN_PROGRESS').length
              const overdueCAs = fCAs.filter(c => c.status === 'OPEN').length
              return [
                { v: openAudits || 3,   l:'Open Audits'  },
                { v: openCAs   || 7,    l:'Open CAs'     },
                { v: '8',               l:'Docs'         },
                { v: overdueCAs || 2,   l:'Overdue', c:'text-red-300' },
              ]
            })().map(k => (
              <div key={k.l} className="bg-white/10 rounded-xl p-2 text-center">
                <p className={`text-base font-black text-white ${k.c || ''}`}>{k.v}</p>
                <p className="text-[9px] text-blue-200">{k.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/10">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-[11px] font-bold transition-colors ${tab === t ? 'text-ey-yellow border-b-2 border-ey-yellow' : 'text-blue-200'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 screen-enter">
        {tab === 'Dashboard' && <DashboardTab setModal={setModal} navigate={navigate} />}
        {tab === 'Audits' && <AuditsTab navigate={navigate} setModal={setModal} />}
        {tab === 'Issues' && <IssuesTab />}
        {tab === 'Reports' && <ReportsTab setModal={setModal} />}
      </div>

      <BottomNav />

      {modal === 'upload' && <UploadDocuments onClose={() => setModal(null)} />}
      {modal === 'assign' && <AssignAudit onClose={() => setModal(null)} />}
      {modal === 'ca' && <CorrectiveActions onClose={() => setModal(null)} />}
      {modal === 'report' && <GenerateReport onClose={() => setModal(null)} />}
    </div>
  )
}

function DashboardTab({ setModal, navigate }) {
  return (
    <div className="px-4 pt-4 flex flex-col gap-4">
      <div>
        <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2">Quick Actions</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { icon:'📁', label:'Upload Documents', color:'bg-blue-600', action:'upload' },
            { icon:'📋', label:'Assign Audit', color:'bg-green-600', action:'assign' },
            { icon:'⚠️', label:'Corrective Actions', color:'bg-amber-500', action:'ca' },
            { icon:'📊', label:'Generate Report', color:'bg-purple-600', action:'report' },
          ].map(q => (
            <button key={q.label} onClick={() => setModal(q.action)}
              className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-card border border-border btn-touch text-left">
              <div className={`w-10 h-10 ${q.color} rounded-xl flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>{q.icon}</div>
              <p className="text-xs font-bold text-gray-800 leading-tight">{q.label}</p>
            </button>
          ))}
          {[
            { icon:'🏆', label:'NOC Readiness', color:'bg-indigo-600', path:'/manager/noc' },
            { icon:'🧯', label:'Equipment Inventory', color:'bg-gray-700', path:'/manager/equipment' },
            { icon:'🧑‍🏫', label:'Training & Drills', color:'bg-green-700', path:'/manager/training' },
          ].map(q => (
            <button key={q.label} onClick={() => navigate(q.path)}
              className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-card border border-border btn-touch text-left">
              <div className={`w-10 h-10 ${q.color} rounded-xl flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>{q.icon}</div>
              <p className="text-xs font-bold text-gray-800 leading-tight">{q.label}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2">Recent Audits</p>
        <div className="flex flex-col gap-2.5">
          {mockAudits.slice(0,3).map(a => (
            <div key={a.id} onClick={() => navigate('/audit')}
              className="bg-white rounded-2xl p-4 shadow-card border border-border btn-touch cursor-pointer">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-bold text-gray-900">{a.facility}</p>
                <StatusBadge status={a.status} />
              </div>
              <p className="text-[10px] text-muted">{a.type} · {a.date} · {a.auditor}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(a.done/a.total)*100}%` }} />
                </div>
                <span className="text-[10px] font-bold text-gray-600">{a.done}/{a.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-card border border-border">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-bold text-gray-900">Corrective Actions</p>
          <button onClick={() => setModal('ca')} className="text-[10px] text-blue-600 font-bold">View All →</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label:'Critical', count: mockCAs.filter(c => c.severity === 'CRITICAL').length, color:'text-red-600 bg-red-50' },
            { label:'Major', count: mockCAs.filter(c => c.severity === 'MAJOR').length, color:'text-amber-600 bg-amber-50' },
            { label:'Minor', count: mockCAs.filter(c => c.severity === 'MINOR').length, color:'text-green-600 bg-green-50' },
          ].map(s => (
            <div key={s.label} className={`rounded-xl p-2.5 text-center ${s.color}`}>
              <p className="text-lg font-black">{s.count}</p>
              <p className="text-[9px] font-bold">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AuditsTab({ navigate, setModal }) {
  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">{mockAudits.length} Audits</p>
        <button onClick={() => setModal('assign')} className="h-8 px-3 bg-blue-700 text-white text-[11px] font-bold rounded-xl btn-touch">+ Assign</button>
      </div>
      {mockAudits.map(a => (
        <div key={a.id} onClick={() => navigate('/audit')}
          className="bg-white rounded-2xl p-4 shadow-card border border-border btn-touch cursor-pointer">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <span className="text-[9px] font-bold text-blue-600">{a.no}</span>
              <p className="text-sm font-bold text-gray-900">{a.facility}</p>
              <p className="text-[10px] text-muted mt-0.5">{a.type} · {a.auditor}</p>
              <p className="text-[10px] text-muted">{a.date}</p>
            </div>
            <StatusBadge status={a.status} />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(a.done/a.total)*100}%` }} />
            </div>
            <span className="text-[10px] font-bold text-gray-600">{a.score > 0 ? `${a.score}%` : 'N/A'}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function IssuesTab() {
  const sevCls = { CRITICAL:'text-red-600 bg-red-50', MAJOR:'text-amber-600 bg-amber-50', MINOR:'text-green-600 bg-green-50' }
  const stCls = { OPEN:'text-red-600', IN_PROGRESS:'text-amber-600', CLOSED:'text-green-600', VERIFIED:'text-blue-600' }
  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <p className="text-sm font-bold text-gray-900">{mockCAs.length} Corrective Actions</p>
      {mockCAs.map(ca => (
        <div key={ca.id} className="bg-white rounded-2xl p-4 shadow-card border border-border">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${sevCls[ca.severity]}`}>{ca.severity}</span>
              <p className="text-sm font-bold text-gray-900 mt-1.5">{ca.finding}</p>
              <p className="text-[10px] text-muted mt-0.5">{ca.location} · Due: {ca.dueDate}</p>
              {ca.assignedTo && <p className="text-[10px] text-blue-600 font-medium mt-0.5">→ {ca.assignedTo}</p>}
            </div>
            <span className={`text-[10px] font-bold flex-shrink-0 ${stCls[ca.status]}`}>{ca.status}</span>
          </div>
          {ca.cost && (
            <div className="mt-2 flex items-center justify-between text-[10px]">
              <span className="text-muted">{ca.category}</span>
              <span className="font-bold text-gray-700">Est. Cost: ₹{ca.cost.toLocaleString()}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function ReportsTab({ setModal }) {
  const reports = [
    { icon:'📊', title:'Monthly Compliance Report', date:'Jun 2025', size:'2.4 MB' },
    { icon:'🔴', title:'NCR Summary Report', date:'Jun 2025', size:'1.1 MB' },
    { icon:'📋', title:'Audit Completion Report', date:'May 2025', size:'3.2 MB' },
    { icon:'⚠️', title:'Risk Assessment Report', date:'May 2025', size:'1.8 MB' },
  ]
  return (
    <div className="px-4 pt-4 flex flex-col gap-3">
      <button onClick={() => setModal('report')}
        className="w-full h-12 bg-blue-700 text-white font-bold rounded-2xl text-sm btn-touch flex items-center justify-center gap-2">
        <span>📊</span> Generate New Report
      </button>
      <p className="text-[11px] font-bold text-muted uppercase tracking-wider">Recent Reports</p>
      {reports.map(r => (
        <div key={r.title} className="bg-white rounded-2xl p-4 shadow-card border border-border flex items-center gap-3">
          <span className="text-2xl">{r.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">{r.title}</p>
            <p className="text-[10px] text-muted">{r.date} · {r.size}</p>
          </div>
          <button className="text-blue-600 text-xs font-bold btn-touch">↓ PDF</button>
        </div>
      ))}
    </div>
  )
}
