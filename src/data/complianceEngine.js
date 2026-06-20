// ─── Configurable Compliance Engine ────────────────────────────────────────
// All entries are data-driven. Platform Admin can extend / edit.
// Mapping: Building Type × NBC Group → Standards, Authorities, Fire Systems

export const NBC_OCCUPANCY_GROUPS = [
  { code:'A', label:'Residential', desc:'Dwelling units, hostels, boarding houses' },
  { code:'B', label:'Educational', desc:'Schools, colleges, research institutes' },
  { code:'C', label:'Institutional', desc:'Hospitals, nursing homes, jails' },
  { code:'D', label:'Assembly', desc:'Cinemas, theatres, auditoria, sports' },
  { code:'E', label:'Business', desc:'Offices, IT parks, banks, libraries' },
  { code:'F', label:'Mercantile', desc:'Shops, malls, retail, markets' },
  { code:'G', label:'Industrial', desc:'Factories, workshops, manufacturing' },
  { code:'H', label:'Storage', desc:'Warehouses, cold storage, godowns' },
  { code:'I', label:'Hazardous', desc:'Explosive, flammable, toxic materials' },
]

export const RISK_CATEGORIES = [
  { code:'A', label:'Low Risk',      color:'#16a34a' },
  { code:'B', label:'Moderate Risk', color:'#d97706' },
  { code:'C', label:'High Risk',     color:'#dc2626' },
  { code:'D', label:'Very High Risk',color:'#7c2d12' },
]

// Building Type → compliance mapping
export const BUILDING_COMPLIANCE_MAP = {
  'Shopping Mall': {
    nbcGroup: 'F',
    risk: 'C',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002', 'IS 13039:1991'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105', 'IS 13039', 'IS 11360'],
    authorities: ['State Fire Department', 'Municipal Corporation', 'DGCD (structural)'],
    nocAuthority: 'State Fire Department',
    requiredDocs: ['Fire NOC', 'Occupancy Certificate', 'Fire Safety Plan', 'Evacuation Plan', 'Emergency Response Plan', 'Fire Drill Records', 'AMC Certificates'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Hose Reels', 'Fire Lift', 'Smoke Extraction System', 'Emergency Lighting', 'Public Address System', 'Fire Control Room'],
    checklistTemplate: 'MALL',
    keyRequirements: [
      { clause:'NBC 4.7', requirement:'Travel distance to exit ≤ 30m', consequence:'Occupant cannot escape safely in fire' },
      { clause:'NBC 6.2', requirement:'Sprinkler system mandatory for area > 500 sqm', consequence:'Uncontrolled fire spread' },
      { clause:'NBC 5.3', requirement:'Smoke detection in all floors', consequence:'Delayed evacuation, casualties' },
      { clause:'NBC 4.9', requirement:'Illuminated exit signage throughout', consequence:'Occupants unable to locate exits' },
    ],
  },
  'Hospital': {
    nbcGroup: 'C',
    risk: 'C',
    standards: ['NBC 2016 Part 4', 'NABH Standards', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002', 'IS 1646:1997', 'NFPA 99 (reference)'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105', 'IS 1646', 'IS 5240'],
    authorities: ['State Fire Department', 'Health Department', 'NABH Accreditation Body'],
    nocAuthority: 'State Fire Department & Health Department',
    requiredDocs: ['Fire NOC', 'NABH Certificate', 'Occupancy Certificate', 'Fire Safety Plan', 'Medical Gas Pipeline Cert', 'Evacuation Plan', 'Emergency Response Plan', 'Fire Drill Records', 'AMC Certificates', 'Electrical Safety Certificate'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Medical Gas Shutoff System', 'Emergency Power System', 'Fire Compartmentation', 'Smoke Extraction System', 'Emergency Lighting', 'Fire Rated Doors'],
    checklistTemplate: 'HOSPITAL',
    criticalAreas: ['OT', 'ICU', 'NICU', 'Emergency Ward', 'Medical Gas Store', 'Pharmacy', 'Generator Room', 'Medical Records'],
    keyRequirements: [
      { clause:'NABH FS.1', requirement:'Fire safety plan approved by hospital management', consequence:'Accreditation risk' },
      { clause:'NBC 4.7.3', requirement:'Horizontal evacuation zones for non-ambulatory patients', consequence:'Patient evacuation failure' },
      { clause:'NBC 6.3', requirement:'Wet riser system for buildings > 15m height', consequence:'Fire fighting compromised' },
      { clause:'NBC 5.4', requirement:'Smoke detection in all patient areas and corridors', consequence:'Delayed detection in critical zones' },
    ],
  },
  'IT Campus': {
    nbcGroup: 'E',
    risk: 'B',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002', 'IS 13039:1991'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105', 'IS 13039'],
    authorities: ['State Fire Department', 'Municipal Corporation'],
    nocAuthority: 'State Fire Department',
    requiredDocs: ['Fire NOC', 'Occupancy Certificate', 'Fire Safety Plan', 'Evacuation Plan', 'Emergency Response Plan', 'Server Room Suppression Cert', 'AMC Certificates', 'Electrical Safety Certificate'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Inert Gas Suppression (Server Rooms)', 'Emergency Lighting', 'Public Address System', 'Smoke Extraction System'],
    checklistTemplate: 'OFFICE',
    criticalAreas: ['Data Centre', 'Server Room', 'UPS Room', 'Generator Room', 'Electrical Sub-station'],
    keyRequirements: [
      { clause:'NBC 4.7', requirement:'Travel distance to exit ≤ 45m (business use)', consequence:'Delayed evacuation' },
      { clause:'NBC 6.2', requirement:'Sprinkler system for area > 500 sqm', consequence:'Uncontrolled fire spread' },
      { clause:'NBC 5.5', requirement:'Inert gas suppression in data centres', consequence:'Server room total loss risk' },
    ],
  },
  'Manufacturing': {
    nbcGroup: 'G',
    risk: 'D',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'OISD-STD-116', 'Factory Act 1948', 'IS 15105:2002'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105', 'IS 2175', 'IS 10658'],
    authorities: ['State Fire Department', 'PESO (if hazardous)', 'Factory Inspector', 'SPCB (environmental)'],
    nocAuthority: 'State Fire Department & Factory Inspector',
    requiredDocs: ['Fire NOC', 'Factory Licence', 'PESO Certificate (if applicable)', 'Occupancy Certificate', 'Fire Safety Plan', 'Chemical Inventory (HAZCHEM)', 'Evacuation Plan', 'Emergency Response Plan', 'AMC Certificates'],
    fireSystems: ['Fire Hydrant System', 'Portable Fire Extinguishers', 'Automatic Sprinkler (production zones)', 'Foam System (flammable storage)', 'Gas Detection System', 'Fire Detection & Alarm System', 'Emergency Eyewash Stations', 'Deluge System (high-risk zones)'],
    checklistTemplate: 'INDUSTRIAL',
    criticalAreas: ['Production Floor', 'Chemical Storage', 'Flammable Liquid Store', 'Boiler Room', 'Transformer Yard', 'Diesel Storage', 'Waste Treatment'],
    keyRequirements: [
      { clause:'NBC 4.8', requirement:'Explosion relief venting in hazardous zones', consequence:'Explosive pressure buildup' },
      { clause:'Factory Act S.38', requirement:'Fire exits clear and unobstructed at all times', consequence:'Prosecution under Factory Act' },
      { clause:'OISD-116', requirement:'Foam system for flammable liquid storage', consequence:'Uncontrollable petroleum fire' },
    ],
  },
  'Tech Park': {
    nbcGroup: 'E',
    risk: 'B',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105'],
    authorities: ['State Fire Department', 'Municipal Corporation', 'BBMP/BDA (Bengaluru)'],
    nocAuthority: 'State Fire Department',
    requiredDocs: ['Fire NOC', 'Occupancy Certificate', 'Fire Safety Plan', 'Evacuation Plan', 'Emergency Response Plan', 'AMC Certificates', 'Electrical Safety Certificate'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Emergency Lighting', 'Smoke Extraction System', 'Public Address System'],
    checklistTemplate: 'OFFICE',
    criticalAreas: ['Basement Parking', 'Server Room', 'Electrical Sub-station', 'Generator Room'],
    keyRequirements: [
      { clause:'NBC 4.7', requirement:'Travel distance to exit ≤ 45m', consequence:'Delayed evacuation' },
      { clause:'NBC 6.2', requirement:'Sprinkler system mandatory', consequence:'Uncontrolled fire spread' },
    ],
  },
  'Port': {
    nbcGroup: 'I',
    risk: 'D',
    standards: ['NBC 2016 Part 4', 'OISD-STD-116', 'OISD-STD-144', 'PESO Guidelines', 'IS 3844', 'IMDG Code (marine)'],
    bsNumbers: ['IS 3844', 'IS 10658', 'IS 2175'],
    authorities: ['Port Authority', 'State Fire Department', 'PESO', 'Coast Guard (marine zones)'],
    nocAuthority: 'Port Authority & State Fire Department',
    requiredDocs: ['Port Fire Safety Plan', 'PESO Certificate', 'Hazardous Cargo Manifest', 'Evacuation Plan', 'Emergency Response Plan', 'Fire Drill Records', 'AMC Certificates'],
    fireSystems: ['Dry Powder System (chemical areas)', 'Foam System (petroleum terminal)', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Gas Detection System', 'Halon Replacement Systems', 'Emergency Deluge System'],
    checklistTemplate: 'INDUSTRIAL',
    criticalAreas: ['Petroleum Terminal', 'Chemical Storage', 'Container Yard', 'Cargo Handling Areas', 'Transformer Yard'],
    keyRequirements: [
      { clause:'OISD-116', requirement:'Foam system at petroleum terminals', consequence:'Uncontrollable petroleum fire' },
      { clause:'NBC 4.8', requirement:'Explosion-proof electrical fittings in hazardous zones', consequence:'Ignition source in flammable atmosphere' },
    ],
  },
  'Mixed Use': {
    nbcGroup: 'F',
    risk: 'C',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105'],
    authorities: ['State Fire Department', 'Municipal Corporation'],
    nocAuthority: 'State Fire Department',
    requiredDocs: ['Fire NOC', 'Occupancy Certificate', 'Fire Safety Plan', 'Evacuation Plan', 'Emergency Response Plan', 'AMC Certificates'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Smoke Extraction System', 'Emergency Lighting', 'Public Address System'],
    checklistTemplate: 'MALL',
    keyRequirements: [
      { clause:'NBC 4.7', requirement:'Separate egress for each use type', consequence:'Conflicting evacuation flows' },
      { clause:'NBC 6.2', requirement:'Sprinkler system mandatory', consequence:'Uncontrolled fire spread' },
    ],
  },
  'Defence Manufacturing': {
    nbcGroup: 'G',
    risk: 'D',
    standards: ['NBC 2016 Part 4', 'DGQA Standards', 'IS 2189:2008', 'IS 3844:1989', 'OISD-STD-116', 'MIL-HDBK-101'],
    bsNumbers: ['IS 3844', 'IS 2175', 'IS 10658'],
    authorities: ['Ministry of Defence', 'State Fire Department', 'DGQA', 'PESO (if explosives)'],
    nocAuthority: 'DGQA & State Fire Department',
    requiredDocs: ['Fire NOC', 'MoD Clearance', 'DGQA Certificate', 'Fire Safety Plan', 'Hazardous Material Register', 'Evacuation Plan', 'Emergency Response Plan', 'AMC Certificates'],
    fireSystems: ['Halon Replacement System (sensitive areas)', 'Dry Powder System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'CO2 System (electrical)', 'Gas Detection System', 'Deluge System (explosive zones)'],
    checklistTemplate: 'INDUSTRIAL',
    keyRequirements: [
      { clause:'DGQA-FS1', requirement:'Classified zone fire suppression per MoD guidelines', consequence:'National security risk' },
      { clause:'NBC 4.8', requirement:'Explosion proof fittings in all hazardous zones', consequence:'Catastrophic explosive event' },
    ],
  },
  'IT Hub': {
    nbcGroup: 'E',
    risk: 'B',
    standards: ['NBC 2016 Part 4', 'IS 2189:2008', 'IS 3844:1989', 'IS 15105:2002'],
    bsNumbers: ['IS 2189', 'IS 3844', 'IS 15105'],
    authorities: ['State Fire Department', 'Municipal Corporation'],
    nocAuthority: 'State Fire Department',
    requiredDocs: ['Fire NOC', 'Occupancy Certificate', 'Fire Safety Plan', 'Evacuation Plan', 'Emergency Response Plan', 'AMC Certificates', 'Electrical Safety Certificate'],
    fireSystems: ['Automatic Sprinkler System', 'Fire Detection & Alarm System', 'Fire Hydrant System', 'Portable Fire Extinguishers', 'Inert Gas Suppression (Server Rooms)', 'Emergency Lighting', 'Smoke Extraction System'],
    checklistTemplate: 'OFFICE',
    keyRequirements: [],
  },
}

export function getComplianceProfile(buildingType) {
  return BUILDING_COMPLIANCE_MAP[buildingType] || BUILDING_COMPLIANCE_MAP['Mixed Use']
}

// NBC Checklist versions — stored as configurable data, not hardcoded
export const REGULATION_VERSIONS = [
  { id:'NBC-2016', name:'National Building Code 2016', part:'Part 4 — Fire & Life Safety', effectiveFrom:'2016-01-01', currentVersion:'2016', lastUpdated:'2024-03-01', status:'ACTIVE' },
  { id:'IS-2189', name:'IS 2189:2008', desc:'Selection, installation & maintenance of first-aid fire extinguishers', currentVersion:'2008 (R2023)', lastUpdated:'2023-07-01', status:'ACTIVE' },
  { id:'IS-3844', name:'IS 3844:1989', desc:'Installation & maintenance of internal hydrant & hose reels', currentVersion:'1989 (R2022)', lastUpdated:'2022-01-01', status:'ACTIVE' },
  { id:'IS-15105', name:'IS 15105:2002', desc:'Design & installation of fixed automatic sprinkler systems', currentVersion:'2002 (R2021)', lastUpdated:'2021-06-01', status:'ACTIVE' },
  { id:'IS-1646', name:'IS 1646:1997', desc:'Fire safety for electrical installations — general', currentVersion:'1997 (R2022)', lastUpdated:'2022-03-01', status:'ACTIVE' },
  { id:'NABH-FS', name:'NABH Fire Safety Standards', desc:'Fire safety requirements for NABH hospital accreditation', currentVersion:'5th Edition 2023', lastUpdated:'2023-01-01', status:'ACTIVE' },
  { id:'OISD-116', name:'OISD STD-116', desc:'Fire protection facilities for petroleum depots and terminals', currentVersion:'2023 Rev', lastUpdated:'2023-09-01', status:'ACTIVE' },
]

// Configurable checklist question library — extends referenceData.js
export const CHECKLIST_VERSIONS = {
  current: 'v3.1',
  lastUpdated: '01 Jun 2026',
  updatedBy: 'Platform Admin',
  changeLog: [
    { version:'v3.1', date:'01 Jun 2026', change:'Added IS 2189 extinguisher weight check (Cl. 5.3)', type:'ADDITION' },
    { version:'v3.0', date:'15 Mar 2026', change:'Updated sprinkler spacing to NBC 2016 Cl. 6.2.4', type:'UPDATE' },
    { version:'v2.9', date:'10 Jan 2026', change:'Removed legacy IS 2190 items (superseded)', type:'REMOVAL' },
  ],
}

// State-wise fire authority mapping
export const STATE_FIRE_AUTHORITIES = {
  'Karnataka':         { authority:'Karnataka State Fire & Emergency Services', noc:'State Fire Office, Bengaluru',    phone:'+91-80-2296-0400' },
  'Maharashtra':       { authority:'Maharashtra Fire Services',                  noc:'Regional Fire Station / BMC',     phone:'+91-22-2302-1000' },
  'Delhi':             { authority:'Delhi Fire Service',                          noc:'Delhi Fire Service HQ, Connaught Place', phone:'+91-11-2341-9999' },
  'Tamil Nadu':        { authority:'Tamil Nadu Fire & Rescue Services',          noc:'State HQ, Chennai',               phone:'+91-44-2530-1000' },
  'Gujarat':           { authority:'Gujarat State Disaster Management Authority',noc:'Fire Safety Cell, Gandhinagar',   phone:'+91-79-2325-0900' },
  'Madhya Pradesh':    { authority:'MP Fire Department',                         noc:'State Fire Directorate, Bhopal',  phone:'+91-755-2441-500'  },
  'Haryana':           { authority:'Haryana Fire Department',                    noc:'State Fire Office, Chandigarh',   phone:'+91-172-2740-180'  },
  'Telangana':         { authority:'Telangana State Disaster Response & Fire Services', noc:'Fire Safety Cell, Hyderabad', phone:'+91-40-2785-0101' },
  'West Bengal':       { authority:'West Bengal Fire & Emergency Services',      noc:'State Fire HQ, Kolkata',          phone:'+91-33-2286-2000'  },
  'Rajasthan':         { authority:'Rajasthan Fire & Emergency Services',        noc:'State Fire Directorate, Jaipur',  phone:'+91-141-2740-300'  },
}

export const INDUSTRY_TYPES = [
  'Retail & Commercial', 'Healthcare & Hospitals', 'Information Technology',
  'Manufacturing & EPC', 'Real Estate & Construction', 'Education',
  'Hospitality & Hotels', 'Ports & Logistics', 'Defence & Government',
  'Banking & Financial Services', 'Pharmaceuticals', 'Oil & Gas',
  'Power & Utilities', 'Food & Beverage', 'Automotive',
  'Chemical & Petrochemical', 'Aviation & Airports', 'Residential',
  'Entertainment & Media', 'Others',
]

export const BUILDING_TYPES = [
  'Shopping Mall', 'Retail Store', 'Supermarket',
  'Hospital', 'Nursing Home', 'Diagnostic Centre', 'Clinic',
  'IT Campus', 'IT Hub', 'Tech Park', 'Office Building', 'Co-Working Space',
  'Hotel', 'Serviced Apartments', 'Convention Centre',
  'School', 'College', 'University Campus', 'Research Institute',
  'Manufacturing', 'Factory', 'Warehouse', 'Cold Storage',
  'Port', 'Airport', 'Bus Terminal', 'Railway Station',
  'Defence Manufacturing', 'Government Office', 'Military Base',
  'Mixed Use', 'Residential High-Rise', 'Housing Complex', 'Others',
]

export const CRITICAL_AREAS = [
  'Basement Parking', 'Electrical Sub-station', 'Generator Room', 'Server Room / Data Centre',
  'Fire Control Room', 'Medical Gas Store', 'OT Block', 'ICU', 'NICU',
  'Emergency Ward', 'Pharmacy', 'Kitchen / Cafeteria', 'Boiler Room',
  'Chemical Storage', 'Flammable Liquid Store', 'Transformer Yard', 'Fuel Storage',
  'Loading Dock', 'Receiving Bay', 'Atrium', 'Food Court', 'Lift Shaft',
  'Stairwell', 'Rooftop Plant Room', 'AC Plant Room', 'Diesel Storage',
]
