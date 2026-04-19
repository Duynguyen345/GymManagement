// ===========================
// Finance Page
// ===========================
let financeFilter = { type: '', search: '' };
let financeChart = null;

function renderFinance() {
  const transactions = DB.getTransactions();
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const profit = income - expense;

  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Tài chính</h1>
      <p>Theo dõi thu chi và doanh thu phòng gym</p>
    </div>
    <button class="btn btn-primary" id="addTxBtn"><i class="fas fa-plus"></i> Thêm giao dịch</button>
  </div>

  <div class="finance-summary">
    <div class="finance-card">
      <div class="finance-icon" style="background:rgba(38,222,129,.12);color:#26de81"><i class="fas fa-arrow-up"></i></div>
      <div class="finance-amount" style="color:#26de81">${formatCurrency(income)}</div>
      <div class="finance-label">Tổng thu nhập</div>
    </div>
    <div class="finance-card">
      <div class="finance-icon" style="background:rgba(252,92,101,.12);color:#fc5c65"><i class="fas fa-arrow-down"></i></div>
      <div class="finance-amount" style="color:#fc5c65">${formatCurrency(expense)}</div>
      <div class="finance-label">Tổng chi phí</div>
    </div>
    <div class="finance-card">
      <div class="finance-icon" style="background:rgba(124,92,252,.12);color:#7c5cfc"><i class="fas fa-chart-line"></i></div>
      <div class="finance-amount" style="color:${profit>=0?'#26de81':'#fc5c65'}">${formatCurrency(profit)}</div>
      <div class="finance-label">Lợi nhuận ròng</div>
    </div>
  </div>

  <div class="filter-bar">
    <div class="search-input-wrap" style="max-width:300px">
      <i class="fas fa-search"></i>
      <input type="text" id="txSearch" placeholder="Tìm giao dịch..." value="${financeFilter.search}">
    </div>
    <select class="form-control" id="txTypeFilter" style="width:auto">
      <option value="">Tất cả loại</option>
      <option value="income" ${financeFilter.type==='income'?'selected':''}>Thu nhập</option>
      <option value="expense" ${financeFilter.type==='expense'?'selected':''}>Chi phí</option>
    </select>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead><tr>
          <th>Ngày</th><th>Mô tả</th><th>Danh mục</th><th>Loại</th><th>Số tiền</th><th>Thao tác</th>
        </tr></thead>
        <tbody id="txTableBody"></tbody>
      </table>
    </div>
  </div>`;
}

function renderTransactionTable() {
  const transactions = DB.getTransactions();
  const members = DB.getMembers();
  const q = financeFilter.search.toLowerCase();
  let filtered = transactions.filter(t => {
    const matchType = !financeFilter.type || t.type === financeFilter.type;
    const matchSearch = !q || t.description.toLowerCase().includes(q) || t.category.includes(q);
    return matchType && matchSearch;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  const tbody = document.getElementById('txTableBody');
  if (!tbody) return;
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-receipt"></i><p>Không có giao dịch nào</p></div></td></tr>`;
    return;
  }
  const catLabels = { membership: 'Thành viên', pt: 'PT cá nhân', equipment: 'Thiết bị', salary: 'Lương', utility: 'Tiện ích', maintenance: 'Bảo trì', other: 'Khác' };
  tbody.innerHTML = filtered.map(tx => {
    const member = tx.memberId ? members.find(m => m.id === tx.memberId) : null;
    return `<tr>
      <td style="color:var(--text-secondary);font-size:.85rem;white-space:nowrap">${formatDate(tx.date)}</td>
      <td>
        <div style="font-weight:500">${tx.description}</div>
        ${member ? `<div style="font-size:.75rem;color:var(--text-muted)">${member.name}</div>` : ''}
      </td>
      <td><span class="badge badge-secondary">${catLabels[tx.category]||tx.category}</span></td>
      <td><span class="transaction-type ${tx.type}"><i class="fas fa-${tx.type==='income'?'arrow-up':'arrow-down'}"></i>${tx.type==='income'?'Thu nhập':'Chi phí'}</span></td>
      <td style="font-weight:700;color:${tx.type==='income'?'var(--accent-green)':'var(--accent-red)'}">${formatCurrency(tx.amount)}</td>
      <td><div style="display:flex;gap:6px">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="editTransaction('${tx.id}')" title="Sửa"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteTransaction('${tx.id}')" title="Xóa"><i class="fas fa-trash"></i></button>
      </div></td>
    </tr>`;
  }).join('');
}

function initFinance() {
  renderTransactionTable();
  document.getElementById('addTxBtn').addEventListener('click', openAddTransactionModal);
  document.getElementById('txSearch').addEventListener('input', e => { financeFilter.search = e.target.value; renderTransactionTable(); });
  document.getElementById('txTypeFilter').addEventListener('change', e => { financeFilter.type = e.target.value; renderTransactionTable(); });
}

function openAddTransactionModal(id = null) {
  const tx = id ? DB.getTransactions().find(t => t.id === id) : null;
  const members = DB.getMembers();
  const title = tx ? 'Chỉnh sửa giao dịch' : 'Thêm giao dịch mới';
  openModal(title, `
  <form id="txForm">
    ${tx ? `<input type="hidden" id="txId" value="${tx.id}">` : ''}
    <div class="form-row">
      <div class="form-group"><label class="form-label">Loại *</label>
        <select class="form-control" id="txType" required>
          <option value="income" ${tx?.type==='income'?'selected':''}>Thu nhập</option>
          <option value="expense" ${tx?.type==='expense'?'selected':''}>Chi phí</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Ngày *</label><input class="form-control" id="txDate" type="date" required value="${tx?.date||new Date().toISOString().slice(0,10)}"></div>
    </div>
    <div class="form-group"><label class="form-label">Mô tả *</label><input class="form-control" id="txDesc" required value="${tx?.description||''}" placeholder="Mô tả giao dịch..."></div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Số tiền (VND) *</label><input class="form-control" id="txAmount" type="number" required value="${tx?.amount||''}" placeholder="1000000"></div>
      <div class="form-group"><label class="form-label">Danh mục</label>
        <select class="form-control" id="txCat">
          <option value="membership" ${tx?.category==='membership'?'selected':''}>Thành viên</option>
          <option value="pt" ${tx?.category==='pt'?'selected':''}>PT cá nhân</option>
          <option value="equipment" ${tx?.category==='equipment'?'selected':''}>Thiết bị</option>
          <option value="salary" ${tx?.category==='salary'?'selected':''}>Lương</option>
          <option value="utility" ${tx?.category==='utility'?'selected':''}>Tiện ích</option>
          <option value="maintenance" ${tx?.category==='maintenance'?'selected':''}>Bảo trì</option>
          <option value="other" ${tx?.category==='other'?'selected':''}>Khác</option>
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Thành viên liên quan</label>
      <select class="form-control" id="txMember">
        <option value="">-- Không liên quan --</option>
        ${members.map(m => `<option value="${m.id}" ${tx?.memberId===m.id?'selected':''}>${m.name}</option>`).join('')}
      </select>
    </div>
  </form>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-primary" onclick="saveTransactionForm()"><i class="fas fa-save"></i> Lưu</button>`);
}

function editTransaction(id) { openAddTransactionModal(id); }

function saveTransactionForm() {
  const id = document.getElementById('txId')?.value || genId('tx');
  const desc = document.getElementById('txDesc').value.trim();
  const amount = parseInt(document.getElementById('txAmount').value);
  if (!desc || !amount) { showToast('Vui lòng điền đầy đủ thông tin', 'error'); return; }
  const tx = {
    id, description: desc, amount,
    type: document.getElementById('txType').value,
    date: document.getElementById('txDate').value,
    category: document.getElementById('txCat').value,
    memberId: document.getElementById('txMember').value || null,
  };
  DB.saveTransaction(tx);
  closeModal();
  showToast('Đã lưu giao dịch thành công!');
  if (currentPage === 'finance') { navigateTo('finance'); }
}

function deleteTransaction(id) {
  openModal('Xác nhận xóa', `
  <div class="confirm-dialog">
    <div class="confirm-icon"><i class="fas fa-receipt"></i></div>
    <h4>Xóa giao dịch này?</h4>
    <p>Hành động này không thể hoàn tác.</p>
  </div>`,
  `<button class="btn btn-secondary" onclick="closeModal()">Hủy</button>
   <button class="btn btn-danger" onclick="confirmDeleteTransaction('${id}')"><i class="fas fa-trash"></i> Xóa</button>`, 'sm');
}

function confirmDeleteTransaction(id) {
  DB.deleteTransaction(id);
  closeModal();
  showToast('Đã xóa giao dịch', 'warning');
  navigateTo('finance');
}
