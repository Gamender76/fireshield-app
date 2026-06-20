import { useNavigate } from 'react-router-dom'

const standards = ['NBC 2016', 'IS 2189', 'NABH', 'OISD', 'PESO', 'IS 2190', 'IS 3844', 'IS 15105']

export default function WelcomeScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: 'linear-gradient(160deg,#0f0f1a 0%,#1a1225 55%,#0d1117 100%)' }}>

      {/* EY Header strip */}
      <div className="flex-shrink-0 flex items-center justify-between px-5 pt-12 pb-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-yellow-400 rounded-md flex items-center justify-center">
            <span className="text-[10px] font-black text-gray-900">EY</span>
          </div>
          <span className="text-xs font-bold text-gray-400">Assurance · Tax · Strategy · Transactions</span>
        </div>
      </div>

      {/* Hero */}
      <div className="flex-shrink-0 px-6 pt-10 pb-6 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="relative mb-6">
          {/* Animated glow rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[80, 110, 140].map((s, i) => (
              <div key={i} className="absolute rounded-full border border-red-600/20 animate-ping"
                style={{ width: s, height: s, animationDuration: `${2.2 + i * 0.7}s`, animationDelay: `${i * 0.4}s` }} />
            ))}
          </div>
          <div className="relative w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl z-10"
            style={{ background: 'linear-gradient(135deg,#D32F2F,#B71C1C)' }}>
            <span className="text-4xl" style={{ filter: 'drop-shadow(0 0 10px rgba(255,80,40,0.5))' }}>🔥</span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center z-20 shadow-lg">
            <span className="text-[9px] font-black text-gray-900">EY</span>
          </div>
        </div>

        <h1 className="text-3xl font-black text-white leading-tight tracking-tight">
          FireShield <span className="text-yellow-400">AI</span>
        </h1>
        <p className="text-sm font-bold text-yellow-400/80 mt-1">by EY</p>
        <p className="text-[11px] text-gray-400 mt-3 leading-relaxed max-w-[280px]">
          Next-Generation Fire Audit Readiness Platform
        </p>

        {/* Standards ribbon */}
        <div className="mt-5 flex flex-wrap gap-1.5 justify-center">
          {standards.map(s => (
            <span key={s} className="text-[9px] font-semibold text-gray-400 border border-gray-700/60 px-2 py-0.5 rounded-full">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Welcome card */}
      <div className="flex-1 mx-4 mb-4">
        <div className="bg-white/5 border border-white/8 rounded-3xl p-5">
          <p className="text-sm font-black text-white mb-3">Welcome to FireShield AI</p>
          <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
            A next-generation fire audit readiness and compliance platform designed to help organisations digitally assess fire safety preparedness, identify compliance gaps, streamline audit activities and improve overall fire readiness.
          </p>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            The platform follows applicable fire safety codes, standards and regulatory requirements and is designed to support evidence-based inspections and digital compliance management.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-3 gap-2 mt-5">
            {[
              { icon: '🏛️', label: 'NBC 2016', sub: 'Part 4 Compliant' },
              { icon: '📊', label: 'Digital Audits', sub: 'Floor-wise & Room-wise' },
              { icon: '📄', label: 'NOC Ready', sub: 'Regulatory Compliant' },
            ].map(f => (
              <div key={f.label} className="bg-white/5 rounded-2xl p-3 text-center border border-white/5">
                <span className="text-xl">{f.icon}</span>
                <p className="text-[9px] font-bold text-white mt-1.5 leading-tight">{f.label}</p>
                <p className="text-[8px] text-gray-500 mt-0.5">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex-shrink-0 px-5 pb-10 flex flex-col gap-3">
        <button onClick={() => navigate('/login')}
          className="w-full h-14 bg-yellow-400 text-gray-900 font-black rounded-2xl text-sm tracking-wide shadow-lg active:scale-95 transition-transform">
          Get Started
        </button>
        <button onClick={() => navigate('/tour')}
          className="w-full h-12 border border-white/15 text-white font-semibold rounded-2xl text-sm active:scale-95 transition-transform"
          style={{ background: 'rgba(255,255,255,0.05)' }}>
          Take a Tour
        </button>
        <p className="text-center text-[9px] text-gray-600 mt-1">
          Powered by EY · Compliant with NBC 2016 · BIS · OISD · PESO
        </p>
      </div>
    </div>
  )
}
