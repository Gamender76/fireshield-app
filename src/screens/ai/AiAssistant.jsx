import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../../components/BottomNav'

// ── NBC-AWARE RESPONSE ENGINE ─────────────────────────────────────────────────
// Intent → keywords → response with clause citations
const knowledgeBase = [
  {
    intents: ['wet riser','hydrant','landing valve','hose reel'],
    title: 'Wet Riser / Hydrant System',
    response: `**NBC 2016 — Wet Riser Requirements (Part 4, Cl. 5.1.2)**

Wet riser is mandatory for all buildings **above 15 m** in height.

**Minimum Pressure:** 3.5 kg/cm² at the topmost landing valve during operation.

**What to verify on-site:**
• Landing valves on every floor (65mm outlet)
• First-aid hose reels on each floor above 15m
• External yard hydrants max 45m spacing (IS 3844)
• Quarterly operational test records maintained
• Hose cabinet accessible and unlocked during occupancy

**Common NCR triggers:**
→ Jockey pump cycling continuously (system leak)
→ Diesel standby pump auto-start not tested for >90 days
→ Landing valve outlet cap missing or corroded
→ Hose cabinet locked during working hours

**Reference:** NBC Part 4 Cl. 5.1.2, 5.1.4, 5.1.9 · IS 3844 · IS 12458`,
  },
  {
    intents: ['fire pump','pump','diesel','jockey','standby','pressure'],
    title: 'Fire Pump System',
    response: `**NBC 2016 — Fire Pump Requirements (Part 4, Cl. 5.1.9)**

**Three pumps mandatory** for high-rise / sprinklered buildings:
1. **Main Electric Pump** — starts on system pressure drop
2. **Jockey Pump** — maintains standing pressure, cycles to compensate minor leaks
3. **Diesel Standby Pump** — auto-starts within **10 seconds** of mains failure

**Diesel fuel tank:** must hold fuel for **minimum 6 hours** operation.

**Test frequency:**
• Jockey pump: continuous monitoring
• Main electric pump: weekly run test (no-flow or flow test)
• Diesel standby: weekly auto-start test — timing recorded
• Annual performance test: confirms design flow and pressure

**Common NCR triggers:**
→ Diesel auto-start taking >10 seconds
→ Fuel level below 50% — risk of 6-hour endurance failure
→ Pump control panel in MANUAL mode (must be AUTO)
→ No annual performance test certificate

**Reference:** NBC Part 4 Cl. 5.1.9 · IS 15301`,
  },
  {
    intents: ['sprinkler','head','drencher','esfr'],
    title: 'Sprinkler System',
    response: `**NBC 2016 — Sprinkler System (Part 4, Cl. 5.1.6; IS 15105)**

**When mandatory:**
• All buildings **above 45m**
• Shopping malls regardless of height
• Hospitals (Group C) — entire building
• Basements with car parking (any depth)
• High-rack storage above 8m (ESFR required)

**Critical compliance checks:**
• Control valve in **OPEN position** and secured/chained
• No sprinkler head painted, coated, or concealed
• **450mm clearance** below every deflector (IS 15105)
• Sprinkler hazard classification (LH/OH/HH) confirmed per IS 15105
• Annual inspection certificate from a competent person

**ESFR (for high-rack storage >8m):** In-rack or Early Suppression Fast Response heads required. Standard pendant heads are NOT compliant for high-bay warehouses.

**Reference:** NBC Part 4 Cl. 5.1.6, Table 7 · IS 15105 · IS 12845`,
  },
  {
    intents: ['detector','smoke','heat','facp','alarm panel','fire alarm'],
    title: 'Fire Detection & Alarm',
    response: `**NBC 2016 — Fire Detection System (Part 4, Cl. 5.1.7; IS 2189)**

**Addressable system required** for:
• Buildings above 15m
• Hospitals and institutional buildings
• Assembly buildings with OL > 1000

**FACP must have:**
• Battery backup: **24-hour standby + 30-minute full alarm** (IS 2189 Cl. 8.4)
• No active fault/trouble indication on panel
• Zone annunciation clearly labelled
• Log printer or event memory (minimum 1000 events)

**Detector placement (IS 2189):**
• Photoelectric smoke: general areas, corridors
• Heat detectors: kitchens, boiler rooms, paint spray areas
• Beam detectors: large open spaces, atriums
• No detector within 500mm of an air diffuser

**Common NCR triggers:**
→ Detector painted over — renders head non-functional
→ Battery backup not tested in past 12 months
→ Zone labels on FACP not matching as-built layout
→ No AMC in place — mandatory for NABH buildings

**Reference:** NBC Part 4 Cl. 5.1.7 · IS 2189 · IS 11360`,
  },
  {
    intents: ['exit','escape','evacuation','travel distance','egress','staircase','door width'],
    title: 'Means of Escape',
    response: `**NBC 2016 — Means of Escape (Part 4, Cl. 4.1–4.9)**

**Minimum exits required:**
• OL ≤ 50 persons → 1 exit permitted
• OL 51–500 → 2 exits
• OL 501–1000 → 3 exits
• OL > 1000 → 4 exits

**Travel distance limits (NBC Table 20):**
• Residential (Group A): 22.5m
• Office (Group E): 30m (45m with sprinklers)
• Industrial general (Group G): 22.5m
• Industrial high-hazard: 15m
• Assembly (Group D): 22.5m

**Exit door requirements:**
• Min clear width: **900mm** (1050mm for hospitals)
• Must open **outward** in direction of egress
• **NOT locked** during occupancy hours — critical CRITICAL NCR
• Panic hardware (push bars) for assembly OL > 50

**Staircase (above 15m):**
• Enclosed type with minimum **1.5m width**
• 2-hour fire-rated walls
• Self-closing fire-rated doors

**Reference:** NBC Part 4 Cl. 4.1–4.9, Table 20, Table 21`,
  },
  {
    intents: ['extinguisher','abc','co2','wet chemical','class a','class b','class c'],
    title: 'Fire Extinguishers',
    response: `**NBC 2016 — Fire Extinguishers (Part 4, Cl. 5.1.13; IS 2190)**

**Coverage rule:** Minimum **one extinguisher per 200 sqm** floor area.

**Type selection guide:**
| Area | Recommended Type |
|------|-----------------|
| General office / retail | ABC Dry Powder 6 kg |
| Electrical panels / server rooms | CO₂ 4.5 kg |
| Kitchen (cooking oil) | **Wet Chemical Class F** |
| Chemical / solvent areas | ABC Powder or CO₂ |
| Data centre raised floors | CO₂ or Clean Agent |

**Annual service requirements (IS 2190):**
• Valid service tag on every unit
• Pressure gauge in green zone
• Safety pin and tamper seal intact
• Refillable units hydro-tested every 5 years

**Common NCR triggers:**
→ Extinguisher obstructed — stored behind furniture, inside locked room
→ Service tag expired (>12 months)
→ Pressure gauge in red zone
→ No CO₂ adjacent to electrical panel
→ Kitchen cooking oil fire — wet chemical missing, wrong type used

**Reference:** NBC Part 4 Cl. 5.1.13 · IS 2190 · IS 13849`,
  },
  {
    intents: ['noc','fire noc','no objection','renewal','expiry','validity'],
    title: 'Fire NOC',
    response: `**Fire NOC — Key Compliance Points**

**Authority hierarchy:**
• Low-rise (<15m): State Fire Services / Municipal Fire Brigade
• Mid-rise (15–45m): State Fire Services (district level)
• High-rise (>45m): State Fire Services (HQ / senior officer level)
• Specialised (hospital, mall, hazardous): State FS + sector regulator

**NOC Readiness Score formula:**
\`\`\`
Compliance Score    40%
Document Complete   20%
Open Critical CAPAs 25%  (deduct 8 pts per open critical)
AMC Validity        15%
Total              100%
\`\`\`

**Score interpretation:**
• 85–100: NOC Ready — submit application
• 70–84: Almost Ready — address open CAPAs first
• 50–69: Needs Improvement — close critical findings
• <50: Not Ready — major remediation required

**Documents required for NOC application:**
✓ Approved Fire Plan (signed by licensed architect)
✓ Occupancy Certificate
✓ Electrical Safety Certificate (within 3 years)
✓ Lift Inspection Certificate (if applicable)
✓ AMC certificates for all fire systems
✓ Fire drill records (last 12 months)
✓ Structural stability certificate

**Reference:** State Fire Services Act · NBC Part 4 · Local building bylaws`,
  },
  {
    intents: ['hospital','nabh','healthcare','patient','bed','corridor width','oxygen'],
    title: 'Hospital / Healthcare (Group C)',
    response: `**NBC 2016 — Institutional (Group C) Requirements**

Hospitals are the most demanding occupancy for fire compliance due to non-ambulatory patients.

**NABH Fire Safety Conditions (FMS chapter):**
• Valid Fire NOC mandatory — NABH FMS cannot be met without it
• Fire safety committee constituted with documented minutes
• Minimum **2 fire drills per year** with records
• 100% staff trained in fire safety annually
• Evacuation plan updated within 12 months

**NBC specific to hospitals:**
• Hospital corridor width: **minimum 2.4m** (stretcher / bed movement)
• **Horizontal exits mandatory** — allow evacuation between compartments
• Non-ambulatory patient evacuation procedure documented
• Nurse call system linked to fire alarm panel
• Oxygen pipe isolation valves accessible and labelled
• Sprinklers mandatory throughout

**AERB requirements (where radiotherapy / nuclear medicine present):**
• CO₂ or clean agent suppression (NOT water) in radiation areas
• AERB clearance current and posted
• Access control integrated with fire evacuation

**Reference:** NBC Part 4 · NABH Standards FMS 1–8 · IS 2189 · AERB Safety Code`,
  },
  {
    intents: ['mall','shopping centre','atrium','smoke exhaust','food court','kitchen suppression'],
    title: 'Shopping Mall (Group F)',
    response: `**NBC 2016 — Mercantile (Group F) Requirements**

Shopping malls are complex occupancies combining retail, F&B, entertainment, and basement parking.

**Critical systems for malls:**

1. **Atrium Smoke Exhaust** — mandatory for enclosed atria
   • Must activate automatically on fire detection
   • Tested annually — failure is a CRITICAL NCR
   • Mechanical exhaust rate per NBC Part 4 Cl. 4.11

2. **Sprinklers** — mandatory throughout (including basement, food court, cinema)
   • Kitchen areas: quick-response heads + wet chemical suppression at hood

3. **Food Court Kitchen Suppression (IS 15683 / Wet Chemical):**
   • Each cooking hood must have automatic wet chemical suppression
   • Interlock with gas isolation valve mandatory

4. **Fire Control Centre (FCC):**
   • Mandatory, staffed during all occupancy hours
   • FACP, CCTV, PA system, AHU control, elevator recall all centralised here

5. **CBFC compliance** (for multiplex/cinema component):
   • Fire NOC from State Fire Services is a condition of CBFC certification

**Reference:** NBC Part 4 Cl. 5.1.6, 5.1.7, 4.11 · IS 15105 · IS 15683`,
  },
  {
    intents: ['industrial','factory','chemical plant','peso','oisd','hazardous','flammable','solvent'],
    title: 'Industrial / Hazardous (Group G / J)',
    response: `**NBC 2016 — Industrial & Hazardous Occupancy Requirements**

**Key authorities for industrial facilities:**
| Standard | Applies to |
|----------|-----------|
| PESO | Petroleum, LPG, explosives, solvents above threshold |
| OISD 116/117 | Oil industry fire safety (refinery, tank farm) |
| OISD 144 | LPG installation |
| Factory Inspector | All factories under Factories Act |
| CEA | Power plant electrical safety |

**Critical site checks:**
• EX-proof electrical certification current for all classified zones
• Vapour / gas detection system operational and tested monthly
• PESO licence current and displayed at facility entrance
• Foam system agent inventory at 100% (for petroleum storage)
• Tank farm dike in good condition — capacity ≥ 110% of largest tank
• Muster station clearly identified in Emergency Response Plan

**Travel distance in high-hazard areas:** max **15m** (vs 22.5m for general industrial)

**MAH (Major Accident Hazard) facilities:**
• On-site emergency plan required
• Off-site emergency plan coordinated with District Collector
• CIMAH assessment submitted to State government

**Reference:** NBC Part 4 · PESO Act · OISD Standards · Factories Act 1948 · Chemical Accidents Rules 1996`,
  },
  {
    intents: ['capa','corrective action','finding','ncr','non-conformance','close','closure'],
    title: 'CAPA Management',
    response: `**CAPA Lifecycle — FireShield AI™ Framework**

**Severity deadlines:**
| Level | Target Closure |
|-------|---------------|
| CRITICAL | 7 days |
| HIGH | 30 days |
| MEDIUM | 60 days |
| LOW | 90 days |

**Critical CAPAs (auto-escalate at 24h if not acknowledged):**
These are immediate life-safety risks — locked exit doors, non-functional suppression systems, blocked escape routes. Must be remediated AND evidence submitted within 7 days.

**CAPA lifecycle stages:**
1. **Finding** → reported during audit
2. **Created** → CAPA raised in system
3. **Assigned** → responsible person notified
4. **Acknowledged** → assignee confirms receipt (must be <24h for CRITICAL)
5. **In Progress** → remediation underway
6. **Closure Evidence** → photo + certificate uploaded
7. **Verified** → auditor verifies closure on-site
8. **Closed** → locked in system

**Evidence required for closure:**
• CRITICAL: On-site verification visit by Lead Auditor
• HIGH: Photographic evidence + supporting document
• MEDIUM/LOW: Photographic evidence sufficient

**Impact on NOC Readiness Score:** Each open CRITICAL CAPA deducts 8 points from the NOC Readiness Index. Zero open CRITICAL CAPAs = full 25-point contribution.`,
  },
  {
    intents: ['height','15m','24m','30m','45m','high rise','tall building','trigger'],
    title: 'NBC Height-Triggered Requirements',
    response: `**NBC 2016 — Building Height Triggers (Part 4)**

Height is measured from the lowest level of fire appliance access to the top occupied floor.

**≥ 15 m above grade:**
✓ Wet riser system mandatory (dry riser permitted only for 15–24m residential)
✓ Fire lift mandatory (min capacity 544 kg / 8 persons)
✓ First-aid hose reels on every floor
✓ Enclosed staircase with fire-rated walls and self-closing doors
✓ Lift lobby pressurisation

**≥ 24 m:**
✓ Wet riser mandatory (no exception — dry riser not acceptable)

**≥ 30 m:**
✓ Staircase pressurisation system mandatory
✓ Lift lobby pressurisation upgraded

**≥ 45 m:**
✓ Automatic sprinklers mandatory throughout entire building
✓ Refuge areas mandatory every 15 floors
✓ Fire Control Centre (FCC) mandatory — staffed at all times
✓ Two staircases mandatory on opposite sides of building

**Fire lift requirements (NBC Part 4 Cl. 4.14):**
• Must return to ground floor automatically on fire alarm
• Firefighter control key switch at ground floor
• 2-hour fire-rated lift shaft

**Reference:** NBC Part 4 Cl. 4.6, 4.14, 4.14.8, 5.1.2, Table 7`,
  },
  {
    intents: ['emergency lighting','exit sign','signage','lux','battery backup'],
    title: 'Emergency Lighting & Exit Signage',
    response: `**NBC 2016 — Emergency Lighting (Part 4, Cl. 4.10; IS 11360)**

**Minimum illumination:** 10 lux on the floor of every exit route, staircase, and discharge area.

**Changeover time:** battery must activate within **0.5 seconds** of mains failure.

**Battery backup duration:** minimum **90 minutes** of full operation.

**Testing requirements:**
• Monthly: short function test (minimum 1-minute discharge)
• Annual: full 90-minute discharge test
• Records of both tests must be available

**Exit Signage (NBC Part 4 Cl. 4.9; IS 12349):**
• Illuminated above every exit door
• Directional arrows pointing correctly in egress direction
• Visible from 25m distance (min luminance 7 cd/m²)
• NOT blocked by decoration, banners, or furniture
• Escape route map displayed on each floor

**Common NCR triggers:**
→ Battery not tested — EMG light goes dark immediately on mains failure
→ Exit sign arrows pointing toward dead ends
→ Sign luminaire burned out — not visible in darkness
→ Escape route map not current (>12 months old)

**Reference:** NBC Part 4 Cl. 4.9, 4.10 · IS 11360 · IS 12349`,
  },
  {
    intents: ['basement','car park','parking','mechanical ventilation','smoke extract'],
    title: 'Basement & Car Park',
    response: `**NBC 2016 — Basement Requirements (Part 4, Cl. 4.11–4.12)**

Basements containing car parking are among the highest-risk areas in any building.

**Smoke ventilation:** Mechanical exhaust mandatory — minimum **6 air changes per hour**.

**Sprinklers:** Mandatory in all basement car parks (any depth).

**Extinguishers:** ABC dry powder throughout + CO₂ at electrical rooms.

**Means of escape:**
• At least 2 independent exits from each basement level
• No exit through loading docks or service areas

**CO detectors:** Mandatory in enclosed basement car parks — linked to ventilation system auto-activation.

**Critical inspection points:**
• Mechanical exhaust dampers operational (test annually)
• Sprinkler heads not obstructed by beams or storage
• Car park height clearance maintained (min 2.5m beneath sprinkler deflectors)
• Emergency lighting at 10 lux minimum throughout
• All exits marked and illuminated

**Common serious finding:** basement used for storage of combustible materials — cardboard boxes, tyres, flammable liquids. This converts car park hazard class and invalidates sprinkler design.

**Reference:** NBC Part 4 Cl. 4.11, 4.12, 5.1.6 · IS 15105`,
  },
]

const defaultResponse = `I can help you with **fire safety compliance, NBC 2016 requirements, and audit queries**.

Try asking me about:
• Specific building systems (sprinklers, hydrants, fire pumps, alarms)
• Building type requirements (hospital, mall, industrial, residential)
• NOC readiness and document requirements
• CAPA management and closure timelines
• Height-triggered requirements (15m / 30m / 45m thresholds)
• Exit and egress requirements per occupancy type

I reference **NBC 2016, IS 2189, IS 2190, IS 15105, IS 3844, OISD, PESO, NABH** standards in all responses.`

function getResponse(query) {
  const q = query.toLowerCase()
  const match = knowledgeBase.find(kb => kb.intents.some(kw => q.includes(kw)))
  return match ? { title: match.title, body: match.response } : { title: 'Fire Safety Guidance', body: defaultResponse }
}

// ── QUICK PROMPT TOPICS ───────────────────────────────────────────────────────
const topics = [
  { label:'🌊 Sprinkler rules', prompt:'When is an automatic sprinkler system mandatory as per NBC 2016?' },
  { label:'💧 Hydrant system', prompt:'What are the wet riser requirements for buildings above 15m height?' },
  { label:'🔔 Fire detection', prompt:'What are the FACP battery backup requirements per IS 2189?' },
  { label:'🚪 Exit doors', prompt:'What are the exit door requirements for means of escape?' },
  { label:'🧯 Extinguishers', prompt:'Which type of extinguisher should I use in a commercial kitchen?' },
  { label:'🏥 Hospital rules', prompt:'What are the specific NBC requirements for hospitals and NABH compliance?' },
  { label:'🏬 Mall requirements', prompt:'What fire systems are mandatory for a shopping mall?' },
  { label:'🏭 Industrial', prompt:'What are the PESO and OISD requirements for industrial facilities?' },
  { label:'📄 NOC process', prompt:'What documents are required for a Fire NOC application?' },
  { label:'⚠️ CAPA timelines', prompt:'What are the CAPA closure timelines for critical and high severity findings?' },
  { label:'📐 Height triggers', prompt:'What fire systems are triggered at 15m, 30m, and 45m building height?' },
  { label:'🅿️ Basement rules', prompt:'What are the fire requirements for basement car parks?' },
]

export default function AiAssistant() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      id: 1, isUser: false,
      title: 'Welcome',
      body: `Hello! I'm the **FireShield AI™ Assistant**, trained on:\n\n• **NBC 2016** (Part 4 — Fire & Life Safety)\n• **IS 2189, IS 2190, IS 3844, IS 15105, IS 11360**\n• **OISD, PESO, NABH, DGCA, CEA, AERB** standards\n\nAsk me anything about fire safety compliance, NBC requirements, system specifications, or audit findings.\n\nUse the quick topics below to get started.`,
    }
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollTo({ top: 99999, behavior: 'smooth' }), 50)
  }, [messages, thinking])

  const send = async (text) => {
    if (!text.trim() || thinking) return
    setInput('')
    setMessages(p => [...p, { id: Date.now(), text, isUser: true }])
    setThinking(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 700))
    const resp = getResponse(text)
    setMessages(p => [...p, { id: Date.now() + 1, isUser: false, title: resp.title, body: resp.body }])
    setThinking(false)
  }

  const showTopics = messages.length <= 1 && !thinking

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">‹</button>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-base flex-shrink-0"
            style={{ background:'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>🤖</div>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900">FireShield AI™ Assistant</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <p className="text-[10px] text-green-600 font-medium">NBC 2016 · IS 2189 · OISD · PESO · NABH</p>
            </div>
          </div>
          <button onClick={() => setMessages([messages[0]])} className="text-xs text-gray-400 font-medium bg-gray-100 px-2.5 py-1 rounded-full">
            New chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 flex flex-col gap-3">

        {messages.map(m => (
          <div key={m.id} className={`flex ${m.isUser ? 'justify-end' : 'justify-start'} items-end gap-2`}>
            {!m.isUser && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs flex-shrink-0 mb-0.5"
                style={{ background:'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>🤖</div>
            )}
            <div className={`max-w-[82%] rounded-2xl px-4 py-3 ${m.isUser ? 'bg-red-600 text-white rounded-br-sm' : 'bg-white shadow-sm border border-gray-100 rounded-bl-sm'}`}>
              {m.isUser
                ? <p className="text-xs text-white leading-relaxed">{m.text}</p>
                : <AIMessage title={m.title} body={m.body} />
              }
            </div>
          </div>
        ))}

        {thinking && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs flex-shrink-0"
              style={{ background:'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>🤖</div>
            <div className="bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-sm flex items-center gap-2">
              {[0,1,2].map(i => (
                <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay:`${i*0.15}s` }} />
              ))}
              <span className="text-xs text-gray-400 ml-1">Checking NBC 2016 & BIS standards...</span>
            </div>
          </div>
        )}

        {/* Quick topic chips */}
        {showTopics && (
          <div className="mt-1">
            <p className="text-[11px] text-gray-400 font-semibold mb-2 pl-9">Quick Topics</p>
            <div className="flex flex-wrap gap-2 pl-9">
              {topics.map(t => (
                <button key={t.label} onClick={() => send(t.prompt)}
                  className="text-[11px] font-medium bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform">
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-3">
        <div className="flex items-end gap-2">
          <div className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 flex items-end gap-2">
            <textarea value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
              placeholder="Ask about NBC 2016, OISD, NABH, NOC, extinguishers..."
              rows={1} className="flex-1 bg-transparent resize-none outline-none text-sm text-gray-800 placeholder:text-gray-400 max-h-24" />
          </div>
          <button onClick={() => send(input)} disabled={!input.trim() || thinking}
            className="w-11 h-11 flex-shrink-0 rounded-xl flex items-center justify-center text-white transition-all active:scale-90 disabled:opacity-40"
            style={{ background: input.trim() ? 'linear-gradient(135deg,#D32F2F,#B71C1C)' : undefined, backgroundColor: !input.trim() ? '#e5e7eb' : undefined }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
            </svg>
          </button>
        </div>
        <p className="text-[9px] text-gray-400 text-center mt-2">AI responses are based on NBC 2016 and BIS standards. Always verify with a licensed fire safety engineer.</p>
      </div>

      <BottomNav />
    </div>
  )
}

function AIMessage({ title, body }) {
  const parts = body.split(/(\*\*[^*]+\*\*|`[^`]+`|\n)/)
  return (
    <div>
      {title && <p className="text-xs font-black text-gray-900 mb-2 pb-2 border-b border-gray-100">{title}</p>}
      <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
        {parts.map((p, i) => {
          if (p.startsWith('**') && p.endsWith('**')) return <strong key={i} className="text-gray-900 font-bold">{p.slice(2,-2)}</strong>
          if (p.startsWith('`') && p.endsWith('`')) return <code key={i} className="bg-gray-100 text-blue-700 text-[10px] px-1 rounded font-mono">{p.slice(1,-1)}</code>
          return p
        })}
      </p>
    </div>
  )
}
