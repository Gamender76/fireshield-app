export const ROLES = { ADMIN: 'admin', ORGADMIN: 'orgadmin', MANAGER: 'manager', AUDITOR: 'auditor' }

export const demoUsers = [
  { id: 1, name: 'Rajesh Kumar',  role: ROLES.MANAGER,  email: 'rajesh.kumar@phoenix.com',   facility: 'Phoenix Marketcity Bengaluru', initials: 'RK', dept: 'HSE Department',         org: 'Phoenix Group' },
  { id: 2, name: 'Priya Nair',    role: ROLES.AUDITOR,  email: 'priya.nair@auditcorp.in',     facility: 'Phoenix Marketcity Bengaluru', initials: 'PN', dept: 'Audit Division',          org: 'Phoenix Group' },
  { id: 3, name: 'Admin User',    role: ROLES.ADMIN,    email: 'admin@fireaudit.gov.in',       facility: 'All Facilities',              initials: 'AU', dept: 'Platform Administration', org: 'FireShield AI' },
  { id: 4, name: 'Vikram Mehta',  role: ROLES.ORGADMIN, email: 'vikram.mehta@phoenix.com',    facility: 'All Phoenix Facilities',      initials: 'VM', dept: 'Safety & Compliance',     org: 'Phoenix Group' },
]

export const orgAdminUsers = [
  { id:'U101', name:'Vikram Mehta',   org:'Phoenix Group',        role:'orgadmin', email:'vikram.mehta@phoenix.com',   phone:'+91-98100-11001', status:'ACTIVE' },
  { id:'U102', name:'Dr. Nandini Rao',org:'Apollo Hospitals Group',role:'orgadmin', email:'nandini.rao@apollohospitals.com', phone:'+91-98200-22002', status:'ACTIVE' },
  { id:'U103', name:'Karthik Iyer',   org:'Infosys Limited',       role:'orgadmin', email:'karthik.iyer@infosys.com',  phone:'+91-98300-33003', status:'ACTIVE' },
  { id:'U104', name:'Anil Sharma',    org:'DLF Limited',           role:'orgadmin', email:'anil.sharma@dlf.in',        phone:'+91-98400-44004', status:'ACTIVE' },
]

export const allOrgAudits = [
  // Phoenix Group
  { id:'A001', no:'AUD-202606-1089', facility:'Phoenix Marketcity Bengaluru', org:'Phoenix Group', facilityId:'F001', type:'Fire Safety Audit',    status:'IN_PROGRESS', date:'13 Jun 2026', total:148, done:64,  score:78.4, auditor:'Priya Nair',   priority:'HIGH'   },
  { id:'A002', no:'AUD-202606-1092', facility:'Phoenix Marketcity Pune',      org:'Phoenix Group', facilityId:'F011', type:'Pre-Inspection Audit', status:'SCHEDULED',   date:'20 Jun 2026', total:132, done:0,   score:0,    auditor:'Priya Nair',   priority:'NORMAL' },
  { id:'A003', no:'AUD-202606-1094', facility:'Phoenix Palladium Mumbai',     org:'Phoenix Group', facilityId:'F012', type:'NOC Renewal Audit',    status:'SCHEDULED',   date:'25 Jun 2026', total:156, done:0,   score:0,    auditor:'Priya Nair',   priority:'HIGH'   },
  { id:'A004', no:'AUD-202605-1081', facility:'Phoenix Citadel Indore',       org:'Phoenix Group', facilityId:'F013', type:'Self Audit',           status:'APPROVED',    date:'01 Jun 2026', total:118, done:118, score:88.1, auditor:'Priya Nair',   priority:'NORMAL' },
  { id:'A005', no:'AUD-202606-1096', facility:'Phoenix Mall of Asia Bengaluru',org:'Phoenix Group',facilityId:'F014', type:'Fire Safety Audit',    status:'SUBMITTED',   date:'14 Jun 2026', total:168, done:168, score:81.5, auditor:'Priya Nair',   priority:'NORMAL' },
  // Apollo Hospitals
  { id:'A006', no:'AUD-202606-2011', facility:'Apollo Hospital Delhi',        org:'Apollo Hospitals Group', facilityId:'F002', type:'Fire Safety Audit',  status:'APPROVED',  date:'08 Jun 2026', total:180, done:180, score:91.2, auditor:'Ravi Kumar',   priority:'HIGH'   },
  { id:'A007', no:'AUD-202606-2015', facility:'Apollo Hospital Chennai',      org:'Apollo Hospitals Group', facilityId:'F015', type:'NABH Compliance Audit',status:'SUBMITTED',date:'12 Jun 2026', total:165, done:165, score:88.7, auditor:'Ravi Kumar',   priority:'HIGH'   },
  // Infosys
  { id:'A008', no:'AUD-202606-3022', facility:'Infosys Campus Mysuru',       org:'Infosys Limited', facilityId:'F003', type:'Annual Fire Audit',  status:'IN_PROGRESS', date:'18 Jun 2026', total:142, done:90, score:84.3, auditor:'Suresh Pillai', priority:'NORMAL' },
]

export const organizations = [
  { id:'O01', name:'Phoenix Group', industry:'Retail & Commercial', gst:'29AABCP1234Q1ZX', pan:'AABCP1234Q', email:'safety@phoenixgroup.com', phone:'+91-80-4567-8900', city:'Bengaluru', state:'Karnataka', facilities:6, compliance:88, risk:'MEDIUM' },
  { id:'O02', name:'Apollo Hospitals Group', industry:'Healthcare', gst:'07AABCA5678R1ZY', pan:'AABCA5678R', email:'safety@apollohospitals.com', phone:'+91-11-7654-3210', city:'New Delhi', state:'Delhi', facilities:14, compliance:91, risk:'LOW' },
  { id:'O03', name:'Infosys Limited', industry:'Information Technology', gst:'29AABCI9012S1ZZ', pan:'AABCI9012S', email:'safety@infosys.com', phone:'+91-80-2852-0261', city:'Bengaluru', state:'Karnataka', facilities:9, compliance:86, risk:'MEDIUM' },
  { id:'O04', name:'Tata Consultancy Services', industry:'Information Technology', gst:'27AAACT3456T1ZA', pan:'AAACT3456T', email:'safety@tcs.com', phone:'+91-22-6778-9999', city:'Mumbai', state:'Maharashtra', facilities:18, compliance:89, risk:'LOW' },
  { id:'O05', name:'DLF Limited', industry:'Real Estate', gst:'06AAACD7890U1ZB', pan:'AAACD7890U', email:'safety@dlf.in', phone:'+91-124-4769-000', city:'Gurugram', state:'Haryana', facilities:11, compliance:82, risk:'MEDIUM' },
  { id:'O06', name:'Larsen & Toubro', industry:'Manufacturing & EPC', gst:'27AAACL2345V1ZC', pan:'AAACL2345V', email:'safety@lt.com', phone:'+91-22-6776-2000', city:'Mumbai', state:'Maharashtra', facilities:22, compliance:84, risk:'MEDIUM' },
  { id:'O07', name:'Adani Group', industry:'Ports & Logistics', gst:'24AAACA6789W1ZD', pan:'AAACA6789W', email:'safety@adani.com', phone:'+91-79-2555-5555', city:'Ahmedabad', state:'Gujarat', facilities:28, compliance:79, risk:'HIGH' },
  { id:'O08', name:'Prestige Group', industry:'Real Estate', gst:'29AAACP0123X1ZE', pan:'AAACP0123X', email:'safety@prestigegroup.com', phone:'+91-80-2225-4000', city:'Bengaluru', state:'Karnataka', facilities:7, compliance:87, risk:'MEDIUM' },
  { id:'O09', name:'Brigade Group', industry:'Real Estate', gst:'29AAACB4567Y1ZF', pan:'AAACB4567Y', email:'safety@brigadegroup.com', phone:'+91-80-4137-9200', city:'Bengaluru', state:'Karnataka', facilities:5, compliance:85, risk:'LOW' },
  { id:'O10', name:'Bharat Electronics Limited', industry:'Defence & Electronics', gst:'29AAACB8901Z1ZG', pan:'AAACB8901Z', email:'safety@bel.com', phone:'+91-80-2296-3142', city:'Bengaluru', state:'Karnataka', facilities:8, compliance:93, risk:'LOW' },
]

export const mockFacilities = [
  { id:'F001', name:'Phoenix Marketcity Bengaluru', org:'Phoenix Group', type:'Shopping Mall', state:'Karnataka', city:'Bengaluru', risk:'MEDIUM', compliance:88, fri:86.4, noc:'Valid', nocExpiry:'28 Feb 2027', floors:5, basements:2, area:'1,85,000 sqm', occupancy:8000, lastAudit:'01 Jun 2026', due:'20 Jun 2026', lat:'12.9716', lng:'77.5946', head:'Suresh Iyer', coordinator:'Anita Sharma' },
  { id:'F011', name:'Phoenix Marketcity Pune', org:'Phoenix Group', type:'Shopping Mall', state:'Maharashtra', city:'Pune', risk:'LOW', compliance:91, fri:89.3, noc:'Valid', nocExpiry:'31 Mar 2027', floors:4, basements:2, area:'1,65,000 sqm', occupancy:7000, lastAudit:'10 Jun 2026', due:'28 Jun 2026', lat:'18.5204', lng:'73.8567', head:'Vikram Patil', coordinator:'Seema Kulkarni' },
  { id:'F012', name:'Phoenix Palladium Mumbai', org:'Phoenix Group', type:'Shopping Mall', state:'Maharashtra', city:'Mumbai', risk:'MEDIUM', compliance:86, fri:84.7, noc:'Expiring', nocExpiry:'15 Aug 2026', floors:6, basements:2, area:'2,10,000 sqm', occupancy:9500, lastAudit:'05 Jun 2026', due:'20 Jun 2026', lat:'18.9968', lng:'72.8344', head:'Anand Joshi', coordinator:'Priti Shah' },
  { id:'F013', name:'Phoenix Citadel Indore', org:'Phoenix Group', type:'Shopping Mall', state:'Madhya Pradesh', city:'Indore', risk:'LOW', compliance:88, fri:86.1, noc:'Valid', nocExpiry:'28 Feb 2027', floors:4, basements:1, area:'1,25,000 sqm', occupancy:6000, lastAudit:'01 Jun 2026', due:'25 Jun 2026', lat:'22.7196', lng:'75.8577', head:'Rakesh Sharma', coordinator:'Divya Mehta' },
  { id:'F014', name:'Phoenix Mall of Asia Bengaluru', org:'Phoenix Group', type:'Shopping Mall', state:'Karnataka', city:'Bengaluru', risk:'MEDIUM', compliance:83, fri:81.4, noc:'Valid', nocExpiry:'31 Oct 2026', floors:5, basements:3, area:'2,40,000 sqm', occupancy:11000, lastAudit:'14 Jun 2026', due:'30 Jun 2026', lat:'13.1986', lng:'77.7066', head:'Suresh Reddy', coordinator:'Kavya Nair' },
  { id:'F002', name:'Apollo Hospital Delhi', org:'Apollo Hospitals Group', type:'Hospital', state:'Delhi', city:'New Delhi', risk:'MEDIUM', compliance:91, fri:89.1, noc:'Valid', nocExpiry:'30 Sep 2026', floors:10, basements:1, area:'45,000 sqm', occupancy:1200, lastAudit:'08 Jun 2026', due:'15 Jun 2026', lat:'28.6139', lng:'77.2090', head:'Dr. Meena Kapoor', coordinator:'Rajan Singh' },
  { id:'F003', name:'Infosys Campus Mysuru', org:'Infosys Limited', type:'IT Campus', state:'Karnataka', city:'Mysuru', risk:'LOW', compliance:86, fri:84.2, noc:'Valid', nocExpiry:'31 Mar 2027', floors:6, basements:1, area:'3,50,000 sqm', occupancy:15000, lastAudit:'05 Jun 2026', due:'25 Jun 2026', lat:'12.2958', lng:'76.6394', head:'Kiran Rao', coordinator:'Deepa Nair' },
  { id:'F004', name:'Prestige Tech Park Bengaluru', org:'Prestige Group', type:'Tech Park', state:'Karnataka', city:'Bengaluru', risk:'MEDIUM', compliance:87, fri:85.3, noc:'Expiring', nocExpiry:'30 Jul 2026', floors:8, basements:2, area:'2,20,000 sqm', occupancy:12000, lastAudit:'02 Jun 2026', due:'18 Jun 2026', lat:'12.9352', lng:'77.6245', head:'Arun Menon', coordinator:'Preethi Kumar' },
  { id:'F005', name:'L&T Manufacturing Plant Chennai', org:'Larsen & Toubro', type:'Manufacturing', state:'Tamil Nadu', city:'Chennai', risk:'HIGH', compliance:78, fri:74.8, noc:'Valid', nocExpiry:'31 Dec 2026', floors:3, basements:0, area:'85,000 sqm', occupancy:3500, lastAudit:'20 May 2026', due:'10 Jun 2026', lat:'13.0827', lng:'80.2707', head:'Venkat Raman', coordinator:'Sathya Moorthy' },
  { id:'F006', name:'DLF Cyber City Gurugram', org:'DLF Limited', type:'IT Hub', state:'Haryana', city:'Gurugram', risk:'MEDIUM', compliance:82, fri:80.1, noc:'Valid', nocExpiry:'30 Nov 2026', floors:12, basements:3, area:'4,80,000 sqm', occupancy:25000, lastAudit:'15 May 2026', due:'14 Jun 2026', lat:'28.4950', lng:'77.0890', head:'Amit Verma', coordinator:'Kavita Singh' },
  { id:'F007', name:'Adani Mundra Port', org:'Adani Group', type:'Port', state:'Gujarat', city:'Mundra', risk:'HIGH', compliance:79, fri:76.3, noc:'Valid', nocExpiry:'31 Aug 2026', floors:2, basements:0, area:'1,25,000 sqm', occupancy:2000, lastAudit:'10 May 2026', due:'09 Jun 2026', lat:'22.8392', lng:'69.7176', head:'Dilip Shah', coordinator:'Ramesh Patel' },
  { id:'F008', name:'TCS Olympus Campus Mumbai', org:'Tata Consultancy Services', type:'IT Campus', state:'Maharashtra', city:'Mumbai', risk:'LOW', compliance:89, fri:87.4, noc:'Valid', nocExpiry:'28 Feb 2027', floors:9, basements:2, area:'2,75,000 sqm', occupancy:18000, lastAudit:'12 Jun 2026', due:'26 Jun 2026', lat:'19.0760', lng:'72.8777', head:'Rajiv Mehta', coordinator:'Sunita Desai' },
  { id:'F009', name:'BEL Electronics Complex Bengaluru', org:'Bharat Electronics Limited', type:'Defence Manufacturing', state:'Karnataka', city:'Bengaluru', risk:'HIGH', compliance:93, fri:91.2, noc:'Valid', nocExpiry:'31 Jan 2027', floors:4, basements:1, area:'1,10,000 sqm', occupancy:4500, lastAudit:'14 Jun 2026', due:'28 Jun 2026', lat:'13.0358', lng:'77.5640', head:'Col. Ramesh Kumar', coordinator:'Smt. Geetha R' },
  { id:'F010', name:'Brigade Gateway Bengaluru', org:'Brigade Group', type:'Mixed Use', state:'Karnataka', city:'Bengaluru', risk:'LOW', compliance:85, fri:83.6, noc:'Valid', nocExpiry:'30 Oct 2026', floors:14, basements:3, area:'3,20,000 sqm', occupancy:10000, lastAudit:'06 Jun 2026', due:'22 Jun 2026', lat:'12.9816', lng:'77.5501', head:'Sunil Rao', coordinator:'Mala Krishnan' },
]

export const mockAudits = allOrgAudits.filter(a => a.org === 'Phoenix Group')

export const phoenixMallFloors = [
  {
    id:'BF2', name:'Basement 2', level:-2, color:'#6B7280', rooms:8, audited:8, risk:'HIGH',
    rooms_data:[
      { id:'B2-P1', name:'Car Park Zone A', type:'Parking', criticality:'HIGH', assets:{ extinguishers:12, detectors:24, exits:4, hydrants:6 }, audited:true, compliance:72 },
      { id:'B2-P2', name:'Car Park Zone B', type:'Parking', criticality:'HIGH', assets:{ extinguishers:10, detectors:20, exits:3, hydrants:5 }, audited:true, compliance:68 },
      { id:'B2-P3', name:'Car Park Zone C', type:'Parking', criticality:'HIGH', assets:{ extinguishers:8, detectors:18, exits:3, hydrants:4 }, audited:true, compliance:75 },
      { id:'B2-P4', name:'Loading Bay', type:'Service', criticality:'HIGH', assets:{ extinguishers:6, detectors:8, exits:2, hydrants:3 }, audited:true, compliance:65 },
      { id:'B2-S1', name:'Main Substation', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:4, detectors:6, exits:1, hydrants:2 }, audited:true, compliance:88 },
      { id:'B2-S2', name:'Backup Generator Room', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:2 }, audited:true, compliance:91 },
      { id:'B2-W1', name:'Water Tank Room', type:'Utility', criticality:'MEDIUM', assets:{ extinguishers:2, detectors:2, exits:1, hydrants:1 }, audited:true, compliance:85 },
      { id:'B2-S3', name:'Sprinkler Pump Room', type:'Fire Systems', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:1, hydrants:1 }, audited:true, compliance:94 },
    ]
  },
  {
    id:'BF1', name:'Basement 1', level:-1, color:'#4B5563', rooms:10, audited:7, risk:'MEDIUM',
    rooms_data:[
      { id:'B1-P1', name:'Car Park Zone D', type:'Parking', criticality:'HIGH', assets:{ extinguishers:14, detectors:28, exits:5, hydrants:7 }, audited:true, compliance:79 },
      { id:'B1-P2', name:'Car Park Zone E', type:'Parking', criticality:'HIGH', assets:{ extinguishers:12, detectors:24, exits:4, hydrants:6 }, audited:true, compliance:82 },
      { id:'B1-F1', name:'Food Court Storage', type:'Storage', criticality:'HIGH', assets:{ extinguishers:8, detectors:12, exits:2, hydrants:3 }, audited:true, compliance:71 },
      { id:'B1-E1', name:'Electrical Room B1', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:2 }, audited:true, compliance:90 },
      { id:'B1-S1', name:'Security Control Room', type:'Security', criticality:'HIGH', assets:{ extinguishers:2, detectors:3, exits:1, hydrants:1 }, audited:true, compliance:88 },
      { id:'B1-M1', name:'Maintenance Workshop', type:'Service', criticality:'MEDIUM', assets:{ extinguishers:4, detectors:6, exits:2, hydrants:2 }, audited:true, compliance:76 },
      { id:'B1-T1', name:'Tenant Storage Zone 1', type:'Storage', criticality:'MEDIUM', assets:{ extinguishers:5, detectors:8, exits:2, hydrants:2 }, audited:true, compliance:69 },
      { id:'B1-T2', name:'Tenant Storage Zone 2', type:'Storage', criticality:'MEDIUM', assets:{ extinguishers:5, detectors:8, exits:2, hydrants:2 }, audited:false, compliance:0 },
      { id:'B1-R1', name:'Receiving Dock 1', type:'Service', criticality:'MEDIUM', assets:{ extinguishers:3, detectors:4, exits:2, hydrants:1 }, audited:false, compliance:0 },
      { id:'B1-R2', name:'Receiving Dock 2', type:'Service', criticality:'MEDIUM', assets:{ extinguishers:3, detectors:4, exits:2, hydrants:1 }, audited:false, compliance:0 },
    ]
  },
  {
    id:'GF', name:'Ground Floor', level:0, color:'#D32F2F', rooms:15, audited:12, risk:'HIGH',
    rooms_data:[
      { id:'GF-FC', name:'Fire Control Room', type:'Fire Systems', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:4, exits:1, hydrants:1 }, audited:true, compliance:96 },
      { id:'GF-E1', name:'Electrical Room GF', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:2 }, audited:true, compliance:92 },
      { id:'GF-S1', name:'Anchor Store A — Shoppers Stop', type:'Retail', criticality:'HIGH', assets:{ extinguishers:18, detectors:36, exits:6, hydrants:9 }, audited:true, compliance:85 },
      { id:'GF-S2', name:'Anchor Store B — Lifestyle', type:'Retail', criticality:'HIGH', assets:{ extinguishers:16, detectors:32, exits:5, hydrants:8 }, audited:true, compliance:83 },
      { id:'GF-R1', name:'Restaurant Row 1', type:'Food & Beverage', criticality:'HIGH', assets:{ extinguishers:12, detectors:20, exits:4, hydrants:5 }, audited:true, compliance:78 },
      { id:'GF-R2', name:'Restaurant Row 2', type:'Food & Beverage', criticality:'HIGH', assets:{ extinguishers:10, detectors:18, exits:4, hydrants:5 }, audited:true, compliance:76 },
      { id:'GF-A1', name:'Atrium Central', type:'Common Area', criticality:'HIGH', assets:{ extinguishers:8, detectors:16, exits:6, hydrants:4 }, audited:true, compliance:89 },
      { id:'GF-T1', name:'Retail Zone 1 (Shops 1-15)', type:'Retail', criticality:'MEDIUM', assets:{ extinguishers:10, detectors:20, exits:3, hydrants:5 }, audited:true, compliance:81 },
      { id:'GF-T2', name:'Retail Zone 2 (Shops 16-28)', type:'Retail', criticality:'MEDIUM', assets:{ extinguishers:10, detectors:20, exits:3, hydrants:5 }, audited:true, compliance:79 },
      { id:'GF-T3', name:'Retail Zone 3 (Shops 29-42)', type:'Retail', criticality:'MEDIUM', assets:{ extinguishers:10, detectors:20, exits:3, hydrants:5 }, audited:true, compliance:82 },
      { id:'GF-WC', name:'Public Washrooms Block A', type:'Amenity', criticality:'LOW', assets:{ extinguishers:2, detectors:4, exits:2, hydrants:1 }, audited:true, compliance:88 },
      { id:'GF-WC2', name:'Public Washrooms Block B', type:'Amenity', criticality:'LOW', assets:{ extinguishers:2, detectors:4, exits:2, hydrants:1 }, audited:true, compliance:86 },
      { id:'GF-EX1', name:'Emergency Exit Lobby 1', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:2, hydrants:1 }, audited:false, compliance:0 },
      { id:'GF-EX2', name:'Emergency Exit Lobby 2', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:2, hydrants:1 }, audited:false, compliance:0 },
      { id:'GF-EX3', name:'Emergency Exit Lobby 3', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:2, hydrants:1 }, audited:false, compliance:0 },
    ]
  },
  {
    id:'F1', name:'First Floor', level:1, color:'#F57F17', rooms:12, audited:8, risk:'MEDIUM',
    rooms_data:[
      { id:'F1-FC', name:'Food Court (Main)', type:'Food & Beverage', criticality:'HIGH', assets:{ extinguishers:22, detectors:44, exits:8, hydrants:11 }, audited:true, compliance:82 },
      { id:'F1-S1', name:'Anchor Store C — H&M', type:'Retail', criticality:'HIGH', assets:{ extinguishers:14, detectors:28, exits:4, hydrants:7 }, audited:true, compliance:87 },
      { id:'F1-S2', name:'Anchor Store D — Zara', type:'Retail', criticality:'HIGH', assets:{ extinguishers:12, detectors:24, exits:4, hydrants:6 }, audited:true, compliance:85 },
      { id:'F1-E1', name:'Electrical Room F1', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:2 }, audited:true, compliance:93 },
      { id:'F1-R1', name:'Restaurant Block F1', type:'Food & Beverage', criticality:'HIGH', assets:{ extinguishers:16, detectors:28, exits:6, hydrants:8 }, audited:true, compliance:74 },
      { id:'F1-T1', name:'Retail Zone 4 (Shops 43-58)', type:'Retail', criticality:'MEDIUM', assets:{ extinguishers:12, detectors:22, exits:4, hydrants:6 }, audited:true, compliance:80 },
      { id:'F1-T2', name:'Retail Zone 5 (Shops 59-72)', type:'Retail', criticality:'MEDIUM', assets:{ extinguishers:12, detectors:22, exits:4, hydrants:6 }, audited:true, compliance:78 },
      { id:'F1-KZ', name:'Kids Zone', type:'Entertainment', criticality:'CRITICAL', assets:{ extinguishers:8, detectors:14, exits:4, hydrants:4 }, audited:true, compliance:91 },
      { id:'F1-EX1', name:'Emergency Exit Lobby 4', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:2, hydrants:1 }, audited:false, compliance:0 },
      { id:'F1-EX2', name:'Emergency Exit Lobby 5', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:2, detectors:2, exits:2, hydrants:1 }, audited:false, compliance:0 },
      { id:'F1-MG', name:'Management Office', type:'Office', criticality:'LOW', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:1 }, audited:false, compliance:0 },
      { id:'F1-SR', name:'Server Room', type:'IT', criticality:'CRITICAL', assets:{ extinguishers:4, detectors:8, exits:1, hydrants:2 }, audited:false, compliance:0 },
    ]
  },
  {
    id:'F2', name:'Second Floor', level:2, color:'#2E7D32', rooms:10, audited:4, risk:'LOW',
    rooms_data:[
      { id:'F2-MX', name:'PVR Multiplex — Main Lobby', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:10, detectors:20, exits:6, hydrants:5 }, audited:true, compliance:89 },
      { id:'F2-SC1', name:'Screen 1 (250 seats)', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:4, detectors:8, exits:4, hydrants:2 }, audited:true, compliance:92 },
      { id:'F2-SC2', name:'Screen 2 (250 seats)', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:4, detectors:8, exits:4, hydrants:2 }, audited:true, compliance:90 },
      { id:'F2-SC3', name:'Screen 3 (350 seats)', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:5, detectors:10, exits:5, hydrants:3 }, audited:true, compliance:88 },
      { id:'F2-SC4', name:'Screen 4 (150 seats)', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:3, detectors:6, exits:3, hydrants:2 }, audited:false, compliance:0 },
      { id:'F2-SC5', name:'Screen 5 (150 seats)', type:'Entertainment', criticality:'HIGH', assets:{ extinguishers:3, detectors:6, exits:3, hydrants:2 }, audited:false, compliance:0 },
      { id:'F2-PR', name:'Projection Room', type:'IT', criticality:'CRITICAL', assets:{ extinguishers:4, detectors:6, exits:1, hydrants:2 }, audited:false, compliance:0 },
      { id:'F2-R1', name:'Fine Dining Restaurant Block', type:'Food & Beverage', criticality:'HIGH', assets:{ extinguishers:10, detectors:18, exits:4, hydrants:5 }, audited:false, compliance:0 },
      { id:'F2-E1', name:'Electrical Room F2', type:'Electrical', criticality:'CRITICAL', assets:{ extinguishers:3, detectors:4, exits:1, hydrants:2 }, audited:false, compliance:0 },
      { id:'F2-EX', name:'Emergency Exit Lobbies F2', type:'Egress', criticality:'CRITICAL', assets:{ extinguishers:4, detectors:4, exits:4, hydrants:2 }, audited:false, compliance:0 },
    ]
  },
  {
    id:'F3', name:'Third Floor / Terrace', level:3, color:'#01579B', rooms:5, audited:0, risk:'LOW',
    rooms_data:[
      { id:'F3-PA', name:'Assembly Point Zone A', type:'Emergency', criticality:'CRITICAL', assets:{ extinguishers:6, detectors:0, exits:4, hydrants:3 }, audited:false, compliance:0 },
      { id:'F3-PB', name:'Assembly Point Zone B', type:'Emergency', criticality:'CRITICAL', assets:{ extinguishers:4, detectors:0, exits:3, hydrants:2 }, audited:false, compliance:0 },
      { id:'F3-AC', name:'Terrace HVAC Plant Room', type:'Mechanical', criticality:'HIGH', assets:{ extinguishers:6, detectors:8, exits:2, hydrants:3 }, audited:false, compliance:0 },
      { id:'F3-WT', name:'Overhead Water Tanks', type:'Utility', criticality:'HIGH', assets:{ extinguishers:2, detectors:2, exits:1, hydrants:2 }, audited:false, compliance:0 },
      { id:'F3-SO', name:'Solar Panel Area', type:'Utility', criticality:'MEDIUM', assets:{ extinguishers:4, detectors:0, exits:2, hydrants:2 }, audited:false, compliance:0 },
    ]
  }
]

export const mockCAs = [
  { id:'CA001', no:'CA-2026-0234', title:'Blocked emergency exit — Floor 3 East Wing', severity:'CRITICAL', status:'OVERDUE', facility:'Infosys Campus Mysuru', std:'NBC 2016 Cl. 4.2.5', assigned:'Suresh Mehta', raised:'01 Jun 2026', due:'03 Jun 2026', cost:'₹45,000', category:'Means of Escape' },
  { id:'CA002', no:'CA-2026-0235', title:'Fire extinguisher expired — Server Room B', severity:'CRITICAL', status:'IN_PROGRESS', facility:'BEL Electronics Complex', std:'IS 2190:2010', assigned:'Anita Verma', raised:'05 Jun 2026', due:'12 Jun 2026', cost:'₹12,000', category:'Fire Extinguishers' },
  { id:'CA003', no:'CA-2026-0236', title:'Smoke detectors missing — Basement Car Park', severity:'MAJOR', status:'OPEN', facility:'Phoenix Mall Bengaluru', std:'IS 2189 Cl. 8.3', assigned:'Ravi Kumar', raised:'08 Jun 2026', due:'22 Jun 2026', cost:'₹80,000', category:'Fire Detection' },
  { id:'CA004', no:'CA-2026-0237', title:'Exit signage not illuminated — Ground Floor', severity:'MAJOR', status:'CLOSED', facility:'Apollo Hospital Delhi', std:'NBC 2016 Cl. 4.13.2', assigned:'Meena Shah', raised:'02 Jun 2026', due:'09 Jun 2026', cost:'₹18,000', category:'Exit Signage' },
  { id:'CA005', no:'CA-2026-0238', title:'Fire drill not conducted in last 6 months', severity:'MINOR', status:'OPEN', facility:'L&T Manufacturing Plant', std:'NBC 2016 Cl. 4.15', assigned:'Principal Office', raised:'20 May 2026', due:'20 Jun 2026', cost:'₹5,000', category:'Training & Drills' },
  { id:'CA006', no:'CA-2026-0239', title:'Hydrant hose reel missing — Floor 2', severity:'CRITICAL', status:'OVERDUE', facility:'DLF Cyber City Gurugram', std:'IS 3844', assigned:'Mohan Verma', raised:'28 May 2026', due:'04 Jun 2026', cost:'₹35,000', category:'Hydrant System' },
  { id:'CA007', no:'CA-2026-0240', title:'Fire control room unattended during audit hours', severity:'MAJOR', status:'IN_PROGRESS', facility:'Phoenix Mall Bengaluru', std:'NBC 2016 Cl. 6.1', assigned:'Security Head', raised:'10 Jun 2026', due:'17 Jun 2026', cost:'₹0', category:'Control Room' },
]

export const mockNotifications = [
  { id:'N1', title:'Audit Due in 3 Days', body:'Phoenix Mall Bengaluru self-audit is due on 20 Jun 2026. Auditor Priya Nair assigned.', time:'2 min ago', type:'AUDIT_DUE', read:false },
  { id:'N2', title:'Fire NOC Expiring in 45 Days', body:'Prestige Tech Park Bengaluru NOC expires on 30 Jul 2026. Renewal action required.', time:'1 hour ago', type:'NOC_ALERT', read:false },
  { id:'N3', title:'Critical Finding Unresolved', body:'CA-2026-0234 at Infosys Campus — Blocked fire exit still unresolved. Escalated to Manager.', time:'3 hours ago', type:'CRITICAL_FINDING', read:false },
  { id:'N4', title:'Hydrant Inspection Overdue', body:'Quarterly hydrant inspection at Adani Mundra Port is overdue by 12 days.', time:'Yesterday', type:'INSPECTION_DUE', read:true },
  { id:'N5', title:'New Audit Assigned', body:'You have been assigned a Pre-Inspection audit at Apollo Hospital Delhi due 15 Jun 2026.', time:'Yesterday', type:'AUDIT_ASSIGNED', read:true },
  { id:'N6', title:'Compliance Score Improved', body:'Infosys Campus Mysuru compliance improved from 82% to 86% after last corrective actions.', time:'2 days ago', type:'SCORE_UPDATE', read:true },
  { id:'N7', title:'Document Expiry Alert', body:'Electrical Safety Certificate for L&T Plant Chennai expires in 22 days.', time:'2 days ago', type:'DOC_EXPIRY', read:true },
]

export const aiResponses = {
  default:`Based on applicable standards (NBC 2016, IS 2189, IS 2190, OISD), here is my analysis:\n\n**Key Compliance Points:**\n• Review clause-specific requirements for your facility type\n• Ensure evidence documentation for all inspections\n• Maintain service logs with contractor certification\n• Schedule quarterly reviews with fire safety officer\n\n💡 I can generate a specific checklist or CAPA for this finding.`,
  hospital:`**Hospital Fire Safety — NBC 2016 + NABH Standards**\n\n🏥 **Mandatory Requirements:**\n• Min 2 fire exits per floor, min width 2.0m\n• Fire compartmentation every 2,000 sqm max\n• Automatic sprinkler in all areas except ICU/OT (halon)\n• 2-hour fire rating for all structural elements\n• Pressurised staircases for buildings >15m\n• Emergency generator switchover within 10 seconds\n• Fire alarm zoning: each ward = separate addressable zone\n\n**NABH Specific:**\n• Monthly fire drills mandatory (documented)\n• All staff trained in RACE & PASS protocols\n• Patient evacuation plan displayed every floor\n• Dedicated fire warden per 20-bed ward\n\n**Critical Areas:**\nICU, OT, NICU, Pharmacy, Medical Gas Manifold, Generator Room`,
  extinguisher:`**Fire Extinguisher Standards — IS 2190:2010**\n\n🧯 **Placement Requirements:**\n• Class A (wood/paper): 1 per 150 sqm, max travel 23m\n• Class B (liquids): 1 per 75 sqm, max travel 9m\n• Class C (electrical): CO₂ mandatory, 1 per panel\n• Mount handle at 1.0–1.5m from floor level\n\n**Inspection Schedule:**\n• Monthly: Pressure gauge (green zone), seal intact, tag current\n• Annual: Full service by BIS-certified agency\n• Every 3 years: Hydraulic pressure test\n• Every 5 years: Complete overhaul and recharge\n\n**Selection by Hazard:**\n• General areas → ABC Dry Powder (4kg min)\n• Server/Electrical → CO₂ (4.5kg min)\n• Kitchen/Cooking → Wet Chemical (6L)\n• Flammable storage → AFFF Foam (9L)`,
  detector:`**Fire Detector Standards — IS 2189:2008**\n\n🔥 **Coverage Areas:**\n• Smoke Detector: 1 per 60 sqm (flat ceiling ≤3m)\n• Heat Detector: 1 per 40 sqm (kitchens, boiler rooms)\n• Multi-sensor: 1 per 80 sqm (high-value areas)\n• Beam Detector: 1 unit covers up to 100m length\n\n**Placement Rules (IS 2189 Cl. 8):**\n• Max distance from wall: 7.5m (smoke), 5.3m (heat)\n• Min clearance above ceiling: 25mm\n• Max from ceiling: 600mm (heat), 400mm (smoke)\n• Not within 500mm of air supply diffusers\n• Staircase: 1 detector per landing, top of stairwell\n\n**System Requirements:**\n• Addressable system mandatory for buildings >15m\n• Battery backup: 24hr standby + 30min alarm\n• Monthly functional test + annual comprehensive test`,
  nbc:`**NBC 2016 — Part 4 Fire & Life Safety Key Clauses**\n\n📋 **Occupancy Classification:**\n• Group A: Residential | Group B: Educational\n• Group C: Institutional (hospitals) | Group D: Assembly\n• Group E: Business | Group F: Mercantile (malls)\n• Group G: Industrial | Group H: Storage | Group J: Hazardous\n\n**Critical Requirements by Height:**\n• <15m: 1 staircase, basic fire detection\n• 15–30m: 2 staircases, automatic sprinkler, pressurisation\n• 30–45m: High-rise provisions, refuge areas every 15 floors\n• >45m: Super high-rise, helicopter landing pad, dual fire lifts\n\n**Exit Width Calculation:**\n• Occupant load × 0.005m per person for stairs\n• Minimum corridor: 1.5m (occ load ≤50), 2.0m (>50)\n• Travel distance: 30m (non-sprinklered), 45m (sprinklered)`,
}

export const suggestions = [
  'NBC 2016 exit requirements for hospitals?',
  'How many detectors per 100 sqm?',
  'PESO requirements for LPG storage',
  'OISD-116 compliance checklist for refineries',
  'Generate CAPA for blocked fire exit',
  'NBC 2016 occupancy classification guide',
]

export const adminStats = {
  totalOrgs: 10, totalFacilities: 25, totalBuildings: 50,
  totalUsers: 100, totalAudits: 842, openFindings: 47,
  closedFindings: 328, riskScore: 68, complianceScore: 82, readinessScore: 74,
  auditsByMonth: [38,45,52,48,61,72,58,65,70,55,68,74],
  facilitiesByState: [
    { state:'Karnataka', count:8 },{ state:'Maharashtra', count:5 },{ state:'Delhi', count:4 },
    { state:'Gujarat', count:3 },{ state:'Tamil Nadu', count:3 },{ state:'Haryana', count:2 },
  ],
  riskDist: [{ label:'Low', count:12, color:'#2E7D32' },{ label:'Medium', count:9, color:'#F57F17' },{ label:'High', count:4, color:'#D32F2F' }],
  complianceTrend: [72,74,76,75,78,80,82],
}

export const facilityDocuments = [
  { id:'D1', name:'Fire Floor Plan', type:'Floor Plan', icon:'🗺️', uploaded:'15 Mar 2026', uploadDate:'15 Mar 2026', expiry:'15 Mar 2027', status:'VALID', pages:12 },
  { id:'D2', name:'Approved Fire Plan', type:'Fire Plan', icon:'📐', uploaded:'10 Jan 2026', uploadDate:'10 Jan 2026', expiry:'10 Jan 2027', status:'VALID', pages:28 },
  { id:'D3', name:'Architectural Drawing', type:'Drawing', icon:'📋', uploaded:'05 Apr 2025', uploadDate:'05 Apr 2025', expiry:'05 Apr 2026', status:'EXPIRED', pages:45 },
  { id:'D4', name:'Evacuation Plan', type:'Evacuation', icon:'🚨', uploaded:'20 Feb 2026', uploadDate:'20 Feb 2026', expiry:'20 Feb 2027', status:'VALID', pages:6 },
  { id:'D5', name:'Occupancy Certificate', type:'Certificate', icon:'🏛️', uploaded:'12 Aug 2023', uploadDate:'12 Aug 2023', expiry:'12 Aug 2028', status:'VALID', pages:3 },
  { id:'D6', name:'Fire NOC', type:'NOC', icon:'✅', uploaded:'15 Mar 2026', uploadDate:'15 Mar 2026', expiry:'15 Mar 2027', status:'VALID', pages:5 },
  { id:'D7', name:'Electrical Safety Certificate', type:'Certificate', icon:'⚡', uploaded:'01 Dec 2025', uploadDate:'01 Dec 2025', expiry:'01 Dec 2026', status:'VALID', pages:8 },
  { id:'D8', name:'Emergency Response Plan', type:'ERP', icon:'🚒', uploaded:'10 Apr 2026', uploadDate:'10 Apr 2026', expiry:'10 Apr 2027', status:'VALID', pages:22 },
]
