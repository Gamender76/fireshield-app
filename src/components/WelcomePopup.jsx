import { useState, useEffect } from 'react'
import { useApp } from '../App'
import { useNavigate } from 'react-router-dom'

const roleWelcome = {
  admin: {
    title: 'Platform Administrator',
    desc: 'You have full access to manage organisations, facilities, users and platform-wide compliance settings.',
    features: [
      { icon:'🏛️', label:'Org Management', sub:'Multi-facility hierarchy' },
      { icon:'📊', label:'Analytics', sub:'Platform-wide dashboards' },
      { icon:'👥', label:'User Control', sub:'Role-based access' },
    ],
  },
  manager: {
    title: 'Safety Manager',
    desc: 'Manage your facility\'s fire safety operations, assign auditors, track corrective actions and generate compliance reports.',
    features: [
      { icon:'🏢', label:'Facility Dashboard', sub:'NOC · Docs · Assets' },
      { icon:'👷', label:'Assign Auditors', sub:'Floor-wise & room-wise' },
      { icon:'⚠️', label:'Corrective Actions', sub:'CAPA tracking' },
    ],
  },
  auditor: {
    title: 'Field Auditor',
    desc: 'Conduct on-site fire safety audits using NBC 2016 and BIS standard checklists, capture evidence and submit digital findings.',
    features: [
      { icon:'📋', label:'Dynamic Checklists', sub:'NBC 2016 · IS Standards' },
      { icon:'📷', label:'Evidence Capture', sub:'Photos · Geo-tagged' },
      { icon:'📄', label:'Digital Reports', sub:'Severity classified' },
    ],
  },
}

export default function WelcomePopup({ onClose }) {
  const { user } = useApp()
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  useEffect(() => { setTimeout(() => setShow(true), 100) }, [])
  const role = roleWelcome[user?.role] || roleWelcome.auditor

  const handleClose = () => { setShow(false); setTimeout(onClose, 300) }
  const handleTour = () => { handleClose(); setTimeout(() => navigate('/tour'), 350) }

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center px-6 transition-all duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)', maxWidth: 393, margin: '0 auto' }}>
      <div className={`w-full bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ${show ? 'scale-100 translate-y-0' : 'scale-90 translate-y-8'}`}>

        {/* Header */}
        <div className="px-6 pt-7 pb-5" style={{ background: 'linear-gradient(135deg,#1a1225,#0f0f1a)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg,#D32F2F,#B71C1C)' }}>
              <span className="text-2xl">🔥</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">by EY</p>
              <p className="text-sm font-black text-white">FireShield AI</p>
            </div>
            <div className="ml-auto w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center">
              <span className="text-[10px] font-black text-gray-900">EY</span>
            </div>
          </div>
          <h2 className="text-lg font-black text-white leading-tight">
            Welcome, {user?.name?.split(' ')[0]}
          </h2>
          <p className="text-[11px] text-yellow-400/80 font-medium mt-0.5">{role.title}</p>
        </div>

        {/* Content */}
        <div className="px-6 pt-5 pb-5">
          <p className="text-xs text-gray-600 leading-relaxed mb-4">{role.desc}</p>

          <div className="grid grid-cols-3 gap-2 mb-5">
            {role.features.map(f => (
              <div key={f.label} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                <span className="text-xl">{f.icon}</span>
                <p className="text-[9px] font-bold text-gray-800 mt-1.5 leading-tight">{f.label}</p>
                <p className="text-[8px] text-gray-400 mt-0.5">{f.sub}</p>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-gray-400 text-center mb-4">
            Powered by EY · NBC 2016 · IS 2189 · IS 2190 · NABH · OISD · PESO
          </p>

          <div className="flex gap-2">
            <button onClick={handleClose}
              className="flex-1 h-11 bg-gray-900 text-yellow-400 font-bold text-sm rounded-xl active:scale-95 transition-transform">
              Get Started
            </button>
            <button onClick={handleTour}
              className="h-11 px-4 border border-gray-200 text-gray-600 font-medium text-sm rounded-xl active:scale-95 transition-transform">
              Take a Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
