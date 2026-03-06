/* ═══════════════════════════════════════════════
   Cambridgeshire Admin Portal — Core UI Functions
   ═══════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════
   PAGE NAVIGATION
══════════════════════════════ */
function showPage(pageId, clickedEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pg = document.getElementById('page-' + pageId);
  if (pg) {
    pg.classList.add('active');
    void pg.offsetWidth; // reflow for animation
    pg.classList.add('fade-in');
    setTimeout(() => pg.classList.remove('fade-in'), 300);
  }

  if (clickedEl) clickedEl.classList.add('active');
  closeSidebar();

  // Update page header title
  const titleMap = {
    dashboard: 'Dashboard Overview',
    enrollments: 'Enrollments',
    students: 'Students Directory',
    appointments: 'Appointments',
    sessions: 'Therapy Sessions',
    payments: 'Cash Payments',
    reports: 'Progress Reports',
    calendar: 'School Calendar',
    activitylogs: 'Activity Logs',
    settings: 'Settings',
  };
  const pageTitle = document.getElementById('header-page-title');
  if (pageTitle && titleMap[pageId]) pageTitle.textContent = titleMap[pageId];

  // Log navigation
  logActivity(currentUser.name, currentUser.role, `Navigated to ${titleMap[pageId] || pageId}`, pageId, 'action');
}

/* ══════════════════════════════
   SIDEBAR (mobile)
══════════════════════════════ */
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').style.display = 'block';
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').style.display = 'none';
}

/* ══════════════════════════════
   MODALS
══════════════════════════════ */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) {
    m.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    setTimeout(() => lucide.createIcons(), 50);
  }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) {
    m.style.display = 'none';
    document.body.style.overflow = '';
  }
}
function handleOverlayClick(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay').forEach(m => {
      m.style.display = 'none';
      document.body.style.overflow = '';
    });
  }
});

/* ══════════════════════════════
   TABS
══════════════════════════════ */
function setTab(el, groupId) {
  const tabBar = el.closest('.tab-bar');
  if (tabBar) tabBar.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  else el.closest('.flex').querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  // Handle tab content visibility if data-target is present
  const target = el.getAttribute('data-target');
  if (target && groupId) {
    document.querySelectorAll(`[data-tabgroup="${groupId}"]`).forEach(c => c.classList.remove('active'));
    const panel = document.getElementById(target);
    if (panel) panel.classList.add('active');
  }
}

function setSettingsTab(el, panelId) {
  document.querySelectorAll('.settings-nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.settings-panel').forEach(p => p.style.display = 'none');
  el.classList.add('active');
  const panel = document.getElementById('settings-' + panelId);
  if (panel) panel.style.display = 'block';
}

/* ══════════════════════════════
   TOAST NOTIFICATIONS
══════════════════════════════ */
function showToast(message, type = 'default', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const iconMap = { success:'check-circle', warning:'alert-triangle', error:'x-circle', default:'info' };
  toast.innerHTML = `<i data-lucide="${iconMap[type] || 'info'}" style="width:16px;height:16px;flex-shrink:0"></i><span>${message}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ══════════════════════════════
   SEARCH / FILTER UTILITY
══════════════════════════════ */
function filterTable(inputId, tbodyId) {
  const input = document.getElementById(inputId);
  const tbody = document.getElementById(tbodyId);
  if (!input || !tbody) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    tbody.querySelectorAll('tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

/* ══════════════════════════════
   CALENDAR
══════════════════════════════ */
function buildCalendar(year = 2025, month = 9) { // 0-indexed: 9 = October
  const container = document.getElementById('calendarDays');
  if (!container) return;
  container.innerHTML = '';

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const todayDate = today.getDate();

  // Event dates this month
  const eventDates = new Set(
    calendarEvents
      .filter(e => { const d = new Date(e.date); return d.getFullYear() === year && d.getMonth() === month; })
      .map(e => new Date(e.date).getDate())
  );

  // Empty cells for first week
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    container.appendChild(empty);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const d = document.createElement('div');
    let cls = 'cal-day';
    if (isCurrentMonth && i === todayDate) cls += ' today';
    if (eventDates.has(i)) cls += ' has-event';
    d.className = cls;
    d.textContent = i;
    d.title = eventDates.has(i) ? 'Has event' : '';
    d.onclick = () => showDayEvents(year, month, i);
    container.appendChild(d);
  }
}

let calYear = 2025, calMonth = 9;
function calPrev() {
  calMonth--;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  updateCalendarHeader();
  buildCalendar(calYear, calMonth);
}
function calNext() {
  calMonth++;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  updateCalendarHeader();
  buildCalendar(calYear, calMonth);
}
function updateCalendarHeader() {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const el = document.getElementById('calendarMonth');
  if (el) el.textContent = `${months[calMonth]} ${calYear}`;
}
function showDayEvents(year, month, day) {
  const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  const events = calendarEvents.filter(e => e.date === dateStr);
  if (!events.length) return;
  const names = events.map(e => `• ${e.title}`).join('\n');
  showToast(`Events on this day:\n${names}`, 'default', 4000);
}

/* ══════════════════════════════
   LOGOUT
══════════════════════════════ */
function handleLogout() {
  logActivity(currentUser.name, currentUser.role, 'Logged out', 'auth', 'logout');
  showToast('You have been logged out.', 'default');
  setTimeout(() => {
    // In a real system this would redirect to login
    showToast('Redirecting to login...', 'default', 2000);
  }, 1500);
}

/* ══════════════════════════════
   GLOBAL SEARCH
══════════════════════════════ */
function handleGlobalSearch(e) {
  if (e.key !== 'Enter') return;
  const q = e.target.value.trim().toLowerCase();
  if (!q) return;
  // Simple: check students
  const found = students.find(s => s.name.toLowerCase().includes(q));
  if (found) {
    showPage('students', document.querySelector('[onclick*="students"]'));
    showToast(`Found student: ${found.name}`, 'success');
  } else {
    showToast('No results found for "' + q + '"', 'warning');
  }
  e.target.value = '';
}
