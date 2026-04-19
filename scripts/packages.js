// ===========================
// Packages Page
// ===========================
function renderPackages() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Gói tập</h1>
      <p>Quản lý các gói đăng ký thành viên</p>
    </div>
    <button class="btn btn-primary" id="addPkgBtn"><i class="fas fa-plus"></i> Thêm gói mới</button>
  </div>
  <div id="packagesContainer"></div>`;
}

function renderPackagesList() {
  const packages = DB.getPackages();
  const members = DB.getMembers();
  const container = document.getElementById('packagesContainer');
  if (!container) return;
  container.innerHTML = `
  <div class="packages-grid">
    ${packages.map(pkg => {
      const memberCount = members.filter(m => m.packageId === pkg.id).length;
      return `
      <div class="package-card ${pkg.featured ? 'featured' : ''}">
        ${pkg.featured ? '<span class="package-badge-featured">Phổ biến nhất</span>' : ''}
        <div class="package-duration">${pkg.duration} tháng</div>
        <div class="package-name">${pkg.name}</div>
        <div class="package-price" style="color:${pkg.color}">${formatCurrency(pkg.price)}<span>/gói</span></div>
        <ul class="package-features">
          ${(pkg.features || []).map(f => `<li><i class="fas fa-check-circle"></i>${f}</li>`).join('')}
        </ul>
        <div class="package-members"><i class="fas fa-users" style="margin-right:6px"></i>${memberCount} thành viên đang dùng</div>
        <div style="display:flex;gap:8px;margin-top:16px">
          <button class="btn btn-secondary btn-sm" style="flex:1" onclick="editPackage('${pkg.id}')"><i class="fas fa-edit"></i> Sửa</button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="deletePackage('${pkg.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function initPackages() {
  renderPackagesList();
  document.getElementById('addPkgBtn').addEventListener('click', () => openPackageModal());
}

function openPackageModal(id = null) {
  const pkg = id ? DB.getPackages().find(p => p.id === id) : null;
  const title = pkg ? 'Chỉnh sửa gói tập' : 'Thêm gói tập mới';
  openModal(title, `
  <form id="pkgForm">
    ${pkg ? `<input type="hidden" id="pkgId" value="${pkg.id}">` : ''}
    <div class="form-row">
      <div class="form-group"><label class="form-label">Tên gói *</label><input class="form-control" id="pkgName" required value="${pkg?.name||''}" placeholder="Gói 1 Tháng"></div>
      <div class="form-group"><label class="form-label">Thời hạn (tháng) *</label><input class="form-control" id="pkgDuration" type="number" min="1" required value="${pkg?.duration||1}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Giá (VND) *</label><input class="form-control" id="pkgPrice" type="number" required value="${pkg?.price||0}" placeholder="350000"></div>
      <div class="form-group"><label class="form-label">Màu hiển thị</label><input class="form-control" id="pkgColor" type="color" value="${pkg?.color||'#7c5cfc'}"></div>
    </div>
    <div class="form-group"><label class="form-label">Quyền lợi (mỗi dòng 1 ưu đãi)</label>
      <textarea class="form-control" id="pkgFeatures" rows="4" placeholder="Sử dụng thiết bị cơ bản&#10;Tập luyện không giới hạn">${(pkg?.features||[]).join('\n')}</textarea>
    </div>
    <div class="form-group" style="flex-direction:row;align-items:center;gap:12px">
      <input type="checkbox" id="pkgFeatured" ${pkg?.featured?'checked':''} style="width:16px;height:16px;accent-color:var(--accent-purple)">
      <label class="form-label" for="pkgFeatured" style="margin:0;cursor:pointer">Đánh dấu là gói phổ biến nhất</label>
    </div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="savePackageForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editPackage(id) { openPackageModal(id); }

function savePackageForm() {
  const id = document.getElementById('pkgId')?.value || genId('pkg');
  const name = document.getElementById('pkgName').value.trim();
  const duration = parseInt(document.getElementById('pkgDuration').value);
  const price = parseInt(document.getElementById('pkgPrice').value);
  if (!name || !duration || !price) { showToast('Vui lòng điền đầy đủ thông tin', 'error'); return; }
  const features = document.getElementById('pkgFeatures').value.split('\n').filter(f => f.trim());
  const pkg = { id, name, duration, price, color: document.getElementById('pkgColor').value, features, featured: document.getElementById('pkgFeatured').checked };
  DB.savePackage(pkg);
  closeModal();
  showToast('Đã lưu gói tập thành công!');
  renderPackagesList();
}

function deletePackage(id) {
  const pkg = DB.getPackages().find(p => p.id === id);
  if (!pkg) return;
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-box-open"></i></div>
    <h4>Xóa gói "${pkg.name}"?</h4>
    <p>Các thành viên đang dùng gói này sẽ cần được cập nhật lại.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeletePackage('${id}')"><i class="fas fa-trash"></i> Xóa</button>`, 'sm');
}

function confirmDeletePackage(id) {
  DB.deletePackage(id);
  closeModal();
  showToast('Đã xóa gói tập', 'warning');
  renderPackagesList();
}
