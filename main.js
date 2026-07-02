/* ===== NAVIGATION ===== */
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  const navItem = document.querySelector('[data-page="' + pageId + '"]');
  if (navItem) navItem.classList.add('active');
  const titles = { dashboard: 'Dashboard', candidates: 'Candidates', jobs: 'Jobs', interviews: 'Interviews', analytics: 'Analytics', profile: 'Profile' };
  const titleEl = document.getElementById('navbar-title');
  if (titleEl) titleEl.textContent = titles[pageId] || 'SmartHire';
  closeSidebar();
  window.scrollTo(0, 0);
}

/* ===== SIDEBAR MOBILE ===== */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebar-overlay').classList.toggle('show');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('show');
}

/* ===== CANDIDATES DATA ===== */
const candidates = [
  { id:1, name:'Aarav Sharma',  email:'aarav.sharma@gmail.com',   role:'Senior React Developer', skills:['React','TypeScript','Node.js'],   status:'Shortlisted',         date:'Jun 01, 2026', exp:'5 yrs', location:'Bengaluru', av:'AS', avc:'av1' },
  { id:2, name:'Priya Nair',    email:'priya.nair@outlook.com',    role:'Product Manager',         skills:['Agile','Roadmapping','SQL'],     status:'Interview Scheduled', date:'May 28, 2026', exp:'7 yrs', location:'Mumbai',    av:'PN', avc:'av2' },
  { id:3, name:'Rohan Verma',   email:'rohan.verma@yahoo.com',     role:'UI/UX Designer',          skills:['Figma','Tailwind','Prototype'],  status:'Applied',             date:'Jun 10, 2026', exp:'3 yrs', location:'Delhi',     av:'RV', avc:'av3' },
  { id:4, name:'Sneha Kapoor',  email:'sneha.k@proton.com',        role:'Data Scientist',          skills:['Python','ML','TensorFlow'],      status:'Selected',            date:'May 15, 2026', exp:'4 yrs', location:'Hyderabad', av:'SK', avc:'av4' },
  { id:5, name:'Arjun Mehta',   email:'arjun.mehta@gmail.com',     role:'DevOps Engineer',         skills:['Docker','K8s','AWS'],            status:'Rejected',            date:'May 20, 2026', exp:'6 yrs', location:'Pune',      av:'AM', avc:'av5' },
  { id:6, name:'Ananya Pillai', email:'ananya.p@techcorp.com',     role:'Backend Developer',       skills:['Go','PostgreSQL','Redis'],       status:'Shortlisted',         date:'Jun 03, 2026', exp:'4 yrs', location:'Chennai',   av:'AP', avc:'av6' },
  { id:7, name:'Karan Joshi',   email:'karan.j@startup.io',        role:'Full Stack Developer',    skills:['Next.js','MongoDB','GraphQL'],   status:'Interview Scheduled', date:'Jun 08, 2026', exp:'3 yrs', location:'Jaipur',    av:'KJ', avc:'av1' },
  { id:8, name:'Meera Reddy',   email:'meera.reddy@mail.com',      role:'QA Engineer',             skills:['Selenium','Cypress','Jest'],     status:'Applied',             date:'Jun 12, 2026', exp:'2 yrs', location:'Bengaluru', av:'MR', avc:'av2' },
  { id:9, name:'Vivek Patel',   email:'vivek.p@devmail.com',       role:'Cloud Architect',         skills:['Azure','GCP','Terraform'],       status:'Selected',            date:'May 25, 2026', exp:'9 yrs', location:'Ahmedabad', av:'VP', avc:'av3' },
  { id:10,name:'Divya Singh',   email:'divya.singh@company.in',    role:'Scrum Master',            skills:['JIRA','Confluence','Agile'],     status:'Applied',             date:'Jun 14, 2026', exp:'5 yrs', location:'Noida',     av:'DS', avc:'av4' },
  { id:11,name:'Rahul Bose',    email:'rahul.bose@techgiant.com',  role:'iOS Developer',           skills:['Swift','SwiftUI','CoreData'],    status:'Shortlisted',         date:'Jun 02, 2026', exp:'4 yrs', location:'Kolkata',   av:'RB', avc:'av5' },
  { id:12,name:'Tanvi Agarwal', email:'tanvi.a@creative.co',       role:'Content Strategist',      skills:['SEO','Copywriting','Analytics'], status:'Rejected',            date:'May 18, 2026', exp:'3 yrs', location:'Delhi',     av:'TA', avc:'av6' },
];

const statusBadgeMap = {
  'Applied':             'badge-applied',
  'Shortlisted':         'badge-shortlisted',
  'Interview Scheduled': 'badge-interview',
  'Selected':            'badge-selected',
  'Rejected':            'badge-rejected',
};
const statusLabelMap = {
  'Applied':'Applied','Shortlisted':'Shortlisted',
  'Interview Scheduled':'Interview','Selected':'Selected','Rejected':'Rejected'
};

let currentSearch = '';
let currentStatus = 'All';

function renderCandidates() {
  const filtered = candidates.filter(c => {
    const q = currentSearch.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) || c.skills.some(s => s.toLowerCase().includes(q));
    const matchStatus = currentStatus === 'All' || c.status === currentStatus;
    return matchSearch && matchStatus;
  });

  const tbody = document.getElementById('candidate-tbody');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:48px 16px;color:#94a3b8">
      <div style="font-size:32px;margin-bottom:8px">🔍</div>
      <div style="font-weight:600;margin-bottom:4px">No candidates found</div>
      <div style="font-size:12px">Try adjusting your search or filter</div>
    </td></tr>`;
  } else {
    tbody.innerHTML = filtered.map(c => `
      <tr>
        <td>
          <div class="candidate-cell">
            <div class="avatar ${c.avc}">${c.av}</div>
            <div>
              <div class="candidate-name">${c.name}</div>
              <div class="candidate-email">${c.email}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="font-size:13px;color:#334155">${c.role}</div>
          <div style="font-size:11.5px;color:#94a3b8">${c.exp}</div>
        </td>
        <td>
          <div class="skills">${c.skills.map(s=>`<span class="skill-tag">${s}</span>`).join('')}</div>
        </td>
        <td><span class="badge ${statusBadgeMap[c.status]}"><span class="badge-dot"></span>${statusLabelMap[c.status]}</span></td>
        <td style="font-size:12px;color:#94a3b8">${c.date}</td>
        <td style="font-size:12px;color:#94a3b8">${c.location}</td>
      </tr>
    `).join('');
  }

  const countEl = document.getElementById('candidate-count');
  if (countEl) countEl.textContent = filtered.length + ' candidate' + (filtered.length !== 1 ? 's' : '') + ' shown';
}

function setStatusFilter(status) {
  currentStatus = status;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  const chip = document.querySelector(`.chip[data-status="${status}"]`);
  if (chip) chip.classList.add('active');
  renderCandidates();
}

/* ===== FORM VALIDATION (LOGIN) ===== */
function validateLogin(e) {
  e.preventDefault();
  let valid = true;
  const email = document.getElementById('login-email');
  const password = document.getElementById('login-password');
  const emailErr = document.getElementById('login-email-err');
  const passErr = document.getElementById('login-pass-err');

  emailErr.classList.remove('show'); passErr.classList.remove('show');
  email.classList.remove('error'); password.classList.remove('error');

  if (!email.value.trim()) { emailErr.textContent='Email is required'; emailErr.classList.add('show'); email.classList.add('error'); valid=false; }
  else if (!/\S+@\S+\.\S+/.test(email.value)) { emailErr.textContent='Enter a valid email'; emailErr.classList.add('show'); email.classList.add('error'); valid=false; }

  if (!password.value) { passErr.textContent='Password is required'; passErr.classList.add('show'); password.classList.add('error'); valid=false; }
  else if (password.value.length < 6) { passErr.textContent='Min. 6 characters required'; passErr.classList.add('show'); password.classList.add('error'); valid=false; }

  if (valid) {
    const btn = document.getElementById('login-btn');
    btn.classList.add('loading');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
  }
}

function validateSignup(e) {
  e.preventDefault();
  let valid = true;
  const fields = ['name','email','role','password','confirm'];
  fields.forEach(f => {
    document.getElementById('signup-'+f)?.classList.remove('error');
    document.getElementById('signup-'+f+'-err')?.classList.remove('show');
  });

  const name = document.getElementById('signup-name');
  const email = document.getElementById('signup-email');
  const role = document.getElementById('signup-role');
  const password = document.getElementById('signup-password');
  const confirm = document.getElementById('signup-confirm');

  const err = (id, msg) => {
    document.getElementById('signup-'+id).classList.add('error');
    const el = document.getElementById('signup-'+id+'-err');
    el.textContent = msg; el.classList.add('show');
    valid = false;
  };

  if (!name.value.trim()) err('name','Full name is required');
  if (!email.value.trim()) err('email','Email is required');
  else if (!/\S+@\S+\.\S+/.test(email.value)) err('email','Enter a valid email');
  if (!role.value) err('role','Please select your role');
  if (!password.value) err('password','Password is required');
  else if (password.value.length < 8) err('password','Min. 8 characters required');
  if (!confirm.value) err('confirm','Please confirm your password');
  else if (confirm.value !== password.value) err('confirm','Passwords do not match');

  if (valid) {
    const btn = document.getElementById('signup-btn');
    btn.classList.add('loading');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
  }
}

function validateForgot(e) {
  e.preventDefault();
  const email = document.getElementById('forgot-email');
  const err = document.getElementById('forgot-email-err');
  err.classList.remove('show'); email.classList.remove('error');

  if (!email.value.trim()) { err.textContent='Email is required'; err.classList.add('show'); email.classList.add('error'); return; }
  if (!/\S+@\S+\.\S+/.test(email.value)) { err.textContent='Enter a valid email'; err.classList.add('show'); email.classList.add('error'); return; }

  const btn = document.getElementById('forgot-btn');
  btn.classList.add('loading');
  setTimeout(() => {
    document.getElementById('forgot-form-wrap').style.display = 'none';
    document.getElementById('forgot-success').style.display = 'block';
    document.getElementById('sent-email').textContent = email.value;
    btn.classList.remove('loading');
  }, 1100);
}

function togglePassword(inputId, icon) {
  const inp = document.getElementById(inputId);
  if (inp.type === 'password') { inp.type='text'; icon.textContent='visibility_off'; }
  else { inp.type='password'; icon.textContent='visibility'; }
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Render candidates if table exists
  if (document.getElementById('candidate-tbody')) {
    renderCandidates();
    document.getElementById('cand-search')?.addEventListener('input', e => { currentSearch=e.target.value; renderCandidates(); });
    document.getElementById('cand-filter')?.addEventListener('change', e => { setStatusFilter(e.target.value); });
  }

  // Login form
  document.getElementById('login-form')?.addEventListener('submit', validateLogin);
  document.getElementById('signup-form')?.addEventListener('submit', validateSignup);
  document.getElementById('forgot-form')?.addEventListener('submit', validateForgot);
});
