import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const tours = {
  admin: {
    role: 'Platform Admin',
    color: '#7c3aed',
    lightColor: 'rgba(124,58,237,0.12)',
    icon: '🛡️',
    slides: [
      {
        icon: '🏛️',
        title: 'Manage Organisations',
        body: 'Register and manage organisations, facilities, buildings and users. Maintain a complete hierarchy from enterprise group level down to individual building floors.',
        visual: [
          { label: 'Phoenix Group', sub: '6 Facilities · Karnataka', dot: '#10b981' },
          { label: 'Apollo Hospitals Group', sub: '14 Facilities · Pan India', dot: '#3b82f6' },
          { label: 'Larsen & Toubro', sub: '22 Facilities · Pan India', dot: '#f59e0b' },
        ],
      },
      {
        icon: '📊',
        title: 'Monitor Compliance',
        body: 'Track compliance status, open findings and audit readiness across all organisations and facilities on a single enterprise dashboard.',
        visual: [
          { label: 'Overall Compliance', value: '84%', color: '#10b981' },
          { label: 'Open Findings', value: '40', color: '#f59e0b' },
          { label: 'Critical CAPAs', value: '5', color: '#ef4444' },
          { label: 'Pending Audits', value: '15', color: '#3b82f6' },
        ],
        type: 'stats',
      },
      {
        icon: '📑',
        title: 'Reports & Analytics',
        body: 'Generate compliance reports, NOC readiness certificates and organisation-wide analytics dashboards for executive and regulatory stakeholders.',
        visual: [
          { label: 'Audit Summary Report', sub: 'PDF · 12–18 pages' },
          { label: 'NOC Readiness Certificate', sub: 'PDF · Official Format' },
          { label: 'Risk Register', sub: 'NBC 2016 Gap Mapping' },
          { label: 'Govt Submission Package', sub: 'Regulatory Format' },
        ],
        type: 'list',
      },
    ],
  },
  manager: {
    role: 'Safety Manager',
    color: '#1d4ed8',
    lightColor: 'rgba(29,78,216,0.12)',
    icon: '📊',
    slides: [
      {
        icon: '🏢',
        title: 'Manage Facilities',
        body: 'Maintain facility profiles, documentation, fire NOC status, asset inventory and emergency response plans for all facilities under your organisation.',
        visual: [
          { label: 'Facility Profile', sub: 'Address · Floors · Area · Coordinates' },
          { label: 'Document Vault', sub: 'Fire NOC · Drawings · ERP · Certs' },
          { label: 'Asset Inventory', sub: 'Extinguishers · Detectors · Hydrants' },
        ],
        type: 'list',
      },
      {
        icon: '👷',
        title: 'Assign Auditors',
        body: 'Assign single or multiple auditors to buildings, floors or rooms. Set priorities, due dates and track audit progress in real time.',
        visual: [
          { label: 'Priya Nair', sub: 'Lead Auditor · Ground Floor', dot: '#10b981' },
          { label: 'Amit Sharma', sub: 'Auditor · Basement B1 & B2', dot: '#3b82f6' },
          { label: 'Ravi Kumar', sub: 'Auditor · Floors 1–3', dot: '#f59e0b' },
        ],
      },
      {
        icon: '⚠️',
        title: 'Corrective Actions',
        body: 'Track findings raised during audits, assign corrective actions to responsible teams, monitor closure progress and verify remediation evidence.',
        visual: [
          { label: 'Open Findings', value: '40', color: '#ef4444' },
          { label: 'In Progress', value: '12', color: '#f59e0b' },
          { label: 'Closed', value: '120', color: '#10b981' },
        ],
        type: 'stats',
      },
    ],
  },
  auditor: {
    role: 'Field Auditor',
    color: '#dc2626',
    lightColor: 'rgba(220,38,38,0.12)',
    icon: '🔍',
    slides: [
      {
        icon: '📋',
        title: 'Conduct Audits',
        body: 'Perform detailed floor-wise and room-wise fire safety audits using dynamic checklists generated from NBC 2016, IS standards and facility-specific requirements.',
        visual: [
          { label: 'Basement 2', sub: 'Car Park · Pump Room · Substation', dot: '#6b7280' },
          { label: 'Ground Floor', sub: 'Atrium · Retail · Fire Control Room', dot: '#dc2626' },
          { label: 'First Floor', sub: 'Food Court · Retail · Electrical', dot: '#f59e0b' },
        ],
      },
      {
        icon: '📷',
        title: 'Collect Evidence',
        body: 'Capture geo-tagged photographs and observations for each finding. Attach supporting documents and link evidence directly to NBC 2016 clauses.',
        visual: [
          { label: 'Photo Evidence', sub: 'Geo-tagged · Timestamped' },
          { label: 'NBC Clause Link', sub: 'NBC 2016 · IS 2189 · IS 2190' },
          { label: 'Severity Classification', sub: 'Critical · High · Medium · Low' },
        ],
        type: 'list',
      },
      {
        icon: '📤',
        title: 'Generate Reports',
        body: 'Submit audit findings digitally with automated report generation. Findings are auto-classified by severity with recommendations and target timelines.',
        visual: [
          { label: 'Critical Findings', value: '3', color: '#ef4444' },
          { label: 'High Findings', value: '8', color: '#f59e0b' },
          { label: 'Medium Findings', value: '14', color: '#3b82f6' },
          { label: 'Low Findings', value: '22', color: '#6b7280' },
        ],
        type: 'stats',
      },
    ],
  },
}

const roleOrder = ['admin', 'manager', 'auditor']

export default function TourScreen() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)
  const [slideIndex, setSlideIndex] = useState(0)

  const currentTour = selectedRole ? tours[selectedRole] : null

  const nextSlide = () => {
    const total = currentTour.slides.length
    if (slideIndex < total - 1) {
      setSlideIndex(slideIndex + 1)
    } else {
      navigate('/login')
    }
  }

  const prevSlide = () => {
    if (slideIndex > 0) setSlideIndex(slideIndex - 1)
    else setSelectedRole(null)
  }

  if (!selectedRole) {
    return (
      <div className="flex flex-col h-full" style={{ background: 'linear-gradient(160deg,#0f0f1a,#1a1225,#0d1117)' }}>
        <div className="flex-shrink-0 px-5 pt-12 pb-4 flex items-center gap-3">
          <button onClick={() => navigate('/welcome')}
            className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg">‹</button>
          <div>
            <p className="text-white font-black text-base">Platform Tour</p>
            <p className="text-gray-400 text-[10px]">Select your role to begin</p>
          </div>
        </div>

        <div className="flex-shrink-0 px-5 py-2">
          <div className="bg-white/5 border border-white/8 rounded-2xl p-4">
            <p className="text-xs font-bold text-white mb-1">FireShield AI <span className="text-yellow-400">by EY</span></p>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              Choose your role below to see a guided tour of the features designed for you.
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 flex flex-col gap-3">
          {roleOrder.map(r => {
            const t = tours[r]
            return (
              <button key={r} onClick={() => { setSelectedRole(r); setSlideIndex(0) }}
                className="w-full text-left rounded-2xl border border-white/8 p-4 active:scale-98 transition-transform"
                style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: t.lightColor, border: `1px solid ${t.color}30` }}>
                    {t.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{t.role}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">
                      {t.slides.map(s => s.title).join(' · ')}
                    </p>
                  </div>
                  <span className="text-gray-500 text-lg flex-shrink-0">›</span>
                </div>
                <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-white/5">
                  {t.slides.map((s, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[9px] text-gray-500">
                      {i > 0 && <span className="text-gray-700">·</span>}
                      <span>{s.icon}</span>
                      <span>{s.title}</span>
                    </div>
                  ))}
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex-shrink-0 px-5 pb-8">
          <button onClick={() => navigate('/login')}
            className="w-full h-12 bg-yellow-400 text-gray-900 font-black rounded-2xl text-sm active:scale-95 transition-transform">
            Skip Tour — Get Started
          </button>
        </div>
      </div>
    )
  }

  const tour = currentTour
  const slide = tour.slides[slideIndex]
  const isLast = slideIndex === tour.slides.length - 1

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: 'linear-gradient(160deg,#0f0f1a,#1a1225,#0d1117)' }}>
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-12 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={prevSlide} className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg">‹</button>
          <div>
            <p className="text-white font-black text-sm">{tour.role} Tour</p>
            <p className="text-gray-400 text-[10px]">{slideIndex + 1} of {tour.slides.length}</p>
          </div>
        </div>
        <button onClick={() => navigate('/login')} className="text-[10px] text-gray-500 font-medium bg-white/5 px-3 py-1.5 rounded-full">
          Skip
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex-shrink-0 flex items-center justify-center gap-2 pb-2">
        {tour.slides.map((_, i) => (
          <div key={i} className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === slideIndex ? 24 : 6,
              backgroundColor: i === slideIndex ? tour.color : 'rgba(255,255,255,0.15)'
            }} />
        ))}
      </div>

      {/* Slide content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4 flex flex-col gap-4">
        {/* Icon + title */}
        <div className="bg-white/5 border border-white/8 rounded-3xl p-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
            style={{ backgroundColor: tour.lightColor, border: `1px solid ${tour.color}30` }}>
            {slide.icon}
          </div>
          <h2 className="text-xl font-black text-white leading-tight mb-3">{slide.title}</h2>
          <p className="text-[12px] text-gray-400 leading-relaxed">{slide.body}</p>
        </div>

        {/* Visual cards */}
        {(!slide.type || slide.type === 'cards') && (
          <div className="flex flex-col gap-2">
            {slide.visual.map((v, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/4 border border-white/6 rounded-2xl px-4 py-3">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: v.dot }} />
                <div>
                  <p className="text-xs font-bold text-white">{v.label}</p>
                  <p className="text-[10px] text-gray-500">{v.sub}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {slide.type === 'stats' && (
          <div className="grid grid-cols-2 gap-2">
            {slide.visual.map((v, i) => (
              <div key={i} className="bg-white/4 border border-white/6 rounded-2xl p-4 text-center">
                <p className="text-2xl font-black" style={{ color: v.color }}>{v.value}</p>
                <p className="text-[10px] text-gray-400 mt-1 leading-tight">{v.label}</p>
              </div>
            ))}
          </div>
        )}

        {slide.type === 'list' && (
          <div className="flex flex-col gap-2">
            {slide.visual.map((v, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/4 border border-white/6 rounded-2xl px-4 py-3">
                <div className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-black text-white flex-shrink-0"
                  style={{ backgroundColor: tour.color }}>
                  {i + 1}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{v.label}</p>
                  {v.sub && <p className="text-[10px] text-gray-500">{v.sub}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 px-5 pb-8 pt-3 flex gap-3">
        <button onClick={nextSlide}
          className="flex-1 h-13 font-black rounded-2xl text-sm active:scale-95 transition-transform py-3.5"
          style={{ backgroundColor: tour.color, color: '#fff' }}>
          {isLast ? 'Get Started →' : `Next: ${tour.slides[slideIndex + 1].title} →`}
        </button>
      </div>
    </div>
  )
}
