/* ═══════════════════════════════════════════════
   Cambridgeshire Admin Portal — Page Renderers
   ═══════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════
   DASHBOARD
══════════════════════════════ */
function renderDashboard() {
  // KPI counts
  document.getElementById('kpi-enrollments').textContent = enrollments.length;
  document.getElementById('kpi-students').textContent    = students.filter(s => s.status === 'active').length;
  document.getElementById('kpi-appointments').textContent = appointments.filter(a => a.date.includes('Oct 25')).length;
  document.getElementById('kpi-pending-pay').textContent  = payments.filter(p => p.status === 'pending').length;

  const totalRev = payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  document.getElementById('kpi-revenue').textContent = '₱' + (totalRev / 1000).toFixed(0) + 'k';

  // Recent enrollments table
  const tbody = document.getElementById('dash-enrollments-tbody');
  if (tbody) {
    tbody.innerHTML = enrollments.slice(0, 5).map(e => `
      <tr class="tbl-row">
        <td class="font-medium">${e.id}</td>
        <td>${e.studentName}</td>
        <td>${serviceTag(e.service)}</td>
        <td style="color:#5a7a72">${e.dateSubmitted}</td>
        <td>${statusBadge(e.status)}</td>
        <td class="text-right"><button style="color:#5a7a72" onclick="openModal('modalViewEnrollment')" title="View"><i data-lucide="more-vertical" style="width:18px;height:18px;display:inline-block"></i></button></td>
      </tr>`).join('');
    lucide.createIcons();
  }
}

/* ══════════════════════════════
   ENROLLMENTS
══════════════════════════════ */
function renderEnrollments(filter = 'all') {
  const tbody = document.getElementById('enroll-tbody');
  if (!tbody) return;
  const filtered = filter === 'all' ? enrollments : enrollments.filter(e => e.status === filter);
  tbody.innerHTML = filtered.map(e => `
    <tr class="tbl-row">
      <td><input type="checkbox" class="w-4 h-4 rounded" /></td>
      <td>
        <div class="font-medium">${e.studentName}</div>
        <div class="text-sm2" style="color:#5a7a72">${e.id}</div>
      </td>
      <td>${e.guardian}</td>
      <td>${serviceTag(e.service)}</td>
      <td style="color:#5a7a72">${e.dateSubmitted}</td>
      <td>${statusBadge(e.status)}</td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-1">
          <button class="p-1 rounded" style="color:#5a7a72" title="View" onclick="openModal('modalViewEnrollment')"><i data-lucide="eye" style="width:16px;height:16px"></i></button>
          <button class="p-1 rounded" style="color:#2d6a4f" title="Approve" onclick="approveEnrollment('${e.id}')"><i data-lucide="check-circle" style="width:16px;height:16px"></i></button>
          <button class="p-1 rounded" style="color:#c0392b" title="Reject" onclick="rejectEnrollment('${e.id}')"><i data-lucide="x-circle" style="width:16px;height:16px"></i></button>
          <button class="p-1 rounded" style="color:#5a7a72" title="Message"><i data-lucide="message-square" style="width:16px;height:16px"></i></button>
        </div>
      </td>
    </tr>`).join('');
  lucide.createIcons();
}

function approveEnrollment(id) {
  const e = enrollments.find(x => x.id === id);
  if (!e) return;
  e.status = 'active';
  renderEnrollments();
  logActivity(currentUser.name, currentUser.role, `Approved enrollment ${id}`, 'enrollments', 'action');
  showToast(`Enrollment ${id} approved.`, 'success');
}

function rejectEnrollment(id) {
  const e = enrollments.find(x => x.id === id);
  if (!e) return;
  e.status = 'rejected';
  renderEnrollments();
  logActivity(currentUser.name, currentUser.role, `Rejected enrollment ${id}`, 'enrollments', 'action');
  showToast(`Enrollment ${id} rejected.`, 'warning');
}

function filterEnrollmentTab(el, filter) {
  document.querySelectorAll('#enroll-tabs .tab-btn').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderEnrollments(filter);
}

/* ══════════════════════════════
   STUDENTS
══════════════════════════════ */
function renderStudents() {
  const tbody = document.getElementById('students-tbody');
  if (!tbody) return;
  tbody.innerHTML = students.map(s => `
    <tr class="tbl-row">
      <td>
        <div class="flex items-center gap-3">
          <div class="avatar"><i data-lucide="user-circle" style="width:20px;height:20px;color:#102c26"></i></div>
          <span class="font-medium">${s.name}</span>
        </div>
      </td>
      <td style="color:#5a7a72">${s.id}</td>
      <td style="color:#5a7a72">${s.age} yrs</td>
      <td>${serviceTag(s.service)}</td>
      <td style="color:#5a7a72">${s.guardian}</td>
      <td>${statusBadge(s.status)}</td>
      <td class="text-right">
        <button class="p-1 rounded" style="color:#5a7a72" title="More options"><i data-lucide="more-vertical" style="width:18px;height:18px;display:inline-block"></i></button>
      </td>
    </tr>`).join('');
  lucide.createIcons();
}

/* ══════════════════════════════
   APPOINTMENTS
══════════════════════════════ */
function renderAppointments() {
  const container = document.getElementById('appointments-list');
  if (!container) return;
  container.innerHTML = appointments.map(a => `
    <div class="card p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
         style="cursor:pointer;transition:border-color 0.2s"
         onmouseenter="this.style.borderColor='#c8a96e'" onmouseleave="this.style.borderColor='#d4c4aa'">
      <div class="flex items-start gap-4">
        <div class="w-12 h-12 rounded-input flex items-center justify-center flex-shrink-0" style="background:#f5f0e8;color:#102c26">
          <i data-lucide="calendar" style="width:22px;height:22px"></i>
        </div>
        <div>
          <div class="text-h4" style="font-size:15px">${a.studentName}</div>
          <div class="flex flex-wrap gap-3 mt-1 text-sm2" style="color:#5a7a72">
            <span class="flex items-center gap-1"><i data-lucide="clock" style="width:13px;height:13px"></i> ${a.date} • ${a.time}</span>
            <span class="flex items-center gap-1"><i data-lucide="user" style="width:13px;height:13px"></i> ${a.therapist}</span>
          </div>
          <div class="mt-2">${serviceTag(a.service)}</div>
        </div>
      </div>
      <div class="flex items-center gap-2">
        ${statusBadge(a.status)}
        <button class="btn-ghost-sm btn" onclick="cancelAppointment('${a.id}')">Cancel</button>
      </div>
    </div>`).join('');
  lucide.createIcons();
}

function cancelAppointment(id) {
  const a = appointments.find(x => x.id === id);
  if (!a) return;
  a.status = 'cancelled';
  renderAppointments();
  logActivity(currentUser.name, currentUser.role, `Cancelled appointment ${id}`, 'appointments', 'action');
  showToast(`Appointment ${id} cancelled.`, 'warning');
}

/* ══════════════════════════════
   SESSIONS
══════════════════════════════ */
function renderSessions() {
  const tbody = document.getElementById('sessions-tbody');
  if (!tbody) return;
  tbody.innerHTML = sessions.map(s => `
    <tr class="tbl-row">
      <td class="font-medium">${s.id}</td>
      <td>${s.studentName}</td>
      <td>${serviceTag(s.service)}</td>
      <td style="color:#5a7a72">${s.date}</td>
      <td style="color:#5a7a72">${s.therapist}</td>
      <td style="color:#5a7a72">${s.duration} min</td>
      <td><span class="badge badge-completed">completed</span></td>
      <td class="text-right">
        ${s.reportLogged
          ? `<button class="btn btn-success-sm flex items-center gap-1"><i data-lucide="check-circle" style="width:13px;height:13px"></i> Report Logged</button>`
          : `<button class="btn btn-secondary btn-xs flex items-center gap-1" onclick="openModal('modalLogSession')"><i data-lucide="file-text" style="width:13px;height:13px"></i> Create Report</button>`
        }
      </td>
    </tr>`).join('');
  lucide.createIcons();
}

/* ══════════════════════════════
   PAYMENTS
══════════════════════════════ */
function renderPayments() {
  const tbody = document.getElementById('payments-tbody');
  if (!tbody) return;
  tbody.innerHTML = payments.map(p => `
    <tr class="tbl-row">
      <td class="font-medium">${p.id}</td>
      <td>${p.studentName}</td>
      <td>${serviceTag(p.service)}</td>
      <td style="color:#5a7a72">${p.purpose}</td>
      <td class="font-semibold">${formatPHP(p.amount)}</td>
      <td style="color:#5a7a72">${p.date}</td>
      <td>${statusBadge(p.status)}</td>
    </tr>`).join('');

  // Update stat cards
  const todayTotal = payments.filter(p => p.status === 'completed' && p.date === 'Oct 25, 2025').reduce((s, x) => s + x.amount, 0);
  const monthTotal = payments.filter(p => p.status === 'completed').reduce((s, x) => s + x.amount, 0);
  const pendingTotal = payments.filter(p => p.status === 'pending').reduce((s, x) => s + x.amount, 0);
  const el1 = document.getElementById('pay-today'); if (el1) el1.textContent = formatPHP(todayTotal);
  const el2 = document.getElementById('pay-month'); if (el2) el2.textContent = formatPHP(monthTotal);
  const el3 = document.getElementById('pay-pending'); if (el3) el3.textContent = formatPHP(pendingTotal);

  lucide.createIcons();
}

/* ══════════════════════════════
   PROGRESS REPORTS
══════════════════════════════ */
function renderReports() {
  const tbody = document.getElementById('reports-tbody');
  if (!tbody) return;
  tbody.innerHTML = progressReports.map(r => `
    <tr class="tbl-row">
      <td class="font-medium">${r.id}</td>
      <td>
        <div class="font-medium">${r.studentName}</div>
        <div class="text-sm2" style="color:#5a7a72">${r.studentId}</div>
      </td>
      <td>${serviceTag(r.service)}</td>
      <td style="color:#5a7a72">${r.period}</td>
      <td style="color:#5a7a72">${r.therapist}</td>
      <td>${statusBadge(r.status)}</td>
      <td style="color:#5a7a72">${r.lastUpdated}</td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-1">
          <button class="btn btn-ghost-sm" onclick="openModal('modalReleaseReport')">
            <i data-lucide="send" style="width:13px;height:13px"></i> Release
          </button>
          <button class="btn btn-ghost-sm" title="Download PDF">
            <i data-lucide="download" style="width:13px;height:13px"></i>
          </button>
        </div>
      </td>
    </tr>`).join('');
  lucide.createIcons();
}

/* ══════════════════════════════
   ACTIVITY LOGS
══════════════════════════════ */
function renderActivityLogs(filter = 'all') {
  const tbody = document.getElementById('logs-tbody');
  if (!tbody) return;
  const filtered = filter === 'all' ? activityLogs : activityLogs.filter(l => l.type === filter);
  tbody.innerHTML = filtered.map(l => {
    const dotClass = { login:'log-dot-login', logout:'log-dot-logout', action:'log-dot-action', warning:'log-dot-warning', error:'log-dot-error' }[l.type] || 'log-dot-action';
    const iconMap = { login:'log-in', logout:'log-out', action:'zap', warning:'alert-triangle', error:'alert-circle' };
    return `
      <tr class="tbl-row">
        <td>
          <div class="flex items-center gap-2">
            <span class="log-dot ${dotClass}"></span>
            <span class="font-medium">${l.user}</span>
          </div>
        </td>
        <td style="color:#5a7a72">${l.role}</td>
        <td>
          <div class="flex items-center gap-2">
            <i data-lucide="${iconMap[l.type] || 'activity'}" style="width:14px;height:14px;color:#5a7a72;flex-shrink:0"></i>
            <span>${l.action}</span>
          </div>
        </td>
        <td><span class="badge" style="background:#f5f0e8;color:#5a7a72;text-transform:none;font-size:11px;letter-spacing:0">${l.module}</span></td>
        <td style="color:#5a7a72;white-space:nowrap">${l.time}</td>
        <td style="color:#5a7a72;font-size:12px">${l.ip}</td>
      </tr>`;
  }).join('');
  lucide.createIcons();
}

function filterLogTab(el, filter) {
  document.querySelectorAll('#log-tabs .tab-btn').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderActivityLogs(filter);
}

/* ══════════════════════════════
   CALENDAR PAGE
══════════════════════════════ */
function renderCalendarEvents() {
  const list = document.getElementById('calendar-events-list');
  if (!list) return;
  list.innerHTML = calendarEvents.map(e => {
    const typeColor = e.type === 'aba' ? '#102c26' : e.type === 'playgroup' ? '#7a5c1e' : '#5a7a72';
    const typeBg    = e.type === 'aba' ? 'rgba(16,44,38,0.08)' : e.type === 'playgroup' ? 'rgba(200,169,110,0.15)' : '#f5f0e8';
    return `
      <div class="flex items-start gap-4 p-4 rounded-input mb-3" style="background:#f5f0e8;border:1px solid #d4c4aa;border-radius:10px">
        <div class="w-10 h-10 rounded flex items-center justify-center flex-shrink-0" style="background:${typeBg}">
          <i data-lucide="${e.type === 'aba' ? 'brain' : e.type === 'playgroup' ? 'star' : 'calendar'}" style="width:18px;height:18px;color:${typeColor}"></i>
        </div>
        <div class="flex-1">
          <div class="font-medium" style="color:#102c26">${e.title}</div>
          <div class="text-sm2 mt-0.5" style="color:#5a7a72">${e.date} • ${e.desc}</div>
        </div>
        ${e.type === 'aba' ? `<span class="service-tag service-aba">ABA</span>` : e.type === 'playgroup' ? `<span class="service-tag service-playgroup">Playgroup</span>` : ''}
      </div>`;
  }).join('');
  lucide.createIcons();
}

/* ══════════════════════════════
   SETTINGS — USERS
══════════════════════════════ */
function renderSettingsUsers() {
  const tbody = document.getElementById('settings-users-tbody');
  if (!tbody) return;
  tbody.innerHTML = systemUsers.map(u => `
    <tr class="tbl-row">
      <td>
        <div class="flex items-center gap-3">
          <div class="avatar"><span>${u.name.charAt(0)}</span></div>
          <div>
            <div class="font-medium">${u.name}</div>
            <div class="text-sm2" style="color:#5a7a72">${u.email}</div>
          </div>
        </div>
      </td>
      <td>
        <span class="badge" style="background:#f5f0e8;color:#102c26;text-transform:none;letter-spacing:0;font-size:12px">${u.role}</span>
      </td>
      <td>${statusBadge(u.status)}</td>
      <td style="color:#5a7a72;font-size:12px">${u.lastLogin}</td>
      <td class="text-right">
        <div class="flex justify-end gap-1">
          <button class="btn btn-ghost-sm" title="Edit"><i data-lucide="edit-2" style="width:13px;height:13px"></i></button>
          <button class="btn btn-danger-sm" title="Deactivate"><i data-lucide="user-x" style="width:13px;height:13px"></i></button>
        </div>
      </td>
    </tr>`).join('');
  lucide.createIcons();
}

/* ══════════════════════════════
   CHARTS (Dashboard)
══════════════════════════════ */
function initCharts() {
  // Enrollment Trend
  const eCtx = document.getElementById('enrollmentChart');
  if (eCtx && !eCtx._chartInstance) {
    eCtx._chartInstance = new Chart(eCtx, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'],
        datasets: [{
          label: 'Enrollments',
          data: [18, 25, 31, 40, 48, 55, 62, 75, 88, enrollments.length],
          borderColor: '#102c26',
          borderWidth: 2.5,
          pointBackgroundColor: '#c8a96e',
          pointRadius: 4,
          fill: true,
          backgroundColor: ctx => {
            const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
            g.addColorStop(0, 'rgba(16,44,38,0.15)');
            g.addColorStop(1, 'rgba(16,44,38,0)');
            return g;
          },
          tension: 0.4,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: '#fff', titleColor: '#102c26', bodyColor: '#5a7a72', borderColor: '#d4c4aa', borderWidth: 1, padding: 10, cornerRadius: 8 } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a7a72', font: { family: 'Inter', size: 12 } }, border: { display: false } },
          y: { grid: { color: '#f0e8dc' }, ticks: { color: '#5a7a72', font: { family: 'Inter', size: 12 } }, border: { display: false } }
        }
      }
    });
  }

  // Service Distribution (ABA vs Playgroup ONLY)
  const pCtx = document.getElementById('programChart');
  if (pCtx && !pCtx._chartInstance) {
    const abaCount      = students.filter(s => s.service === 'aba').length;
    const playgroupCount = students.filter(s => s.service === 'playgroup').length;
    pCtx._chartInstance = new Chart(pCtx, {
      type: 'doughnut',
      data: {
        labels: ['ABA Therapy', 'Playgroup'],
        datasets: [{
          data: [abaCount, playgroupCount],
          backgroundColor: ['#102c26', '#c8a96e'],
          borderWidth: 3, borderColor: '#fff',
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom', labels: { color: '#102c26', font: { family: 'Inter', size: 13 }, padding: 18, boxWidth: 14, boxHeight: 14 } },
          tooltip: { backgroundColor: '#fff', titleColor: '#102c26', bodyColor: '#5a7a72', borderColor: '#d4c4aa', borderWidth: 1, padding: 10, cornerRadius: 8 }
        }
      }
    });
  }
}

/* ══════════════════════════════
   MODAL FORM SUBMISSIONS
══════════════════════════════ */
function submitNewAppointment() {
  const student  = document.getElementById('apt-student')?.value;
  const date     = document.getElementById('apt-date')?.value;
  const time     = document.getElementById('apt-time')?.value;
  const service  = document.getElementById('apt-service')?.value;
  const therapist= document.getElementById('apt-therapist')?.value;
  if (!student || !date || !service) { showToast('Please fill in required fields.', 'warning'); return; }
  appointments.push({
    id: 'APT-' + String(appointments.length + 1).padStart(3,'0'),
    studentName: student, service, therapist, date, time: time || 'TBD', status: 'pending', studentId: ''
  });
  renderAppointments();
  closeModal('modalAddAppointment');
  logActivity(currentUser.name, currentUser.role, `Scheduled appointment for ${student}`, 'appointments', 'action');
  showToast('Appointment scheduled successfully!', 'success');
}

function submitLogSession() {
  const student  = document.getElementById('ses-student')?.value;
  const service  = document.getElementById('ses-service')?.value;
  const date     = document.getElementById('ses-date')?.value;
  const duration = document.getElementById('ses-duration')?.value;
  if (!student || !service) { showToast('Please fill in required fields.', 'warning'); return; }
  sessions.unshift({
    id: 'SES-' + String(sessions.length + 100),
    studentName: student, service, therapist: currentUser.name,
    date, duration: parseInt(duration) || 60,
    goals: document.getElementById('ses-goals')?.value || '',
    observations: document.getElementById('ses-obs')?.value || '',
    reportLogged: false
  });
  renderSessions();
  closeModal('modalLogSession');
  logActivity(currentUser.name, currentUser.role, `Logged session for ${student} (${service})`, 'sessions', 'action');
  showToast('Session logged successfully!', 'success');
}

function submitRecordPayment() {
  const student = document.getElementById('pay-student')?.value;
  const purpose = document.getElementById('pay-purpose')?.value;
  const amount  = parseFloat(document.getElementById('pay-amount')?.value || '0');
  const service = document.getElementById('pay-service')?.value;
  if (!student || !amount) { showToast('Please fill in required fields.', 'warning'); return; }
  payments.unshift({
    id: 'PAY-' + String(payments.length + 900),
    studentName: student, purpose, amount, service,
    date: document.getElementById('pay-date')?.value || new Date().toLocaleDateString(),
    status: 'completed'
  });
  renderPayments();
  closeModal('modalRecordPayment');
  logActivity(currentUser.name, currentUser.role, `Recorded payment ${formatPHP(amount)} for ${student}`, 'payments', 'action');
  showToast('Payment recorded! Receipt saved.', 'success');
}

function submitAddStudent() {
  const name    = document.getElementById('stu-name')?.value;
  const age     = document.getElementById('stu-age')?.value;
  const service = document.getElementById('stu-service')?.value;
  const guardian= document.getElementById('stu-guardian')?.value;
  if (!name || !service) { showToast('Please fill in required fields.', 'warning'); return; }
  const newId = 'STU-2025-' + String(students.length + 10).padStart(3,'0');
  students.push({ id: newId, name, age: parseInt(age) || 4, service, guardian, status: 'active' });
  renderStudents();
  closeModal('modalAddStudent');
  logActivity(currentUser.name, currentUser.role, `Added student ${name}`, 'students', 'action');
  showToast(`Student ${name} added successfully!`, 'success');
}
