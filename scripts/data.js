// ===========================
// Data Layer & Mock Data
// ===========================

const DB_KEYS = {
  members: 'gym_members',
  packages: 'gym_packages',
  classes: 'gym_classes',
  trainers: 'gym_trainers',
  transactions: 'gym_transactions',
  equipment: 'gym_equipment',
};

// ---- Seed Data ----
const SEED_PACKAGES = [
  { id: 'pkg1', name: 'Gói 1 Tháng', duration: 1, price: 350000, color: '#4ecdc4', features: ['Sử dụng thiết bị cơ bản', 'Tập luyện không giới hạn', 'Thay đồ & tắm'], featured: false },
  { id: 'pkg2', name: 'Gói 3 Tháng', duration: 3, price: 900000, color: '#7c5cfc', features: ['Tất cả tính năng Gói 1T', 'Tham gia 2 lớp học/tháng', 'Tư vấn dinh dưỡng'], featured: true },
  { id: 'pkg3', name: 'Gói 6 Tháng', duration: 6, price: 1600000, color: '#ff9f43', features: ['Tất cả tính năng Gói 3T', 'Tham gia không giới hạn lớp học', '1 buổi PT miễn phí'], featured: false },
  { id: 'pkg4', name: 'Gói 12 Tháng', duration: 12, price: 2800000, color: '#26de81', features: ['Tất cả tính năng Gói 6T', '4 buổi PT miễn phí', 'Ưu tiên đặt lịch', 'Giảm giá sản phẩm 10%'], featured: false },
];

const SEED_TRAINERS = [
  { id: 'tr1', name: 'Nguyễn Văn Hùng', specialty: 'Gym & Strength', phone: '0901234567', email: 'hung@gym.vn', experience: 5, clients: 28, rating: 4.9, schedule: 'T2-T7', bio: 'Chuyên gia huấn luyện thể lực và tăng cơ với 5 năm kinh nghiệm.' },
  { id: 'tr2', name: 'Trần Thị Minh', specialty: 'Yoga & Meditation', phone: '0912345678', email: 'minh@gym.vn', experience: 4, clients: 35, rating: 4.8, schedule: 'T2-T6', bio: 'Chuyên gia Yoga và thiền định, giúp cân bằng thể chất và tinh thần.' },
  { id: 'tr3', name: 'Lê Quang Khải', specialty: 'Boxing & MMA', phone: '0923456789', email: 'khai@gym.vn', experience: 7, clients: 22, rating: 4.7, schedule: 'T3-CN', bio: 'Võ sĩ chuyên nghiệp với 7 năm huấn luyện Boxing và MMA.' },
  { id: 'tr4', name: 'Phạm Thu Hà', specialty: 'Zumba & Cardio', phone: '0934567890', email: 'ha@gym.vn', experience: 3, clients: 42, rating: 4.9, schedule: 'T2-T7', bio: 'Chuyên gia Zumba sôi động và các bài tập cardio giảm mỡ hiệu quả.' },
];

const SEED_CLASSES = [
  { id: 'cl1', name: 'Yoga Buổi Sáng', trainerId: 'tr2', day: 1, startTime: '07:00', endTime: '08:00', maxCapacity: 20, enrolled: 15, color: '#4ecdc4', room: 'Phòng A' },
  { id: 'cl2', name: 'Boxing Cơ Bản', trainerId: 'tr3', day: 2, startTime: '18:00', endTime: '19:30', maxCapacity: 15, enrolled: 12, color: '#fc5c65', room: 'Phòng B' },
  { id: 'cl3', name: 'Zumba Party', trainerId: 'tr4', day: 3, startTime: '17:00', endTime: '18:00', maxCapacity: 30, enrolled: 27, color: '#f7b731', room: 'Phòng A' },
  { id: 'cl4', name: 'Gym Strength', trainerId: 'tr1', day: 1, startTime: '06:00', endTime: '07:30', maxCapacity: 10, enrolled: 8, color: '#7c5cfc', room: 'Gym chính' },
  { id: 'cl5', name: 'Cardio Blast', trainerId: 'tr4', day: 5, startTime: '19:00', endTime: '20:00', maxCapacity: 25, enrolled: 20, color: '#ff9f43', room: 'Phòng A' },
  { id: 'cl6', name: 'MMA Advanced', trainerId: 'tr3', day: 6, startTime: '09:00', endTime: '10:30', maxCapacity: 12, enrolled: 9, color: '#eb3b5a', room: 'Phòng B' },
  { id: 'cl7', name: 'Yoga Buổi Tối', trainerId: 'tr2', day: 4, startTime: '20:00', endTime: '21:00', maxCapacity: 20, enrolled: 18, color: '#4ecdc4', room: 'Phòng A' },
];

const SEED_MEMBERS = [
  { id: 'm001', name: 'Nguyễn Thành Long', phone: '0987654321', email: 'long@email.com', dob: '1995-03-15', packageId: 'pkg3', joinDate: '2024-07-01', expiry: '2025-01-01', status: 'active', gender: 'male', address: '123 Nguyễn Trãi, Q1, TP.HCM' },
  { id: 'm002', name: 'Trần Ngọc Ánh', phone: '0976543210', email: 'anh@email.com', dob: '1998-07-22', packageId: 'pkg2', joinDate: '2024-10-01', expiry: '2025-01-01', status: 'active', gender: 'female', address: '456 Lê Lợi, Q3, TP.HCM' },
  { id: 'm003', name: 'Lê Hoàng Nam', phone: '0965432109', email: 'nam@email.com', dob: '1993-11-05', packageId: 'pkg4', joinDate: '2024-01-01', expiry: '2025-01-01', status: 'active', gender: 'male', address: '789 Trần Hưng Đạo, Q5, TP.HCM' },
  { id: 'm004', name: 'Phạm Minh Tú', phone: '0954321098', email: 'tu@email.com', dob: '2000-05-18', packageId: 'pkg1', joinDate: '2024-11-01', expiry: '2024-12-01', status: 'expired', gender: 'male', address: '321 Đinh Tiên Hoàng, Q1, TP.HCM' },
  { id: 'm005', name: 'Võ Thị Thu', phone: '0943210987', email: 'thu@email.com', dob: '1997-09-30', packageId: 'pkg2', joinDate: '2024-09-01', expiry: '2024-12-01', status: 'expired', gender: 'female', address: '654 Nguyễn Đình Chiểu, Q3, TP.HCM' },
  { id: 'm006', name: 'Đặng Quốc Bảo', phone: '0932109876', email: 'bao@email.com', dob: '1990-12-12', packageId: 'pkg4', joinDate: '2024-04-01', expiry: '2025-04-01', status: 'active', gender: 'male', address: '147 Bà Triệu, Q1, TP.HCM' },
  { id: 'm007', name: 'Ngô Thị Lan', phone: '0921098765', email: 'lan@email.com', dob: '1996-02-28', packageId: 'pkg1', joinDate: '2024-12-01', expiry: '2025-01-01', status: 'active', gender: 'female', address: '258 Lý Thường Kiệt, Q10, TP.HCM' },
  { id: 'm008', name: 'Huỳnh Văn Tài', phone: '0910987654', email: 'tai@email.com', dob: '1988-06-14', packageId: 'pkg3', joinDate: '2024-06-15', expiry: '2024-12-15', status: 'suspended', gender: 'male', address: '369 Phan Đình Phùng, Q.Bình Thạnh, TP.HCM' },
  { id: 'm009', name: 'Bùi Thị Hương', phone: '0909876543', email: 'huong@email.com', dob: '1999-04-07', packageId: 'pkg2', joinDate: '2024-11-15', expiry: '2025-02-15', status: 'active', gender: 'female', address: '741 Cách Mạng Tháng 8, Q.Tân Bình, TP.HCM' },
  { id: 'm010', name: 'Trịnh Công Sơn', phone: '0898765432', email: 'son@email.com', dob: '1992-08-20', packageId: 'pkg4', joinDate: '2024-02-01', expiry: '2025-02-01', status: 'active', gender: 'male', address: '852 Hoàng Văn Thụ, Q.Phú Nhuận, TP.HCM' },
];

const SEED_TRANSACTIONS = [
  { id: 'tx001', date: '2025-01-15', memberId: 'm001', description: 'Gia hạn Gói 6 Tháng', amount: 1600000, type: 'income', category: 'membership' },
  { id: 'tx002', date: '2025-01-14', memberId: 'm009', description: 'Đăng ký Gói 3 Tháng', amount: 900000, type: 'income', category: 'membership' },
  { id: 'tx003', date: '2025-01-13', memberId: null, description: 'Mua thiết bị tập luyện', amount: 5000000, type: 'expense', category: 'equipment' },
  { id: 'tx004', date: '2025-01-12', memberId: 'm006', description: 'Gia hạn Gói 12 Tháng', amount: 2800000, type: 'income', category: 'membership' },
  { id: 'tx005', date: '2025-01-11', memberId: 'm010', description: 'Gói PT cá nhân 10 buổi', amount: 2000000, type: 'income', category: 'pt' },
  { id: 'tx006', date: '2025-01-10', memberId: null, description: 'Tiền điện tháng 12', amount: 3500000, type: 'expense', category: 'utility' },
  { id: 'tx007', date: '2025-01-09', memberId: 'm003', description: 'Gia hạn Gói 12 Tháng', amount: 2800000, type: 'income', category: 'membership' },
  { id: 'tx008', date: '2025-01-08', memberId: null, description: 'Lương nhân viên tháng 12', amount: 25000000, type: 'expense', category: 'salary' },
  { id: 'tx009', date: '2025-01-07', memberId: 'm002', description: 'Đăng ký Gói 3 Tháng', amount: 900000, type: 'income', category: 'membership' },
  { id: 'tx010', date: '2025-01-06', memberId: null, description: 'Bảo trì thiết bị', amount: 1200000, type: 'expense', category: 'maintenance' },
];

const SEED_EQUIPMENT = [
  { id: 'eq001', name: 'Máy chạy bộ Lifefitness', category: 'Cardio', quantity: 8, status: 'good', purchaseDate: '2023-01-15', lastMaintenance: '2024-10-01', nextMaintenance: '2025-04-01', notes: '' },
  { id: 'eq002', name: 'Xe đạp tập BH Fitness', category: 'Cardio', quantity: 6, status: 'good', purchaseDate: '2023-03-20', lastMaintenance: '2024-09-15', nextMaintenance: '2025-03-15', notes: '' },
  { id: 'eq003', name: 'Máy kéo cáp đa năng', category: 'Strength', quantity: 3, status: 'needs_maintenance', purchaseDate: '2022-06-10', lastMaintenance: '2024-06-10', nextMaintenance: '2024-12-10', notes: 'Dây cáp cần kiểm tra' },
  { id: 'eq004', name: 'Tạ đơn 5-50kg', category: 'Free Weight', quantity: 20, status: 'good', purchaseDate: '2023-01-01', lastMaintenance: '2024-07-01', nextMaintenance: '2025-01-01', notes: '' },
  { id: 'eq005', name: 'Ghế tập ngực phẳng', category: 'Strength', quantity: 4, status: 'good', purchaseDate: '2023-02-14', lastMaintenance: '2024-08-14', nextMaintenance: '2025-02-14', notes: '' },
  { id: 'eq006', name: 'Máy chèo thuyền Concept2', category: 'Cardio', quantity: 3, status: 'broken', purchaseDate: '2021-11-05', lastMaintenance: '2024-05-05', nextMaintenance: '2024-11-05', notes: 'Máy 2 bị hỏng, chờ phụ tùng' },
  { id: 'eq007', name: 'Barbells Olympic 20kg', category: 'Free Weight', quantity: 10, status: 'good', purchaseDate: '2023-01-01', lastMaintenance: '2024-07-01', nextMaintenance: '2025-01-01', notes: '' },
  { id: 'eq008', name: 'Máy đẩy chân Leg Press', category: 'Strength', quantity: 2, status: 'needs_maintenance', purchaseDate: '2022-08-20', lastMaintenance: '2024-08-20', nextMaintenance: '2025-02-20', notes: 'Cần tra dầu và siết ốc' },
];

let _apiMembers = null;

// ---- DB Operations ----
const DB = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch { return []; }
  },
  set(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },
  seed() {
    if (!localStorage.getItem(DB_KEYS.packages)) DB.set(DB_KEYS.packages, SEED_PACKAGES);
    if (!localStorage.getItem(DB_KEYS.trainers)) DB.set(DB_KEYS.trainers, SEED_TRAINERS);
    if (!localStorage.getItem(DB_KEYS.classes)) DB.set(DB_KEYS.classes, SEED_CLASSES);
    if (!localStorage.getItem(DB_KEYS.members)) DB.set(DB_KEYS.members, SEED_MEMBERS);
    if (!localStorage.getItem(DB_KEYS.transactions)) DB.set(DB_KEYS.transactions, SEED_TRANSACTIONS);
    if (!localStorage.getItem(DB_KEYS.equipment)) DB.set(DB_KEYS.equipment, SEED_EQUIPMENT);
  },

  async fetchMembers() {
    try {
      const res = await fetch('http://localhost:3000/api/members');
      if (res.ok) {
        const json = await res.json();
        _apiMembers = json.data;
        DB.set(DB_KEYS.members, _apiMembers);
      }
    } catch (e) {
      console.error('Không thể kết nối API members, sử dụng dữ liệu local:', e);
    }
  },

  // Members
  getMembers() { return _apiMembers || DB.get(DB_KEYS.members); },
  saveMember(member) {
    const list = DB.getMembers();
    const idx = list.findIndex(m => m.id === member.id);
    const isUpdate = idx >= 0;
    if (isUpdate) list[idx] = member; else list.push(member);
    _apiMembers = list; // Optimistic update
    DB.set(DB_KEYS.members, list);

    fetch('http://localhost:3000/api/members' + (isUpdate ? '/' + member.id : ''), {
      method: isUpdate ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member)
    }).catch(e => console.error('Lỗi khi gọi API lưu member:', e));
  },
  deleteMember(id) {
    const list = DB.getMembers().filter(m => m.id !== id);
    _apiMembers = list; // Optimistic update
    DB.set(DB_KEYS.members, list);

    fetch('http://localhost:3000/api/members/' + id, { method: 'DELETE' })
      .catch(e => console.error('Lỗi khi gọi API xóa member:', e));
  },

  // Packages
  getPackages() { return DB.get(DB_KEYS.packages); },
  savePackage(pkg) {
    const list = DB.getPackages();
    const idx = list.findIndex(p => p.id === pkg.id);
    if (idx >= 0) list[idx] = pkg; else list.push(pkg);
    DB.set(DB_KEYS.packages, list);
  },
  deletePackage(id) {
    DB.set(DB_KEYS.packages, DB.getPackages().filter(p => p.id !== id));
  },

  // Classes
  getClasses() { return DB.get(DB_KEYS.classes); },
  saveClass(cls) {
    const list = DB.getClasses();
    const idx = list.findIndex(c => c.id === cls.id);
    if (idx >= 0) list[idx] = cls; else list.push(cls);
    DB.set(DB_KEYS.classes, list);
  },
  deleteClass(id) {
    DB.set(DB_KEYS.classes, DB.getClasses().filter(c => c.id !== id));
  },

  // Trainers
  getTrainers() { return DB.get(DB_KEYS.trainers); },
  saveTrainer(trainer) {
    const list = DB.getTrainers();
    const idx = list.findIndex(t => t.id === trainer.id);
    if (idx >= 0) list[idx] = trainer; else list.push(trainer);
    DB.set(DB_KEYS.trainers, list);
  },
  deleteTrainer(id) {
    DB.set(DB_KEYS.trainers, DB.getTrainers().filter(t => t.id !== id));
  },

  // Transactions
  getTransactions() { return DB.get(DB_KEYS.transactions); },
  saveTransaction(tx) {
    const list = DB.getTransactions();
    const idx = list.findIndex(t => t.id === tx.id);
    if (idx >= 0) list[idx] = tx; else list.push(tx);
    DB.set(DB_KEYS.transactions, list);
  },
  deleteTransaction(id) {
    DB.set(DB_KEYS.transactions, DB.getTransactions().filter(t => t.id !== id));
  },

  // Equipment
  getEquipment() { return DB.get(DB_KEYS.equipment); },
  saveEquipment(eq) {
    const list = DB.getEquipment();
    const idx = list.findIndex(e => e.id === eq.id);
    if (idx >= 0) list[idx] = eq; else list.push(eq);
    DB.set(DB_KEYS.equipment, list);
  },
  deleteEquipment(id) {
    DB.set(DB_KEYS.equipment, DB.getEquipment().filter(e => e.id !== id));
  },
};

// ---- Utility Helpers ----
function genId(prefix = 'id') {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function getInitials(name) {
  return name.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase();
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN');
}

function daysUntil(dateStr) {
  const now = new Date(); now.setHours(0,0,0,0);
  const target = new Date(dateStr);
  return Math.round((target - now) / 86400000);
}

function getStatusLabel(status) {
  const map = { active: 'Hoạt động', expired: 'Hết hạn', suspended: 'Tạm dừng' };
  return map[status] || status;
}

function getStatusBadge(status) {
  const map = { active: 'success', expired: 'danger', suspended: 'warning' };
  return map[status] || 'secondary';
}

function getEquipmentStatusLabel(s) {
  const map = { good: 'Tốt', needs_maintenance: 'Cần bảo trì', broken: 'Hỏng' };
  return map[s] || s;
}

function getEquipmentStatusBadge(s) {
  const map = { good: 'success', needs_maintenance: 'warning', broken: 'danger' };
  return map[s] || 'secondary';
}

function avatarBg(name) {
  const colors = ['#7c5cfc','#4ecdc4','#ff6b9d','#ff9f43','#26de81','#45aaf2','#a55eea'];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % colors.length;
  return colors[h];
}

function getPackageName(pkgId) {
  const pkgs = DB.getPackages();
  return pkgs.find(p => p.id === pkgId)?.name || '—';
}

function getTrainerName(trId) {
  const trainers = DB.getTrainers();
  return trainers.find(t => t.id === trId)?.name || '—';
}

const DAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DAYS_FULL = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
