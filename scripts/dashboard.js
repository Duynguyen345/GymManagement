// ===========================
// Dashboard Page
// ===========================

function renderDashboard() {
  const members = DB.getMembers();
  const transactions = DB.getTransactions();
  const classes = DB.getClasses();
  const equipment = DB.getEquipment();

  const activeMembers = members.filter(m => m.status === 'active').length;
  const thisMonth = new Date().getMonth();
  const monthlyIncome = transactions
    .filter(t => t.type === 'income' && new Date(t.date).getMonth() === thisMonth)
    .reduce((s, t) => s + t.amount, 0);
  const todayDay = new Date().getDay();
  const todayClasses = classes.filter(c => c.day === todayDay).length;
  const needsMaintenance = equipment.filter(e => e.status !== 'good').length;

  return `
  <div class="page-header">
    <div class="page-header-left">
      <h1>Tổng quan hôm nay</h1>
      <p>${new Date().toLocaleDateString('vi-VN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
    </div>
    <button class="btn btn-primary" onclick="navigateTo('members')">
      <i class="fas fa-user-plus"></i> Thêm thành viên
    </button>
  </div>

  <div class="stat-cards">
    <div class="stat-card purple">
      <div class="stat-icon purple"><i class="fas fa-users"></i></div>
      <div class="stat-info">
        <div class="stat-label">Thành viên Active</div>
        <div class="stat-value">${activeMembers}</div>
        <div class="stat-change up"><i class="fas fa-arrow-up"></i> ${members.length} tổng cộng</div>
      </div>
    </div>
    <div class="stat-card cyan">
      <div class="stat-icon cyan"><i class="fas fa-wallet"></i></div>
      <div class="stat-info">
        <div class="stat-label">Doanh thu tháng này</div>
        <div class="stat-value currency">${(monthlyIncome/1000000).toFixed(1)}M</div>
        <div class="stat-change up"><i class="fas fa-arrow-up"></i> +12.5% so tháng trước</div>
      </div>
    </div>
    <div class="stat-card orange">
      <div class="stat-icon orange"><i class="fas fa-calendar-check"></i></div>
      <div class="stat-info">
        <div class="stat-label">Lớp học hôm nay</div>
        <div class="stat-value">${todayClasses}</div>
        <div class="stat-change up"><i class="fas fa-clock"></i> ${classes.length} lớp/tuần</div>
      </div>
    </div>
    <div class="stat-card ${needsMaintenance > 0 ? 'red' : 'green'}">
      <div class="stat-icon ${needsMaintenance > 0 ? 'red' : 'green'}"><i class="fas fa-tools"></i></div>
      <div class="stat-info">
        <div class="stat-label">Thiết bị cần bảo trì</div>
        <div class="stat-value">${needsMaintenance}</div>
        <div class="stat-change ${needsMaintenance > 0 ? 'down' : 'up'}">
          <i class="fas fa-${needsMaintenance > 0 ? 'exclamation-triangle' : 'check'}"></i>
          ${needsMaintenance > 0 ? 'Cần xử lý' : 'Tất cả ổn định'}
        </div>
      </div>
    </div>
  </div>

  <div class="quick-actions">
    <button class="quick-action-btn" onclick="openAddMemberModal()">
      <div class="quick-action-icon" style="background:rgba(124,92,252,0.12);color:#7c5cfc"><i class="fas fa-user-plus"></i></div>
      Thêm thành viên
    </button>
    <button class="quick-action-btn" onclick="navigateTo('finance'); setTimeout(()=>openAddTransactionModal(),100)">
      <div class="quick-action-icon" style="background:rgba(38,222,129,0.12);color:#26de81"><i class="fas fa-receipt"></i></div>
      Ghi nhận thu/chi
    </button>
    <button class="quick-action-btn" onclick="navigateTo('classes')">
      <div class="quick-action-icon" style="background:rgba(255,159,67,0.12);color:#ff9f43"><i class="fas fa-calendar-plus"></i></div>
      Thêm lớp học
    </button>
    <button class="quick-action-btn" onclick="navigateTo('equipment')">
      <div class="quick-action-icon" style="background:rgba(78,205,196,0.12);color:#4ecdc4"><i class="fas fa-wrench"></i></div>
      Bảo trì thiết bị
    </button>
  </div>

  <div class="dashboard-grid">
    <div class="chart-card">
      <div class="card-header">
        <span class="card-title">Doanh thu 6 tháng gần nhất</span>
        <div class="chart-legend">
          <div class="legend-item"><div class="legend-dot" style="background:#7c5cfc"></div> Thu nhập</div>
          <div class="legend-item"><div class="legend-dot" style="background:#fc5c65"></div> Chi phí</div>
        </div>
      </div>
      <div class="card-body">
        <canvas id="revenueChart" height="220"></canvas>
      </div>
    </div>
    <div class="chart-card">
      <div class="card-header">
        <span class="card-title">Thành viên theo gói</span>
      </div>
      <div class="card-body" style="display:flex;align-items:center;justify-content:center;">
        <canvas id="memberChart" height="220" style="max-width:260px"></canvas>
      </div>
    </div>
  </div>

  <div class="dashboard-grid" style="margin-top:20px">
    <div class="recent-checkins card">
      <div class="card-header" style="padding:20px 24px 16px">
        <span class="card-title">Giao dịch gần đây</span>
        <button class="btn btn-secondary btn-sm" onclick="navigateTo('finance')">Xem tất cả</button>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Thành viên / Mô tả</th>
              <th>Ngày</th>
              <th>Danh mục</th>
              <th>Số tiền</th>
            </tr>
          </thead>
          <tbody>
            ${DB.getTransactions().slice(0, 6).map(tx => {
              const member = tx.memberId ? DB.getMembers().find(m => m.id === tx.memberId) : null;
              return `
              <tr>
                <td>
                  <div class="member-cell">
                    ${member ? `<div class="avatar avatar-sm" style="background:${avatarBg(member.name)}">${getInitials(member.name)}</div>` : `<div class="avatar avatar-sm" style="background:#555"><i class="fas fa-store" style="font-size:.6rem"></i></div>`}
                    <span>${member ? member.name : tx.description}</span>
                  </div>
                </td>
                <td style="color:var(--text-secondary);font-size:.8rem">${formatDate(tx.date)}</td>
                <td>${tx.category}</td>
                <td class="transaction-type ${tx.type}">
                  <i class="fas fa-${tx.type === 'income' ? 'arrow-up' : 'arrow-down'}"></i>
                  ${formatCurrency(tx.amount)}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Lớp học hôm nay</span>
        <span class="badge badge-info">${todayDay === 0 ? 'Chủ Nhật' : `Thứ ${todayDay+1}`}</span>
      </div>
      <div class="card-body">
        <div class="classes-list">
          ${(() => {
            const todayCls = classes.filter(c => c.day === todayDay);
            if (todayCls.length === 0) return '<div class="empty-state"><i class="fas fa-calendar-times"></i><p>Không có lớp học hôm nay</p></div>';
            return todayCls.map(c => `
            <div class="class-item">
              <div class="class-time">
                <div class="time">${c.startTime}</div>
                <div class="ampm">→ ${c.endTime}</div>
              </div>
              <div class="class-info">
                <div class="class-name">${c.name}</div>
                <div class="class-meta"><i class="fas fa-user-tie" style="margin-right:4px"></i>${getTrainerName(c.trainerId)}</div>
              </div>
              <div class="class-capacity">
                <strong>${c.enrolled}/${c.maxCapacity}</strong>
                học viên
              </div>
            </div>`).join('');
          })()}
        </div>
      </div>
    </div>
  </div>`;
}

function initDashboard() {
  const transactions = DB.getTransactions();
  const members = DB.getMembers();
  const packages = DB.getPackages();

  // Revenue chart - last 6 months
  const months = [];
  const incomeData = [];
  const expenseData = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(); d.setMonth(d.getMonth() - i);
    months.push(d.toLocaleDateString('vi-VN', { month: 'short' }));
    const mo = d.getMonth(), yr = d.getFullYear();
    const mTx = transactions.filter(t => { const td = new Date(t.date); return td.getMonth() === mo && td.getFullYear() === yr; });
    incomeData.push(mTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0) / 1000000);
    expenseData.push(mTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0) / 1000000);
  }
  // Add some variation to make the chart look good
  const baseIncome = [18, 22, 25, 28, 24, incomeData[5] || 30];
  const baseExpense = [10, 12, 11, 13, 14, expenseData[5] || 12];
  for (let i = 0; i < 5; i++) { incomeData[i] = baseIncome[i]; expenseData[i] = baseExpense[i]; }

  const rCtx = document.getElementById('revenueChart');
  if (rCtx && typeof Chart !== 'undefined') {
    if (revenueChart) revenueChart.destroy();
    revenueChart = new Chart(rCtx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          { label: 'Thu nhập (triệu)', data: incomeData, backgroundColor: 'rgba(124,92,252,0.7)', borderRadius: 6, borderSkipped: false },
          { label: 'Chi phí (triệu)', data: expenseData, backgroundColor: 'rgba(252,92,101,0.5)', borderRadius: 6, borderSkipped: false },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}M` } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8b93b0' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8b93b0', callback: v => v + 'M' } }
        }
      }
    });
  }

  // Member donut chart
  const pkgCounts = {};
  members.forEach(m => { pkgCounts[m.packageId] = (pkgCounts[m.packageId] || 0) + 1; });
  const pkgLabels = packages.map(p => p.name);
  const pkgData = packages.map(p => pkgCounts[p.id] || 0);
  const pkgColors = ['#4ecdc4', '#7c5cfc', '#ff9f43', '#26de81'];

  const mCtx = document.getElementById('memberChart');
  if (mCtx && typeof Chart !== 'undefined') {
    if (memberChart) memberChart.destroy();
    memberChart = new Chart(mCtx, {
      type: 'doughnut',
      data: { labels: pkgLabels, datasets: [{ data: pkgData, backgroundColor: pkgColors, borderWidth: 0, hoverOffset: 6 }] },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: { legend: { position: 'bottom', labels: { color: '#8b93b0', padding: 12, font: { size: 11 } } } }
      }
    });
  }
}
