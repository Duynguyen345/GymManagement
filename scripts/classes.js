// ===========================
// Classes Page
// ===========================
function renderClasses() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Lớp học</h1>
      <p>Quản lý lịch và các lớp học trong tuần</p>
    </div>
    <button class="btn btn-primary" id="addClassBtn"><i class="fas fa-plus"></i> Thêm lớp học</button>
  </div>
  <div id="classesContainer"></div>`;
}

function renderClassesList() {
  const classes = DB.getClasses();
  const container = document.getElementById('classesContainer');
  if (!container) return;

  const sorted = [...classes].sort((a, b) => a.day - b.day || a.startTime.localeCompare(b.startTime));
  container.innerHTML = `
  <div class="card" style="margin-bottom:24px">
    <div class="card-header"><span class="card-title">Tổng quan lịch tuần</span></div>
    <div class="card-body">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">
        ${DAYS.map((day, i) => {
          const dayCls = classes.filter(c => c.day === i);
          return `
          <div style="background:var(--bg-card-hover);border-radius:var(--radius-md);padding:12px;border:1px solid var(--border-color)">
            <div style="font-size:.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:8px;text-transform:uppercase">${day}</div>
            ${dayCls.length === 0 ? '<div style="font-size:.7rem;color:var(--text-muted)">Trống</div>' : dayCls.map(c => `
              <div style="background:rgba(124,92,252,.1);border-radius:6px;padding:4px 6px;margin-bottom:4px;font-size:.7rem;color:var(--accent-purple);font-weight:600">${c.name}</div>
            `).join('')}
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <div style="display:flex;flex-direction:column;gap:10px">
    ${sorted.length === 0 ? `<div class="empty-state"><i class="fas fa-calendar-times"></i><p>Chưa có lớp học nào. Thêm lớp học mới!</p></div>` :
    sorted.map(c => {
      const pct = Math.round(c.enrolled / c.maxCapacity * 100);
      const trainerName = getTrainerName(c.trainerId);
      return `
      <div class="class-list-item">
        <div class="class-color-dot" style="background:${c.color||'#7c5cfc'}"></div>
        <div style="min-width:80px">
          <div style="font-size:.75rem;font-weight:700;color:var(--accent-purple);text-transform:uppercase">${DAYS_FULL[c.day]}</div>
          <div style="font-size:.85rem;color:var(--text-secondary)">${c.startTime} – ${c.endTime}</div>
        </div>
        <div style="flex:1">
          <div style="font-weight:600;font-size:.95rem">${c.name}</div>
          <div style="font-size:.8rem;color:var(--text-secondary)"><i class="fas fa-user-tie" style="margin-right:4px"></i>${trainerName} &nbsp;·&nbsp; <i class="fas fa-map-marker-alt" style="margin-right:4px"></i>${c.room||'—'}</div>
        </div>
        <div style="min-width:140px">
          <div style="font-size:.78rem;color:var(--text-secondary);margin-bottom:4px">${c.enrolled}/${c.maxCapacity} học viên</div>
          <div class="progress"><div class="progress-bar" style="width:${pct}%;background:${pct>80?'var(--accent-orange)':'var(--gradient-primary)'}"></div></div>
        </div>
        <div style="display:flex;gap:6px;margin-left:12px">
          <button class="btn btn-secondary btn-sm btn-icon" onclick="editClass('${c.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="deleteClass('${c.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function initClasses() {
  renderClassesList();
  document.getElementById('addClassBtn').addEventListener('click', () => openClassModal());
}

function openClassModal(id = null) {
  const cls = id ? DB.getClasses().find(c => c.id === id) : null;
  const trainers = DB.getTrainers();
  const title = cls ? 'Chỉnh sửa lớp học' : 'Thêm lớp học mới';
  openModal(title, `
  <form id="classForm">
    ${cls ? `<input type="hidden" id="clsId" value="${cls.id}">` : ''}
    <div class="form-row">
      <div class="form-group"><label class="form-label">Tên lớp học *</label><input class="form-control" id="clsName" required value="${cls?.name||''}" placeholder="Yoga Buổi Sáng"></div>
      <div class="form-group"><label class="form-label">Phòng</label><input class="form-control" id="clsRoom" value="${cls?.room||''}" placeholder="Phòng A"></div>
    </div>
    <div class="form-group"><label class="form-label">Huấn luyện viên *</label>
      <select class="form-control" id="clsTrainer" required>
        <option value="">-- Chọn HLV --</option>
        ${trainers.map(t => `<option value="${t.id}" ${cls?.trainerId===t.id?'selected':''}>${t.name} – ${t.specialty}</option>`).join('')}
      </select>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Thứ trong tuần *</label>
        <select class="form-control" id="clsDay" required>
          ${DAYS_FULL.map((d,i) => `<option value="${i}" ${cls?.day===i?'selected':''}>${d}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Màu lịch</label><input class="form-control" id="clsColor" type="color" value="${cls?.color||'#7c5cfc'}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Giờ bắt đầu *</label><input class="form-control" id="clsStart" type="time" required value="${cls?.startTime||'07:00'}"></div>
      <div class="form-group"><label class="form-label">Giờ kết thúc *</label><input class="form-control" id="clsEnd" type="time" required value="${cls?.endTime||'08:00'}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Sĩ số tối đa</label><input class="form-control" id="clsMax" type="number" min="1" value="${cls?.maxCapacity||20}"></div>
      <div class="form-group"><label class="form-label">Số đã đăng ký</label><input class="form-control" id="clsEnrolled" type="number" min="0" value="${cls?.enrolled||0}"></div>
    </div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveClassForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editClass(id) { openClassModal(id); }

function saveClassForm() {
  const id = document.getElementById('clsId')?.value || genId('cl');
  const name = document.getElementById('clsName').value.trim();
  const trainerId = document.getElementById('clsTrainer').value;
  const startTime = document.getElementById('clsStart').value;
  const endTime = document.getElementById('clsEnd').value;
  if (!name || !trainerId || !startTime || !endTime) { showToast('Vui lòng điền đầy đủ thông tin', 'error'); return; }
  const cls = {
    id, name, trainerId,
    day: parseInt(document.getElementById('clsDay').value),
    startTime, endTime,
    maxCapacity: parseInt(document.getElementById('clsMax').value) || 20,
    enrolled: parseInt(document.getElementById('clsEnrolled').value) || 0,
    color: document.getElementById('clsColor').value,
    room: document.getElementById('clsRoom').value,
  };
  DB.saveClass(cls);
  closeModal();
  showToast('Đã lưu lớp học thành công!');
  renderClassesList();
}

function deleteClass(id) {
  const cls = DB.getClasses().find(c => c.id === id);
  if (!cls) return;
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-calendar-times"></i></div>
    <h4>Xóa lớp "${cls.name}"?</h4>
    <p>Lớp học này sẽ bị xóa khỏi lịch tuần.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeleteClass('${id}')"><i class="fas fa-trash"></i> Xóa</button>`, 'sm');
}

function confirmDeleteClass(id) {
  DB.deleteClass(id);
  closeModal();
  showToast('Đã xóa lớp học', 'warning');
  renderClassesList();
}
