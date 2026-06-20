import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ASSET_TYPES = [
  { key:'ext', label:'Extinguishers', icon:'🧯', color:'bg-red-50 border-red-200 text-red-700' },
  { key:'det', label:'Detectors', icon:'🔔', color:'bg-amber-50 border-amber-200 text-amber-700' },
  { key:'hyd', label:'Hydrant Points', icon:'💧', color:'bg-blue-50 border-blue-200 text-blue-700' },
  { key:'pmp', label:'Fire Pumps', icon:'⚙️', color:'bg-gray-50 border-gray-200 text-gray-700' },
  { key:'spr', label:'Sprinkler Heads', icon:'🌊', color:'bg-cyan-50 border-cyan-200 text-cyan-700' },
  { key:'lit', label:'Emergency Lights', icon:'💡', color:'bg-yellow-50 border-yellow-200 text-yellow-700' },
  { key:'dor', label:'Fire Doors', icon:'🚪', color:'bg-green-50 border-green-200 text-green-700' },
  { key:'mcp', label:'Manual Call Points', icon:'🔴', color:'bg-rose-50 border-rose-200 text-rose-700' },
]

const FLOORS = ['B2 Parking (Sub-Basement)', 'B1 Parking', 'GF Atrium', 'F1 Retail', 'F2 Food Court', 'F3 Cinema']

const mockInventory = {
  'GF Atrium': {
    ext: [
      { id:'EXT-GF-001', type:'ABC Powder 6kg', location:'Near Main Entrance', status:'OK', lastService:'2024-01-10', nextService:'2025-01-10', serialNo:'FE-2023-881' },
      { id:'EXT-GF-002', type:'CO₂ 4.5kg', location:'Electrical Panel Room', status:'OK', lastService:'2024-01-10', nextService:'2025-01-10', serialNo:'FE-2023-882' },
      { id:'EXT-GF-003', type:'ABC Powder 6kg', location:'East Wing Corridor', status:'DUE', lastService:'2022-11-05', nextService:'2023-11-05', serialNo:'FE-2021-203' },
    ],
    det: [
      { id:'DET-GF-001', type:'Photoelectric Smoke', location:'Atrium Ceiling Level 1', status:'OK', lastTest:'2024-02-01', serialNo:'SD-2022-441' },
      { id:'DET-GF-002', type:'Photoelectric Smoke', location:'Atrium Ceiling Level 2', status:'FAULT', lastTest:'2024-01-15', serialNo:'SD-2022-442' },
      { id:'DET-GF-003', type:'Heat Detector', location:'Electrical Riser', status:'OK', lastTest:'2024-02-01', serialNo:'HD-2022-101' },
    ],
    hyd: [
      { id:'HYD-GF-001', type:'Landing Valve 65mm', location:'Staircase S1 GF Level', status:'OK', lastTest:'2024-01-20', pressure:'5.2 kg/cm²' },
      { id:'HYD-GF-002', type:'Landing Valve 65mm', location:'Staircase S2 GF Level', status:'OK', lastTest:'2024-01-20', pressure:'5.0 kg/cm²' },
    ],
    pmp: [],
    spr: [
      { id:'SPR-GF-001', type:'Pendent 68°C Standard', location:'Atrium Zone 1', status:'OK', qty:24 },
    ],
    lit: [
      { id:'LIT-GF-001', type:'Self-Contained LED', location:'Main Exit', status:'OK', battery:'Tested 2024-01-15' },
      { id:'LIT-GF-002', type:'Self-Contained LED', location:'Staircase S1', status:'LOW_BATTERY', battery:'Tested 2024-01-15' },
    ],
    dor: [
      { id:'DOR-GF-001', type:'60-min Fire Door', location:'Service Corridor A', status:'OK', selfClosing:true },
      { id:'DOR-GF-002', type:'60-min Fire Door', location:'Service Corridor B', status:'PROPPED_OPEN', selfClosing:false },
    ],
    mcp: [
      { id:'MCP-GF-001', type:'Break Glass MCP', location:'Near Main Entrance', status:'OK' },
      { id:'MCP-GF-002', type:'Break Glass MCP', location:'Staircase S1', status:'OK' },
    ],
  },
}

const statusColors = {
  OK: 'bg-green-100 text-green-700',
  FAULT: 'bg-red-100 text-red-700',
  DUE: 'bg-amber-100 text-amber-700',
  MISSING: 'bg-gray-100 text-gray-500',
  LOW_BATTERY: 'bg-amber-100 text-amber-700',
  PROPPED_OPEN: 'bg-red-100 text-red-700',
}

export default function EquipmentInventory() {
  const navigate = useNavigate()
  const [floor, setFloor] = useState('GF Atrium')
  const [assetType, setAssetType] = useState('ext')
  const [expanded, setExpanded] = useState(null)

  const floorData = mockInventory[floor] || {}
  const items = floorData[assetType] || []
  const def = ASSET_TYPES.find(a => a.key === assetType)

  // Counts across all asset types for this floor
  const summary = ASSET_TYPES.map(at => {
    const list = floorData[at.key] || []
    const faults = list.filter(i => i.status !== 'OK').length
    return { ...at, count: list.length, faults }
  })

  const totalFaults = Object.values(floorData).flat().filter(i => i.status !== 'OK').length

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-4 pt-10 pb-4">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-sm mb-3 flex items-center gap-1">← Back</button>
        <div className="text-xl font-bold">Equipment Inventory</div>
        <div className="text-xs text-gray-400 mt-0.5">Phoenix Mall, Bengaluru — Fire Asset Register</div>
      </div>

      {/* Floor selector */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="text-xs text-gray-500 mb-1.5 font-medium">Select Floor</div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FLOORS.map(f => (
            <button key={f} onClick={() => { setFloor(f); setExpanded(null) }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border
                ${floor === f ? 'bg-gray-900 text-white border-gray-700' : 'bg-white text-gray-600 border-gray-300'}`}>
              {f.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Floor summary grid */}
      {totalFaults > 0 && (
        <div className="mx-4 mt-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <div className="text-sm font-bold text-red-800">{totalFaults} Asset Issue{totalFaults > 1 ? 's' : ''} on {floor.split(' ')[0]}</div>
            <div className="text-xs text-red-600">Requires immediate attention before next audit</div>
          </div>
        </div>
      )}

      {/* Asset type grid */}
      <div className="px-4 mt-3 grid grid-cols-4 gap-2">
        {summary.map(at => (
          <button key={at.key} onClick={() => { setAssetType(at.key); setExpanded(null) }}
            className={`rounded-xl border p-2 text-center transition-all ${assetType === at.key ? 'bg-gray-900 text-white border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className="text-lg">{at.icon}</div>
            <div className={`text-xs font-bold mt-0.5 ${assetType === at.key ? 'text-white' : 'text-gray-700'}`}>{at.count}</div>
            {at.faults > 0 && (
              <div className={`text-xs rounded-full mx-auto mt-0.5 w-5 h-5 flex items-center justify-center font-bold ${assetType === at.key ? 'bg-red-500 text-white' : 'bg-red-100 text-red-600'}`}>{at.faults}</div>
            )}
            <div className={`text-[10px] mt-0.5 leading-tight ${assetType === at.key ? 'text-gray-300' : 'text-gray-500'}`}>{at.label}</div>
          </button>
        ))}
      </div>

      {/* Asset list */}
      <div className="flex-1 overflow-y-auto px-4 mt-3 pb-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-700">{def?.label} — {floor.split('(')[0].trim()}</div>
          <button className="text-xs bg-gray-900 text-yellow-400 px-3 py-1.5 rounded-full font-semibold">+ Add</button>
        </div>

        {items.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <div className="text-2xl mb-2">{def?.icon}</div>
            <div className="text-sm text-gray-500">No {def?.label} recorded for this floor</div>
            <button className="mt-3 text-xs bg-gray-900 text-yellow-400 px-4 py-2 rounded-full font-semibold">Add First Asset</button>
          </div>
        )}

        {items.map((item, idx) => (
          <div key={item.id} className="bg-white rounded-xl border border-gray-200">
            <button className="w-full text-left p-4" onClick={() => setExpanded(expanded === idx ? null : idx)}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900">{item.type}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.location}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColors[item.status] || 'bg-gray-100 text-gray-600'}`}>
                    {item.status?.replace('_',' ')}
                  </span>
                  <span className={`text-gray-400 text-xs transition-transform ${expanded === idx ? 'rotate-180' : ''}`}>▼</span>
                </div>
              </div>
            </button>

            {expanded === idx && (
              <div className="border-t border-gray-100 px-4 py-3 space-y-2 bg-gray-50 rounded-b-xl">
                {item.serialNo && <Detail label="Serial No." value={item.serialNo} />}
                {item.lastService && <Detail label="Last Service" value={item.lastService} />}
                {item.nextService && <Detail label="Next Service" value={item.nextService} valueClass={new Date(item.nextService) < new Date() ? 'text-red-600 font-semibold' : 'text-gray-700'} />}
                {item.lastTest && <Detail label="Last Test" value={item.lastTest} />}
                {item.pressure && <Detail label="System Pressure" value={item.pressure} />}
                {item.qty && <Detail label="Count" value={`${item.qty} heads`} />}
                {item.battery && <Detail label="Battery" value={item.battery} />}
                {item.selfClosing !== undefined && <Detail label="Self-Closing" value={item.selfClosing ? 'Yes ✓' : 'NO — FAULT ✗'} valueClass={!item.selfClosing ? 'text-red-600 font-semibold' : 'text-green-700'} />}
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 text-xs border border-gray-300 text-gray-700 py-1.5 rounded-lg font-medium">Edit</button>
                  {item.status !== 'OK' && (
                    <button className="flex-1 text-xs bg-red-700 text-white py-1.5 rounded-lg font-medium">Raise Finding</button>
                  )}
                  <button className="flex-1 text-xs bg-gray-900 text-yellow-400 py-1.5 rounded-lg font-medium">Log Test</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Detail({ label, value, valueClass }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-500">{label}</span>
      <span className={`text-xs font-medium ${valueClass || 'text-gray-700'}`}>{value}</span>
    </div>
  )
}
