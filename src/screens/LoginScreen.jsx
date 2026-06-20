import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../App'
import { demoUsers } from '../data/mockData'

const roleConfig = {
  manager:  { label:'Safety Manager',     icon:'📊', color:'bg-blue-600',   desc:'Manage facilities, assign audits, track corrective actions' },
  auditor:  { label:'Field Auditor',      icon:'🔍', color:'bg-red-600',    desc:'Execute NBC 2016 checklists, record findings, capture evidence' },
  admin:    { label:'Platform Admin',     icon:'🛡️', color:'bg-purple-600', desc:'Manage organisations, users, analytics and platform settings' },
  orgadmin: { label:'Organisation Admin', icon:'🏢', color:'bg-emerald-600', desc:'Manage org facilities, create Safety Managers & Auditors, track compliance' },
}

export default function LoginScreen() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [mode, setMode] = useState('demo') // 'demo' | 'email'
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingId, setLoadingId] = useState(null)
  const [error, setError] = useState('')

  const selectUser = async (user) => {
    setLoadingId(user.id)
    await new Promise(r => setTimeout(r, 900))
    login(user)
    navigate(`/${user.role}`)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !pass) return setError('Enter email and password')
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const user = demoUsers.find(u => u.email === email) || demoUsers[1]
    login(user)
    navigate(`/${user.role}`)
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background:'linear-gradient(160deg,#0f0f1a 0%,#1a1225 60%,#0d1117 100%)' }}>

      {/* ── Hero Section ── */}
      <div className="flex-shrink-0 px-6 pt-14 pb-6 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="relative mb-5">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl"
            style={{ background:'linear-gradient(135deg,#D32F2F,#B71C1C)' }}>
            <span className="text-4xl">🔥</span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-[9px] font-black text-gray-900">EY</span>
          </div>
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">FireShield <span className="text-yellow-400">AI™</span></h1>
        <p className="text-xs text-gray-400 mt-1 leading-relaxed text-center">Next-Generation Fire Audit Readiness Platform</p>

        {/* Mode toggle */}
        <div className="flex mt-5 bg-white/5 rounded-xl p-1 gap-1 border border-white/10">
          {['demo','email'].map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${mode === m ? 'bg-yellow-400 text-gray-900' : 'text-gray-400'}`}>
              {m === 'demo' ? '⚡ Quick Login' : '✉️ Email Login'}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex-1 px-5 pb-10">

        {/* DEMO MODE — Role cards */}
        {mode === 'demo' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-gray-500 text-center mb-1">Choose your role to explore the platform</p>

            {demoUsers.map(u => {
              const cfg = roleConfig[u.role] ?? {}
              const isLoading = loadingId === u.id
              return (
                <button key={u.id} onClick={() => selectUser(u)} disabled={loadingId !== null}
                  className="w-full text-left rounded-2xl border border-white/10 p-4 transition-all active:scale-[0.98]"
                  style={{ background:'rgba(255,255,255,0.04)' }}>
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-14 h-14 ${cfg.color} rounded-2xl flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg`}>
                      {cfg.icon}
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-bold text-white">{u.name}</p>
                        <span className="text-[9px] font-bold text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded">DEMO</span>
                      </div>
                      <p className="text-xs font-semibold text-gray-300">{cfg.label}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{cfg.desc}</p>
                    </div>
                    {/* Arrow / spinner */}
                    <div className="flex-shrink-0">
                      {isLoading
                        ? <div className="w-6 h-6 border-2 border-yellow-400/30 border-t-yellow-400 rounded-full animate-spin" />
                        : <span className="text-gray-600 text-lg">›</span>
                      }
                    </div>
                  </div>

                  {/* Credential strip */}
                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-gray-500 uppercase tracking-wider">Username</span>
                      <span className="text-[10px] font-mono font-bold text-yellow-400">{u.initials}</span>
                    </div>
                    <div className="w-px h-3 bg-white/10" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-gray-500 uppercase tracking-wider">Password</span>
                      <span className="text-[10px] font-mono font-bold text-yellow-400">demo123</span>
                    </div>
                    <div className="w-px h-3 bg-white/10" />
                    <span className="text-[9px] text-gray-500 truncate">{u.facility}</span>
                  </div>
                </button>
              )
            })}

            {/* Azure AD */}
            <button className="mt-2 w-full h-12 rounded-2xl border border-blue-500/40 text-sm font-semibold text-blue-300 flex items-center justify-center gap-2"
              style={{ background:'rgba(37,99,235,0.1)' }}>
              <span>☁️</span> Continue with Azure Active Directory
            </button>

            <p className="text-[10px] text-gray-600 text-center mt-1">
              Single Sign-On · MFA Supported · ISO 27001
            </p>
          </div>
        )}

        {/* EMAIL MODE */}
        {mode === 'email' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-900/30 border border-red-500/30 rounded-xl px-4 py-3 text-xs text-red-400">{error}</div>
            )}

            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1.5 block">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@organisation.com" autoComplete="email"
                className="w-full h-12 rounded-xl px-4 text-sm text-white outline-none border border-white/10 focus:border-yellow-400/60 transition-all placeholder:text-gray-600"
                style={{ background:'rgba(255,255,255,0.05)' }} />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)}
                  placeholder="••••••••" autoComplete="current-password"
                  className="w-full h-12 rounded-xl px-4 pr-14 text-sm text-white outline-none border border-white/10 focus:border-yellow-400/60 transition-all placeholder:text-gray-600"
                  style={{ background:'rgba(255,255,255,0.05)' }} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 rounded accent-yellow-400" />
                Remember me
              </label>
              <button type="button" className="text-xs font-medium text-yellow-400">Forgot password?</button>
            </div>

            <button type="submit" disabled={loading}
              className="w-full h-12 bg-yellow-400 text-gray-900 font-bold rounded-xl text-sm disabled:opacity-60 active:scale-95 transition-transform">
              {loading
                ? <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-gray-900/30 border-t-gray-900 rounded-full animate-spin" />
                    Signing in...
                  </span>
                : 'Sign In'}
            </button>

            <p className="text-center text-xs text-gray-600">
              Don't have access?{' '}
              <button type="button" className="text-yellow-400 font-semibold">Contact Admin</button>
            </p>
          </form>
        )}
      </div>

      {/* Bottom brand */}
      <p className="flex-shrink-0 text-center text-[10px] text-gray-700 pb-6">
        © 2026 EY · FireShield AI · Powered by EY
      </p>
    </div>
  )
}
