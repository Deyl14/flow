/* ═══════════════════════════════════════════════
   Cambridgeshire Admin Portal — App State & Data
   ═══════════════════════════════════════════════ */

'use strict';

/* ── SERVICES (Only 2 offered) ── */
const SERVICES = {
  ABA_THERAPY: { id: 'aba', label: 'ABA Therapy', color: 'service-aba' },
  PLAYGROUP:   { id: 'playgroup', label: 'Playgroup', color: 'service-playgroup' }
};

/* ── THERAPISTS ── */
const THERAPISTS = [
  { id: 'T001', name: 'Dr. Santos',  specialty: 'ABA Therapy',  service: 'aba' },
  { id: 'T002', name: 'Dr. Mendoza', specialty: 'ABA Therapy',  service: 'aba' },
  { id: 'T003', name: 'Ms. Rivera',  specialty: 'Playgroup Lead',service: 'playgroup' },
  { id: 'T004', name: 'Ms. Dela Cruz',specialty:'Playgroup Lead',service: 'playgroup' },
];

/* ── STUDENTS ── */
const students = [
  { id:'STU-2025-001', name:'Mateo Reyes',     age:4, service:'aba',       guardian:'David Reyes',    status:'active' },
  { id:'STU-2025-002', name:'Sofia Cruz',      age:3, service:'playgroup',  guardian:'Elena Cruz',     status:'active' },
  { id:'STU-2025-003', name:'Isabella Garcia', age:5, service:'aba',        guardian:'Ana Garcia',     status:'active' },
  { id:'STU-2025-004', name:'Elijah Torres',   age:4, service:'playgroup',  guardian:'Mark Torres',    status:'active' },
  { id:'STU-2024-089', name:'Liam Fernandez',  age:6, service:'aba',        guardian:'Jose Fernandez', status:'completed' },
];

/* ── ENROLLMENTS ── */
const enrollments = [
  { id:'EN-2025-001', studentName:'Olivia Santos',    guardian:'Maria Santos',   service:'playgroup', dateSubmitted:'Oct 12, 2025', status:'pending' },
  { id:'EN-2025-002', studentName:'Mateo Reyes',      guardian:'David Reyes',    service:'aba',       dateSubmitted:'Oct 11, 2025', status:'active' },
  { id:'EN-2025-003', studentName:'Sofia Cruz',       guardian:'Elena Cruz',     service:'playgroup', dateSubmitted:'Oct 10, 2025', status:'completed' },
  { id:'EN-2025-004', studentName:'Lucas Mendoza',    guardian:'Jose Mendoza',   service:'aba',       dateSubmitted:'Oct 09, 2025', status:'rejected' },
  { id:'EN-2025-005', studentName:'Isabella Garcia',  guardian:'Ana Garcia',     service:'aba',       dateSubmitted:'Oct 08, 2025', status:'pending' },
  { id:'EN-2025-006', studentName:'Elijah Torres',    guardian:'Mark Torres',    service:'playgroup', dateSubmitted:'Oct 07, 2025', status:'active' },
  { id:'EN-2025-007', studentName:'Amelia Flores',    guardian:'Rosa Flores',    service:'playgroup', dateSubmitted:'Oct 06, 2025', status:'pending' },
];

/* ── APPOINTMENTS ── */
const appointments = [
  { id:'APT-001', studentId:'STU-2025-001', studentName:'Mateo Reyes',     service:'aba',       therapist:'Dr. Santos',   date:'Oct 25, 2025', time:'09:00 AM – 10:30 AM', status:'confirmed' },
  { id:'APT-002', studentId:'STU-2025-003', studentName:'Isabella Garcia',  service:'aba',       therapist:'Dr. Mendoza',  date:'Oct 25, 2025', time:'11:00 AM – 12:00 PM', status:'pending' },
  { id:'APT-003', studentId:'STU-2025-002', studentName:'Sofia Cruz',       service:'playgroup', therapist:'Ms. Rivera',   date:'Oct 26, 2025', time:'01:00 PM – 02:30 PM', status:'confirmed' },
  { id:'APT-004', studentId:'STU-2025-004', studentName:'Elijah Torres',    service:'playgroup', therapist:'Ms. Dela Cruz',date:'Oct 26, 2025', time:'02:30 PM – 04:00 PM', status:'pending' },
];

/* ── SESSIONS ── */
const sessions = [
  { id:'SES-101', studentId:'STU-2025-001', studentName:'Mateo Reyes',    service:'aba',       therapist:'Dr. Santos',  date:'Oct 24, 2025', duration:90, goals:'Improved joint attention; completed 3-step instructions.', observations:'Cooperative throughout. Minimal maladaptive behavior.', reportLogged:true },
  { id:'SES-102', studentId:'STU-2025-003', studentName:'Isabella Garcia', service:'aba',       therapist:'Dr. Mendoza', date:'Oct 23, 2025', duration:60, goals:'Manding practice; picture exchange communication.', observations:'Engaged well. Slight frustration in last 10 mins.', reportLogged:false },
  { id:'SES-103', studentId:'STU-2025-002', studentName:'Sofia Cruz',      service:'playgroup', therapist:'Ms. Rivera',  date:'Oct 22, 2025', duration:120, goals:'Group socialization; turn-taking activities.', observations:'Great participation. Made positive peer interactions.', reportLogged:true },
  { id:'SES-104', studentId:'STU-2025-004', studentName:'Elijah Torres',   service:'playgroup', therapist:'Ms. Dela Cruz',date:'Oct 21, 2025', duration:120, goals:'Fine motor skills; creative play session.', observations:'Engaged with all activities. Excellent group behavior.', reportLogged:true },
];

/* ── PAYMENTS ── */
const payments = [
  { id:'PAY-801', studentName:'Mateo Reyes',    purpose:'ABA Therapy Package (10 Sessions)', amount:15000, date:'Oct 25, 2025', status:'completed', service:'aba' },
  { id:'PAY-802', studentName:'Isabella Garcia', purpose:'ABA Therapy Session',              amount:3500,  date:'Oct 24, 2025', status:'completed', service:'aba' },
  { id:'PAY-803', studentName:'Elijah Torres',   purpose:'Playgroup Monthly Fee',            amount:8000,  date:'Oct 23, 2025', status:'pending',   service:'playgroup' },
  { id:'PAY-804', studentName:'Sofia Cruz',      purpose:'Playgroup Enrollment Deposit',     amount:5000,  date:'Oct 22, 2025', status:'completed', service:'playgroup' },
  { id:'PAY-805', studentName:'Olivia Santos',   purpose:'Playgroup Monthly Fee',            amount:8000,  date:'Oct 21, 2025', status:'pending',   service:'playgroup' },
];

/* ── PROGRESS REPORTS ── */
const progressReports = [
  { id:'RPT-001', studentId:'STU-2025-001', studentName:'Mateo Reyes',    service:'aba',       period:'September 2025', therapist:'Dr. Santos',  status:'released', lastUpdated:'Oct 01, 2025' },
  { id:'RPT-002', studentId:'STU-2025-003', studentName:'Isabella Garcia', service:'aba',       period:'September 2025', therapist:'Dr. Mendoza', status:'draft',    lastUpdated:'Oct 10, 2025' },
  { id:'RPT-003', studentId:'STU-2025-002', studentName:'Sofia Cruz',      service:'playgroup', period:'September 2025', therapist:'Ms. Rivera',  status:'released', lastUpdated:'Oct 02, 2025' },
  { id:'RPT-004', studentId:'STU-2025-004', studentName:'Elijah Torres',   service:'playgroup', period:'September 2025', therapist:'Ms. Dela Cruz',status:'draft',   lastUpdated:'Oct 12, 2025' },
];

/* ── SCHOOL CALENDAR (Playgroup Activities) ── */
const calendarEvents = [
  { date:'2025-10-15', title:'Playgroup Orientation Day',    type:'playgroup', desc:'Welcome session for new Playgroup families.' },
  { date:'2025-10-20', title:'ABA Monthly Review',           type:'aba',       desc:'Monthly progress review for ABA students.' },
  { date:'2025-10-25', title:'Playgroup Costume Parade',     type:'playgroup', desc:'Fun holiday costume event for Playgroup class.' },
  { date:'2025-10-28', title:'Parent-Teacher Conference',    type:'general',   desc:'Scheduled meetings for all service types.' },
  { date:'2025-10-30', title:'ABA Assessment Day',           type:'aba',       desc:'Quarterly behavioral assessment for ABA students.' },
  { date:'2025-11-05', title:'Playgroup Art Workshop',       type:'playgroup', desc:'Creative art session for Playgroup class.' },
];

/* ── ACTIVITY LOGS ── */
const activityLogs = [
  { id:'LOG-001', user:'Admin User',    role:'Administrator', action:'Logged in',                        module:'auth',        time:'2025-10-25 08:02 AM', type:'login',   ip:'192.168.1.10' },
  { id:'LOG-002', user:'Admin User',    role:'Administrator', action:'Approved enrollment EN-2025-002', module:'enrollments', time:'2025-10-25 08:15 AM', type:'action',  ip:'192.168.1.10' },
  { id:'LOG-003', user:'Dr. Santos',    role:'ABA Therapist', action:'Logged in',                        module:'auth',        time:'2025-10-25 08:30 AM', type:'login',   ip:'192.168.1.22' },
  { id:'LOG-004', user:'Dr. Santos',    role:'ABA Therapist', action:'Logged session SES-101',           module:'sessions',    time:'2025-10-25 09:45 AM', type:'action',  ip:'192.168.1.22' },
  { id:'LOG-005', user:'Ms. Rivera',    role:'Playgroup Lead', action:'Logged in',                       module:'auth',        time:'2025-10-25 10:00 AM', type:'login',   ip:'192.168.1.31' },
  { id:'LOG-006', user:'Ms. Rivera',    role:'Playgroup Lead', action:'Created session SES-103',         module:'sessions',    time:'2025-10-25 10:15 AM', type:'action',  ip:'192.168.1.31' },
  { id:'LOG-007', user:'Admin User',    role:'Administrator', action:'Released report RPT-001',          module:'reports',     time:'2025-10-25 11:00 AM', type:'action',  ip:'192.168.1.10' },
  { id:'LOG-008', user:'Dr. Mendoza',   role:'ABA Therapist', action:'Failed login attempt',             module:'auth',        time:'2025-10-25 11:30 AM', type:'error',   ip:'192.168.1.45' },
  { id:'LOG-009', user:'Dr. Mendoza',   role:'ABA Therapist', action:'Logged in',                        module:'auth',        time:'2025-10-25 11:32 AM', type:'login',   ip:'192.168.1.45' },
  { id:'LOG-010', user:'Admin User',    role:'Administrator', action:'Recorded payment PAY-801',         module:'payments',    time:'2025-10-25 02:00 PM', type:'action',  ip:'192.168.1.10' },
  { id:'LOG-011', user:'Ms. Dela Cruz', role:'Playgroup Lead', action:'Logged in',                       module:'auth',        time:'2025-10-25 02:30 PM', type:'login',   ip:'192.168.1.55' },
  { id:'LOG-012', user:'Admin User',    role:'Administrator', action:'Updated calendar event',           module:'calendar',    time:'2025-10-25 03:45 PM', type:'action',  ip:'192.168.1.10' },
  { id:'LOG-013', user:'Dr. Santos',    role:'ABA Therapist', action:'Logged out',                       module:'auth',        time:'2025-10-25 05:00 PM', type:'logout',  ip:'192.168.1.22' },
  { id:'LOG-014', user:'Ms. Rivera',    role:'Playgroup Lead', action:'Logged out',                      module:'auth',        time:'2025-10-25 05:10 PM', type:'logout',  ip:'192.168.1.31' },
];

/* ── USERS (Role-based) ── */
const systemUsers = [
  { id:'USR-001', name:'Admin User',    email:'admin@cambridgeshire.edu',  role:'Administrator',  status:'active',  lastLogin:'Oct 25, 2025 08:02 AM' },
  { id:'USR-002', name:'Dr. Santos',    email:'santos@cambridgeshire.edu', role:'ABA Therapist',  status:'active',  lastLogin:'Oct 25, 2025 08:30 AM' },
  { id:'USR-003', name:'Dr. Mendoza',   email:'mendoza@cambridgeshire.edu',role:'ABA Therapist',  status:'active',  lastLogin:'Oct 25, 2025 11:32 AM' },
  { id:'USR-004', name:'Ms. Rivera',    email:'rivera@cambridgeshire.edu', role:'Playgroup Lead', status:'active',  lastLogin:'Oct 25, 2025 10:00 AM' },
  { id:'USR-005', name:'Ms. Dela Cruz', email:'delacruz@cambridgeshire.edu',role:'Playgroup Lead',status:'active',  lastLogin:'Oct 25, 2025 02:30 PM' },
  { id:'USR-006', name:'Parent Portal', email:'parent@cambridgeshire.edu', role:'Parent',         status:'active',  lastLogin:'Oct 24, 2025 07:00 PM' },
];

/* ── CURRENT SESSION (Simulated logged-in user) ── */
const currentUser = {
  id: 'USR-001',
  name: 'Admin User',
  role: 'Administrator',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
  loginTime: new Date().toLocaleString()
};

/* ── Log new activity entry ── */
function logActivity(user, role, action, module, type = 'action') {
  const now = new Date();
  const timeStr = now.toLocaleString('en-US', { month:'short', day:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
  activityLogs.unshift({
    id: 'LOG-' + String(activityLogs.length + 1).padStart(3,'0'),
    user, role, action, module, type,
    time: timeStr,
    ip: '192.168.1.10'
  });
}

/* ── Utility: format currency ── */
function formatPHP(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH');
}

/* ── Utility: service tag HTML ── */
function serviceTag(serviceId) {
  if (serviceId === 'aba') return `<span class="service-tag service-aba"><i data-lucide="brain" style="width:11px;height:11px"></i> ABA Therapy</span>`;
  if (serviceId === 'playgroup') return `<span class="service-tag service-playgroup"><i data-lucide="users" style="width:11px;height:11px"></i> Playgroup</span>`;
  return `<span class="service-tag" style="background:#f5f0e8;color:#5a7a72">${serviceId}</span>`;
}

/* ── Utility: status badge HTML ── */
function statusBadge(status) {
  const map = { pending:'badge-pending', active:'badge-active', confirmed:'badge-active', completed:'badge-completed', rejected:'badge-rejected', draft:'badge-draft', released:'badge-released', logout:'', login:'' };
  return `<span class="badge ${map[status] || 'badge-pending'}">${status}</span>`;
}
