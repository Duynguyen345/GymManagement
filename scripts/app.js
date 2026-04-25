// ===========================
// App Core – Routing & UI Shell
// ===========================

let currentPage = 'dashboard';
let revenueChart = null;
let memberChart = null;

// ---- Toast ----
function showToast(msg, type = 'success') {
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]} toast-icon"></i><span class="toast-msg">${msg}</span>`;
  document.getElementById('toastContainer').appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeOutToast 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---- Modal ----
function openModal(title, bodyHTML, footerHTML = '', size = '') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  document.getElementById('modalFooter').innerHTML = footerHTML;
  const modal = document.getElementById('modal');
  modal.className = 'modal' + (size ? ' modal-' + size : '');
  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

// ---- Navigation ----
function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  const titles = { dashboard: 'Dashboard', members: 'Thành viên', packages: 'Gói tập', classes: 'Lớp học', trainers: 'Huấn luyện viên', finance: 'Tài chính', equipment: 'Thiết bị' };
  document.getElementById('pageTitle').textContent = titles[page] || page;

  const content = document.getElementById('pageContent');
  content.innerHTML = '<div class="fade-in">' + renderPage(page) + '</div>';
  initPage(page);
  updateBadges();
}

function renderPage(page) {
  const pages = { dashboard: renderDashboard, members: renderMembers, packages: renderPackages, classes: renderClasses, trainers: renderTrainers, finance: renderFinance, equipment: renderEquipment };
  return pages[page] ? pages[page]() : '<p>Trang không tồn tại</p>';
}

function initPage(page) {
  if (page === 'dashboard') initDashboard();
  if (page === 'members') initMembers();
  if (page === 'packages') initPackages();
  if (page === 'classes') initClasses();
  if (page === 'trainers') initTrainers();
  if (page === 'finance') initFinance();
  if (page === 'equipment') initEquipment();
}

function updateBadges() {
  const members = DB.getMembers();
  document.getElementById('badge-members').textContent = members.length;

  const equipment = DB.getEquipment();
  const issues = equipment.filter(e => e.status !== 'good').length;
  const eqBadge = document.getElementById('badge-equipment');
  eqBadge.textContent = issues;
  eqBadge.style.display = issues > 0 ? '' : 'none';
}

// ---- Sidebar ----
function initSidebar() {
  const toggle = document.getElementById('sidebarToggle');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-collapsed');
  });

  // Mobile
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  let overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay hidden';
  document.body.appendChild(overlay);

  mobileBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    overlay.classList.remove('hidden');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.add('hidden');
  });

  // Nav items
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(el.dataset.page);
      sidebar.classList.remove('open');
      overlay.classList.add('hidden');
    });
  });
}

// ---- Init App ----
document.addEventListener('DOMContentLoaded', async () => {
  DB.seed();
  initSidebar();

  if (typeof DB.fetchMembers === 'function') {
    await DB.fetchMembers();
  }

  navigateTo('dashboard');

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
});
