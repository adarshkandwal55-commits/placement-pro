/* PlacementPro v2 — Core Application Logic */


// ══ STORAGE ═══════════════════════════════════════════════════════════
const store = {
  get: (k) => JSON.parse(localStorage.getItem(k) || '[]'),
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  getObj: (k) => JSON.parse(localStorage.getItem(k) || 'null'),
  setObj: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};

// ══ SESSION ════════════════════════════════════════════════════════════
let currentUser = null;

function getSession() { return store.getObj('pp_session'); }
function setSession(user) { store.setObj('pp_session', user); currentUser = user; }
function clearSession() { localStorage.removeItem('pp_session'); currentUser = null; }

// ══ UUID ═══════════════════════════════════════════════════════════════
function uid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

// ══ USER SCOPED DATA ════════════════════════════════════════════════════
function userKey(k) { return `pp_${currentUser.email}_${k}`; }
function getData(k) { return store.get(userKey(k)); }
function setData(k, v) { store.set(userKey(k), v); }

// ══ PAGE ROUTING ═══════════════════════════════════════════════════════
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const map = { home:'page-home', login:'page-login', register:'page-register', app:'page-app' };
  const target = document.getElementById(map[page] || 'page-home');
  if (target) target.classList.add('active');
  window.scrollTo(0,0);
}

function switchTab(tab) {
  document.querySelectorAll('.tab-content').forEach(t => t.style.display='none');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById(`tab-${tab}`);
  if (el) el.style.display='block';
  const navEl = document.getElementById(`nav-${tab}`);
  if (navEl) navEl.classList.add('active');
  renderTab(tab);
}

function renderTab(tab) {
  if (tab === 'dashboard') renderDashboard();
  else if (tab === 'applications') renderApps();
  else if (tab === 'preparation') renderPrep();
  else if (tab === 'practice') renderPracticeHome();
  else if (tab === 'interviews') renderInterviews();
  else if (tab === 'reminders') renderReminders();
}

// ══ AUTH ═══════════════════════════════════════════════════════════════
function hashPassword(p) {
  // Simple hash simulation (in real app use bcrypt server-side)
  let h = 0;
  for (let i = 0; i < p.length; i++) h = (Math.imul(31, h) + p.charCodeAt(i)) | 0;
  return 'hash_' + Math.abs(h).toString(36) + '_' + p.length;
}

async function handleRegister() {
  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const college  = document.getElementById('regCollege').value.trim();
  const branch   = document.getElementById('regBranch').value.trim();
  const year     = document.getElementById('regYear').value;
  const err      = document.getElementById('registerError');

  // Client-side validation
  if (!name||!email||!password||!college||!branch||!year) {
    showErr(err, 'All fields are required.'); return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    showErr(err, 'Please enter a valid email address.'); return;
  }
  if (password.length < 6) {
    showErr(err, 'Password must be at least 6 characters.'); return;
  }
  const users = store.get('pp_users');
  if (users.find(u => u.email === email)) {
    showErr(err, 'This email is already registered.'); return;
  }

  try {
    // 1. Hash password via Flask
    const hashRes  = await fetch('/api/hash-password', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ password })
    });
    const { hash } = await hashRes.json();

    // 2. Create Flask session
    const regRes  = await fetch('/register', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ name, email, password, college, branch, graduation_year: year })
    });
    const regData = await regRes.json();
    if (!regData.success) { showErr(err, regData.errors?.[0] || 'Registration failed.'); return; }

    // 3. Save user with server hash to localStorage
    const user = { id: uid(), name, email, password_hash: hash, college, branch, graduation_year: year, createdAt: new Date().toISOString() };
    users.push(user); store.set('pp_users', users);
    setSession(user);
    toast('Account created! Welcome 🎉', 'success');
    setTimeout(() => { window.location.href = '/dashboard'; }, 500);
  } catch(e) { showErr(err, 'Network error. Please try again.'); }
}

async function handleLogin() {
  const email    = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const err      = document.getElementById('loginError');

  if (!email||!password) { showErr(err, 'Please fill in all fields.'); return; }

  const users = store.get('pp_users');
  const user  = users.find(u => u.email === email);
  if (!user) { showErr(err, 'Invalid email or password.'); return; }

  try {
    // Verify password via Flask
    const verRes  = await fetch('/api/verify-password', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ password, hash: user.password_hash || '' })
    });
    const { valid } = await verRes.json();
    if (!valid) { showErr(err, 'Invalid email or password.'); return; }

    // Create Flask session
    const loginRes  = await fetch('/login', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email, password, password_hash: user.password_hash || '', name: user.name })
    });
    const loginData = await loginRes.json();
    if (!loginData.success) { showErr(err, loginData.errors?.[0] || 'Login failed.'); return; }

    setSession(user);
    toast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success');
    setTimeout(() => { window.location.href = '/dashboard'; }, 500);
  } catch(e) { showErr(err, 'Network error. Please try again.'); }
}

function showErr(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
}

function handleLogout() {
  clearSession();
  window.location.href = '/logout';
}

function enterApp() {
  // Legacy SPA mode only — in Flask mode we use window.location redirects
  if (document.getElementById('sidebarName'))
    document.getElementById('sidebarName').textContent = currentUser.name;
  if (document.getElementById('sidebarEmail'))
    document.getElementById('sidebarEmail').textContent = currentUser.email;
  if (document.getElementById('page-app')) {
    showPage('app'); switchTab('dashboard');
  }
}

// ══ SCORE ALGORITHM ════════════════════════════════════════════════════
function calculateScore() {
  const prep = getData('prep');
  const interviews = getData('interviews');

  const avg = arr => arr.length ? Math.round(arr.reduce((s,v)=>s+v,0)/arr.length) : 0;

  const aptScores  = prep.filter(p=>p.category==='Aptitude').map(p=>p.score);
  const techScores = prep.filter(p=>p.category==='Technical').map(p=>p.score);
  const hrScores   = prep.filter(p=>p.category==='HR Preparation').map(p=>p.score);
  const passCount  = interviews.filter(i=>i.result==='Pass').length;
  const convRate   = interviews.length ? Math.round((passCount/interviews.length)*100) : 0;

  const aptAvg  = avg(aptScores);
  const techAvg = avg(techScores);
  const hrAvg   = avg(hrScores);

  const score = Math.round(0.30*aptAvg + 0.40*techAvg + 0.10*hrAvg + 0.20*convRate);
  return { score, aptAvg, techAvg, hrAvg, convRate };
}

// ══ SUGGESTIONS ════════════════════════════════════════════════════════
function getSuggestions(scoreData) {
  const { aptAvg, techAvg, hrAvg, convRate } = scoreData;
  const apps = getData('apps');
  const prep = getData('prep');
  const suggestions = [];

  if (aptAvg < 50) suggestions.push({ priority:'p1', icon:'🔢', title:'Boost Aptitude Skills', text:'Your aptitude score is below 50. Practice quantitative topics like percentages, time & work, and probability daily.' });
  if (techAvg < 60) suggestions.push({ priority:'p1', icon:'💻', title:'Strengthen Technical Skills', text:'Technical score needs work. Solve 2–3 LeetCode DSA problems daily and review core CS concepts.' });
  if (convRate < 40 && getData('interviews').length > 0) suggestions.push({ priority:'p1', icon:'🎤', title:'Improve Interview Skills', text:'Your conversion rate is low. Schedule mock interviews with peers and work on communication skills.' });
  if (hrAvg < 60 && hrAvg > 0) suggestions.push({ priority:'p2', icon:'🤝', title:'Practice HR Preparation', text:'Use the STAR method for answers. Prepare "Tell me about yourself" and common behavioral questions.' });
  if (apps.length < 5) suggestions.push({ priority:'p2', icon:'🔍', title:'Apply to More Companies', text:'You\'ve applied to fewer than 5 companies. Widen your search on LinkedIn, Naukri, and company portals.' });

  const lastWeek = new Date(); lastWeek.setDate(lastWeek.getDate()-7);
  const recentPrep = prep.filter(p => new Date(p.date) >= lastWeek);
  if (recentPrep.length === 0 && prep.length >= 0) suggestions.push({ priority:'p2', icon:'📅', title:'Stay Consistent', text:'You haven\'t logged any preparation in the past week. Consistency is key — log at least one session today.' });

  if (hrAvg === 0) suggestions.push({ priority:'p2', icon:'💬', title:'Start HR Preparation', text:'No HR prep logged yet. Even 30 minutes of HR practice significantly improves offer conversion rates.' });

  if (suggestions.length === 0) suggestions.push({ priority:'p3', icon:'🏆', title:'Excellent Preparation!', text:'You\'re in great shape! Keep practicing consistently and focus on company-specific preparation.' });

  return suggestions.slice(0, 4);
}

// ══ CHARTS ════════════════════════════════════════════════════════════
let charts = {};
function destroyCharts() { Object.values(charts).forEach(c => c && c.destroy()); charts = {}; }

const chartDefaults = {
  plugins: { legend: { labels: { color: '#9898b0', font: { family: "'Outfit', sans-serif", size: 12 }, padding: 16 } } },
  scales: {}
};

function renderDashboard() {
  const apps = getData('apps');
  const prep = getData('prep');
  const interviews = getData('interviews');
  const reminders = getData('reminders');
  const scoreData = calculateScore();

  // KPIs
  document.getElementById('kpiApps').textContent = apps.length;
  document.getElementById('kpiInterviews').textContent = interviews.length;
  document.getElementById('kpiOffers').textContent = apps.filter(a=>a.status==='Selected').length;
  const conv = interviews.length ? Math.round((interviews.filter(i=>i.result==='Pass').length/interviews.length)*100) : 0;
  document.getElementById('kpiConversion').textContent = conv + '%';

  // Score
  const { score, aptAvg, techAvg, hrAvg, convRate } = scoreData;
  document.getElementById('scoreNum').textContent = score;
  document.getElementById('compApt').textContent  = aptAvg  || '—';
  document.getElementById('compTech').textContent = techAvg || '—';
  document.getElementById('compHR').textContent   = hrAvg   || '—';
  document.getElementById('compConv').textContent = convRate + '%';
  document.getElementById('barApt').style.width   = aptAvg  + '%';
  document.getElementById('barTech').style.width  = techAvg + '%';
  document.getElementById('barHR').style.width    = hrAvg   + '%';
  document.getElementById('barConv').style.width  = convRate + '%';

  const badge = document.getElementById('scoreBadge');
  if (score < 40) { badge.className='score-badge badge-low'; badge.textContent='Low Readiness'; }
  else if (score < 70) { badge.className='score-badge badge-mod'; badge.textContent='Moderate Readiness'; }
  else { badge.className='score-badge badge-high'; badge.textContent='High Readiness'; }

  // Score Gauge
  if (charts.score) charts.score.destroy();
  const scoreColor = score < 40 ? '#ef4444' : score < 70 ? '#f59e0b' : '#10b981';
  charts.score = new Chart(document.getElementById('scoreChart'), {
    type: 'doughnut',
    data: { datasets: [{ data: [score, 100-score], backgroundColor: [scoreColor, '#22222f'], borderWidth: 0, cutout: '78%' }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } } }
  });

  // Suggestions
  const suggs = getSuggestions(scoreData);
  const sl = document.getElementById('suggestionsList');
  if (suggs.length === 0) { sl.innerHTML = '<div class="sugg-empty">🎉 All areas looking great!</div>'; }
  else {
    sl.innerHTML = suggs.map(s => `
      <div class="suggestion-item sugg-${s.priority}">
        <div class="sugg-icon">${s.icon}</div>
        <div class="sugg-content">
          <div class="sugg-title">${s.title}</div>
          <div class="sugg-text">${s.text}</div>
        </div>
      </div>
    `).join('');
  }

  // App Status Chart
  const statusCounts = { Applied:0, 'Online Test':0, Interview:0, Rejected:0, Selected:0 };
  apps.forEach(a => { if (statusCounts[a.status] !== undefined) statusCounts[a.status]++; });
  if (charts.appStatus) charts.appStatus.destroy();
  charts.appStatus = new Chart(document.getElementById('appStatusChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{ data: Object.values(statusCounts), backgroundColor: ['#6b7280','#06b6d4','#7c3aed','#ef4444','#10b981'], borderWidth: 0 }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins: { legend: { position:'right', labels:{ color:'#9898b0', font:{family:"'Outfit'",size:12}, padding:12, boxWidth:12 } } } }
  });

  // Prep Category Chart
  const cats = ['Aptitude','Technical','HR Preparation'];
  const catAvgs = cats.map(c => {
    const scores = prep.filter(p=>p.category===c).map(p=>p.score);
    return scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
  });
  if (charts.prepCat) charts.prepCat.destroy();
  charts.prepCat = new Chart(document.getElementById('prepCategoryChart'), {
    type: 'bar',
    data: {
      labels: ['Aptitude','Technical','HR Prep'],
      datasets: [{ data: catAvgs, backgroundColor: ['rgba(6,182,212,0.7)','rgba(124,58,237,0.7)','rgba(16,185,129,0.7)'], borderRadius: 6, borderWidth: 0 }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: { legend: { display:false } },
      scales: {
        y: { min:0, max:100, grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#9898b0'} },
        x: { grid:{display:false}, ticks:{color:'#9898b0'} }
      }
    }
  });

  // Interview Chart
  const passC = interviews.filter(i=>i.result==='Pass').length;
  const failC = interviews.filter(i=>i.result==='Fail').length;
  if (charts.interview) charts.interview.destroy();
  charts.interview = new Chart(document.getElementById('interviewChart'), {
    type: 'doughnut',
    data: {
      labels: ['Pass','Fail'],
      datasets: [{ data: [passC, failC], backgroundColor: ['#10b981','#ef4444'], borderWidth:0 }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins: { legend: { position:'right', labels:{ color:'#9898b0', font:{family:"'Outfit'",size:13}, padding:14, boxWidth:14 } } } }
  });

  // Dashboard Reminders
  const today = new Date().toISOString().split('T')[0];
  const upcoming = reminders.filter(r=>r.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
  const dr = document.getElementById('dashReminders');
  if (!upcoming.length) { dr.innerHTML = '<div style="color:var(--text3);font-size:13px;text-align:center;padding:20px;">No upcoming reminders</div>'; }
  else {
    dr.innerHTML = upcoming.map(r => {
      const d = new Date(r.date + 'T00:00:00');
      const isToday = r.date === today;
      return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
        <div style="min-width:40px;text-align:center;background:${isToday?'var(--gold-dim)':'var(--primary-dim)'};border-radius:6px;padding:6px;">
          <div style="font-family:var(--font-display);font-size:18px;font-weight:800;color:${isToday?'var(--gold)':'var(--primary-glow)'};">${d.getDate()}</div>
          <div style="font-size:10px;color:var(--text3);text-transform:uppercase;">${d.toLocaleDateString('en',{month:'short'})}</div>
        </div>
        <div>
          <div style="font-weight:600;font-size:14px;">${r.company}</div>
          <div style="font-size:12px;color:var(--text2);">${r.time}${isToday?' · <span style="color:var(--gold)">Today!</span>':''}</div>
        </div>
      </div>`;
    }).join('');
  }
}

// ══ APPLICATIONS ════════════════════════════════════════════════════════
function renderApps() {
  const allApps   = getData('apps');
  const filterVal = (document.getElementById('appStatusFilter') || {}).value || '';
  const searchVal = ((document.getElementById('appSearch') || {}).value || '').toLowerCase().trim();

  const apps = allApps
    .filter(a => !filterVal || a.status === filterVal)
    .filter(a => !searchVal ||
      a.company.toLowerCase().includes(searchVal) ||
      a.role.toLowerCase().includes(searchVal))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const countEl = document.getElementById('appsCount');
  if (countEl) countEl.textContent = apps.length
    ? `Showing ${apps.length} of ${allApps.length}`
    : '';

  const tbody = document.getElementById('appsTableBody');
  if (!tbody) return;
  if (!apps.length) {
    tbody.innerHTML = allApps.length
      ? '<tr class="empty-row"><td colspan="5">No applications match your filter.</td></tr>'
      : '<tr class="empty-row"><td colspan="5">No applications yet. Add your first one!</td></tr>';
    return;
  }
  tbody.innerHTML = apps.map(a => `
    <tr>
      <td><strong>${esc(a.company)}</strong></td>
      <td style="color:var(--text2);">${esc(a.role)}</td>
      <td style="color:var(--text3);font-size:13px;">${formatDate(a.date)}</td>
      <td><span class="badge ${statusBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-icon edit" onclick="editApp('${a.id}')">✏️</button>
          <button class="btn-icon del"  onclick="deleteItem('apps','${a.id}','renderApps')">🗑️</button>
        </div>
      </td>
    </tr>`).join('');
}

function statusBadgeClass(s) {
  return { 'Applied':'badge-applied','Online Test':'badge-test','Interview':'badge-interview','Rejected':'badge-rejected','Selected':'badge-selected' }[s] || 'badge-applied';
}

// ══ PREPARATION ════════════════════════════════════════════════════════
function renderPrep() {
  const prep = getData('prep');
  const tbody = document.getElementById('prepTableBody');

  const avg = (cat) => {
    const s = prep.filter(p=>p.category===cat).map(p=>p.score);
    return s.length ? Math.round(s.reduce((a,b)=>a+b,0)/s.length) : null;
  };

  const aptA = avg('Aptitude'), techA = avg('Technical'), hrA = avg('HR Preparation');
  document.getElementById('prepAptAvg').textContent  = aptA  !== null ? aptA  : '—';
  document.getElementById('prepTechAvg').textContent = techA !== null ? techA : '—';
  document.getElementById('prepHRAvg').textContent   = hrA   !== null ? hrA   : '—';

  if (!prep.length) { tbody.innerHTML='<tr class="empty-row"><td colspan="5">No prep sessions logged. Add one!</td></tr>'; return; }
  tbody.innerHTML = [...prep].reverse().map(p => `
    <tr>
      <td><span class="badge" style="background:var(--primary-dim);color:var(--primary-glow);">${esc(p.category)}</span></td>
      <td><strong>${esc(p.topic)}</strong></td>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-family:var(--font-display);font-weight:700;color:${p.score>=70?'var(--green)':p.score>=50?'var(--gold)':'var(--red)'};">${p.score}</span>
          <div class="prog-bar-bg" style="width:80px;"><div class="prog-bar-fill" style="width:${p.score}%"></div></div>
        </div>
      </td>
      <td style="color:var(--text3);font-size:13px;">${formatDate(p.date)}</td>
      <td>
        <div class="action-btns">
          <button class="btn-icon edit" onclick="editPrep('${p.id}')">✏️</button>
          <button class="btn-icon del" onclick="deleteItem('prep','${p.id}','renderPrep')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ══ INTERVIEWS ══════════════════════════════════════════════════════════
function renderInterviews() {
  const interviews = getData('interviews');
  document.getElementById('intTotal').textContent = interviews.length;
  const passC = interviews.filter(i=>i.result==='Pass').length;
  const convR = interviews.length ? Math.round((passC/interviews.length)*100) : 0;
  document.getElementById('intConvRate').textContent = convR + '%';
  const tbody = document.getElementById('intTableBody');
  if (!interviews.length) { tbody.innerHTML='<tr class="empty-row"><td colspan="4">No interviews recorded yet.</td></tr>'; return; }
  tbody.innerHTML = [...interviews].reverse().map(i => `
    <tr>
      <td><strong>${esc(i.company)}</strong></td>
      <td style="color:var(--text2);">${esc(i.round)}</td>
      <td><span class="badge ${i.result==='Pass'?'badge-pass':'badge-fail'}">${i.result}</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-icon del" onclick="deleteItem('interviews','${i.id}','renderInterviews')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ══ REMINDERS ══════════════════════════════════════════════════════════
function renderReminders() {
  const reminders = getData('reminders').sort((a,b)=>a.date.localeCompare(b.date));
  const container = document.getElementById('remindersList');
  if (!reminders.length) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔔</div><h3>No reminders set</h3><p>Add interview reminders to stay on track</p></div>';
    return;
  }
  const today = new Date().toISOString().split('T')[0];
  container.innerHTML = reminders.map(r => {
    const d = new Date(r.date + 'T00:00:00');
    const isToday = r.date === today;
    const isPast = r.date < today;
    return `
      <div class="reminder-card ${isToday?'reminder-today':''} ${isPast?'reminder-past':''}">
        <div class="reminder-date-box">
          <div class="reminder-day">${d.getDate()}</div>
          <div class="reminder-month">${d.toLocaleDateString('en',{month:'short'})}</div>
        </div>
        <div class="reminder-info">
          <div class="reminder-company">${esc(r.company)} ${isToday?'<span style="color:var(--gold);font-size:12px;">• Today!</span>':''}</div>
          <div class="reminder-time">⏰ ${r.time}${r.notes?` · ${esc(r.notes)}`:''}  </div>
        </div>
        <button class="btn-icon del" onclick="deleteItem('reminders','${r.id}','renderReminders')">🗑️</button>
      </div>
    `;
  }).join('');
}

// ══ MODALS ══════════════════════════════════════════════════════════════
function openModal(type, data={}) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  overlay.classList.add('open');

  if (type === 'addApp' || type === 'editApp') {
    content.innerHTML = `
      <h3>${data.id ? 'Edit' : 'Add'} Application</h3>
      <div class="form-group"><label class="form-label">Company Name *</label>
        <input class="form-input" id="mCompany" value="${esc(data.company||'')}" placeholder="e.g. Google, TCS, Infosys"></div>
      <div class="form-group"><label class="form-label">Role / Position *</label>
        <input class="form-input" id="mRole" value="${esc(data.role||'')}" placeholder="e.g. SDE Intern, Analyst"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Application Date *</label>
          <input type="date" class="form-input" id="mDate" value="${data.date||today()}"></div>
        <div class="form-group"><label class="form-label">Status *</label>
          <select class="form-select" id="mStatus">
            ${['Applied','Online Test','Interview','Rejected','Selected'].map(s=>`<option value="${s}" ${data.status===s?'selected':''}>${s}</option>`).join('')}
          </select></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveApp('${data.id||''}')">Save</button>
      </div>`;
  }

  else if (type === 'addPrep' || type === 'editPrep') {
    content.innerHTML = `
      <h3>${data.id ? 'Edit' : 'Add'} Prep Session</h3>
      <div class="form-group"><label class="form-label">Category *</label>
        <select class="form-select" id="mCat">
          ${['Aptitude','Technical','HR Preparation'].map(c=>`<option value="${c}" ${data.category===c?'selected':''}>${c}</option>`).join('')}
        </select></div>
      <div class="form-group"><label class="form-label">Topic *</label>
        <input class="form-input" id="mTopic" value="${esc(data.topic||'')}" placeholder="e.g. Probability, Arrays, STAR Method"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Score (0–100) *</label>
          <input type="number" class="form-input" id="mScore" min="0" max="100" value="${data.score||''}"></div>
        <div class="form-group"><label class="form-label">Date *</label>
          <input type="date" class="form-input" id="mPrepDate" value="${data.date||today()}"></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="savePrep('${data.id||''}')">Save</button>
      </div>`;
  }

  else if (type === 'addInterview') {
    content.innerHTML = `
      <h3>Add Interview Record</h3>
      <div class="form-group"><label class="form-label">Company Name *</label>
        <input class="form-input" id="mIntCompany" placeholder="e.g. Amazon"></div>
      <div class="form-group"><label class="form-label">Interview Round *</label>
        <input class="form-input" id="mRound" placeholder="e.g. Round 1 – Technical, HR Final"></div>
      <div class="form-group"><label class="form-label">Result *</label>
        <select class="form-select" id="mResult">
          <option value="Pass">Pass</option>
          <option value="Fail">Fail</option>
        </select></div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveInterview()">Save</button>
      </div>`;
  }

  else if (type === 'addReminder') {
    content.innerHTML = `
      <h3>Add Interview Reminder</h3>
      <div class="form-group"><label class="form-label">Company *</label>
        <input class="form-input" id="mRemCompany" placeholder="e.g. Microsoft"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Date *</label>
          <input type="date" class="form-input" id="mRemDate" value="${today()}"></div>
        <div class="form-group"><label class="form-label">Time *</label>
          <input type="time" class="form-input" id="mRemTime" value="10:00"></div>
      </div>
      <div class="form-group"><label class="form-label">Notes (optional)</label>
        <textarea class="form-textarea" id="mRemNotes" placeholder="Prepare system design questions..."></textarea></div>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveReminder()">Save</button>
      </div>`;
  }
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ══ SAVE FUNCTIONS ══════════════════════════════════════════════════════
function saveApp(editId) {
  const company = document.getElementById('mCompany').value.trim();
  const role    = document.getElementById('mRole').value.trim();
  const date    = document.getElementById('mDate').value;
  const status  = document.getElementById('mStatus').value;
  if (!company||!role||!date) { toast('Please fill all required fields.','error'); return; }

  const apps = getData('apps');
  if (editId) {
    const idx = apps.findIndex(a=>a.id===editId);
    if (idx>=0) apps[idx] = {...apps[idx], company, role, date, status};
  } else {
    apps.push({ id:uid(), company, role, date, status });
  }
  setData('apps', apps);
  closeModal(); renderApps();
  toast(editId ? 'Application updated!' : 'Application added!', 'success');
}

function editApp(id) {
  const app = getData('apps').find(a=>a.id===id);
  if (app) openModal('editApp', app);
}

function savePrep(editId) {
  const category = document.getElementById('mCat').value;
  const topic    = document.getElementById('mTopic').value.trim();
  const score    = parseInt(document.getElementById('mScore').value);
  const date     = document.getElementById('mPrepDate').value;
  if (!topic||isNaN(score)||!date) { toast('Please fill all required fields.','error'); return; }
  if (score<0||score>100) { toast('Score must be between 0 and 100.','error'); return; }

  const prep = getData('prep');
  if (editId) {
    const idx = prep.findIndex(p=>p.id===editId);
    if (idx>=0) prep[idx] = {...prep[idx], category, topic, score, date};
  } else {
    prep.push({ id:uid(), category, topic, score, date });
  }
  setData('prep', prep);
  closeModal(); renderPrep();
  toast(editId ? 'Session updated!' : 'Prep session logged!', 'success');
}

function editPrep(id) {
  const p = getData('prep').find(p=>p.id===id);
  if (p) openModal('editPrep', p);
}

function saveInterview() {
  const company = document.getElementById('mIntCompany').value.trim();
  const round   = document.getElementById('mRound').value.trim();
  const result  = document.getElementById('mResult').value;
  if (!company||!round) { toast('Please fill all required fields.','error'); return; }

  const interviews = getData('interviews');
  interviews.push({ id:uid(), company, round, result });
  setData('interviews', interviews);
  closeModal(); renderInterviews();
  toast('Interview record added!', 'success');
}

function saveReminder() {
  const company = document.getElementById('mRemCompany').value.trim();
  const date    = document.getElementById('mRemDate').value;
  const time    = document.getElementById('mRemTime').value;
  const notes   = document.getElementById('mRemNotes').value.trim();
  if (!company||!date||!time) { toast('Please fill all required fields.','error'); return; }

  const reminders = getData('reminders');
  reminders.push({ id:uid(), company, date, time, notes });
  setData('reminders', reminders);
  closeModal(); renderReminders();
  toast('Reminder set! ⏰', 'success');
}

function deleteItem(key, id, renderFn) {
  if (!confirm('Delete this record?')) return;
  const items = getData(key).filter(i=>i.id!==id);
  setData(key, items);
  window[renderFn]();
  toast('Deleted successfully.', 'info');
}

// ══ UTILS ═══════════════════════════════════════════════════════════════
function today() { return new Date().toISOString().split('T')[0]; }
function formatDate(d) {
  if (!d) return '—';
  return new Date(d+'T00:00:00').toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'});
}
function esc(str) { return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function toast(msg, type='info') {
  const tc = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${{success:'✅',error:'❌',info:'ℹ️'}[type]}</span> ${msg}`;
  tc.appendChild(t);
  setTimeout(() => t.style.opacity='0', 2500);
  setTimeout(() => t.remove(), 2800);
}

// ══ INIT — Flask multi-page architecture ══════════════════════════════
// Called by each protected page's DOMContentLoaded
function initPage(page) {
  // Use server-injected session (window.PP_SESSION set by Jinja2)
  if (window.PP_SESSION && window.PP_SESSION.email) {
    const users = store.get('pp_users');
    currentUser = users.find(u => u.email === window.PP_SESSION.email)
      || { name: window.PP_SESSION.name, email: window.PP_SESSION.email };
  }
  if (!currentUser) { window.location.href = '/login'; return; }

  // Update sidebar
  const nameEl  = document.getElementById('sidebarName');
  const emailEl = document.getElementById('sidebarEmail');
  if (nameEl)  nameEl.textContent  = currentUser.name  || currentUser.email;
  if (emailEl) emailEl.textContent = currentUser.email || '';
}

// Legacy single-page init (kept for compatibility if HTML file opened directly)
window.addEventListener('load', () => {
  // Only run on single-page mode (no PP_SESSION means not Flask-served)
  if (!window.PP_SESSION) {
    const session = getSession();
    if (session) { currentUser = session; enterApp(); }
  }
});

// Modal close on ESC
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


// ═