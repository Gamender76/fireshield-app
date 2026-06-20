// ============================================================
// REFERENCE DATA LAYER — powered by Building Classification
// Repository, NBC 2016 Master Requirements Repository, and
// Product Knowledge Base
// ============================================================

// ── PRIMARY CATEGORIES (17) ─────────────────────────────────
export const primaryCategories = [
  'Government Buildings',
  'Public Sector Undertakings',
  'Healthcare',
  'Educational',
  'Commercial',
  'Mercantile',
  'Industrial',
  'Storage',
  'Transportation',
  'Residential',
  'Hospitality',
  'Assembly',
  'Hazardous Occupancy',
  'Critical Infrastructure',
  'Security & Defence',
  'Heritage & Culture',
  'Specialized',
]

// ── SECONDARY CATEGORIES ────────────────────────────────────
export const secondaryCategories = {
  'Government Buildings': ['Central Government', 'State Government', 'Judiciary', 'Local Government'],
  'Public Sector Undertakings': ['Power Sector', 'Oil & Gas', 'Steel', 'Heavy Engineering', 'Gas', 'Coal', 'Telecom', 'Banking'],
  'Healthcare': ['Hospitals', 'Specialised', 'Support'],
  'Educational': ['Schools', 'Colleges', 'Universities', 'Research', 'Libraries', 'Hostels'],
  'Commercial': ['Offices', 'IT / Tech Parks'],
  'Mercantile': ['Malls', 'Retail', 'Wholesale'],
  'Industrial': ['Automobile', 'Chemical', 'Steel / Metal', 'Textiles', 'Food Processing', 'Cement', 'Paper & Pulp', 'Rubber / Tyre', 'Plastics', 'Paint', 'Printing'],
  'Storage': ['Warehouses', 'Cold Storage', 'Logistics', 'Grain', 'Hazardous'],
  'Transportation': ['Airports', 'Railways', 'Bus', 'Ports', 'Roads'],
  'Residential': ['Apartments', 'Government Housing', 'Residential Towers'],
  'Hospitality': ['Hotels', 'Convention', 'Guest Houses'],
  'Assembly': ['Entertainment', 'Sports', 'Religious', 'Auditorium', 'Exhibition'],
  'Hazardous Occupancy': ['Oil & Gas', 'Explosives', 'Pyrotechnics', 'Chemical', 'Aerosol'],
  'Critical Infrastructure': ['Power Generation', 'Data Centres', 'Telecom', 'Water'],
  'Security & Defence': ['Police', 'Fire Services', 'Paramilitary', 'Defence (Army)', 'Defence (Navy)', 'Defence (Air Force)', 'Prisons'],
  'Heritage & Culture': ['Heritage', 'Museums', 'Archives'],
  'Specialized': ['Telecom Infrastructure', 'Space', 'Defence Production', 'Forensics', 'Mortuary / Crematorium', 'Nuclear', 'Solar'],
}

// ── BUILDING TYPES with authority + NBC occupancy ───────────
// Keyed by "Primary|Secondary" → array of building type objects
export const buildingTypeMap = {
  'Government Buildings|Central Government': [
    { type:'Parliament Complex', nbc:'D-2', risk:'VERY_HIGH', authority:'CPWD + CISF Fire Wing', nocAuth:'NDMC / CPWD internal', specialStds:[] },
    { type:'Union Ministry Building', nbc:'E-1', risk:'HIGH', authority:'CPWD + Delhi Fire Service', nocAuth:'Delhi Fire Service', specialStds:[] },
    { type:'Central Government Press', nbc:'G-1', risk:'HIGH', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Government Buildings|State Government': [
    { type:'State Secretariat', nbc:'E-2', risk:'HIGH', authority:'State Fire Services', nocAuth:'State FS — HQ level', specialStds:[] },
    { type:'District Collector Office', nbc:'E-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'District Fire Officer', specialStds:[] },
    { type:'Municipal Corporation Office', nbc:'E-1', risk:'MEDIUM', authority:'Municipal Fire Brigade', nocAuth:'Municipal Fire Wing', specialStds:[] },
  ],
  'Healthcare|Hospitals': [
    { type:'Government District Hospital', nbc:'C-1', risk:'HIGH', authority:'State Fire Services + State Health Dept', nocAuth:'State Fire Services', specialStds:['NABH'] },
    { type:'Multi-Speciality Private Hospital', nbc:'C-1', risk:'HIGH', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:['NABH'] },
    { type:'AIIMS / Government Medical College', nbc:'C-1', risk:'HIGH', authority:'State FS + CPWD', nocAuth:'State Fire Services', specialStds:['NABH','AERB'] },
    { type:'Community Health Centre / PHC', nbc:'C-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State FS (if mandated)', specialStds:[] },
  ],
  'Healthcare|Specialised': [
    { type:'Psychiatric Hospital', nbc:'C-4', risk:'HIGH', authority:'State FS + Mental Health Authority', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Cancer Hospital', nbc:'C-1', risk:'HIGH', authority:'State FS + AERB', nocAuth:'State FS + AERB', specialStds:['AERB'] },
  ],
  'Healthcare|Support': [
    { type:'Blood Bank', nbc:'C-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Medical Diagnostic Centre', nbc:'C-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Educational|Schools': [
    { type:'Government Primary / Middle School', nbc:'B-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Private CBSE / ICSE School', nbc:'B-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'School with Hostel', nbc:'B-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Educational|Colleges': [
    { type:'Engineering College / Polytechnic', nbc:'B-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Government Degree College', nbc:'B-2', risk:'LOW', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Educational|Universities': [
    { type:'Central University', nbc:'B-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'IIT / IIM / NIT Campus', nbc:'B-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Commercial|Offices': [
    { type:'Small Office Building (up to 15m)', nbc:'E-1', risk:'LOW', authority:'State FS / Municipal Fire Authority', nocAuth:'State FS or Municipal Fire Wing', specialStds:[] },
    { type:'Mid-Rise Office Tower (15m–45m)', nbc:'E-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'High-Rise Office Tower (>45m)', nbc:'E-2', risk:'HIGH', authority:'State FS — HQ level', nocAuth:'State FS — senior officer level', specialStds:[] },
  ],
  'Commercial|IT / Tech Parks': [
    { type:'IT Park Building', nbc:'E-3', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'IT SEZ Campus', nbc:'E-3', risk:'MEDIUM', authority:'State FS + STPI/SEZ', nocAuth:'State FS + SEZ Authority', specialStds:[] },
    { type:'Tier 3/4 Data Centre', nbc:'E-3', risk:'HIGH', authority:'State FS + MeitY', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Mercantile|Malls': [
    { type:'Community Shopping Centre', nbc:'F-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Regional Shopping Mall (>50,000 sqm)', nbc:'F-1', risk:'HIGH', authority:'State FS — HQ level', nocAuth:'State FS — senior level', specialStds:[] },
  ],
  'Mercantile|Retail': [
    { type:'Standalone Departmental Store', nbc:'F-2', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Petrol / CNG Fuel Station', nbc:'F-4', risk:'HIGH', authority:'PESO + State Fire Services', nocAuth:'PESO + State FS', specialStds:['PESO'] },
  ],
  'Industrial|Automobile': [
    { type:'Automobile Assembly Plant', nbc:'G-1', risk:'HIGH', authority:'State FS + Factory Inspector', nocAuth:'State Fire Services', specialStds:[] },
    { type:'EV Battery Manufacturing Plant', nbc:'G-1', risk:'HIGH', authority:'State FS + Factory Inspector', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Industrial|Chemical': [
    { type:'Bulk Drug / API Pharmaceutical Plant', nbc:'G-2', risk:'HIGH', authority:'State FS + PESO', nocAuth:'State FS + PESO', specialStds:['PESO'] },
    { type:'Chlor-Alkali / Chemical Plant', nbc:'G-2', risk:'VERY_HIGH', authority:'State FS + PESO + Factory Inspector', nocAuth:'State FS + PESO', specialStds:['PESO'] },
    { type:'Fertilizer Plant', nbc:'G-2', risk:'VERY_HIGH', authority:'State FS + PESO + Factory Inspector', nocAuth:'State FS + PESO', specialStds:['PESO','OISD'] },
  ],
  'Storage|Warehouses': [
    { type:'Ambient General Warehouse', nbc:'H-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'High-Bay Racked Warehouse (>8m)', nbc:'H-1', risk:'HIGH', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'E-Commerce Fulfilment Centre', nbc:'H-1', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Storage|Cold Storage': [
    { type:'Commodity Cold Storage (Ammonia)', nbc:'H-2', risk:'HIGH', authority:'State FS + PESO', nocAuth:'State FS + PESO', specialStds:['PESO'] },
  ],
  'Transportation|Airports': [
    { type:'International Airport Terminal', nbc:'D-4', risk:'HIGH', authority:'DGCA + AAI Fire Services', nocAuth:'State FS (terminal) + DGCA (airside)', specialStds:['DGCA'] },
    { type:'Domestic Airport Terminal', nbc:'D-4', risk:'HIGH', authority:'DGCA + AAI Fire Services', nocAuth:'State FS + DGCA', specialStds:['DGCA'] },
  ],
  'Transportation|Railways': [
    { type:'Railway Station (A1/A Category)', nbc:'D-4', risk:'HIGH', authority:'Indian Railways Fire Safety + State FS', nocAuth:'State FS (building NOC)', specialStds:[] },
    { type:'Metro Station', nbc:'D-4', risk:'HIGH', authority:'CMRS + State Fire Services', nocAuth:'State FS + CMRS', specialStds:[] },
  ],
  'Residential|Apartments': [
    { type:'Low-Rise Apartment (up to 15m)', nbc:'A-3', risk:'LOW', authority:'State FS / Municipal', nocAuth:'State FS or local authority', specialStds:[] },
    { type:'Mid-Rise Apartment (15m–45m)', nbc:'A-3', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'High-Rise Apartment Tower (>45m)', nbc:'A-3', risk:'HIGH', authority:'State FS — HQ level', nocAuth:'State FS — senior officer', specialStds:[] },
  ],
  'Hospitality|Hotels': [
    { type:'Budget Hotel / Lodge (1–2 Star)', nbc:'A-4', risk:'LOW', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Mid-Range Hotel (3 Star)', nbc:'A-4', risk:'MEDIUM', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
    { type:'Premium / Luxury Hotel (5 Star)', nbc:'A-4', risk:'HIGH', authority:'State FS — HQ level', nocAuth:'State FS — senior level', specialStds:[] },
  ],
  'Hospitality|Convention': [
    { type:'Convention Centre / Exhibition Hall', nbc:'D-2', risk:'HIGH', authority:'State FS + Police NOC', nocAuth:'State FS + Police', specialStds:[] },
    { type:'Community / Marriage Hall', nbc:'D-4', risk:'MEDIUM', authority:'State FS / Municipal', nocAuth:'State FS or local authority', specialStds:[] },
  ],
  'Assembly|Entertainment': [
    { type:'Multiplex / Cinema Complex', nbc:'D-1', risk:'HIGH', authority:'State FS + CBFC', nocAuth:'State FS + CBFC', specialStds:[] },
    { type:'Standalone Cinema Hall', nbc:'D-1', risk:'HIGH', authority:'State FS + Entertainment Dept', nocAuth:'State FS + State Entertainment', specialStds:[] },
  ],
  'Assembly|Religious': [
    { type:'Temple Complex', nbc:'D-4', risk:'HIGH', authority:'State FS + Religious Trust + Police', nocAuth:'State FS + Police NOC', specialStds:[] },
    { type:'Mosque / Dargah', nbc:'D-4', risk:'MEDIUM', authority:'State FS + Waqf Board', nocAuth:'State FS', specialStds:[] },
  ],
  'Hazardous Occupancy|Oil & Gas': [
    { type:'LPG Bottling Plant', nbc:'J-2', risk:'VERY_HIGH', authority:'PESO', nocAuth:'PESO licence + State FS', specialStds:['PESO','OISD'] },
    { type:'Petroleum Storage Depot', nbc:'J-1', risk:'VERY_HIGH', authority:'PESO + State FS', nocAuth:'PESO + State FS', specialStds:['PESO','OISD'] },
  ],
  'Critical Infrastructure|Power Generation': [
    { type:'Thermal Power Plant', nbc:'G-4', risk:'VERY_HIGH', authority:'CEA + Internal Plant Fire Services', nocAuth:'State FS (admin) + CEA', specialStds:['CEA','OISD'] },
    { type:'Nuclear Power Plant', nbc:'J-4', risk:'EXTREME', authority:'AERB', nocAuth:'AERB clearance only', specialStds:['AERB'] },
  ],
  'Critical Infrastructure|Data Centres': [
    { type:'Tier 3/4 Data Centre (Hyperscale)', nbc:'E-3', risk:'HIGH', authority:'State FS + MeitY', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Heritage & Culture|Museums': [
    { type:'National / State Museum', nbc:'D-2', risk:'HIGH', authority:'State Fire Services', nocAuth:'State Fire Services', specialStds:[] },
  ],
  'Heritage & Culture|Heritage': [
    { type:'ASI-Protected Heritage Monument', nbc:'D-2', risk:'HIGH', authority:'ASI + State Fire Services', nocAuth:'State FS + ASI heritage clearance', specialStds:[] },
  ],
}

// ── NBC OCCUPANCY GROUPS ─────────────────────────────────────
export const occupancyGroups = {
  'A-1': { group:'A', label:'Lodging Houses', desc:'Paying guest, boarding, tourist lodges' },
  'A-2': { group:'A', label:'Private Dwellings', desc:'Individual houses, bungalows, villas' },
  'A-3': { group:'A', label:'Apartment Houses', desc:'Multi-family residential, towers' },
  'A-4': { group:'A', label:'Hotels', desc:'Hotel sleeping accommodation component' },
  'A-5': { group:'A', label:'Dormitories', desc:'College, factory, military dormitories' },
  'A-6': { group:'A', label:'Hostels', desc:'Student and staff hostels' },
  'B-1': { group:'B', label:'Primary / Secondary Schools', desc:'Government and private schools' },
  'B-2': { group:'B', label:'Colleges & Universities', desc:'Degree colleges, technical institutes' },
  'B-3': { group:'B', label:'Training Institutes', desc:'ITIs, skill development centres' },
  'B-4': { group:'B', label:'Research Laboratories', desc:'CSIR, DRDO (non-classified), university labs' },
  'C-1': { group:'C', label:'Hospitals', desc:'Government, private, specialised hospitals' },
  'C-2': { group:'C', label:'Nursing Homes & Clinics', desc:'Nursing homes, polyclinics, day-surgery' },
  'C-3': { group:'C', label:'Old Age Homes', desc:'Care homes, rehabilitation centres' },
  'C-4': { group:'C', label:'Psychiatric Hospitals', desc:'Mental health institutes, de-addiction centres' },
  'C-5': { group:'C', label:'Prisons', desc:'Jails, remand centres' },
  'D-1': { group:'D', label:'Cinema Halls', desc:'Multiplexes, single-screen theatres' },
  'D-2': { group:'D', label:'Auditoriums', desc:'Auditoriums, convention centres' },
  'D-3': { group:'D', label:'Stadiums', desc:'Sports arenas, mass gathering venues' },
  'D-4': { group:'D', label:'Places of Worship / Restaurants', desc:'Temples, mosques, churches, restaurants, food courts' },
  'D-5': { group:'D', label:'Restaurants & Food Courts', desc:'Commercial dining with kitchen operations' },
  'D-6': { group:'D', label:'Exhibition Centres', desc:'Trade fair grounds, expo centres' },
  'E-1': { group:'E', label:'Office Buildings (up to 45m)', desc:'Low to mid-rise office buildings' },
  'E-2': { group:'E', label:'High-Rise Office Towers', desc:'Buildings above 45m' },
  'E-3': { group:'E', label:'Data Centres / IT Parks', desc:'Server rooms, data centres, IT parks' },
  'E-4': { group:'E', label:'Banks', desc:'Banks and financial institutions' },
  'F-1': { group:'F', label:'Shopping Malls', desc:'Atrium malls, shopping centres' },
  'F-2': { group:'F', label:'Retail Stores', desc:'Departmental stores, standalone retail' },
  'F-3': { group:'F', label:'Wholesale Markets', desc:'Mandis, wholesale markets' },
  'F-4': { group:'F', label:'Petrol / CNG Stations', desc:'Fuel retail stations' },
  'G-1': { group:'G', label:'General Manufacturing', desc:'Automobile, consumer goods, light engineering' },
  'G-2': { group:'G', label:'Chemical Process', desc:'Pharmaceutical, chemical, solvent-based' },
  'G-3': { group:'G', label:'Food Processing', desc:'Rice mills, flour mills, food factories' },
  'G-4': { group:'G', label:'Heavy Industry', desc:'Steel, cement, mining' },
  'H-1': { group:'H', label:'General Warehouses', desc:'Ambient storage, logistics parks' },
  'H-2': { group:'H', label:'Cold Storage', desc:'Ammonia refrigerant — dual toxic and fire hazard' },
  'H-3': { group:'H', label:'Grain Storage', desc:'FCI godowns, grain silos' },
  'H-4': { group:'H', label:'Container Depots', desc:'Logistics hubs, container freight stations' },
  'J-1': { group:'J', label:'Petroleum Storage', desc:'OISD 117 primary; PESO; Foam suppression' },
  'J-2': { group:'J', label:'LPG Facilities', desc:'OISD 144; PESO; BLEVE scenario' },
  'J-3': { group:'J', label:'Explosives', desc:'PESO + DM; Explosives Act; Barricading is primary' },
  'J-4': { group:'J', label:'High-Hazard Chemical', desc:'PESO + Factory Inspector; MAH notification' },
  'J-5': { group:'J', label:'Fertilizer Plants', desc:'OISD; PESO (ammonia); MAH status' },
}

// ── NBC HEIGHT-BASED TRIGGER RULES ──────────────────────────
export const heightRules = [
  {
    id:'HR-01', thresholdMetres: 0, label:'All Buildings',
    requirements:['Means of escape', 'Fire extinguishers', 'Exit signage', 'Emergency lighting', 'Fire detection & alarm', 'Emergency preparedness'],
  },
  {
    id:'HR-02', thresholdMetres: 15, label:'Above 15 m',
    requirements:['Wet riser system mandatory', 'Fire lift mandatory (min 544 kg)', 'First-aid hose reels on each floor', 'Staircase enclosure (fire-rated)', 'Fire pump (Main + Jockey + Diesel standby)'],
  },
  {
    id:'HR-03', thresholdMetres: 24, label:'Above 24 m',
    requirements:['Wet riser becomes mandatory (dry riser sufficient for 15–24m residential only)'],
  },
  {
    id:'HR-04', thresholdMetres: 30, label:'Above 30 m',
    requirements:['Staircase pressurisation system mandatory', 'Lift lobby pressurisation mandatory'],
  },
  {
    id:'HR-05', thresholdMetres: 45, label:'Above 45 m',
    requirements:['Automatic sprinklers mandatory throughout', 'Refuge areas mandatory (every 15 floors)', 'Fire Control Centre (FCC) mandatory — staffed at all times'],
  },
]

// ── OCCUPANCY-BASED ADDITIONAL QUESTIONS ────────────────────
export const occupancyAdditions = {
  'C': { // Institutional / Hospital
    label:'Group C — Institutional Requirements',
    items:[
      'Horizontal exits are mandatory — allow evacuation between fire compartments without exiting the building',
      'Oxygen system fire safety protocol is in place (pipe pressure, valve isolation)',
      'Non-ambulatory patient evacuation procedure documented and practiced',
      'Corridor width in hospital wards is minimum 2.4m to allow bed movement',
      'Nurse call system is linked to fire alarm panel (combined alert)',
      'AERB compliance verified for radiotherapy and nuclear medicine areas (if applicable)',
    ],
  },
  'D': { // Assembly
    label:'Group D — Assembly Requirements',
    items:[
      'Occupant load calculated per NBC Part 4, Table 20',
      'Panic hardware (push bars) installed on all exit doors where OL > 50',
      'Public address (PA) system operational and connected to fire alarm panel',
      'Smoke exhaust system operational for atrium / enclosed assembly areas',
      'CBFC fire NOC obtained for cinema / multiplex (mandatory for film certification)',
      'Minimum 2 exits provided from all assembly areas',
    ],
  },
  'F': { // Mercantile / Mall
    label:'Group F — Mercantile Requirements',
    items:[
      'Atrium smoke exhaust system is operational and tested — critical life-safety system',
      'Food court commercial kitchen suppression system (IS 15683 / Wet Chemical) operational',
      'Sprinklers provided on all shop fronts and in individual shop units',
      'Fire Control Centre (FCC) operational and manned during building occupancy hours',
      'PESO approval current for petrol / CNG station component (if present)',
    ],
  },
  'G': { // Industrial
    label:'Group G — Industrial Requirements',
    items:[
      'Maximum travel distance to exit is 22.5m for high-hazard industrial areas',
      'Factory Inspector inspection under Factories Act is current (separate from State FS NOC)',
      'EX-proof electrical installation in all classified zones',
      'PESO compliance current for solvents / chemicals above statutory thresholds',
      'OISD standards applicable — checked and complied with',
    ],
  },
  'H': { // Storage
    label:'Group H — Storage Requirements',
    items:[
      'Sprinkler hazard classification (LH/OH/HH) confirmed per IS 15105 based on commodity',
      'Rack storage height documented — ESFR required if racks exceed 8m',
      'ESFR / in-rack sprinklers provided for rack storage above 8m height',
      'Commodity hazard data sheets (MSDS) available for all stored materials',
    ],
  },
  'J': { // Hazardous
    label:'Group J — Hazardous Occupancy Requirements',
    items:[
      'PESO licence is current — primary authority for petroleum, LPG, and explosives',
      'OISD standard compliance confirmed (OISD 116/117/144 as applicable)',
      'EX-proof electrical mandatory in all classified zones — verified',
      'Gas detection system operational throughout hazardous areas',
      'Muster station identified and communicated to all occupants',
      'Foam suppression system tested and agent at full quantity (for petroleum storage)',
      'Tank farm dike is structurally sound and free from blockages (for tank farms)',
    ],
  },
}

// ── SPECIAL STANDARDS MODULES ────────────────────────────────
export const specialStandardsModules = {
  NABH: {
    label:'NABH — National Accreditation Board for Hospitals',
    questions:[
      'Fire NOC is currently valid — NABH FMS condition cannot be met without valid NOC',
      'Fire safety committee is constituted with minutes of last meeting available',
      'Fire drill records for previous 12 months show minimum 2 drills conducted',
      'All staff have completed fire safety training in previous 12 months',
      'Evacuation plan is current (updated within last 12 months) and displayed on each floor',
      'Fire detection and suppression systems are operational — NABH FMS requirement',
    ],
  },
  PESO: {
    label:'PESO — Petroleum and Explosives Safety Organisation',
    questions:[
      'PESO licence is current and displayed at the facility entrance',
      'Foam system agent inventory is at 100% — verified by AMC vendor',
      'EX-proof electrical certification is current for all classified zones',
      'Emergency shower and eyewash stations are operational in chemical handling areas',
      'Vapour detection system is operational and tested monthly',
      'Tank farm dike capacity is confirmed as 110% of the largest tank volume',
      'Muster station is identified, marked, and included in emergency response plan',
    ],
  },
  OISD: {
    label:'OISD — Oil Industry Safety Directorate',
    questions:[
      'OISD 116/117 requirements for petroleum storage are complied with',
      'OISD 144 requirements for LPG installation are complied with (where applicable)',
      'Foam suppression system design conforms to OISD 117 (for tank farms)',
      'Process safety management system is in place per OISD standards',
    ],
  },
  CEA: {
    label:'CEA — Central Electricity Authority',
    questions:[
      'CEA Regulations 2010 compliance verified for electrical installations in plant areas',
      'Cable gallery fire detection and automatic suppression (or isolation) is provided',
      'Turbine hall fire suppression system is operational',
      'Switchyard fire safety per OISD 141 is maintained',
      'Transformer oil pit and drainage system prevents oil fire spread',
    ],
  },
  AERB: {
    label:'AERB — Atomic Energy Regulatory Board',
    questions:[
      'AERB clearance for radiotherapy / nuclear medicine installation is current',
      'Radioactive material handling area fire protocols are in place',
      'Fire system in radiation areas is AERB-approved type (not water — use CO2 or clean agent)',
      'Access control for radiation areas is integrated with fire evacuation plan',
    ],
  },
  DGCA: {
    label:'DGCA — Directorate General of Civil Aviation',
    questions:[
      'DGCA ARFF (Aircraft Rescue and Fire Fighting) certification is current for the airport category',
      'ARFF vehicles are available in the required quantity per airport category',
      'Foam agent inventory is at 100% per DGCA CAR Section 9 requirement',
      'ARFF response time: fire vehicles reach any runway point within 3 minutes — test record available',
    ],
  },
}

// ── NBC DYNAMIC CHECKLIST ITEMS ──────────────────────────────
// Selected from NBC Master Requirements Repository
// Each item: { id, group, sub, q, std, risk, height, occupancy, response, aiVerifiable, doc }
// height: null = all; 15 = >15m; 30 = >30m; 45 = >45m
// occupancy: null = all; 'C' = institutional; 'D' = assembly; etc.
export const nbcChecklistItems = [
  // BUILDING INFORMATION
  { id:'NBC-003', group:'Building Info', sub:'General', q:'Nature of occupancy / land use is correctly declared per NBC Part 4, Table 1.', std:'NBC Part 4, Cl. 3.1', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Occupancy Certificate' },
  { id:'NBC-006', group:'Building Info', sub:'Dimensions', q:'Overall height of building from grade level is correctly recorded.', std:'NBC Part 4, Cl. 3.4.7.1', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Elevation Drawing' },
  { id:'NBC-015', group:'Building Info', sub:'Approach', q:'Fire appliance access road is clear of obstruction at all times.', std:'NBC Part 4, Cl. 3.4.6.5', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-016', group:'Building Info', sub:'Approach', q:'Fire appliance access road can bear minimum 18-tonne load of fire tenders.', std:'NBC Part 4, Cl. 3.4.6.5', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Structural Certificate' },

  // MEANS OF ESCAPE
  { id:'NBC-021', group:'Means of Escape', sub:'Exit Provision', q:'Number of exits provided is as required for the occupant load of each floor (min 2 exits for OL > 50).', std:'NBC Part 4, Cl. 4.1, Table 20', risk:'CRITICAL', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Floor Plan with Exit Count' },
  { id:'NBC-022', group:'Means of Escape', sub:'Exit Provision', q:'Exit routes are free from obstruction at all times.', std:'NBC Part 4, Cl. 4.5', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-023', group:'Means of Escape', sub:'Exit Provision', q:'Exit routes do not pass through areas of high hazard.', std:'NBC Part 4, Cl. 4.2', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Floor Plan Review' },
  { id:'NBC-024', group:'Means of Escape', sub:'Travel Distance', q:'Travel distance from any point to nearest exit complies with NBC limits (max 22.5m–45m based on occupancy).', std:'NBC Part 4, Cl. 4.2, Table 20', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Floor Plan with Travel Distance' },
  { id:'NBC-032', group:'Means of Escape', sub:'Exit Doors', q:'Exit doors open in the direction of egress (outward swinging).', std:'NBC Part 4, Cl. 4.4.1', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-033', group:'Means of Escape', sub:'Exit Doors', q:'Minimum clear width of exit door is 900mm.', std:'NBC Part 4, Cl. 4.4.2', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Door Width Measurement' },
  { id:'NBC-034', group:'Means of Escape', sub:'Exit Doors', q:'Exit doors are NOT locked or bolted during occupancy hours.', std:'NBC Part 4, Cl. 4.4.3', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-036', group:'Means of Escape', sub:'Exit Doors', q:'Exit doors are provided with panic hardware (push bars) for assembly areas where OL > 50.', std:'NBC Part 4, Cl. 4.4.5', risk:'HIGH', height:null, occupancy:'D', response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-038', group:'Means of Escape', sub:'Corridors', q:'Exit corridor minimum width meets NBC requirement (min 1.5m educational; 2.4m hospital).', std:'NBC Part 4, Cl. 4.5, Table 21', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Floor Plan, Measurement' },
  { id:'NBC-039', group:'Means of Escape', sub:'Corridors', q:'Hospital corridor width is minimum 2.4m to allow bed and stretcher movement.', std:'NBC Part 4, Cl. 4.5, Table 21', risk:'CRITICAL', height:null, occupancy:'C', response:'Numeric', aiVerifiable:false, doc:'Floor Plan, Measurement' },
  { id:'NBC-042', group:'Means of Escape', sub:'Corridors', q:'No storage is present in exit corridors.', std:'NBC Part 4, Cl. 4.5', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },

  // STAIRCASES
  { id:'NBC-043', group:'Staircases', sub:'General', q:'Number of staircases provided is as required for building height and occupancy.', std:'NBC Part 4, Cl. 4.6, Table 21', risk:'CRITICAL', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Floor Plan — Staircase Count' },
  { id:'NBC-044', group:'Staircases', sub:'General', q:'Staircases are of enclosed type for buildings above 15m.', std:'NBC Part 4, Cl. 4.6.2', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Floor Plan, Site Photographs' },
  { id:'NBC-045', group:'Staircases', sub:'Dimensions', q:'Staircase width is minimum 1.5m for high-rise buildings above 15m.', std:'NBC Part 4, Cl. 4.6, Table 21', risk:'HIGH', height:15, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Staircase Width Measurement' },
  { id:'NBC-052', group:'Staircases', sub:'Fire Rating', q:'Staircase enclosure walls have minimum 2-hour fire resistance rating.', std:'NBC Part 4, Cl. 4.6.2', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Construction Certificate' },
  { id:'NBC-053', group:'Staircases', sub:'Fire Rating', q:'Staircase enclosure doors are fire-rated with self-closing mechanisms.', std:'NBC Part 4, Cl. 4.6.2', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Door Certificate, Site Photographs' },
  { id:'NBC-054', group:'Staircases', sub:'General', q:'Staircase does not have combustible materials stored on landings or treads.', std:'NBC Part 4, Cl. 4.6', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-056', group:'Staircases', sub:'Pressurisation', q:'Staircase pressurisation system is installed and operational (required above 30m).', std:'NBC Part 4, Cl. 4.5, 4.6', risk:'CRITICAL', height:30, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Pressurisation Test Report' },

  // EXIT SIGNAGE
  { id:'NBC-057', group:'Exit Signage', sub:'General', q:'Exit signs are provided above all exit doors.', std:'NBC Part 4, Cl. 4.9; IS 12349', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-058', group:'Exit Signage', sub:'General', q:'Exit signs are illuminated and visible under both normal and emergency lighting.', std:'NBC Part 4, Cl. 4.9', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-060', group:'Exit Signage', sub:'General', q:'Directional arrows on exit signs point correctly in the direction of egress.', std:'NBC Part 4, Cl. 4.9', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-063', group:'Exit Signage', sub:'General', q:'EXIT signs are NOT blocked by furniture, equipment, or decoration.', std:'NBC Part 4, Cl. 4.9', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-064', group:'Exit Signage', sub:'General', q:'Fire escape route map is displayed prominently on each floor.', std:'NBC Part 4, Cl. 4.9; Annex D', risk:'MEDIUM', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },

  // EMERGENCY LIGHTING
  { id:'NBC-065', group:'Emergency Lighting', sub:'General', q:'Emergency lighting is installed in all exit routes and staircases.', std:'NBC Part 4, Cl. 4.10; IS 11360', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-066', group:'Emergency Lighting', sub:'General', q:'Emergency lighting provides minimum 10 lux on the floor of the escape route.', std:'NBC Part 4, Cl. 4.10', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Lux Measurement Record' },
  { id:'NBC-067', group:'Emergency Lighting', sub:'General', q:'Emergency lighting switches to battery within 0.5 seconds of normal power failure.', std:'NBC Part 4, Cl. 4.10', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Changeover Test Certificate' },
  { id:'NBC-068', group:'Emergency Lighting', sub:'General', q:'Emergency lighting battery backup provides minimum 90 minutes of operation.', std:'NBC Part 4, Cl. 4.10', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Battery Duration Test Record' },
  { id:'NBC-069', group:'Emergency Lighting', sub:'General', q:'Emergency lighting is tested monthly and results are recorded.', std:'NBC Part 4, Cl. 4.10; IS 11360', risk:'MEDIUM', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Monthly Test Register' },

  // SMOKE MANAGEMENT
  { id:'NBC-072', group:'Smoke Management', sub:'Basement', q:'Mechanical smoke ventilation is provided for basements (min 6 air changes/hour).', std:'NBC Part 4, Cl. 4.11, 4.12', risk:'HIGH', height:null, occupancy:'BASEMENT', response:'YesNo', aiVerifiable:false, doc:'Mechanical Drawing, Inspection Report' },
  { id:'NBC-074', group:'Smoke Management', sub:'Staircase', q:'Staircase pressurisation system is installed and operational (required above 30m).', std:'NBC Part 4, Cl. 4.5', risk:'CRITICAL', height:30, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Pressurisation Test Report' },
  { id:'NBC-075', group:'Smoke Management', sub:'Lift Lobby', q:'Lift lobby pressurisation system is operational (required above 15m).', std:'NBC Part 4, Cl. 4.5', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Pressurisation Test Report' },
  { id:'NBC-080', group:'Smoke Management', sub:'Atrium', q:'Smoke exhaust system provided for atrium and large open floor areas. (Required for malls, large assembly areas.)', std:'NBC Part 4, Cl. 4.11', risk:'CRITICAL', height:null, occupancy:'DF', response:'YesNo', aiVerifiable:false, doc:'Mechanical Drawing, Test Record' },
  { id:'NBC-078', group:'Smoke Management', sub:'HVAC', q:'Air handling units shut down automatically on fire alarm activation.', std:'NBC Part 4, Cl. 3.4.14', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Integrated Test Record' },

  // FIRE DETECTION
  { id:'NBC-083', group:'Fire Detection', sub:'General', q:'Automatic fire detection and alarm system is installed throughout the building.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Installation Certificate' },
  { id:'NBC-084', group:'Fire Detection', sub:'Detectors', q:'Smoke detectors are installed in all habitable and accessible areas.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Installation Plan, Site Photographs' },
  { id:'NBC-086', group:'Fire Detection', sub:'Detectors', q:'All detectors are operational — no fault indication on the control panel.', std:'NBC Part 4, Cl. 5.1.7', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'FACP Status Photograph' },
  { id:'NBC-087', group:'Fire Detection', sub:'Detectors', q:'Detector heads are clean and free from dust, paint, and physical obstruction.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-091', group:'Fire Detection', sub:'FACP', q:'Fire Alarm Control Panel (FACP) is operational with no active fault or trouble indication.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'FACP Display Photograph' },
  { id:'NBC-092', group:'Fire Detection', sub:'FACP', q:'FACP has battery backup for minimum 24-hour standby and 30-minute alarm.', std:'NBC Part 4, Cl. 5.1.7; IS 2189, Cl. 8.4', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Battery Test Certificate' },
  { id:'NBC-095', group:'Fire Detection', sub:'FACP', q:'Annual maintenance contract (AMC) for fire detection system is in place and current.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'AMC Certificate' },
  { id:'NBC-096', group:'Fire Detection', sub:'FACP', q:'Annual full system test certificate is available for the fire detection system.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Annual Test Certificate' },

  // FIRE ALARM
  { id:'NBC-097', group:'Fire Alarm', sub:'Manual Call Points', q:'Manual call points (break-glass) are installed at each floor level and staircase exit.', std:'NBC Part 4, Cl. 5.1.7.2; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Installation Plan, Site Photographs' },
  { id:'NBC-098', group:'Fire Alarm', sub:'Manual Call Points', q:'Manual call point travel distance does not exceed 30m from any occupied area.', std:'NBC Part 4, Cl. 5.1.7.2; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Floor Plan with Measurement' },
  { id:'NBC-101', group:'Fire Alarm', sub:'Sounders', q:'Alarm sounders are installed on each floor and provide adequate sound coverage.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Installation Plan, Sound Level Test' },
  { id:'NBC-102', group:'Fire Alarm', sub:'Sounders', q:'Alarm sounder sound level is minimum 65 dB(A) at 4m or 5 dB above ambient noise level.', std:'NBC Part 4, Cl. 5.1.7; IS 2189', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Sound Level Measurement Record' },
  { id:'NBC-104', group:'Fire Alarm', sub:'PA System', q:'Public address (PA) system is provided and connected to the fire alarm panel.', std:'NBC Part 4, Cl. 5.1.7.3', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'PA System Diagram, Test Record' },

  // FIRE EXTINGUISHERS
  { id:'NBC-108', group:'Fire Extinguishers', sub:'Provision', q:'Fire extinguishers are provided at designated locations throughout the building.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-109', group:'Fire Extinguishers', sub:'Provision', q:'Extinguisher type is appropriate for the class of fire risk in each area (ABC / CO₂ / Wet Chemical).', std:'NBC Part 4, Cl. 5.1.13; IS 2190, Table 1', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Extinguisher Type Report' },
  { id:'NBC-110', group:'Fire Extinguishers', sub:'Provision', q:'Minimum one extinguisher is provided for every 200 sqm of floor area.', std:'NBC Part 4, Cl. 5.1.13', risk:'HIGH', height:null, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Extinguisher Count, Area Calculation' },
  { id:'NBC-112', group:'Fire Extinguishers', sub:'Provision', q:'CO₂ extinguishers are provided adjacent to all electrical panels and server rooms.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-113', group:'Fire Extinguishers', sub:'Provision', q:'Wet chemical (Class F) extinguisher is provided in all commercial kitchens with cooking oil.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'CRITICAL', height:null, occupancy:'DF', response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-114', group:'Fire Extinguishers', sub:'Condition', q:'All extinguishers carry valid annual service tag.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Service Tag Photographs' },
  { id:'NBC-116', group:'Fire Extinguishers', sub:'Condition', q:'Pressure gauge on all extinguishers is in the green operating zone.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Pressure Gauge Photographs' },
  { id:'NBC-117', group:'Fire Extinguishers', sub:'Condition', q:'Safety pin and tamper seal on all extinguishers are intact.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-120', group:'Fire Extinguishers', sub:'Accessibility', q:'Extinguishers are readily accessible and NOT obstructed by storage or furniture.', std:'NBC Part 4, Cl. 5.1.13; IS 2190', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },

  // HYDRANT SYSTEM
  { id:'NBC-122', group:'Hydrant System', sub:'Wet Riser', q:'Internal wet riser system is installed (mandatory for buildings above 15m).', std:'NBC Part 4, Cl. 5.1.2, Table 7; IS 3844', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Riser Installation Certificate' },
  { id:'NBC-125', group:'Hydrant System', sub:'Landing Valves', q:'Landing valves are provided on each floor of the wet riser.', std:'NBC Part 4, Cl. 5.1.2; IS 3844', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-126', group:'Hydrant System', sub:'Landing Valves', q:'Landing valves are operational and free from leakage.', std:'NBC Part 4, Cl. 5.1.2; IS 3844', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Operational Test Record' },
  { id:'NBC-128', group:'Hydrant System', sub:'Fire Hose', q:'Fire hose (min 15m) is provided in hose cabinet at each landing valve point.', std:'NBC Part 4, Cl. 5.1.5; IS 636', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-132', group:'Hydrant System', sub:'Fire Hose', q:'Hose cabinet is accessible and NOT locked during occupancy hours.', std:'NBC Part 4, Cl. 5.1.5', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-133', group:'Hydrant System', sub:'Hose Reels', q:'First-aid hose reels are provided on each floor (required above 15m).', std:'NBC Part 4, Cl. 5.1.4; IS 12458', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-136', group:'Hydrant System', sub:'Yard Hydrants', q:'External yard hydrants are provided around the building perimeter (max 45m spacing).', std:'NBC Part 4, Cl. 5.1.11; IS 3844', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Plan, Site Photographs' },
  { id:'NBC-139', group:'Hydrant System', sub:'System Pressure', q:'Hydrant system pressure at top-floor landing valve is minimum 3.5 kg/cm² during operation.', std:'NBC Part 4, Cl. 5.1.9; IS 3844', risk:'CRITICAL', height:15, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Pressure Test Record' },
  { id:'NBC-140', group:'Hydrant System', sub:'System Test', q:'Hydrant system is operationally tested quarterly and records are maintained.', std:'NBC Part 4, Cl. 5.1.2; IS 3844', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Quarterly Test Log' },

  // SPRINKLER SYSTEM
  { id:'NBC-141', group:'Sprinkler System', sub:'General', q:'Automatic sprinkler system is installed as required by NBC 2016 (mandatory above 45m, malls, hospitals, assembly buildings).', std:'NBC Part 4, Cl. 5.1.6, Table 7; IS 15105', risk:'CRITICAL', height:45, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Installation Certificate' },
  { id:'NBC-142', group:'Sprinkler System', sub:'General', q:'Sprinkler heads are free from paint, dust, or any coating.', std:'NBC Part 4, Cl. 5.1.6; IS 15105', risk:'CRITICAL', height:null, occupancy:'SPRINKLER', response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-143', group:'Sprinkler System', sub:'General', q:'No obstruction exists within 450mm below any sprinkler deflector.', std:'NBC Part 4, Cl. 5.1.6; IS 15105', risk:'CRITICAL', height:null, occupancy:'SPRINKLER', response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-145', group:'Sprinkler System', sub:'Control Valve', q:'Sprinkler main control valve is in the OPEN position and secured.', std:'NBC Part 4, Cl. 5.1.6; IS 15105', risk:'CRITICAL', height:null, occupancy:'SPRINKLER', response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-150', group:'Sprinkler System', sub:'Maintenance', q:'Annual inspection certificate for the sprinkler system is available.', std:'NBC Part 4, Cl. 5.1.6; IS 15105', risk:'CRITICAL', height:null, occupancy:'SPRINKLER', response:'YesNo', aiVerifiable:false, doc:'Annual Inspection Certificate' },

  // FIRE PUMPS
  { id:'NBC-152', group:'Fire Pumps', sub:'Main Pump', q:'Main electric fire pump is operational and starts in both manual and automatic modes.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Operational Test Record' },
  { id:'NBC-155', group:'Fire Pumps', sub:'Jockey Pump', q:'Jockey pump maintains system pressure and cycles correctly within set limits.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Pressure Set Point Test Record' },
  { id:'NBC-156', group:'Fire Pumps', sub:'Diesel Standby', q:'Diesel standby fire pump is provided.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Pump Specification Sheet' },
  { id:'NBC-157', group:'Fire Pumps', sub:'Diesel Standby', q:'Diesel standby pump starts automatically within 10 seconds of mains failure.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Auto-Start Test Record with Timing' },
  { id:'NBC-158', group:'Fire Pumps', sub:'Diesel Standby', q:'Diesel fuel tank has adequate supply for minimum 6 hours of pump operation.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Fuel Level Inspection Record' },
  { id:'NBC-162', group:'Fire Pumps', sub:'Maintenance', q:'Weekly fire pump test is carried out and results are recorded.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Weekly Test Log' },
  { id:'NBC-163', group:'Fire Pumps', sub:'Maintenance', q:'Annual pump performance test confirms design flow and pressure are met.', std:'NBC Part 4, Cl. 5.1.9; IS 15301', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Annual Performance Test Record' },

  // FIRE WATER STORAGE
  { id:'NBC-164', group:'Fire Water Storage', sub:'General', q:'Fire water storage tank capacity meets NBC minimum requirement per Table 7.', std:'NBC Part 4, Cl. 5.1.1, Table 7', risk:'CRITICAL', height:15, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Tank Capacity Calculation' },
  { id:'NBC-165', group:'Fire Water Storage', sub:'General', q:'Fire water storage tank is exclusively dedicated to firefighting — NOT shared with domestic supply.', std:'NBC Part 4, Cl. 5.1.1', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Tank Labelling Photographs' },
  { id:'NBC-167', group:'Fire Water Storage', sub:'General', q:'Fire water tank has automatic refilling arrangement from main water supply.', std:'NBC Part 4, Cl. 5.1.1(d)', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Plumbing Diagram, Inspection' },

  // ELECTRICAL SAFETY
  { id:'NBC-171', group:'Electrical Safety', sub:'Cables', q:'Fire-retardant low-smoke (FRLS) cables are used for all fire system wiring.', std:'NBC Part 4, Cl. 3.4.16; IS 17047', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Cable Specification Certificate' },
  { id:'NBC-173', group:'Electrical Safety', sub:'Cables', q:'No bare or improperly insulated wiring is exposed in any area.', std:'NBC Part 4, Cl. 3.4.16', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-176', group:'Electrical Safety', sub:'Standby Power', q:'DG set is provided as standby power for all fire safety systems.', std:'NBC Part 4, Cl. 5.1.10', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'DG Set Specification Sheet' },
  { id:'NBC-177', group:'Electrical Safety', sub:'Standby Power', q:'DG set starts automatically within 15 seconds of mains failure.', std:'NBC Part 4, Cl. 5.1.10', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Auto-Start Test Record' },
  { id:'NBC-178', group:'Electrical Safety', sub:'Standby Power', q:'DG set has adequate fuel capacity for minimum 6 hours of operation.', std:'NBC Part 4, Cl. 5.1.10', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Fuel Level Inspection Record' },

  // FIRE COMPARTMENTATION
  { id:'NBC-182', group:'Fire Compartmentation', sub:'Fire Doors', q:'Fire doors are provided at all fire compartment boundaries.', std:'NBC Part 4, Cl. 3.4.12', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-183', group:'Fire Compartmentation', sub:'Fire Doors', q:'All fire doors are self-closing with functional automatic door closers.', std:'NBC Part 4, Cl. 3.4.12', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-184', group:'Fire Compartmentation', sub:'Fire Doors', q:'Fire doors are NOT propped open or held in the open position.', std:'NBC Part 4, Cl. 3.4.12', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-186', group:'Fire Compartmentation', sub:'Fire Doors', q:'Intumescent seals on fire doors are intact and complete — no gaps or damage.', std:'NBC Part 4, Cl. 3.4.12', risk:'HIGH', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },

  // FIRE LIFT
  { id:'NBC-189', group:'Fire Lift', sub:'General', q:'Fire lift (firefighting lift) is provided (mandatory above 15m).', std:'NBC Part 4, Cl. 4.14', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Lift Schedule, Site Photographs' },
  { id:'NBC-193', group:'Fire Lift', sub:'General', q:'Fire lift has firefighter control key switch at ground floor.', std:'NBC Part 4, Cl. 4.14.3', risk:'HIGH', height:15, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
  { id:'NBC-194', group:'Fire Lift', sub:'General', q:'Fire lift returns to ground floor automatically on activation of fire alarm.', std:'NBC Part 4, Cl. 4.14.3', risk:'CRITICAL', height:15, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Integrated Operational Test Record' },

  // REFUGE AREA
  { id:'NBC-196', group:'Refuge Area', sub:'General', q:'Refuge areas are provided at every 15 floors above 45m height.', std:'NBC Part 4, Cl. 4.14.8; Annex E', risk:'HIGH', height:45, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Floor Plan, Site Photographs' },
  { id:'NBC-197', group:'Refuge Area', sub:'General', q:'Refuge area has minimum net clear floor area of 15 sqm.', std:'NBC Part 4, Cl. 4.14.8', risk:'HIGH', height:45, occupancy:null, response:'Numeric', aiVerifiable:false, doc:'Measured Floor Plan' },
  { id:'NBC-198', group:'Refuge Area', sub:'General', q:'Refuge area is free from storage, equipment, and obstruction.', std:'NBC Part 4, Cl. 4.14.8', risk:'HIGH', height:45, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },

  // EMERGENCY PREPAREDNESS
  { id:'EP-001', group:'Emergency Preparedness', sub:'ERP', q:'Emergency Response Plan (ERP) is documented, current (within 12 months), and displayed on each floor.', std:'NBC Part 4, Cl. 10.1', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Emergency Response Plan Document' },
  { id:'EP-002', group:'Emergency Preparedness', sub:'Fire Wardens', q:'Fire wardens are appointed in writing — minimum 1 per floor or 1 per 20 persons.', std:'NBC Part 4, Cl. 10.4', risk:'MAJOR', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Fire Warden Appointment Letter' },
  { id:'EP-003', group:'Emergency Preparedness', sub:'Drills', q:'Fire evacuation drill has been conducted within the last 6 months — records with timing available.', std:'NBC Part 4, Cl. 10.5', risk:'CRITICAL', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Fire Drill Record with Attendance' },
  { id:'EP-004', group:'Emergency Preparedness', sub:'Drills', q:'All fire wardens have received fire safety training within the last 12 months.', std:'NBC Part 4, Cl. 10.6', risk:'MAJOR', height:null, occupancy:null, response:'YesNo', aiVerifiable:false, doc:'Training Attendance Register' },
  { id:'EP-005', group:'Emergency Preparedness', sub:'Assembly', q:'Assembly areas (muster points) are clearly marked, signed, and free of obstruction.', std:'NBC Part 4, Cl. 10.3', risk:'MAJOR', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs of Assembly Points' },
  { id:'EP-006', group:'Emergency Preparedness', sub:'Contacts', q:'Emergency contact numbers (local fire station, police, ambulance) are prominently displayed.', std:'NBC Part 4, Cl. 10.2', risk:'MEDIUM', height:null, occupancy:null, response:'YesNo', aiVerifiable:true, doc:'Site Photographs' },
]

// ── DYNAMIC CHECKLIST GENERATOR ──────────────────────────────
// Returns filtered checklist items based on building profile
export function generateChecklist(buildingProfile) {
  const { heightMetres = 0, nbcGroup = '', hasBasement = false, hasSprinkler = false } = buildingProfile
  const group = nbcGroup ? nbcGroup.charAt(0) : ''

  return nbcChecklistItems.filter(item => {
    // Height filter
    if (item.height !== null && heightMetres < item.height) return false
    // Occupancy filter
    if (item.occupancy === 'BASEMENT' && !hasBasement) return false
    if (item.occupancy === 'SPRINKLER' && !hasSprinkler && heightMetres < 45) return false
    if (item.occupancy && item.occupancy !== 'BASEMENT' && item.occupancy !== 'SPRINKLER' && item.occupancy !== 'DF') {
      if (!item.occupancy.includes(group)) return false
    }
    if (item.occupancy === 'DF' && !['D','F'].includes(group) && !['Hotel','Mall','Hospital','Food Court'].some(t => (buildingProfile.buildingType || '').includes(t))) return false
    return true
  })
}

// ── NOC READINESS CALCULATOR ─────────────────────────────────
export function calculateNOCReadiness({ complianceScore, docCompleteness, openCriticalCAPAs, allAMCsCurrent }) {
  let score = 0
  score += (complianceScore / 100) * 40
  score += (docCompleteness / 100) * 20
  score += openCriticalCAPAs === 0 ? 25 : Math.max(0, 25 - openCriticalCAPAs * 8)
  score += allAMCsCurrent ? 15 : 5
  const pct = Math.round(score)
  let status, color
  if (pct >= 85) { status = 'NOC READY'; color = 'text-green-600 bg-green-50' }
  else if (pct >= 70) { status = 'ALMOST READY'; color = 'text-blue-600 bg-blue-50' }
  else if (pct >= 50) { status = 'NEEDS IMPROVEMENT'; color = 'text-amber-600 bg-amber-50' }
  else { status = 'NOT READY'; color = 'text-red-600 bg-red-50' }
  return { score: pct, status, color }
}

// ── STATE FIRE AUTHORITY DIRECTORY ───────────────────────────
export const stateFireAuthorities = [
  { state:'Andhra Pradesh', dept:'AP Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Karnataka', dept:'Karnataka Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Maharashtra', dept:'Maharashtra Fire Services / Municipal Fire Brigades', adminDept:'Home / Urban Development' },
  { state:'Tamil Nadu', dept:'Tamil Nadu Fire and Rescue Services', adminDept:'Home Department' },
  { state:'Delhi', dept:'Delhi Fire Service', adminDept:'Home Dept, GNCT Delhi' },
  { state:'Gujarat', dept:'Gujarat State Disaster Management / Fire Services', adminDept:'Home Department' },
  { state:'Telangana', dept:'Telangana State Disaster Response and Fire Services', adminDept:'Home Department' },
  { state:'Kerala', dept:'Kerala Fire and Rescue Services', adminDept:'Home Department' },
  { state:'Uttar Pradesh', dept:'Uttar Pradesh Fire Services', adminDept:'Home Department' },
  { state:'West Bengal', dept:'West Bengal Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Rajasthan', dept:'Rajasthan Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Punjab', dept:'Punjab Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Haryana', dept:'Haryana Fire Services', adminDept:'Home Department' },
  { state:'Madhya Pradesh', dept:'Madhya Pradesh Fire Services', adminDept:'Home Department' },
  { state:'Odisha', dept:'Odisha Fire Service', adminDept:'Home Department' },
  { state:'Bihar', dept:'Bihar Fire Services', adminDept:'Home Department' },
  { state:'Jharkhand', dept:'Jharkhand Fire Services', adminDept:'Home Department' },
  { state:'Chhattisgarh', dept:'Chhattisgarh Fire Services', adminDept:'Home Department' },
  { state:'Assam', dept:'Assam Fire and Emergency Services', adminDept:'Home and Political Dept' },
  { state:'Himachal Pradesh', dept:'Himachal Pradesh Fire Services', adminDept:'Home Department' },
  { state:'Uttarakhand', dept:'Uttarakhand Fire Services', adminDept:'Home Department' },
  { state:'Goa', dept:'Goa Fire and Emergency Services', adminDept:'Home Department' },
  { state:'Chandigarh', dept:'Chandigarh Fire Service', adminDept:'Home Dept, UT Chandigarh' },
  { state:'Puducherry', dept:'Puducherry Fire and Rescue Services', adminDept:'Home Dept, UT Puducherry' },
]

// ── CAPA DEADLINE BY RISK LEVEL ──────────────────────────────
export const capaDeadlines = {
  CRITICAL: 7,
  HIGH: 30,
  MEDIUM: 60,
  LOW: 90,
}

// ── COMPLIANCE SCORE BANDS ────────────────────────────────────
export const scoreBands = [
  { min:90, max:100, label:'Excellent', desc:'NOC Ready', color:'text-green-600', bg:'bg-green-50' },
  { min:75, max:89,  label:'Good', desc:'Minor improvements needed', color:'text-blue-600', bg:'bg-blue-50' },
  { min:60, max:74,  label:'Moderate', desc:'Multiple high-risk findings', color:'text-amber-600', bg:'bg-amber-50' },
  { min:40, max:59,  label:'Poor', desc:'Urgent corrective action required', color:'text-orange-600', bg:'bg-orange-50' },
  { min:0,  max:39,  label:'Critical Risk', desc:'Immediate escalation required', color:'text-red-600', bg:'bg-red-50' },
]

export function getScoreBand(score) {
  return scoreBands.find(b => score >= b.min && score <= b.max) || scoreBands[scoreBands.length - 1]
}
