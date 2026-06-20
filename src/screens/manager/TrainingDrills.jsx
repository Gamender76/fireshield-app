import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const drillLog = [
  {
    id:'DR-001', date:'2024-01-15', time:'10:30 AM', type:'Full Evacuation Drill',
    location:'Phoenix Mall — All Floors', evacuationTime:'4m 22s', assembly:'Assembly Point A — South Parking',
    attendance:{ invited:312, present:287, pct:92 }, announcer:'FM Radio — PA System',
    issues:['Staircase S3 door was obstructed on F2 during drill', 'Assembly point A was partially blocked by delivery vehicles'],
    conductedBy:'Rajesh Kumar', witnessedBy:'External Auditor — Suresh Pillai',
    status:'COMPLETED',
  },
  {
    id:'DR-002', date:'2023-07-10', time:'3:00 PM', type:'Partial Evacuation — Floors F1–F3',
    location:'Phoenix Mall — Upper Floors', evacuationTime:'2m 58s', assembly:'Assembly Point B — North Exit',
    attendance:{ invited:185, present:179, pct:97 }, announcer:'Fire Warden PA',
    issues:['None identified'],
    conductedBy:'Rajesh Kumar', witnessedBy:'In-House Safety Officer',
    status:'COMPLETED',
  },
]

const trainingRecords = [
  { id:'TR-001', date:'2024-01-20', topic:'Fire Extinguisher Operation', trainer:'Agni Fire Services', trainees:45, dept:'Retail Operations', certIssued:true, validity:'2025-01-20' },
  { id:'TR-002', date:'2024-01-22', topic:'Fire Warden Certification — Level 1', trainer:'SafetyFirst Institute', trainees:28, dept:'All Departments — Wardens', certIssued:true, validity:'2025-01-22' },
  { id:'TR-003', date:'2023-10-05', topic:'Emergency Response Plan Briefing', trainer:'In-House (Rajesh Kumar)', trainees:312, dept:'All Staff', certIssued:false, validity:null },
  { id:'TR-004', date:'2023-07-15', topic:'Kitchen Fire Safety — Wet Chemical Suppression', trainer:'Agni Fire Services', trainees:22, dept:'Food Court Vendors', certIssued:true, validity:'2024-07-15' },
]

const wardens = [
  { name:'Anita Sharma', floor:'GF Atrium', dept:'Retail Ops', trained:true, certExpiry:'2025-01-22', phone:'9880123456' },
  { name:'Mohammed Irfan', floor:'F1 Retail', dept:'Retail Ops', trained:true, certExpiry:'2025-01-22', phone:'9880234567' },
  { name:'Preethi Rao', floor:'F2 Food Court', dept:'F&B Ops', trained:true, certExpiry:'2025-01-22', phone:'9880345678' },
  { name:'Sunil Verma', floor:'F3 Cinema', dept:'Entertainment', trained:false, certExpiry:null, phone:'9880456789' },
  { name:'Kavitha Nair', floor:'B1 Parking', dept:'Parking Ops', trained:true, certExpiry:'2024-07-15', phone:'9880567890' },
  { name:'Ramesh Gupta', floor:'B2 Parking', dept:'Parking Ops', trained:false, certExpiry:null, phone:'9880678901' },
]

const TABS = ['Drills', 'Training', 'Wardens', 'Schedule']

const scheduledDrills = [
  { date:'2024-07-15', type:'Full Evacuation Drill', scope:'All floors', mandatory:true, dueIn:'5 months' },
  { date:'2024-04-01', type:'Fire Pump Test Drill', scope:'Plant room + pump house', mandatory:true, dueIn:'7 weeks' },
  { date:'2024-03-15', type:'Tabletop Exercise', scope:'Fire wardens only', mandatory:false, dueIn:'5 weeks' },
]

export default function TrainingDrills() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('Drills')
  const [expanded, setExpanded] = useState(null)

  const trainedWardens = wardens.filter(w => w.trained).length
  const overdueWardens = wardens.filter(w => !w.trained).length

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-gradient-to-r from-green-800 to-green-600 text-white px-4 pt-10 pb-5">
        <button onClick={() => navigate(-1)} className="text-green-300 text-sm mb-3 flex items-center gap-1">← Back</button>
        <div className="text-xl font-bold">Training & Fire Drills</div>
        <div className="text-xs text-green-300 mt-0.5">Phoenix Mall, Bengaluru</div>
      </div>

      {/* Summary KPIs */}
      <div className="bg-green-700 px-4 pb-4 grid grid-cols-4 gap-2">
        {[
          { label:'Drills (12M)', value:drillLog.length, color:'text-white' },
          { label:'NBC Min', value:'2', color:'text-green-300' },
          { label:'Trained', value:`${trainedWardens}/${wardens.length}`, color: trainedWardens === wardens.length ? 'text-green-200' : 'text-yellow-300' },
          { label:'Overdue', value:overdueWardens, color: overdueWardens > 0 ? 'text-red-300' : 'text-green-200' },
        ].map(k => (
          <div key={k.label} className="bg-green-600 rounded-xl p-2.5 text-center">
            <div className={`text-lg font-bold ${k.color}`}>{k.value}</div>
            <div className="text-xs text-green-200">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-4">
        <div className="flex gap-1 py-2 overflow-x-auto">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                ${tab === t ? 'bg-green-700 text-white' : 'text-gray-600 bg-gray-100'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

        {tab === 'Drills' && (
          <>
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-gray-700">Drill Log (Last 12 months)</div>
              <button className="text-xs bg-gray-900 text-yellow-400 px-3 py-1.5 rounded-full font-semibold">+ Record Drill</button>
            </div>

            {drillLog.length < 2 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                <strong>NBC Requirement:</strong> Minimum 2 fire drills per year. You have conducted {drillLog.length} drill{drillLog.length !== 1 ? 's' : ''} in the last 12 months.
              </div>
            )}

            {drillLog.map((drill, i) => (
              <div key={drill.id} className="bg-white rounded-xl border border-gray-200">
                <button className="w-full text-left p-4" onClick={() => setExpanded(expanded === i ? null : i)}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-bold text-gray-900">{drill.type}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{drill.date} · {drill.time}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">✓ DONE</span>
                      <span className="text-gray-400 text-xs">▼</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-2">
                    <div>
                      <div className="text-xs text-gray-400">Evacuation Time</div>
                      <div className="text-sm font-bold text-green-700">{drill.evacuationTime}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Attendance</div>
                      <div className="text-sm font-bold text-gray-900">{drill.attendance.pct}%</div>
                    </div>
                  </div>
                </button>
                {expanded === i && (
                  <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 rounded-b-xl space-y-2">
                    <D label="Location" value={drill.location} />
                    <D label="Assembly Point" value={drill.assembly} />
                    <D label="Attendance" value={`${drill.attendance.present} / ${drill.attendance.invited} persons`} />
                    <D label="Conducted By" value={drill.conductedBy} />
                    <D label="Witnessed By" value={drill.witnessedBy} />
                    {drill.issues.length > 0 && (
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Observations / Issues</div>
                        {drill.issues.map((issue, j) => (
                          <div key={j} className="text-xs text-amber-700 bg-amber-50 rounded-lg px-2 py-1 mb-1">• {issue}</div>
                        ))}
                      </div>
                    )}
                    <button className="w-full text-xs bg-gray-900 text-yellow-400 py-1.5 rounded-lg font-semibold mt-2">
                      View Full Drill Report (PDF)
                    </button>
                  </div>
                )}
              </div>
            ))}
          </>
        )}

        {tab === 'Training' && (
          <>
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-gray-700">Training Records</div>
              <button className="text-xs bg-gray-900 text-yellow-400 px-3 py-1.5 rounded-full font-semibold">+ Add</button>
            </div>
            {trainingRecords.map((tr, i) => (
              <div key={tr.id} className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-start justify-between mb-1">
                  <div className="text-sm font-semibold text-gray-900 flex-1">{tr.topic}</div>
                  {tr.certIssued && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full ml-2">Cert</span>}
                </div>
                <div className="text-xs text-gray-500">{tr.dept}</div>
                <div className="flex gap-4 mt-2">
                  <div>
                    <div className="text-xs text-gray-400">Date</div>
                    <div className="text-xs font-medium text-gray-700">{tr.date}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Trainer</div>
                    <div className="text-xs font-medium text-gray-700">{tr.trainer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Trainees</div>
                    <div className="text-xs font-bold text-gray-900">{tr.trainees}</div>
                  </div>
                </div>
                {tr.validity && (
                  <div className={`text-xs mt-2 px-2 py-1 rounded-lg ${new Date(tr.validity) < new Date() ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    Certificate valid until: {tr.validity}
                    {new Date(tr.validity) < new Date() && ' — EXPIRED'}
                  </div>
                )}
              </div>
            ))}
          </>
        )}

        {tab === 'Wardens' && (
          <>
            {overdueWardens > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-800">
                <strong>{overdueWardens} warden{overdueWardens > 1 ? 's' : ''}</strong> have not completed fire warden training. NBC Part 4 Cl. 10.4 requires all appointed wardens to be trained.
              </div>
            )}
            {wardens.map((w, i) => (
              <div key={i} className={`bg-white rounded-xl border p-4 ${!w.trained ? 'border-red-200' : 'border-gray-200'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{w.name}</div>
                    <div className="text-xs text-gray-500">{w.floor} · {w.dept}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{w.phone}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${w.trained ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {w.trained ? 'TRAINED' : 'NOT TRAINED'}
                  </span>
                </div>
                {w.certExpiry && (
                  <div className={`text-xs mt-2 ${new Date(w.certExpiry) < new Date() ? 'text-amber-700' : 'text-gray-500'}`}>
                    Cert valid until: {w.certExpiry}{new Date(w.certExpiry) < new Date() ? ' ⚠️ Renewal due' : ''}
                  </div>
                )}
                {!w.trained && (
                  <button className="mt-2 w-full text-xs bg-red-700 text-white py-1.5 rounded-lg font-semibold">
                    Schedule Training
                  </button>
                )}
              </div>
            ))}
          </>
        )}

        {tab === 'Schedule' && (
          <>
            <div className="text-xs text-gray-500 mb-1">Upcoming mandatory drills and training sessions</div>
            {scheduledDrills.map((s, i) => (
              <div key={i} className={`bg-white rounded-xl border p-4 ${s.mandatory ? 'border-gray-200' : 'border-dashed border-gray-300'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{s.type}</div>
                    <div className="text-xs text-gray-500">{s.scope}</div>
                  </div>
                  {s.mandatory && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Mandatory</span>}
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div>
                    <div className="text-xs text-gray-400">Date</div>
                    <div className="text-xs font-bold text-gray-900">{s.date}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Due In</div>
                    <div className="text-xs font-bold text-amber-700">{s.dueIn}</div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

function D({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="text-xs text-gray-400 flex-shrink-0">{label}</span>
      <span className="text-xs text-gray-800 text-right font-medium">{value}</span>
    </div>
  )
}
