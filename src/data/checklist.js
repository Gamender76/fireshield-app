export const checklistCategories = [
  {
    id:'C01', title:'Documentation', icon:'📁', weight:8, items:[
      { id:'Q001', q:'Is the approved Fire Safety Plan available and accessible on-site?', std:'NBC 2016 Cl. 3.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Original approved plan stamped by Fire Authority must be available. Copies acceptable in each fire control station.' },
      { id:'Q002', q:'Is the Fire NOC current and valid (not expired)?', std:'NBC 2016 Cl. 3.2', severity:'CRITICAL', evidence:'PHOTO', guidance:'NOC must be prominently displayed. Validity period must cover current audit date.' },
      { id:'Q003', q:'Is the Occupancy Certificate available for all buildings?', std:'NBC 2016 Cl. 3.3', severity:'CRITICAL', evidence:'PHOTO', guidance:'Occupancy Certificate must match current use. Any change in occupancy requires re-certification.' },
      { id:'Q004', q:'Is the last Fire Safety Audit Report available (within 12 months)?', std:'NBC 2016 Cl. 3.4', severity:'MAJOR', evidence:'PHOTO', guidance:'Previous audit report helps identify repeat non-compliances. Must be maintained for minimum 3 years.' },
      { id:'Q005', q:'Are maintenance contracts for fire systems active and available?', std:'NBC 2016 Cl. 3.5', severity:'MAJOR', evidence:'PHOTO', guidance:'AMC must cover all fire systems: sprinkler, alarm, detection, hydrant, extinguishers.' },
    ]
  },
  {
    id:'C02', title:'Fire Detection System', icon:'🔍', weight:10, items:[
      { id:'Q006', q:'Is the fire detection system operational with power indicator ON?', std:'IS 2189:2008 Cl. 6.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Fire Alarm Control Panel (FACP) must be energised and showing normal status. All zone LEDs should be green.' },
      { id:'Q007', q:'Is minimum 1 smoke detector provided per 60 sqm?', std:'IS 2189 Cl. 8.3', severity:'CRITICAL', evidence:'PHOTO', guidance:'Coverage calculation must account for rooms, partitions, corridor widths.' },
      { id:'Q008', q:'Are detectors within 7.5m (smoke) or 5.3m (heat) of any wall?', std:'IS 2189 Cl. 8.4', severity:'MAJOR', evidence:'PHOTO', guidance:'Measure from centre of detector to nearest wall.' },
      { id:'Q009', q:'Are detectors clear of obstructions and air supply diffusers (min 500mm)?', std:'IS 2189 Cl. 8.5', severity:'MAJOR', evidence:'PHOTO', guidance:'Check for shelving, stored materials, or HVAC diffusers within exclusion zone.' },
      { id:'Q010', q:'Has functional test been conducted in last 6 months with records?', std:'IS 2189 Cl. 14', severity:'MAJOR', evidence:'PHOTO', guidance:'Test records must be signed by competent person. All zones must be tested individually.' },
    ]
  },
  {
    id:'C03', title:'Fire Alarm System', icon:'🚨', weight:8, items:[
      { id:'Q011', q:'Are manual call points (break glass) at each exit floor landing?', std:'IS 2189 Cl. 9.2', severity:'CRITICAL', evidence:'PHOTO', guidance:'Max travel distance to MCP: 30m. Height: 1.4m from floor. Red colour, unobstructed.' },
      { id:'Q012', q:'Are alarm sounders audible (min 65 dB) throughout building including toilets?', std:'IS 2189 Cl. 10.1', severity:'CRITICAL', evidence:'NONE', guidance:'Test at all remote areas. Must achieve 75 dB at sleeping areas.' },
      { id:'Q013', q:'Is the alarm panel addressable with zone identification capability?', std:'IS 2189 Cl. 5.2', severity:'MAJOR', evidence:'PHOTO', guidance:'Addressable systems required for buildings >15m height or >2,000 sqm per floor.' },
      { id:'Q014', q:'Does the fire alarm connect to monitoring station or fire brigade?', std:'NBC 2016 Cl. 6.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Remote monitoring required for hospitals, assembly buildings, and high-risk occupancies.' },
    ]
  },
  {
    id:'C04', title:'Fire Extinguishers', icon:'🧯', weight:8, items:[
      { id:'Q015', q:'Are extinguishers provided at minimum 1 per 150 sqm for Class A areas?', std:'IS 2190 Cl. 7.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Travel distance to extinguisher must not exceed 23m for Class A, 9m for Class B.' },
      { id:'Q016', q:'Are all extinguishers within inspection date and pressure gauge in green zone?', std:'IS 2190 Cl. 13', severity:'CRITICAL', evidence:'PHOTO', guidance:'Monthly visual inspection mandatory. Annual service by BIS-certified agency required.' },
      { id:'Q017', q:'Are extinguishers mounted with handle at 1.0–1.5m height?', std:'IS 2190 Cl. 8.2', severity:'MINOR', evidence:'PHOTO', guidance:'Floor stands acceptable if wall mounting not feasible. Must be clearly visible.' },
      { id:'Q018', q:'Are correct types of extinguishers provided for each hazard class?', std:'IS 2190 Cl. 6', severity:'MAJOR', evidence:'PHOTO', guidance:'CO₂ for electrical, Wet Chemical for cooking, ABC for general, AFFF for flammable liquids.' },
    ]
  },
  {
    id:'C05', title:'Hydrant System', icon:'🚒', weight:8, items:[
      { id:'Q019', q:'Are landing valves (hydrant outlets) accessible on each floor?', std:'IS 13039 Cl. 4.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Hydrant boxes must be unobstructed. Landing valve operating key must be inside box.' },
      { id:'Q020', q:'Are hose reels in good condition and within last service date?', std:'IS 3844 Cl. 7', severity:'CRITICAL', evidence:'PHOTO', guidance:'Hose must be fully wound without kinks. Nozzle must be operational. Annual service required.' },
      { id:'Q021', q:'Is fire pump room accessible and operational?', std:'NBC 2016 Cl. 8.4', severity:'CRITICAL', evidence:'PHOTO', guidance:'Main pump + jockey pump + standby pump must all be tested. Auto-start must function.' },
      { id:'Q022', q:'Is fire water storage sufficient (min 50,000 litres for high-rise)?', std:'NBC 2016 Cl. 8.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Storage capacity per NBC 2016 Table 8.2 based on occupancy type and floor area.' },
    ]
  },
  {
    id:'C06', title:'Sprinkler System', icon:'💧', weight:8, items:[
      { id:'Q023', q:'Is automatic sprinkler system operational in all required areas?', std:'NBC 2016 Cl. 7.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Sprinklers mandatory for buildings >15m. Coverage: 1 head per 12 sqm (OH1), 9 sqm (OH2).' },
      { id:'Q024', q:'Are sprinkler heads free from obstruction and painting?', std:'NFPA 13 Cl. 3.3', severity:'MAJOR', evidence:'PHOTO', guidance:'No objects within 457mm below sprinkler head deflector. Never paint over heads.' },
      { id:'Q025', q:'Is alarm valve and flow switch tested quarterly?', std:'NBC 2016 Cl. 7.4', severity:'MAJOR', evidence:'PHOTO', guidance:'Test record must show date, tester name, and result. Flow switch alarm must activate.' },
    ]
  },
  {
    id:'C07', title:'Emergency Lighting', icon:'💡', weight:6, items:[
      { id:'Q026', q:'Are emergency lights functional with min 1-lux illumination on escape routes?', std:'NBC 2016 Cl. 9.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Test by simulating mains failure. 3-hour backup minimum. Anti-panic lighting in open areas.' },
      { id:'Q027', q:'Are emergency lights tested monthly and records maintained?', std:'BS 5266-1 Cl. 7', severity:'MAJOR', evidence:'PHOTO', guidance:'Monthly 30-minute test minimum. Annual full 3-hour discharge test required.' },
      { id:'Q028', q:'Is battery backup for emergency lights minimum 3 hours?', std:'NBC 2016 Cl. 9.2', severity:'MAJOR', evidence:'PHOTO', guidance:'Battery date must be within 3 years. Load test every 3 years by competent person.' },
    ]
  },
  {
    id:'C08', title:'Exit Signage', icon:'🚪', weight:6, items:[
      { id:'Q029', q:'Are all exit doors clearly marked with illuminated EXIT signs?', std:'NBC 2016 Cl. 4.13.2', severity:'CRITICAL', evidence:'PHOTO', guidance:'Green/white colour. Minimum luminance 50 lux. Illuminated 24/7 with battery backup.' },
      { id:'Q030', q:'Are directional arrows provided at all decision points on escape routes?', std:'NBC 2016 Cl. 4.13.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Arrows must be visible from both directions. No gaps in signage trail from any occupied area.' },
      { id:'Q031', q:'Are exit signs visible at maximum 10m intervals along escape routes?', std:'NBC 2016 Cl. 4.13.4', severity:'MINOR', evidence:'PHOTO', guidance:'Low-level signage (at 300-500mm) required in areas with potential smoke logging.' },
    ]
  },
  {
    id:'C09', title:'Means of Escape', icon:'🏃', weight:10, items:[
      { id:'Q032', q:'Are all fire exit doors free from obstruction and openable from inside without a key?', std:'NBC 2016 Cl. 4.2.5', severity:'CRITICAL', evidence:'PHOTO', guidance:'Panic hardware required for occupancy >50 persons. Self-closing devices must function.' },
      { id:'Q033', q:'Is minimum corridor width ≥1.5m maintained (or ≥2.0m for occupancy >50)?', std:'NBC 2016 Cl. 4.9.3', severity:'CRITICAL', evidence:'PHOTO', guidance:'Measure at narrowest point including any projections. No temporary obstructions permitted.' },
      { id:'Q034', q:'Is maximum travel distance to exit ≤30m (non-sprinklered) or ≤45m (sprinklered)?', std:'NBC 2016 Cl. 4.9.4', severity:'MAJOR', evidence:'PHOTO', guidance:'Measure actual walking distance from furthest point to nearest exit along escape route.' },
      { id:'Q035', q:'Are staircases pressurised for buildings >30m height?', std:'NBC 2016 Cl. 4.11', severity:'CRITICAL', evidence:'PHOTO', guidance:'Positive pressure: 25–75 Pa. Must maintain pressure with all doors open. Monthly test required.' },
      { id:'Q036', q:'Are evacuation route maps displayed at each floor lift lobby?', std:'NBC 2016 Cl. 4.9.8', severity:'MAJOR', evidence:'PHOTO', guidance:'Current floor highlighted. Assembly points shown. Updated within last 12 months.' },
    ]
  },
  {
    id:'C10', title:'Electrical Safety', icon:'⚡', weight:8, items:[
      { id:'Q037', q:'Is electrical safety certificate current (within 12 months)?', std:'IE Rules 1956 R.43', severity:'CRITICAL', evidence:'PHOTO', guidance:'Certificate by Licensed Electrical Contractor (LEC) mandatory for installations >50 kVA.' },
      { id:'Q038', q:'Are electrical panels clear of combustible materials (min 1m clearance)?', std:'IE Rules R.51', severity:'CRITICAL', evidence:'PHOTO', guidance:'No storage, paper, or combustibles within 1m of any electrical panel or switchboard.' },
      { id:'Q039', q:'Is cable management in good condition (no exposed wiring)?', std:'IS 1646 Cl. 6', severity:'MAJOR', evidence:'PHOTO', guidance:'All cables must be in conduit, cable tray, or trunking. No unprotected aerial runs.' },
      { id:'Q040', q:'Are Earth Leakage Circuit Breakers (ELCB) installed and tested?', std:'IE Rules R.46', severity:'MAJOR', evidence:'PHOTO', guidance:'ELCB/RCCB required for all circuits. Monthly test by pressing test button. Log results.' },
    ]
  },
  {
    id:'C11', title:'Emergency Preparedness', icon:'🆘', weight:8, items:[
      { id:'Q041', q:'Is an Emergency Response Plan (ERP) available and displayed?', std:'NBC 2016 Cl. 10.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'ERP must include: contact tree, assembly points, evacuation roles, floor warden list.' },
      { id:'Q042', q:'Are emergency contact numbers prominently displayed (Fire, Police, Ambulance)?', std:'NBC 2016 Cl. 10.2', severity:'MAJOR', evidence:'PHOTO', guidance:'Minimum: local fire station, police, ambulance, facility emergency coordinator.' },
      { id:'Q043', q:'Are assembly areas clearly marked and kept clear at all times?', std:'NBC 2016 Cl. 10.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Min 2 sqm per person. Green sign with arrow. No vehicles or obstruction permitted.' },
      { id:'Q044', q:'Are fire wardens appointed with written designation for each floor?', std:'NBC 2016 Cl. 10.4', severity:'MAJOR', evidence:'PHOTO', guidance:'Min 1 warden per 20 persons or per floor. Warden list must be posted on each floor.' },
    ]
  },
  {
    id:'C12', title:'Training & Drills', icon:'🎯', weight:6, items:[
      { id:'Q045', q:'Have fire evacuation drills been conducted in last 6 months with records?', std:'NBC 2016 Cl. 10.5', severity:'CRITICAL', evidence:'PHOTO', guidance:'Drill records: date, time taken to evacuate, floor wardens present, issues identified.' },
      { id:'Q046', q:'Have all fire wardens received fire safety training in last 12 months?', std:'NBC 2016 Cl. 10.6', severity:'MAJOR', evidence:'PHOTO', guidance:'Training must cover: fire dynamics, extinguisher use, evacuation procedures, RACE/PASS.' },
      { id:'Q047', q:'Are fire extinguisher usage training sessions conducted annually?', std:'NBC 2016 Cl. 10.7', severity:'MINOR', evidence:'PHOTO', guidance:'Practical demonstration mandatory. Attendance register must be maintained.' },
    ]
  },
  {
    id:'C13', title:'Maintenance Records', icon:'🔧', weight:6, items:[
      { id:'Q048', q:'Are fire system maintenance records available for last 12 months?', std:'NBC 2016 Cl. 11.1', severity:'MAJOR', evidence:'PHOTO', guidance:'Separate registers for: sprinkler, alarm, detection, extinguishers, hydrant, pumps.' },
      { id:'Q049', q:'Are all fire protection systems under active Annual Maintenance Contract (AMC)?', std:'NBC 2016 Cl. 11.2', severity:'MAJOR', evidence:'PHOTO', guidance:'AMC copies with vendor details and scope must be available. Expiry must be future date.' },
      { id:'Q050', q:'Are defects identified in previous audit closed within agreed timeline?', std:'NBC 2016 Cl. 11.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Previous audit report NCR list must be reviewed. All critical NCRs must be closed.' },
    ]
  },
  {
    id:'C14', title:'Fire Control Room', icon:'🖥️', weight:6, items:[
      { id:'Q051', q:'Is fire control room manned 24x7 with trained personnel?', std:'NBC 2016 Cl. 6.1', severity:'CRITICAL', evidence:'PHOTO', guidance:'Attendance register must show continuous coverage. Staff must be trained on FACP operation.' },
      { id:'Q052', q:'Are FACP, PA system, and CCTV monitoring operational in control room?', std:'NBC 2016 Cl. 6.2', severity:'CRITICAL', evidence:'PHOTO', guidance:'All systems must be operational and showing normal status. Test communications to fire brigade.' },
      { id:'Q053', q:'Are fire brigade contact details and action cards displayed in control room?', std:'NBC 2016 Cl. 6.3', severity:'MAJOR', evidence:'PHOTO', guidance:'Action cards must be laminated and current. Include: fire, medical, bomb threat, evacuation.' },
    ]
  },
]

export const checklistSections = [
  {
    id:'S1', title:'Fire Exits & Evacuation', standard:'NBC 2016 Cl. 4.9', done:8, total:12,
    items:[
      { id:'Q1', q:'Are all fire exits clearly marked with illuminated exit signs?', std:'NBC 2016 Cl. 4.13.2', severity:'CRITICAL', guidance:'Exit signs must be illuminated 24/7 with battery backup. Min luminance 50 lux.', evidenceRequired:true },
      { id:'Q2', q:'Are fire exit doors free from obstruction and openable from inside without a key?', std:'NBC 2016 Cl. 4.2.5', severity:'CRITICAL', guidance:'Panic hardware required for occupancy >50 persons. No key/card needed from inside.', evidenceRequired:true },
      { id:'Q3', q:'Is the minimum corridor width ≥1.5m for occupancy load >50?', std:'NBC 2016 Cl. 4.9.3', severity:'MAJOR', guidance:'Measure at narrowest point. Temporary obstructions not permitted.', evidenceRequired:false },
      { id:'Q4', q:'Are evacuation routes posted on each floor at lift lobby and staircase?', std:'NBC 2016 Cl. 4.9.8', severity:'MAJOR', guidance:'Maps should show current floor highlighted, assembly points, exit directions.', evidenceRequired:false },
      { id:'Q5', q:'Is the maximum travel distance to exit ≤30m for non-sprinklered areas?', std:'NBC 2016 Cl. 4.9.4', severity:'MAJOR', guidance:'Measure actual walking path. Sprinklered areas allow 45m travel distance.', evidenceRequired:false },
    ]
  },
  {
    id:'S2', title:'Fire Detection & Alarm', standard:'IS 2189:2008', done:6, total:10,
    items:[
      { id:'Q6', q:'Is there at least 1 smoke detector per 60 sqm in all occupied areas?', std:'IS 2189 Cl. 8.3', severity:'CRITICAL', guidance:'Coverage area calculation must account for partitions and ceiling obstructions.', evidenceRequired:true },
      { id:'Q7', q:'Is the fire alarm panel operational with power on indicator lit?', std:'IS 2189 Cl. 6.1', severity:'CRITICAL', guidance:'Panel must show zone status. Battery backup minimum 24 hours standby + 30 min alarm.', evidenceRequired:true },
      { id:'Q8', q:'Are manual call points (break glass) installed at each exit landing?', std:'IS 2189 Cl. 9.2', severity:'MAJOR', guidance:'Max travel distance to MCP: 30m. Mounted at 1.4m height. Red colour, unobstructed.', evidenceRequired:false },
      { id:'Q9', q:'Are alarm sounders audible throughout building including toilets?', std:'IS 2189 Cl. 10.1', severity:'MAJOR', guidance:'Minimum 65 dB(A) at any point or 5 dB above ambient noise, whichever is higher.', evidenceRequired:false },
      { id:'Q10', q:'Is the last system test date within 6 months?', std:'IS 2189 Cl. 14', severity:'MAJOR', guidance:'Annual full test by competent person mandatory. Records to be maintained 3 years.', evidenceRequired:true },
    ]
  },
  {
    id:'S3', title:'Fire Extinguishers', standard:'IS 2190:2010', done:5, total:8,
    items:[
      { id:'Q11', q:'Is there 1 extinguisher per 150 sqm for Class A hazard areas?', std:'IS 2190 Cl. 7.1', severity:'CRITICAL', guidance:'Travel distance to extinguisher must not exceed 23m for Class A, 9m for Class B.', evidenceRequired:true },
      { id:'Q12', q:'Are all extinguishers within inspection date and pressure gauge in green zone?', std:'IS 2190 Cl. 13', severity:'CRITICAL', guidance:'Monthly visual inspection mandatory. Annual service by BIS-certified agency.', evidenceRequired:true },
      { id:'Q13', q:'Are extinguishers mounted with handle at 1.0–1.5m height?', std:'IS 2190 Cl. 8.2', severity:'MINOR', guidance:'Floor stand acceptable if wall mounting not feasible. Must be clearly visible.', evidenceRequired:false },
    ]
  }
]
