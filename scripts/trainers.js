// ===========================
// Trainers Page
// ===========================
function renderTrainers() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Huấn luyện viên</h1>
      <p>Quản lý đội ngũ huấn luyện viên chuyên nghiệp</p>
    </div>
    <button class="btn btn-primary" id="addTrainerBtn"><i class="fas fa-user-plus"></i> Thêm HLV</button>
  </div>
  <div id="trainersContainer"></div>`;
}

function renderTrainersList() {
  const trainers = DB.getTrainers();
  const classes = DB.getClasses();
  const container = document.getElementById('trainersContainer');
  if (!container) return;
  if (trainers.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-user-slash"></i><p>Chưa có huấn luyện viên nào</p></div>`;
    return;
  }
  container.innerHTML = `<div class="trainers-grid">${trainers.map(t => {
    const classCount = classes.filter(c => c.trainerId === t.id).length;
    const stars = Math.round(t.rating || 5);
    return `
    <div class="trainer-card">
      <div class="trainer-card-top">
        <div class="trainer-avatar-lg" style="background:${avatarBg(t.name)}">${getInitials(t.name)}</div>
        <div>
          <div class="trainer-card-name">${t.name}</div>
          <div class="trainer-card-spec">${t.specialty}</div>
          <div class="trainer-rating" style="margin-top:6px">
            ${'<i class="fas fa-star"></i>'.repeat(Math.min(stars,5))}
            <span style="margin-left:4px;color:var(--text-secondary)">${t.rating}</span>
          </div>
        </div>
      </div>
      <div class="trainer-card-body">
        <div class="trainer-stats">
          <div class="trainer-stat"><div class="trainer-stat-value">${t.experience}</div><div class="trainer-stat-label">Năm KN</div></div>
          <div class="trainer-stat"><div class="trainer-stat-value">${t.clients}</div><div class="trainer-stat-label">HV</div></div>
          <div class="trainer-stat"><div class="trainer-stat-value">${classCount}</div><div class="trainer-stat-label">Lớp/tuần</div></div>
        </div>
        <div style="font-size:.8rem;color:var(--text-secondary);margin-bottom:4px">
          <i class="fas fa-phone" style="margin-right:6px;color:var(--text-muted)"></i>${t.phone}
        </div>
        <div style="font-size:.8rem;color:var(--text-secondary);margin-bottom:4px">
          <i class="fas fa-clock" style="margin-right:6px;color:var(--text-muted)"></i>Lịch: ${t.schedule||'—'}
        </div>
        ${t.bio ? `<div style="font-size:.78rem;color:var(--text-muted);margin-top:8px;line-height:1.5;border-top:1px solid var(--border-color);padding-top:8px">${t.bio}</div>` : ''}
        <div style="display:flex;gap:8px;margin-top:14px">
          <button class="btn btn-secondary btn-sm" style="flex:1" onclick="editTrainer('${t.id}')"><i class="fas fa-edit"></i> Sửa</button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="deleteTrainer('${t.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function initTrainers() {
  renderTrainersList();
  document.getElementById('addTrainerBtn').addEventListener('click', () => openTrainerModal());
}

function openTrainerModal(id = null) {
  const trainer = id ? DB.getTrainers().find(t => t.id === id) : null;
  const title = trainer ? 'Chỉnh sửa HLV' : 'Thêm huấn luyện viên mới';
  openModal(title, `
  <form id="trainerForm">
    ${trainer ? `<input type="hidden" id="trId" value="${trainer.id}">` : ''}
    <div class="form-row">
      <div class="form-group"><label class="form-label">Họ tên *</label><input class="form-control" id="trName" required value="${trainer?.name||''}" placeholder="Nguyễn Văn A"></div>
      <div class="form-group"><label class="form-label">Chuyên môn *</label><input class="form-control" id="trSpec" required value="${trainer?.specialty||''}" placeholder="Gym & Strength"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số điện thoại</label><input class="form-control" id="trPhone" value="${trainer?.phone||''}" placeholder="0901234567"></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="trEmail" type="email" value="${trainer?.email||''}" placeholder="hlv@gym.vn"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Năm kinh nghiệm</label><input class="form-control" id="trExp" type="number" min="0" value="${trainer?.experience||1}"></div>
      <div class="form-group"><label class="form-label">Đánh giá (1–5)</label><input class="form-control" id="trRating" type="number" min="1" max="5" step="0.1" value="${trainer?.rating||5}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số khách hàng</label><input class="form-control" id="trClients" type="number" min="0" value="${trainer?.clients||0}"></div>
      <div class="form-group"><label class="form-label">Lịch làm việc</label><input class="form-control" id="trSchedule" value="${trainer?.schedule||''}" placeholder="T2-T6"></div>
    </div>
    <div class="form-group"><label class="form-label">Mô tả / Giới thiệu</label>
      <textarea class="form-control" id="trBio" rows="3" placeholder="Giới thiệu ngắn về huấn luyện viên...">${trainer?.bio||''}</textarea>
    </div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveTrainerForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editTrainer(id) { openTrainerModal(id); }

function saveTrainerForm() {
  const id = document.getElementById('trId')?.value || genId('tr');
  const name = document.getElementById('trName').value.trim();
  const specialty = document.getElementById('trSpec').value.trim();
  if (!name || !specialty) { showToast('Vui lòng điền đầy đủ thông tin', 'error'); return; }
  const trainer = {
    id, name, specialty,
    phone: document.getElementById('trPhone').value,
    email: document.getElementById('trEmail').value,
    experience: parseInt(document.getElementById('trExp').value) || 0,
    rating: parseFloat(document.getElementById('trRating').value) || 5,
    clients: parseInt(document.getElementById('trClients').value) || 0,
    schedule: document.getElementById('trSchedule').value,
    bio: document.getElementById('trBio').value,
  };
  DB.saveTrainer(trainer);
  closeModal();
  showToast('Đã lưu huấn luyện viên thành công!');
  renderTrainersList();
}

function deleteTrainer(id) {
  const trainer = DB.getTrainers().find(t => t.id === id);
  if (!trainer) return;
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-user-slash"></i></div>
    <h4>Xóa HLV "${trainer.name}"?</h4>
    <p>Các lớp học của HLV này sẽ cần được cập nhật lại.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeleteTrainer('${id}')"><i class="fas fa-trash"></i> Xóa</button>`, 'sm');
}

function confirmDeleteTrainer(id) {
  DB.deleteTrainer(id);
  closeModal();
  showToast('Đã xóa huấn luyện viên', 'warning');
  renderTrainersList();
}
