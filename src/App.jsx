import { createContext, useContext, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import SplashScreen from './screens/SplashScreen'
import WelcomeScreen from './screens/WelcomeScreen'
import TourScreen from './screens/TourScreen'
import LoginScreen from './screens/LoginScreen'
import AuditorDashboard from './screens/auditor/AuditorDashboard'
import ManagerDashboard from './screens/manager/ManagerDashboard'
import AdminDashboard from './screens/admin/AdminDashboard'
import AuditExecution from './screens/audit/AuditExecution'
import ReportsScreen from './screens/reports/ReportsScreen'
import AiAssistant from './screens/ai/AiAssistant'
import ProfileScreen from './screens/profile/ProfileScreen'
import WelcomePopup from './components/WelcomePopup'
import BuildingClassification from './screens/admin/BuildingClassification'
import NOCReadiness from './screens/manager/NOCReadiness'
import EquipmentInventory from './screens/manager/EquipmentInventory'
import TrainingDrills from './screens/manager/TrainingDrills'
import GovtDashboard from './screens/govt/GovtDashboard'
import OrgAdminDashboard from './screens/orgadmin/OrgAdminDashboard'
import { mockAudits } from './data/mockData'
import { StatusBadge, TopBar } from './components/ui'
import BottomNav from './components/BottomNav'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

function MobileShell({ children }) {
  return (
    <div className="phone-shell">
      <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-12 pointer-events-none">
        <span className="text-[11px] font-semibold text-gray-700">9:41</span>
        <div className="w-28 h-8 bg-black rounded-full" />
        <div className="flex items-center gap-1">
          <span className="text-[11px] text-gray-700">●●●</span>
          <span className="text-[11px] text-gray-700">▮▮</span>
          <span className="text-[11px] text-gray-700">⬛</span>
        </div>
      </div>
      <div className="h-full w-full">
        {children}
      </div>
    </div>
  )
}

function PrivateRoute({ children, role }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return children
}

export default function App() {
  const [user, setUser] = useState(null)
  const [showWelcome, setShowWelcome] = useState(false)

  const login = (u) => { setUser(u); setShowWelcome(true) }
  const logout = () => setUser(null)

  return (
    <AppContext.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <MobileShell>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/tour" element={<TourScreen />} />
            <Route path="/login" element={<LoginScreen />} />

            <Route path="/orgadmin" element={<PrivateRoute><OrgAdminDashboard /></PrivateRoute>} />
            <Route path="/orgadmin/facilities" element={<PrivateRoute><OrgAdminDashboard tab="facilities" /></PrivateRoute>} />
            <Route path="/orgadmin/users" element={<PrivateRoute><OrgAdminDashboard tab="users" /></PrivateRoute>} />

            <Route path="/auditor" element={<PrivateRoute><AuditorDashboard /></PrivateRoute>} />
            <Route path="/auditor/audits" element={<PrivateRoute><AuditorAudits /></PrivateRoute>} />

            <Route path="/manager" element={<PrivateRoute><ManagerDashboard /></PrivateRoute>} />
            <Route path="/manager/audits" element={<PrivateRoute><ManagerDashboard /></PrivateRoute>} />
            <Route path="/manager/issues" element={<PrivateRoute><ManagerDashboard /></PrivateRoute>} />

            <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
            <Route path="/admin/facilities" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
            <Route path="/admin/users" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
            <Route path="/admin/classify" element={<PrivateRoute><BuildingClassification /></PrivateRoute>} />

            <Route path="/manager/noc" element={<PrivateRoute><NOCReadiness /></PrivateRoute>} />
            <Route path="/manager/equipment" element={<PrivateRoute><EquipmentInventory /></PrivateRoute>} />
            <Route path="/manager/training" element={<PrivateRoute><TrainingDrills /></PrivateRoute>} />

            <Route path="/govt" element={<PrivateRoute><GovtDashboard /></PrivateRoute>} />

            <Route path="/audit" element={<PrivateRoute><AuditExecution /></PrivateRoute>} />
            <Route path="/reports" element={<PrivateRoute><ReportsScreen /></PrivateRoute>} />
            <Route path="/ai" element={<PrivateRoute><AiAssistant /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><ProfileScreen /></PrivateRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {showWelcome && user && <WelcomePopup onClose={() => setShowWelcome(false)} />}
        </MobileShell>
      </BrowserRouter>
    </AppContext.Provider>
  )
}

function AuditorAudits() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="My Audits" subtitle={`${mockAudits.length} assigned`} onBack={() => navigate(-1)} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 flex flex-col gap-3 screen-enter">
        {mockAudits.map(a => (
          <div key={a.id} onClick={() => navigate('/audit')}
            className="bg-white rounded-2xl p-4 shadow-card border border-border btn-touch cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-blue-600">{a.no}</span>
              <StatusBadge status={a.status} />
            </div>
            <p className="text-sm font-bold text-gray-900">{a.facility}</p>
            <p className="text-xs text-muted mt-0.5">{a.type} · {a.date}</p>
            <div className="mt-3">
              <div className="flex justify-between text-[11px] text-muted mb-1">
                <span>Progress</span>
                <span>{a.done}/{a.total} items · {a.score > 0 ? `Score: ${a.score}%` : 'Not started'}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${a.score >= 80 ? 'bg-green-500' : a.score >= 60 ? 'bg-amber-400' : a.score > 0 ? 'bg-red-500' : 'bg-gray-200'}`}
                  style={{ width: `${(a.done/a.total)*100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  )
}
