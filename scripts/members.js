// ===========================
// Members Page
// ===========================
let memberView = 'grid';
let memberFilter = { search: '', status: '', packageId: '' };

function renderMembers() {
  const packages = DB.getPackages();
  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Thành viên</h1>
      <p>Quản lý toàn bộ thành viên phòng gym</p>
    </div>
    <button class="btn btn-primary" id="addMemberBtn">
      <i class="fas fa-user-plus"></i> Thêm thành viên
    </button>
  </div>

  <div class="filter-bar">
    <div class="search-input-wrap" style="max-width:320px">
      <i class="fas fa-search"></i>
      <input type="text" id="memberSearch" placeholder="Tìm tên, SĐT, email..." value="${memberFilter.search}">
    </div>
    <select class="form-control" id="filterStatus" style="width:auto">
      <option value="">Tất cả trạng thái</option>
      <option value="active" ${memberFilter.status==='active'?'selected':''}>Hoạt động</option>
      <option value="expired" ${memberFilter.status==='expired'?'selected':''}>Hết hạn</option>
      <option value="suspended" ${memberFilter.status==='suspended'?'selected':''}>Tạm dừng</option>
    </select>
    <select class="form-control" id="filterPackage" style="width:auto">
      <option value="">Tất cả gói</option>
      ${packages.map(p => `<option value="${p.id}" ${memberFilter.packageId===p.id?'selected':''}>${p.name}</option>`).join('')}
    </select>
    <div style="flex:1"></div>
    <div class="view-toggle">
      <button class="view-btn ${memberView==='grid'?'active':''}" id="gridViewBtn" title="Dạng lưới"><i class="fas fa-th-large"></i></button>
      <button class="view-btn ${memberView==='table'?'active':''}" id="tableViewBtn" title="Dạng bảng"><i class="fas fa-list"></i></button>
    </div>
  </div>

  <div id="membersContainer"></div>`;
}

function renderMembersList() {
  const members = DB.getMembers();
  const packages = DB.getPackages();
  const q = memberFilter.search.toLowerCase();

  let filtered = members.filter(m => {
    const matchSearch = !q || m.name.toLowerCase().includes(q) || m.phone.includes(q) || (m.email||'').toLowerCase().includes(q);
    const matchStatus = !memberFilter.status || m.status === memberFilter.status;
    const matchPkg = !memberFilter.packageId || m.packageId === memberFilter.packageId;
    return matchSearch && matchStatus && matchPkg;
  });

  const container = document.getElementById('membersContainer');
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-users-slash"></i><p>Không tìm thấy thành viên nào<br>phù hợp với bộ lọc</p></div>`;
    return;
  }

  if (memberView === 'grid') {
    container.innerHTML = `<div class="members-grid">${filtered.map(m => renderMemberCard(m)).join('')}</div>`;
  } else {
    container.innerHTML = `
    <div class="card">
      <div class="table-wrapper">
        <table>
          <thead><tr>
            <th>Thành viên</th><th>Liên hệ</th><th>Gói tập</th><th>Ngày hết hạn</th><th>Trạng thái</th><th>Thao tác</th>
          </tr></thead>
          <tbody>
            ${filtered.map(m => {
              const days = daysUntil(m.expiry);
              const expiryClass = m.status === 'expired' ? 'expired' : days <= 7 ? 'soon' : '';
              return `<tr>
                <td><div class="member-cell">
                  <div class="avatar" style="background:${avatarBg(m.name)}">${getInitials(m.name)}</div>
                  <div><div style="font-weight:600">${m.name}</div><div style="font-size:.75rem;color:var(--text-muted)">#${m.id}</div></div>
                </div></td>
                <td><div style="font-size:.85rem">${m.phone}</div><div style="font-size:.75rem;color:var(--text-secondary)">${m.email||''}</div></td>
                <td style="font-size:.85rem">${getPackageName(m.packageId)}</td>
                <td class="expiry-date ${expiryClass}">${formatDate(m.expiry)}</td>
                <td><span class="badge badge-${getStatusBadge(m.status)}">${getStatusLabel(m.status)}</span></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="btn btn-secondary btn-sm btn-icon" onclick="editMember('${m.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-danger btn-sm btn-icon" onclick="deleteMember('${m.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }
}

function renderMemberCard(m) {
  const days = daysUntil(m.expiry);
  const expiryClass = m.status === 'expired' ? 'expired' : days <= 7 && days >= 0 ? 'soon' : '';
  return `
  <div class="member-card ${m.status}">
    <div class="member-card-header">
      <div class="member-card-avatar" style="background:${avatarBg(m.name)}">${getInitials(m.name)}</div>
      <div class="member-card-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="editMember('${m.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteMember('${m.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
      </div>
    </div>
    <div class="member-card-name">${m.name}</div>
    <div class="member-card-id">#${m.id}</div>
    <div class="member-card-details">
      <div class="member-detail"><i class="fas fa-phone"></i>${m.phone}</div>
      ${m.email ? `<div class="member-detail"><i class="fas fa-envelope"></i>${m.email}</div>` : ''}
      <div class="member-detail"><i class="fas fa-box-open"></i>${getPackageName(m.packageId)}</div>
    </div>
    <div class="member-card-footer">
      <div>
        <div class="expiry-label">Hết hạn</div>
        <div class="expiry-date ${expiryClass}">${formatDate(m.expiry)}</div>
      </div>
      <span class="badge badge-${getStatusBadge(m.status)}">${getStatusLabel(m.status)}</span>
    </div>
  </div>`;
}

function initMembers() {
  renderMembersList();
  document.getElementById('addMemberBtn').addEventListener('click', openAddMemberModal);
  document.getElementById('memberSearch').addEventListener('input', e => { memberFilter.search = e.target.value; renderMembersList(); });
  document.getElementById('filterStatus').addEventListener('change', e => { memberFilter.status = e.target.value; renderMembersList(); });
  document.getElementById('filterPackage').addEventListener('change', e => { memberFilter.packageId = e.target.value; renderMembersList(); });
  document.getElementById('gridViewBtn').addEventListener('click', () => { memberView = 'grid'; initMembers(); });
  document.getElementById('tableViewBtn').addEventListener('click', () => { memberView = 'table'; initMembers(); });
}

function openAddMemberModal() {
  const packages = DB.getPackages();
  openModal('Thêm thành viên mới', `
  <form id="memberForm">
    <div class="form-row">
      <div class="form-group"><label class="form-label">Họ tên *</label><input class="form-control" id="mName" required placeholder="Nguyễn Văn A"></div>
      <div class="form-group"><label class="form-label">Giới tính</label>
        <select class="form-control" id="mGender">
          <option value="male">Nam</option><option value="female">Nữ</option><option value="other">Khác</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số điện thoại *</label><input class="form-control" id="mPhone" required placeholder="0901234567"></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="mEmail" type="email" placeholder="email@gmail.com"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Ngày sinh</label><input class="form-control" id="mDob" type="date"></div>
      <div class="form-group"><label class="form-label">Gói tập *</label>
        <select class="form-control" id="mPackage" required>
          ${packages.map(p => `<option value="${p.id}">${p.name} – ${formatCurrency(p.price)}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Ngày bắt đầu</label><input class="form-control" id="mJoin" type="date" value="${new Date().toISOString().slice(0,10)}"></div>
      <div class="form-group"><label class="form-label">Trạng thái</label>
        <select class="form-control" id="mStatus">
          <option value="active">Hoạt động</option><option value="suspended">Tạm dừng</option>
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Địa chỉ</label><input class="form-control" id="mAddress" placeholder="Địa chỉ..."></div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveMemberForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editMember(id) {
  const member = DB.getMembers().find(m => m.id === id);
  if (!member) return;
  const packages = DB.getPackages();
  openModal('Chỉnh sửa thành viên', `
  <form id="memberForm">
    <input type="hidden" id="mId" value="${member.id}">
    <div class="form-row">
      <div class="form-group"><label class="form-label">Họ tên *</label><input class="form-control" id="mName" required value="${member.name}"></div>
      <div class="form-group"><label class="form-label">Giới tính</label>
        <select class="form-control" id="mGender">
          <option value="male" ${member.gender==='male'?'selected':''}>Nam</option>
          <option value="female" ${member.gender==='female'?'selected':''}>Nữ</option>
          <option value="other" ${member.gender==='other'?'selected':''}>Khác</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số điện thoại *</label><input class="form-control" id="mPhone" required value="${member.phone}"></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="mEmail" type="email" value="${member.email||''}"></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Ngày sinh</label><input class="form-control" id="mDob" type="date" value="${member.dob||''}"></div>
      <div class="form-group"><label class="form-label">Gói tập *</label>
        <select class="form-control" id="mPackage" required>
          ${packages.map(p => `<option value="${p.id}" ${member.packageId===p.id?'selected':''}>${p.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Ngày hết hạn</label><input class="form-control" id="mExpiry" type="date" value="${member.expiry||''}"></div>
      <div class="form-group"><label class="form-label">Trạng thái</label>
        <select class="form-control" id="mStatus">
          <option value="active" ${member.status==='active'?'selected':''}>Hoạt động</option>
          <option value="expired" ${member.status==='expired'?'selected':''}>Hết hạn</option>
          <option value="suspended" ${member.status==='suspended'?'selected':''}>Tạm dừng</option>
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Địa chỉ</label><input class="form-control" id="mAddress" value="${member.address||''}"></div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveMemberForm()"><i class="fas fa-save"></i> Cập nhật</button>`);
}

function saveMemberForm() {
  const id = document.getElementById('mId')?.value || genId('m');
  const name = document.getElementById('mName').value.trim();
  const phone = document.getElementById('mPhone').value.trim();
  if (!name || !phone) { showToast('Vui lòng điền đầy đủ thông tin bắt buộc', 'error'); return; }

  const packageId = document.getElementById('mPackage').value;
  const pkg = DB.getPackages().find(p => p.id === packageId);
  const join = document.getElementById('mJoin')?.value || document.getElementById('mExpiry')?.value?.replace(/\d{4}$/, '') || new Date().toISOString().slice(0,10);
  let expiry = document.getElementById('mExpiry')?.value;
  if (!expiry && pkg) {
    const d = new Date(join); d.setMonth(d.getMonth() + pkg.duration);
    expiry = d.toISOString().slice(0,10);
  }

  const member = {
    id, name, phone,
    email: document.getElementById('mEmail')?.value || '',
    dob: document.getElementById('mDob')?.value || '',
    gender: document.getElementById('mGender')?.value || 'male',
    packageId, joinDate: join, expiry,
    status: document.getElementById('mStatus')?.value || 'active',
    address: document.getElementById('mAddress')?.value || '',
  };

  DB.saveMember(member);
  closeModal();
  showToast('Đã lưu thành viên thành công!');
  if (currentPage === 'members') renderMembersList();
  updateBadges();
}

function deleteMember(id) {
  const member = DB.getMembers().find(m => m.id === id);
  if (!member) return;
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-trash"></i></div>
    <h4>Xóa thành viên "${member.name}"?</h4>
    <p>Hành động này không thể hoàn tác. Tất cả dữ liệu của thành viên sẽ bị xóa vĩnh viễn.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeleteMember('${id}')"><i class="fas fa-trash"></i> Xóa</button>`,
  'sm');
}

function confirmDeleteMember(id) {
  DB.deleteMember(id);
  closeModal();
  showToast('Đã xóa thành viên', 'warning');
  renderMembersList();
  updateBadges();
}
