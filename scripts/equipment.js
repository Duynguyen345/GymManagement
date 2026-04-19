// ===========================
// Equipment Page
// ===========================
let equipmentFilter = { status: '', search: '' };

function renderEquipment() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Thiết bị</h1>
      <p>Theo dõi trạng thái và lịch bảo trì thiết bị</p>
    </div>
    <button class="btn btn-primary" id="addEqBtn"><i class="fas fa-plus"></i> Thêm thiết bị</button>
  </div>
  <div id="eqStats" style="display:flex;gap:14px;margin-bottom:20px"></div>
  <div class="filter-bar">
    <div class="search-input-wrap" style="max-width:300px">
      <i class="fas fa-search"></i>
      <input type="text" id="eqSearch" placeholder="Tìm thiết bị..." value="${equipmentFilter.search}">
    </div>
    <select class="form-control" id="eqStatusFilter" style="width:auto">
      <option value="">Tất cả trạng thái</option>
      <option value="good" ${equipmentFilter.status==='good'?'selected':''}>Tốt</option>
      <option value="needs_maintenance" ${equipmentFilter.status==='needs_maintenance'?'selected':''}>Cần bảo trì</option>
      <option value="broken" ${equipmentFilter.status==='broken'?'selected':''}>Hỏng</option>
    </select>
  </div>
  <div id="equipmentContainer"></div>`;
}

function renderEquipmentStats() {
  const equipment = DB.getEquipment();
  const stats = [
    { label: 'Tốt', count: equipment.filter(e => e.status === 'good').length, color: '#26de81', icon: 'fa-check-circle' },
    { label: 'Cần bảo trì', count: equipment.filter(e => e.status === 'needs_maintenance').length, color: '#ff9f43', icon: 'fa-exclamation-triangle' },
    { label: 'Hỏng', count: equipment.filter(e => e.status === 'broken').length, color: '#fc5c65', icon: 'fa-times-circle' },
  ];
  const el = document.getElementById('eqStats');
  if (!el) return;
  el.innerHTML = stats.map(s => `
  <div style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:16px 20px;display:flex;align-items:center;gap:12px;flex:1">
    <i class="fas ${s.icon}" style="font-size:1.5rem;color:${s.color}"></i>
    <div>
      <div style="font-size:1.5rem;font-weight:800;color:${s.color}">${s.count}</div>
      <div style="font-size:.78rem;color:var(--text-secondary)">${s.label}</div>
    </div>
  </div>`).join('');
}

function renderEquipmentList() {
  const equipment = DB.getEquipment();
  const q = equipmentFilter.search.toLowerCase();
  let filtered = equipment.filter(e => {
    const matchStatus = !equipmentFilter.status || e.status === equipmentFilter.status;
    const matchSearch = !q || e.name.toLowerCase().includes(q) || (e.category||'').toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const catIcons = { Cardio: 'fa-heart-pulse', Strength: 'fa-dumbbell', 'Free Weight': 'fa-weight-hanging' };
  const container = document.getElementById('equipmentContainer');
  if (!container) return;
  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-tools"></i><p>Không tìm thấy thiết bị nào</p></div>`;
    return;
  }
  container.innerHTML = `<div class="equipment-grid">${filtered.map(eq => `
  <div class="equipment-card ${eq.status === 'needs_maintenance' ? 'needs-maintenance' : eq.status === 'broken' ? 'broken' : 'good'}">
    <div class="equipment-icon"><i class="fas ${catIcons[eq.category]||'fa-tools'}"></i></div>
    <div class="equipment-name">${eq.name}</div>
    <div class="equipment-meta">
      ${eq.category} &nbsp;·&nbsp; Số lượng: <strong>${eq.quantity}</strong>
    </div>
    ${eq.notes ? `<div style="font-size:.78rem;color:var(--accent-orange);margin-bottom:8px"><i class="fas fa-sticky-note" style="margin-right:4px"></i>${eq.notes}</div>` : ''}
    <div style="font-size:.75rem;color:var(--text-muted);margin-bottom:4px">
      <i class="fas fa-wrench" style="margin-right:4px"></i>Bảo trì gần nhất: ${formatDate(eq.lastMaintenance)||'—'}
    </div>
    <div style="font-size:.75rem;color:${daysUntil(eq.nextMaintenance) < 30 ? 'var(--accent-orange)' : 'var(--text-muted)'};margin-bottom:12px">
      <i class="fas fa-calendar-alt" style="margin-right:4px"></i>Bảo trì tiếp theo: ${formatDate(eq.nextMaintenance)||'—'}
    </div>
    <div class="equipment-footer">
      <span class="badge badge-${getEquipmentStatusBadge(eq.status)}">${getEquipmentStatusLabel(eq.status)}</span>
      <div style="display:flex;gap:6px">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="editEquipment('${eq.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteEquipment('${eq.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  </div>`).join('')}</div>`;
}

function initEquipment() {
  renderEquipmentStats();
  renderEquipmentList();
  document.getElementById('addEqBtn').addEventListener('click', () => openEquipmentModal());
  document.getElementById('eqSearch').addEventListener('input', e => { equipmentFilter.search = e.target.value; renderEquipmentList(); });
  document.getElementById('eqStatusFilter').addEventListener('change', e => { equipmentFilter.status = e.target.value; renderEquipmentList(); renderEquipmentStats(); });
}

function openEquipmentModal(id = null) {
  const eq = id ? DB.getEquipment().find(e => e.id === id) : null;
  const title = eq ? 'Chỉnh sửa thiết bị' : 'Thêm thiết bị mới';
  openModal(title, `
  <form id="eqForm">
    ${eq ? `<input type="hidden" id="eqId" value="${eq.id}">` : ''}
    <div class="form-row">
      <div class="form-group"><label class="form-label">Tên thiết bị *</label><input class="form-control" id="eqName" required value="${eq?.name||''}" placeholder="Máy chạy bộ..."></div>
      <div class="form-group"><label class="form-label">Danh mục</label>
        <select class="form-control" id="eqCat">
          <option value="Cardio" ${eq?.category==='Cardio'?'selected':''}>Cardio</option>
          <option value="Strength" ${eq?.category==='Strength'?'selected':''}>Strength</option>
          <option value="Free Weight" ${eq?.category==='Free Weight'?'selected':''}>Free Weight</option>
          <option value="Other" ${eq?.category==='Other'?'selected':''}>Khác</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số lượng</label><input class="form-control" id="eqQty" type="number" min="1" value="${eq?.quantity||1}"></div>
      <div class="form-group"><label class="form-label">Trạng thái *</label>
        <select class="form-control" id="eqStatus" required>
          <option value="good" ${eq?.status==='good'?'selected':''}>Tốt</option>
          <option value="needs_maintenance" ${eq?.status==='needs_maintenance'?'selected':''}>Cần bảo trì</option>
          <option value="broken" ${eq?.status==='broken'?'selected':''}>Hỏng</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Ngày mua</label><input class="form-control" id="eqPurchase" type="date" value="${eq?.purchaseDate||''}"></div>
      <div class="form-group"><label class="form-label">Bảo trì gần nhất</label><input class="form-control" id="eqLastMaint" type="date" value="${eq?.lastMaintenance||''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Bảo trì tiếp theo</label><input class="form-control" id="eqNextMaint" type="date" value="${eq?.nextMaintenance||''}"></div>
    </div>
    <div class="form-group"><label class="form-label">Ghi chú</label><textarea class="form-control" id="eqNotes" rows="2" placeholder="Ghi chú tình trạng...">${eq?.notes||''}</textarea></div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveEquipmentForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editEquipment(id) { openEquipmentModal(id); }

function saveEquipmentForm() {
  const id = document.getElementById('eqId')?.value || genId('eq');
  const name = document.getElementById('eqName').value.trim();
  if (!name) { showToast('Vui lòng nhập tên thiết bị', 'error'); return; }
  const eq = {
    id, name,
    category: document.getElementById('eqCat').value,
    quantity: parseInt(document.getElementById('eqQty').value) || 1,
    status: document.getElementById('eqStatus').value,
    purchaseDate: document.getElementById('eqPurchase').value,
    lastMaintenance: document.getElementById('eqLastMaint').value,
    nextMaintenance: document.getElementById('eqNextMaint').value,
    notes: document.getElementById('eqNotes').value,
  };
  DB.saveEquipment(eq);
  closeModal();
  showToast('Đã lưu thông tin thiết bị!');
  renderEquipmentStats();
  renderEquipmentList();
  updateBadges();
}

function deleteEquipment(id) {
  const eq = DB.getEquipment().find(e => e.id === id);
  if (!eq) return;
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-tools"></i></div>
    <h4>Xóa thiết bị "${eq.name}"?</h4>
    <p>Thiết bị sẽ bị xóa khỏi danh sách quản lý.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeleteEquipment('${id}')"><i class="fas fa-trash"></i> Xóa</button>`, 'sm');
}

function confirmDeleteEquipment(id) {
  DB.deleteEquipment(id);
  closeModal();
  showToast('Đã xóa thiết bị', 'warning');
  renderEquipmentStats();
  renderEquipmentList();
  updateBadges();
}
