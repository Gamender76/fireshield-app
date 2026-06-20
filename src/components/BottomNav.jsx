import { useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../App'

const tabs = {
  orgadmin: [
    { path: '/orgadmin', icon: '⊞', label: 'Home' },
    { path: '/orgadmin/facilities', icon: '🏢', label: 'Facilities' },
    { path: '/orgadmin/users', icon: '👥', label: 'Team' },
    { path: '/reports', icon: '📊', label: 'Reports' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ],
  admin: [
    { path: '/admin', icon: '⊞', label: 'Home' },
    { path: '/admin/facilities', icon: '🏢', label: 'Facilities' },
    { path: '/admin/users', icon: '👥', label: 'Users' },
    { path: '/reports', icon: '📊', label: 'Reports' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ],
  manager: [
    { path: '/manager', icon: '⊞', label: 'Home' },
    { path: '/manager/audits', icon: '📋', label: 'Audits' },
    { path: '/manager/issues', icon: '⚠️', label: 'Issues' },
    { path: '/reports', icon: '📊', label: 'Reports' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ],
  auditor: [
    { path: '/auditor', icon: '⊞', label: 'Home' },
    { path: '/auditor/audits', icon: '📋', label: 'Audits' },
    { path: '/audit', icon: null, label: 'Audit', isAction: true },
    { path: '/ai', icon: '🤖', label: 'AI Help' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ],
}

export default function BottomNav() {
  const { user } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  if (!user) return null

  const items = tabs[user.role] || tabs.auditor

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-100 shadow-bottom safe-bottom"
      style={{ maxWidth: 393, margin: '0 auto' }}>
      <div className="flex items-center justify-around h-16">
        {items.map(tab => {
          const active = location.pathname === tab.path || (tab.path !== '/' && location.pathname.startsWith(tab.path) && tab.path.length > 1 && !tab.isAction)
          if (tab.isAction) return (
            <button key={tab.label} onClick={() => navigate(tab.path)}
              className="flex flex-col items-center -mt-6 btn-touch">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                </svg>
              </div>
              <span className="text-[10px] font-medium text-primary mt-1">{tab.label}</span>
            </button>
          )
          return (
            <button key={tab.label} onClick={() => navigate(tab.path)}
              className="flex flex-col items-center gap-0.5 px-3 py-2 min-w-touch btn-touch">
              <span className={`text-xl transition-all ${active ? 'scale-110' : 'opacity-50'}`}>{tab.icon}</span>
              <span className={`text-[10px] font-medium transition-colors ${active ? 'text-primary' : 'text-muted'}`}>{tab.label}</span>
              {active && <div className="w-1 h-1 bg-primary rounded-full" />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
