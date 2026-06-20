import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../App'

export default function SplashScreen() {
  const navigate = useNavigate()
  const { user } = useApp()
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState(0)

  const phases = ['Initialising platform...', 'Loading NBC 2016 standards...', 'Connecting services...', 'Ready']

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + (Math.random() * 18 + 6)
        if (next >= 100) { clearInterval(interval); return 100 }
        return Math.min(next, 99)
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 25) setPhase(1)
    if (progress >= 60) setPhase(2)
    if (progress >= 95) setPhase(3)
    if (progress >= 100) {
      const t = setTimeout(() => navigate(user ? `/${user.role}` : '/welcome'), 400)
      return () => clearTimeout(t)
    }
  }, [progress, navigate, user])

  return (
    <div className="flex flex-col items-center justify-center h-full overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#0f0f1a 0%,#1a1225 50%,#0d1117 100%)' }}>

      {/* Animated ring layers */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[160, 220, 280].map((size, i) => (
          <div key={i} className="absolute rounded-full border border-white/5 animate-ping"
            style={{ width: size, height: size, animationDuration: `${2 + i * 0.8}s`, animationDelay: `${i * 0.4}s` }} />
        ))}
        <div className="absolute w-40 h-40 rounded-full border border-yellow-400/10" />
      </div>

      {/* Center logo */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo cluster */}
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl"
            style={{ background: 'linear-gradient(135deg,#D32F2F 0%,#B71C1C 100%)' }}>
            <span className="text-5xl" style={{ filter:'drop-shadow(0 0 12px rgba(255,100,50,0.6))' }}>🔥</span>
          </div>
          {/* EY badge */}
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-[10px] font-black text-gray-900">EY</span>
          </div>
          {/* AI badge */}
          <div className="absolute -top-2 -right-2 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-[9px] font-bold text-white">AI</span>
          </div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <h1 className="text-3xl font-black text-white tracking-tight leading-none">FireShield<span className="text-yellow-400"> AI™</span></h1>
          <p className="text-xs text-gray-400 mt-2 font-medium tracking-widest uppercase">Fire Safety Operating System</p>
        </div>

        {/* Standards strip */}
        <div className="flex gap-2 flex-wrap justify-center">
          {['NBC 2016', 'IS 2189', 'OISD', 'PESO', 'NABH'].map(s => (
            <span key={s} className="text-[10px] font-semibold text-gray-400 border border-gray-700 px-2.5 py-1 rounded-full">
              {s}
            </span>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-56">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-gray-500">{phases[phase]}</span>
            <span className="text-[10px] text-yellow-400 font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="h-0.5 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-yellow-400 rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-10 flex flex-col items-center gap-1">
        <p className="text-[10px] text-gray-600 font-medium">Built by EY Technology Consulting</p>
        <p className="text-[9px] text-gray-700">v2.0.0 · NBC 2016 · BIS · OISD · PESO</p>
      </div>
    </div>
  )
}
