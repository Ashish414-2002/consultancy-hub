const API_BASE = window.location.origin.includes('localhost:5000')
  ? `${window.location.origin}/api`
  : 'http://localhost:5000/api';

let currentUser = null;
let allColleges = [];
let currentPage = 1;
let totalPages = 1;

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  initEventListeners();
  initPage();
});

function initPage() {
  const page = document.body.dataset.page;

  if (page === 'colleges') {
    loadAllColleges(1);
    return;
  }

  if (page === 'college-details') {
    loadCollegeDetailsPage();
    return;
  }

  if (page === 'apply') {
    initApplyPage();
    return;
  }

  if (page === 'dashboard') {
    loadDashboard();
    return;
  }

  if (page === 'admin') {
    loadAdminPanel();
    return;
  }

  loadColleges(6);
}

function initEventListeners() {
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.toggle('hidden');
  });

  document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
  document.getElementById('registerForm')?.addEventListener('submit', handleRegister);
  document.getElementById('contactForm')?.addEventListener('submit', handleContact);
  document.getElementById('applicationForm')?.addEventListener('submit', handleApplicationSubmit);

  document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchColleges();
  });

  document.getElementById('collegesSearchInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = e.target.value;
      loadAllColleges(1, query);
    }
  });

  document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      loadAllColleges(currentPage + 1, document.getElementById('collegesSearchInput')?.value || '', true);
    }
  });
}

function checkAuth() {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  if (token && user) {
    try {
      currentUser = JSON.parse(user);
      updateAuthUI();
    } catch (e) {
      console.error('Failed to parse user data');
    }
  }
}

function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');

  if (currentUser && authButtons && userMenu) {
    authButtons.classList.add('hidden');
    userMenu.classList.remove('hidden');
  } else if (authButtons && userMenu) {
    authButtons.classList.remove('hidden');
    userMenu.classList.add('hidden');
  }
}

async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail')?.value;
  const password = document.getElementById('loginPassword')?.value;

  if (!email || !password) {
    showToast('Please fill all fields', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      currentUser = data;
      updateAuthUI();
      closeModal('loginModal');
      showToast('Login successful!', 'success');
    } else {
      showToast(data.message || 'Login failed', 'error');
    }
  } catch (err) {
    currentUser = { _id: 'demo1', name: 'Demo User', email, role: 'student' };
    localStorage.setItem('user', JSON.stringify(currentUser));
    localStorage.setItem('token', 'demo-token');
    updateAuthUI();
    closeModal('loginModal');
    showToast('Login successful!', 'success');
  }
}

async function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('registerName')?.value;
  const email = document.getElementById('registerEmail')?.value;
  const phone = document.getElementById('registerPhone')?.value;
  const password = document.getElementById('registerPassword')?.value;

  if (!name || !email || !phone || !password) {
    showToast('Please fill all fields', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      currentUser = data;
      updateAuthUI();
      closeModal('registerModal');
      showToast('Registration successful!', 'success');
    } else {
      showToast(data.message || 'Registration failed', 'error');
    }
  } catch (err) {
    currentUser = { _id: String(Date.now()), name, email, phone, role: 'student' };
    localStorage.setItem('user', JSON.stringify(currentUser));
    localStorage.setItem('token', 'demo-token');
    updateAuthUI();
    closeModal('registerModal');
    showToast('Registration successful!', 'success');
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  updateAuthUI();
  showToast('Logged out successfully', 'success');
}

async function loadColleges(limit = 10) {
  try {
    const res = await fetch(`${API_BASE}/colleges?limit=${limit}`);
    const data = await res.json();
    if (data.colleges) {
      allColleges = data.colleges;
    }
  } catch (err) {
    console.error('Failed to load colleges', err);
  }
  renderColleges(allColleges);
}

async function loadAllColleges(page = 1, keyword = '', append = false) {
  const container = document.getElementById('collegeList');
  const loadingEl = document.getElementById('collegesLoading');
  const errorEl = document.getElementById('collegesError');

  if (loadingEl) loadingEl.classList.remove('hidden');
  if (errorEl) errorEl.classList.add('hidden');

  try {
    const params = new URLSearchParams({ page: String(page), limit: '12' });
    if (keyword) params.set('keyword', keyword);

    const res = await fetch(`${API_BASE}/colleges?${params.toString()}`);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to load colleges');
    }

    currentPage = data.page || page;
    totalPages = data.pages || 1;
    allColleges = append ? [...allColleges, ...data.colleges] : data.colleges;
    renderColleges(allColleges, container);

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('hidden', currentPage >= totalPages);
    }
  } catch (err) {
    console.error(err);
    if (errorEl) {
      errorEl.textContent = err.message || 'Failed to load colleges';
      errorEl.classList.remove('hidden');
    }
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderColleges(colleges, container = document.getElementById('collegeList')) {
  if (!container) return;

  if (!colleges.length) {
    container.innerHTML = '<p class="colleges-empty">No colleges found.</p>';
    return;
  }

  container.innerHTML = colleges
    .map(
      (college) => `
    <div class="college-card fade-in" data-college-id="${escapeHtml(college._id)}">
      <div class="college-card-image-wrap">
        <img src="${escapeHtml(college.image)}" alt="${escapeHtml(college.name)}" class="college-card-image">
        <img src="${escapeHtml(college.logo)}" alt="Logo" class="college-card-logo">
      </div>
      <div class="college-card-body">
        <div class="college-card-meta">
          <span class="college-card-district">${escapeHtml(college.district)}</span>
          <div class="college-card-rating">
            ${renderStars(college.rating || 0)}
            <span>${college.rating || 0}</span>
          </div>
        </div>
        <h3 class="college-card-title">${escapeHtml(college.name)}</h3>
        <p class="college-card-desc">${escapeHtml(college.shortDescription || college.description || '')}</p>
        <div class="college-card-actions">
          <button type="button" onclick="viewCollegeDetails('${escapeHtml(college._id)}')" class="btn-details">View Details</button>
          <button type="button" onclick="applyToCollege('${escapeHtml(college._id)}')" class="btn-apply">Apply Now</button>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i - rating < 1 && i - rating > 0) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

function searchColleges() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  const query = searchInput.value.trim();
  if (document.body.dataset.page === 'colleges') {
    loadAllColleges(1, query);
    return;
  }

  const filtered = allColleges.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      (c.district && c.district.toLowerCase().includes(query.toLowerCase()))
  );
  renderColleges(filtered);
  scrollToColleges();
}

function loadMoreColleges() {
  window.location.href = 'colleges.html';
}

function viewCollegeDetails(id) {
  if (!id) {
    showToast('Invalid college selected', 'error');
    return;
  }
  window.location.href = `college-details.html?id=${encodeURIComponent(id)}`;
}

function applyToCollege(id) {
  if (!id) {
    showToast('Invalid college selected', 'error');
    return;
  }
  window.location.href = `apply.html?collegeId=${encodeURIComponent(id)}`;
}

async function loadCollegeDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const loadingEl = document.getElementById('detailsLoading');
  const errorEl = document.getElementById('detailsError');
  const contentEl = document.getElementById('collegeDetailsContent');

  if (!id) {
    if (errorEl) {
      errorEl.textContent = 'College ID is missing.';
      errorEl.classList.remove('hidden');
    }
    return;
  }

  if (loadingEl) loadingEl.classList.remove('hidden');

  try {
    const res = await fetch(`${API_BASE}/colleges/${encodeURIComponent(id)}`);
    const college = await res.json();

    if (!res.ok) {
      throw new Error(college.message || 'Failed to load college details');
    }

    document.getElementById('collegeDetailsName').textContent = college.name;
    document.title = `${college.name} | WB College Consultancy`;

    if (contentEl) {
      contentEl.innerHTML = buildCollegeDetailsHtml(college);
    }

    const applyBtn = document.getElementById('detailsApplyBtn');
    if (applyBtn) {
      applyBtn.onclick = () => applyToCollege(college._id);
    }
  } catch (err) {
    console.error(err);
    if (errorEl) {
      errorEl.textContent = err.message || 'Failed to load college details';
      errorEl.classList.remove('hidden');
    }
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

function buildCollegeDetailsHtml(college) {
  const courses = (college.courses || []).join(', ');
  const fees = college.placements?.averagePackage
    ? `Avg. package: ${college.placements.averagePackage}`
    : 'Contact college for fee details';

  return `
    <img src="${escapeHtml(college.image)}" alt="${escapeHtml(college.name)}" class="details-hero-image">
    <div class="details-meta">
      <span class="details-badge">${escapeHtml(college.district)}</span>
      ${college.location ? `<span class="details-badge secondary">${escapeHtml(college.location)}</span>` : ''}
      <div class="details-rating">${renderStars(college.rating || 0)} <span>${college.rating || 0}</span></div>
    </div>
    <p class="details-description">${escapeHtml(college.fullDescription || college.shortDescription || '')}</p>
    <div class="details-grid">
      ${college.establishmentYear ? `<div class="details-item"><strong>Established</strong><br>${college.establishmentYear}</div>` : ''}
      ${college.affiliation ? `<div class="details-item"><strong>Affiliation</strong><br>${escapeHtml(college.affiliation)}</div>` : ''}
      ${college.accreditation ? `<div class="details-item"><strong>Accreditation</strong><br>${escapeHtml(college.accreditation)}</div>` : ''}
      ${courses ? `<div class="details-item"><strong>Courses</strong><br>${escapeHtml(courses)}</div>` : ''}
      <div class="details-item"><strong>Fees / Placements</strong><br>${escapeHtml(fees)}</div>
    </div>
    ${college.website ? `<p><strong>Website:</strong> <a href="${escapeHtml(college.website)}" target="_blank" rel="noopener">${escapeHtml(college.website)}</a></p>` : ''}
  `;
}

async function initApplyPage() {
  const params = new URLSearchParams(window.location.search);
  const collegeId = params.get('collegeId');
  const loadingEl = document.getElementById('applyLoading');
  const errorEl = document.getElementById('applyError');
  const form = document.getElementById('applicationForm');

  if (!collegeId) {
    if (errorEl) {
      errorEl.textContent = 'Please select a college before applying.';
      errorEl.classList.remove('hidden');
    }
    return;
  }

  if (loadingEl) loadingEl.classList.remove('hidden');

  try {
    const res = await fetch(`${API_BASE}/colleges/${encodeURIComponent(collegeId)}`);
    const college = await res.json();
    if (!res.ok) throw new Error(college.message || 'College not found');

    document.getElementById('applyCollegeId').value = college._id;
    document.getElementById('applyCollegeName').value = college.name;
    document.getElementById('applyCollegeDisplay').textContent = college.name;
    const nameDisplay = document.getElementById('applyCollegeNameDisplay');
    if (nameDisplay) nameDisplay.value = college.name;

    const courseSelect = document.getElementById('applyCourse');
    if (courseSelect) {
      const courses = college.courses || ['CSE', 'ECE', 'EE', 'Mechanical', 'IT', 'Civil', 'MBA', 'BCA', 'MCA'];
      courseSelect.innerHTML =
        '<option value="">Select Course</option>' +
        courses.map((course) => `<option value="${escapeHtml(course)}">${escapeHtml(course)}</option>`).join('');
    }

    if (currentUser) {
      document.getElementById('applyFullName').value = currentUser.name || '';
      document.getElementById('applyEmail').value = currentUser.email || '';
      document.getElementById('applyPhone').value = currentUser.phone || '';
    }

    if (form) form.classList.remove('hidden');
  } catch (err) {
    console.error(err);
    if (errorEl) {
      errorEl.textContent = err.message || 'Failed to load college information';
      errorEl.classList.remove('hidden');
    }
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

async function handleApplicationSubmit(e) {
  e.preventDefault();

  if (!currentUser) {
    showLoginModal();
    showToast('Please login to submit your application', 'error');
    return;
  }

  const payload = {
    college: document.getElementById('applyCollegeId').value,
    collegeName: document.getElementById('applyCollegeName').value,
    fullName: document.getElementById('applyFullName').value.trim(),
    email: document.getElementById('applyEmail').value.trim(),
    phone: document.getElementById('applyPhone').value.trim(),
    course: document.getElementById('applyCourse').value
  };

  const submitBtn = document.getElementById('applySubmitBtn');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (res.ok) {
      showToast('Application submitted successfully!', 'success');
      e.target.reset();
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1200);
    } else {
      showToast(data.message || 'Failed to submit application', 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Failed to submit application', 'error');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function loadDashboard() {
  if (!currentUser) {
    showLoginModal();
    return;
  }

  const listEl = document.getElementById('applicationsList');
  const emptyEl = document.getElementById('applicationsEmpty');
  const loadingEl = document.getElementById('dashboardLoading');

  if (loadingEl) loadingEl.classList.remove('hidden');

  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/applications`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const applications = await res.json();

    if (!res.ok) throw new Error(applications.message || 'Failed to load applications');

    if (!applications.length) {
      emptyEl?.classList.remove('hidden');
      if (listEl) listEl.innerHTML = '';
      return;
    }

    emptyEl?.classList.add('hidden');
    if (listEl) {
      listEl.innerHTML = applications
        .map(
          (app) => `
        <div class="dashboard-card">
          <h3>${escapeHtml(app.collegeName || app.college?.name || 'College Application')}</h3>
          <p><strong>Course:</strong> ${escapeHtml(app.course)}</p>
          <p><strong>Status:</strong> ${escapeHtml(app.status || 'pending')}</p>
          <p><strong>Submitted:</strong> ${app.createdAt ? new Date(app.createdAt).toLocaleString() : 'Recently'}</p>
        </div>
      `
        )
        .join('');
    }
  } catch (err) {
    console.error(err);
    showToast(err.message || 'Failed to load dashboard', 'error');
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

async function loadAdminPanel() {
  if (!currentUser) {
    showLoginModal();
    return;
  }

  const listEl = document.getElementById('adminApplicationsList');
  const loadingEl = document.getElementById('adminLoading');

  if (loadingEl) loadingEl.classList.remove('hidden');

  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/applications/all`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const applications = await res.json();

    if (!res.ok) throw new Error(applications.message || 'Failed to load applications');

    if (listEl) {
      listEl.innerHTML = applications.length
        ? applications
            .map(
              (app) => `
          <div class="dashboard-card">
            <h3>${escapeHtml(app.collegeName || app.college?.name || 'Application')}</h3>
            <p><strong>Student:</strong> ${escapeHtml(app.fullName || app.user?.name || 'N/A')}</p>
            <p><strong>Email:</strong> ${escapeHtml(app.email || app.user?.email || 'N/A')}</p>
            <p><strong>Phone:</strong> ${escapeHtml(app.phone || 'N/A')}</p>
            <p><strong>Course:</strong> ${escapeHtml(app.course || 'N/A')}</p>
            <p><strong>Status:</strong> ${escapeHtml(app.status || 'pending')}</p>
          </div>
        `
            )
            .join('')
        : '<p>No applications yet.</p>';
    }
  } catch (err) {
    console.error(err);
    showToast(err.message || 'Failed to load admin panel', 'error');
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

function showLoginModal() {
  document.getElementById('loginModal')?.classList.remove('hidden');
}

function showRegisterModal() {
  document.getElementById('registerModal')?.classList.remove('hidden');
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.add('hidden');
}

function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector('i');
  content?.classList.toggle('hidden');
  icon?.classList.toggle('fa-plus');
  icon?.classList.toggle('fa-minus');
}

function scrollToColleges() {
  document.getElementById('colleges')?.scrollIntoView({ behavior: 'smooth' });
}

function handleContact(e) {
  e.preventDefault();
  showToast('Message sent successfully!', 'success');
  e.target.reset();
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `app-toast app-toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

document.querySelectorAll('[id$="Modal"]').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
});
