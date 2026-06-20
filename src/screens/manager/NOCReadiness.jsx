import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculateNOCReadiness, scoreBands, getScoreBand } from '../../data/referenceData'
import { GaugeChart } from '../../components/Charts'

const facilityDocs = [
  { id:'D1', name:'Fire NOC', required:true, status:'VALID', expiry:'2025-03-15', daysLeft: -92 },
  { id:'D2', name:'Occupancy Certificate', required:true, status:'VALID', expiry:'2030-01-01', daysLeft: 1450 },
  { id:'D3', name:'Approved Fire Plan', required:true, status:'VALID', expiry:'2026-06-30', daysLeft: 16 },
  { id:'D4', name:'Electrical Safety Certificate', required:true, status:'EXPIRED', expiry:'2023-12-31', daysLeft: -530 },
  { id:'D5', name:'Emergency Response Plan', required:true, status:'VALID', expiry:'2025-12-31', daysLeft: -165 },
  { id:'D6', name:'Fire Drill Record', required:true, status:'VALID', expiry:null, daysLeft: null },
  { id:'D7', name:'AMC Certificate — Fire Detection', required:false, status:'VALID', expiry:'2024-09-30', daysLeft: -257 },
  { id:'D8', name:'AMC Certificate — Hydrant / Sprinkler', required:false, status:'MISSING', expiry:null, daysLeft: null },
]

const openCAPAs = [
  { id:'CA001', severity:'CRITICAL', finding:'Exit door at Ground Floor Lobby is locked during business hours', dueDate:'2024-02-10', status:'IN_PROGRESS' },
  { id:'CA002', severity:'HIGH', finding:'3 smoke detectors non-functional in B2 parking', dueDate:'2024-02-18', status:'OPEN' },
  { id:'CA003', severity:'HIGH', finding:'Diesel fire pump auto-start test not completed for last 3 months', dueDate:'2024-02-28', status:'ACKNOWLEDGED' },
  { id:'CA004', severity:'MEDIUM', finding:'Exit signage on F2 food court is damaged and not illuminated', dueDate:'2024-03-05', status:'OPEN' },
]

const amcContracts = [
  { system:'Fire Detection & Alarm', vendor:'Securitas India Pvt Ltd', valid:true, expiry:'2024-12-31' },
  { system:'Fire Fighting (Hydrant)', vendor:'Globe Fire Sprinklers', valid:false, expiry:'2023-09-30' },
  { system:'Sprinkler System', vendor:'Globe Fire Sprinklers', valid:false, expiry:'2023-09-30' },
  { system:'Emergency Lighting', vendor:'Havells India Ltd', valid:true, expiry:'2024-08-31' },
  { system:'Fire Extinguishers', vendor:'Agni Fire Services', valid:true, expiry:'2024-11-30' },
]

const auditScore = 74
const docValid = facilityDocs.filter(d => d.required && d.status === 'VALID').length
const docTotal = facilityDocs.filter(d => d.required).length
const docCompleteness = Math.round((docValid / docTotal) * 100)
const criticalCAPAs = openCAPAs.filter(c => c.severity === 'CRITICAL').length
const amcAllCurrent = amcContracts.every(a => a.valid)

const noc = calculateNOCReadiness({
  complianceScore: auditScore,
  docCompleteness,
  openCriticalCAPAs: criticalCAPAs,
  allAMCsCurrent: amcAllCurrent,
})

const components = [
  { label:'Last Audit Score', weight:40, raw: auditScore, contribution: Math.round((auditScore / 100) * 40), color:'#2563eb' },
  { label:'Document Completeness', weight:20, raw: docCompleteness, contribution: Math.round((docCompleteness / 100) * 20), color:'#7c3aed' },
  { label:'Open Critical CAPAs', weight:25, raw: criticalCAPAs === 0 ? 100 : Math.max(0, 100 - criticalCAPAs * 32), contribution: criticalCAPAs === 0 ? 25 : Math.max(0, 25 - criticalCAPAs * 8), color: criticalCAPAs === 0 ? '#16a34a' : '#dc2626' },
  { label:'AMC Validity', weight:15, raw: amcAllCurrent ? 100 : 33, contribution: amcAllCurrent ? 15 : 5, color: amcAllCurrent ? '#16a34a' : '#f59e0b' },
]

const TABS = ['Overview', 'Documents', 'CAPAs', 'AMC']

export default function NOCReadiness() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('Overview')
  const band = getScoreBand(noc.score)

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white px-4 pt-10 pb-5">
        <button onClick={() => navigate(-1)} className="text-blue-300 text-sm mb-3 flex items-center gap-1">← Back</button>
        <div className="text-xs text-blue-300 font-medium uppercase tracking-widest mb-1">Phoenix Mall, Bengaluru</div>
        <div className="text-xl font-bold">NOC Readiness Report</div>
        <div className="text-xs text-blue-300 mt-0.5">As of June 2026 — Auto-calculated</div>
      </div>

      {/* Score hero */}
      <div className="bg-white border-b border-gray-200 px-4 py-5">
        <div className="flex items-center gap-6">
          <div className="relative">
            <GaugeChart value={noc.score} size={100} />
          </div>
          <div className="flex-1">
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold border ${noc.color} mb-2`}>
              {noc.status}
            </div>
            <div className="text-3xl font-bold text-gray-900">{noc.score}<span className="text-base font-normal text-gray-400"> / 100</span></div>
            <div className="text-xs text-gray-500 mt-1">NOC Readiness Index</div>
          </div>
        </div>

        {/* Component bars */}
        <div className="mt-4 space-y-2">
          {components.map(c => (
            <div key={c.label} className="flex items-center gap-3">
              <div className="text-xs text-gray-600 w-36 flex-shrink-0">{c.label}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                <div className="h-1.5 rounded-full transition-all" style={{ width: `${c.raw}%`, backgroundColor: c.color }} />
              </div>
              <div className="text-xs font-bold text-gray-700 w-12 text-right">{c.contribution}/{c.weight}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-4">
        <div className="flex gap-1 py-2 overflow-x-auto">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                ${tab === t ? 'bg-blue-700 text-white' : 'text-gray-600 bg-gray-100'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

        {/* OVERVIEW TAB */}
        {tab === 'Overview' && (
          <>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">What Needs Improvement</div>
              {criticalCAPAs > 0 && (
                <Alert color="red" icon="🔴" title={`${criticalCAPAs} Critical Open CAPA${criticalCAPAs > 1 ? 's' : ''}`}
                  body="Critical findings must be closed before NOC submission. Contributes most to score deduction." />
              )}
              {!amcAllCurrent && (
                <Alert color="amber" icon="🟡" title="AMC Contracts Expired"
                  body="Fire Fighting System AMC has expired. Renew before NOC application." />
              )}
              {docCompleteness < 100 && (
                <Alert color="blue" icon="🔵" title={`${docTotal - docValid} Required Document${docTotal - docValid > 1 ? 's' : ''} Missing/Expired`}
                  body="Electrical Safety Certificate and other documents need renewal or upload." />
              )}
              {auditScore < 85 && (
                <Alert color="gray" icon="⚪" title={`Audit Score ${auditScore}% — Target 85%`}
                  body="Complete open audit findings and close CAPAs to improve compliance score." />
              )}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Score Bands Reference</div>
              <div className="space-y-1.5">
                {scoreBands.map(b => (
                  <div key={b.label} className={`flex items-center justify-between px-3 py-2 rounded-lg border ${noc.score >= b.min && noc.score <= b.max ? 'border-blue-400 bg-blue-50' : 'border-gray-100 bg-gray-50'}`}>
                    <span className="text-xs font-semibold text-gray-800">{b.label} <span className="font-normal text-gray-500">({b.min}–{b.max})</span></span>
                    <span className="text-xs text-gray-500">{b.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full bg-blue-700 text-white font-semibold py-3 rounded-xl">
              Generate NOC Readiness Report (PDF)
            </button>
          </>
        )}

        {/* DOCUMENTS TAB */}
        {tab === 'Documents' && (
          <>
            <div className={`flex items-center justify-between bg-white rounded-xl border p-4 ${docCompleteness < 100 ? 'border-red-200' : 'border-green-200'}`}>
              <div>
                <div className="text-xs text-gray-500">Required Documents</div>
                <div className="text-xl font-bold text-gray-900">{docValid} / {docTotal} complete</div>
              </div>
              <div className={`text-2xl font-bold ${docCompleteness === 100 ? 'text-green-600' : 'text-red-600'}`}>{docCompleteness}%</div>
            </div>
            {facilityDocs.map(doc => (
              <DocCard key={doc.id} doc={doc} />
            ))}
          </>
        )}

        {/* CAPAs TAB */}
        {tab === 'CAPAs' && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {['CRITICAL','HIGH','MEDIUM'].map(sev => {
                const count = openCAPAs.filter(c => c.severity === sev).length
                return (
                  <div key={sev} className={`bg-white rounded-xl border p-3 text-center ${sev === 'CRITICAL' ? 'border-red-300' : sev === 'HIGH' ? 'border-orange-300' : 'border-amber-300'}`}>
                    <div className={`text-2xl font-bold ${sev === 'CRITICAL' ? 'text-red-600' : sev === 'HIGH' ? 'text-orange-600' : 'text-amber-600'}`}>{count}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{sev}</div>
                  </div>
                )
              })}
            </div>
            {openCAPAs.map(ca => (
              <CAPACard key={ca.id} ca={ca} />
            ))}
          </>
        )}

        {/* AMC TAB */}
        {tab === 'AMC' && (
          <>
            <div className={`bg-white rounded-xl border p-4 flex items-center justify-between ${amcAllCurrent ? 'border-green-200' : 'border-amber-200'}`}>
              <div>
                <div className="text-xs text-gray-500">AMC Status</div>
                <div className="text-base font-bold text-gray-900">{amcContracts.filter(a => a.valid).length} of {amcContracts.length} contracts current</div>
              </div>
              <div className={`text-2xl font-bold ${amcAllCurrent ? 'text-green-600' : 'text-amber-600'}`}>
                {amcAllCurrent ? '✓' : '⚠'}
              </div>
            </div>
            {amcContracts.map((amc, i) => (
              <div key={i} className={`bg-white rounded-xl border p-4 ${amc.valid ? 'border-gray-200' : 'border-red-200 bg-red-50'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{amc.system}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{amc.vendor}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${amc.valid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {amc.valid ? 'VALID' : 'EXPIRED'}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-2">Valid until: <span className={`font-medium ${amc.valid ? 'text-gray-700' : 'text-red-700'}`}>{amc.expiry}</span></div>
                {!amc.valid && (
                  <button className="mt-2 w-full text-xs bg-red-700 text-white py-1.5 rounded-lg font-semibold">
                    Upload Renewed AMC Certificate
                  </button>
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

function Alert({ color, icon, title, body }) {
  const colors = {
    red: 'bg-red-50 border-red-200 text-red-800',
    amber: 'bg-amber-50 border-amber-200 text-amber-800',
    blue: 'bg-blue-50 border-blue-200 text-blue-800',
    gray: 'bg-gray-50 border-gray-200 text-gray-700',
  }
  return (
    <div className={`rounded-lg border p-3 mb-2 ${colors[color]}`}>
      <div className="text-xs font-bold flex items-center gap-1.5">{icon} {title}</div>
      <div className="text-xs mt-0.5 opacity-80">{body}</div>
    </div>
  )
}

function DocCard({ doc }) {
  const statusColors = { VALID:'bg-green-100 text-green-700', EXPIRED:'bg-red-100 text-red-700', MISSING:'bg-gray-100 text-gray-600' }
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            {doc.name}
            {doc.required && <span className="text-xs text-red-500">*</span>}
          </div>
          {doc.expiry && <div className="text-xs text-gray-500 mt-0.5">Expires: {doc.expiry}</div>}
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[doc.status] || statusColors.MISSING}`}>
          {doc.status}
        </span>
      </div>
      {(doc.status === 'EXPIRED' || doc.status === 'MISSING') && (
        <button className="mt-2 w-full text-xs bg-gray-900 text-yellow-400 py-1.5 rounded-lg font-semibold">
          Upload / Renew
        </button>
      )}
    </div>
  )
}

function CAPACard({ ca }) {
  const sevColors = { CRITICAL:'bg-red-100 text-red-700 border-red-300', HIGH:'bg-orange-100 text-orange-700 border-orange-300', MEDIUM:'bg-amber-100 text-amber-700 border-amber-300' }
  const stColors = { OPEN:'bg-gray-100 text-gray-600', IN_PROGRESS:'bg-blue-100 text-blue-700', ACKNOWLEDGED:'bg-purple-100 text-purple-700' }
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${sevColors[ca.severity]}`}>{ca.severity}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stColors[ca.status]}`}>{ca.status.replace('_',' ')}</span>
      </div>
      <div className="text-sm text-gray-800">{ca.finding}</div>
      <div className="text-xs text-gray-500 mt-1.5">Due: {ca.dueDate}</div>
    </div>
  )
}
