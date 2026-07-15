import { 
  AcademicYear, 
  SchoolClass, 
  Teacher, 
  Parent, 
  Student, 
  IncomeTransaction, 
  ExpenseTransaction, 
  StudentSavings, 
  SavingsMutation, 
  AuditTrailLog, 
  BankAccount 
} from '../types';

export const SEED_ACADEMIC_YEARS: AcademicYear[] = [
  { id: 'ay1', year: '2025/2026', isActive: true },
  { id: 'ay2', year: '2024/2025', isActive: false }
];

export const SEED_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Ustadzah Siti Maryam, S.Pd.', nip: '198804122015032001', phone: '081234567801' },
  { id: 't2', name: 'Ustadzah Halimah, S.Pd.I.', nip: '199108252018042002', phone: '082134567802' },
  { id: 't3', name: 'Ustadzah Euis Ratnasari, A.Ma.', phone: '087734567803' },
  { id: 't4', name: 'Ustadzah Nurul Hidayah, S.Pd.', phone: '085334567804' }
];

export const SEED_CLASSES: SchoolClass[] = [
  { id: 'c1', name: 'A1 - Al-Latif (TK-A)', teacherId: 't1' },
  { id: 'c2', name: 'A2 - Al-Khalik (TK-A)', teacherId: 't2' },
  { id: 'c3', name: 'B1 - Ar-Rahman (TK-B)', teacherId: 't3' },
  { id: 'c4', name: 'B2 - Ar-Rahim (TK-B)', teacherId: 't4' }
];

export const SEED_PARENTS: Parent[] = [
  { id: 'p1', name: 'Bambang Hermawan', phone: '081211112222', address: 'Jl. Raya KebonSuwung No. 12, Arjawinangun, Cirebon' },
  { id: 'p2', name: 'H. Junaedi Sanusi', phone: '081322223333', address: 'Perum Gading Regency Blok C4, Arjawinangun' },
  { id: 'p3', name: 'Suryaman Rusdi', phone: '081933334444', address: 'Dusun Manis RT 02/RW 01, Jungjang, Arjawinangun' },
  { id: 'p4', name: 'Agus Setiawan', phone: '085244445555', address: 'Samping Stasiun Arjawinangun, Arjawinangun' },
  { id: 'p5', name: 'dr. Hendra Wijaya', phone: '081155556666', address: 'Puri Arjawinangun Lestari Blok A1, Cirebon' },
  { id: 'p6', name: 'Mochammad Ilyas', phone: '087866667777', address: 'Desa Tegalgubug RT 05/RW 02, Arjawinangun' },
  { id: 'p7', name: 'Dedi Mulyadi', phone: '081277778888', address: 'Jl. Ki Hajar Dewantara Gg. Darma, Arjawinangun' }
];

export const SEED_STUDENTS: Student[] = [
  { 
    id: '252601', 
    name: 'Ahmad Farhan Hermawan', 
    classId: 'c1', 
    parentId: 'p1', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: ['2026-09', '2026-10'] 
  },
  { 
    id: '252602', 
    name: 'Raisa Amelia Junaedi', 
    classId: 'c1', 
    parentId: 'p2', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: ['2026-08', '2026-09', '2026-10'] 
  },
  { 
    id: '252603', 
    name: 'Muhammad Yusuf Rusdi', 
    classId: 'c2', 
    parentId: 'p3', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: [] 
  },
  { 
    id: '252604', 
    name: 'Fatimah Az-Zahra Setiawan', 
    classId: 'c3', 
    parentId: 'p4', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: ['2026-10'] 
  },
  { 
    id: '252605', 
    name: 'Gibran Al-Ghifari Wijaya', 
    classId: 'c3', 
    parentId: 'p5', 
    status: 'AKTIF', 
    sppTariff: 180000, // special custom rate for VIP or full-day Option
    outstandingSpp: [] 
  },
  { 
    id: '252606', 
    name: 'Aisyah Aqila Ilyas', 
    classId: 'c4', 
    parentId: 'p6', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: ['2026-07', '2026-08', '2026-09', '2026-10'] 
  },
  { 
    id: '252607', 
    name: 'Bima Satria Mulyadi', 
    classId: 'c4', 
    parentId: 'p7', 
    status: 'AKTIF', 
    sppTariff: 150000, 
    outstandingSpp: [] 
  }
];

export const SEED_SAVINGS: StudentSavings[] = [
  { studentId: '252601', studentName: 'Ahmad Farhan Hermawan', className: 'A1 - Al-Latif (TK-A)', balance: 350000, lastUpdated: '2026-07-13T14:30:00' },
  { studentId: '252602', studentName: 'Raisa Amelia Junaedi', className: 'A1 - Al-Latif (TK-A)', balance: 1200000, lastUpdated: '2026-07-14T09:15:00' },
  { studentId: '252603', studentName: 'Muhammad Yusuf Rusdi', className: 'A2 - Al-Khalik (TK-A)', balance: 150000, lastUpdated: '2026-07-10T10:00:00' },
  { studentId: '252604', studentName: 'Fatimah Az-Zahra Setiawan', className: 'B1 - Ar-Rahman (TK-B)', balance: 50000, lastUpdated: '2026-07-08T11:20:00' },
  { studentId: '252605', studentName: 'Gibran Al-Ghifari Wijaya', className: 'B1 - Ar-Rahman (TK-B)', balance: 2500000, lastUpdated: '2026-07-12T15:45:00' }
];

export const SEED_SAVINGS_MUTATIONS: SavingsMutation[] = [
  { id: 'SMUT-001', date: '2026-07-01', time: '08:30:10', studentId: '252601', studentName: 'Ahmad Farhan Hermawan', type: 'SETOR', amount: 200000, balanceAfter: 200000, staffName: 'Guntur Saputra, S.E.', note: 'Tabungan awal Semester' },
  { id: 'SMUT-002', date: '2026-07-05', time: '09:15:22', studentId: '252602', studentName: 'Raisa Amelia Junaedi', type: 'SETOR', amount: 1000000, balanceAfter: 1000000, staffName: 'Guntur Saputra, S.E.', note: 'Tabungan Qurban' },
  { id: 'SMUT-003', date: '2026-07-08', time: '10:05:14', studentId: '252604', studentName: 'Fatimah Az-Zahra Setiawan', type: 'SETOR', amount: 50000, balanceAfter: 50000, staffName: 'Guntur Saputra, S.E.', note: 'Tabungan harian' },
  { id: 'SMUT-004', date: '2026-07-10', time: '11:30:18', studentId: '252603', studentName: 'Muhammad Yusuf Rusdi', type: 'SETOR', amount: 150000, balanceAfter: 150000, staffName: 'Diana Fitriani', note: 'Setoran mingguan' },
  { id: 'SMUT-005', date: '2026-07-12', time: '14:22:11', studentId: '252605', studentName: 'Gibran Al-Ghifari Wijaya', type: 'SETOR', amount: 2500000, balanceAfter: 2500000, staffName: 'Guntur Saputra, S.E.', note: 'Uang tabungan semesteran dari Ayah' },
  { id: 'SMUT-006', date: '2026-07-13', time: '10:11:54', studentId: '252601', studentName: 'Ahmad Farhan Hermawan', type: 'SETOR', amount: 150000, balanceAfter: 350000, staffName: 'Guntur Saputra, S.E.', note: 'Tambahan tabungan' },
  { id: 'SMUT-007', date: '2026-07-14', time: '09:15:00', studentId: '252602', studentName: 'Raisa Amelia Junaedi', type: 'SETOR', amount: 200000, balanceAfter: 1200000, staffName: 'Guntur Saputra, S.E.', note: 'Setor tabungan rutin' }
];

export const SEED_BANK_ACCOUNTS: BankAccount[] = [
  { id: 'b1', name: 'Kas Tunai Bendahara', balance: 5430000 },
  { id: 'b2', name: 'Bank BSI (RA Darusyifa) - 104478129', balance: 28450000 },
  { id: 'b3', name: 'Bank BCA (Yayasan) - 09841122', balance: 15000000 },
  { id: 'b4', name: 'Bank Mandiri (Sekolah) - 134002981', balance: 7500000 },
  { id: 'b5', name: 'QRIS RA Darusyifa (LinkAja/Gopay)', balance: 3200000 }
];

export const SEED_INCOME_TRANSACTIONS: IncomeTransaction[] = [
  {
    id: 'TRX-M-20260701-001',
    date: '2026-07-01',
    time: '08:15:30',
    studentId: '252601',
    studentName: 'Ahmad Farhan Hermawan',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'Bambang Hermawan',
    category: 'PPDB',
    subCategory: 'Uang Pendaftaran & Formulir',
    amount: 250000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Pendaftaran gelombang 2',
    receiptNumber: 'KW-202607-001'
  },
  {
    id: 'TRX-M-20260701-002',
    date: '2026-07-01',
    time: '09:20:00',
    studentId: '252601',
    studentName: 'Ahmad Farhan Hermawan',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'Bambang Hermawan',
    category: 'DAFTAR_ULANG',
    subCategory: 'Daftar Ulang Siswa Baru',
    amount: 1500000,
    paymentMethod: 'TRANSFER',
    bankName: 'BSI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Lunas daftar ulang',
    proofUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=300&q=80',
    receiptNumber: 'KW-202607-002'
  },
  {
    id: 'TRX-M-20260702-001',
    date: '2026-07-02',
    time: '08:45:12',
    studentId: '252603',
    studentName: 'Muhammad Yusuf Rusdi',
    studentClass: 'A2 - Al-Khalik (TK-A)',
    parentName: 'Suryaman Rusdi',
    category: 'PPDB',
    subCategory: 'Pendaftaran Siswa Baru',
    amount: 250000,
    paymentMethod: 'QRIS',
    status: 'LUNAS',
    staffName: 'Diana Fitriani',
    note: 'Lunas biaya pendaftaran',
    receiptNumber: 'KW-202607-003'
  },
  {
    id: 'TRX-M-20260702-002',
    date: '2026-07-02',
    time: '10:10:00',
    studentId: '252603',
    studentName: 'Muhammad Yusuf Rusdi',
    studentClass: 'A2 - Al-Khalik (TK-A)',
    parentName: 'Suryaman Rusdi',
    category: 'DAFTAR_ULANG',
    subCategory: 'Daftar Ulang',
    amount: 1500000,
    paymentMethod: 'TRANSFER',
    bankName: 'BCA',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Daftar ulang semester 1',
    receiptNumber: 'KW-202607-004'
  },
  {
    id: 'TRX-M-20260705-001',
    date: '2026-07-05',
    time: '07:55:00',
    studentId: '252605',
    studentName: 'Gibran Al-Ghifari Wijaya',
    studentClass: 'B1 - Ar-Rahman (TK-B)',
    parentName: 'dr. Hendra Wijaya',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 180000,
    paymentMethod: 'TRANSFER',
    bankName: 'BSI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Spp bulan pertama Juli',
    receiptNumber: 'KW-202607-005'
  },
  {
    id: 'TRX-M-20260705-002',
    date: '2026-07-05',
    time: '08:10:00',
    studentId: '252605',
    studentName: 'Gibran Al-Ghifari Wijaya',
    studentClass: 'B1 - Ar-Rahman (TK-B)',
    parentName: 'dr. Hendra Wijaya',
    category: 'UANG_BUKU',
    subCategory: 'Buku Paket TK-B & Iqra',
    amount: 350000,
    paymentMethod: 'TRANSFER',
    bankName: 'BSI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Buku paket lengkap',
    receiptNumber: 'KW-202607-006'
  },
  {
    id: 'TRX-M-20260705-003',
    date: '2026-07-05',
    time: '08:15:00',
    studentId: '252605',
    studentName: 'Gibran Al-Ghifari Wijaya',
    studentClass: 'B1 - Ar-Rahman (TK-B)',
    parentName: 'dr. Hendra Wijaya',
    category: 'SERAGAM',
    subCategory: 'Seragam Sekolah 4 Pasang',
    amount: 600000,
    paymentMethod: 'TRANSFER',
    bankName: 'BSI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Seragam hijau-putih, batik, olahraga, muslim',
    receiptNumber: 'KW-202607-007'
  },
  {
    id: 'TRX-M-20260706-001',
    date: '2026-07-06',
    time: '08:30:00',
    studentId: '252601',
    studentName: 'Ahmad Farhan Hermawan',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'Bambang Hermawan',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 150000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Diana Fitriani',
    note: 'Bayar spp juli',
    receiptNumber: 'KW-202607-008'
  },
  {
    id: 'TRX-M-20260706-002',
    date: '2026-07-06',
    time: '08:45:00',
    studentId: '252601',
    studentName: 'Ahmad Farhan Hermawan',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'Bambang Hermawan',
    category: 'UANG_BUKU',
    subCategory: 'Buku Paket TK-A',
    amount: 320000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Diana Fitriani',
    note: 'Uang buku TK-A',
    receiptNumber: 'KW-202607-009'
  },
  {
    id: 'TRX-M-20260706-003',
    date: '2026-07-06',
    time: '08:50:00',
    studentId: '252601',
    studentName: 'Ahmad Farhan Hermawan',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'Bambang Hermawan',
    category: 'SERAGAM',
    subCategory: 'Seragam Olahraga & Batik',
    amount: 550000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Diana Fitriani',
    note: 'Seragam lengkap',
    receiptNumber: 'KW-202607-010'
  },
  {
    id: 'TRX-M-20260707-001',
    date: '2026-07-07',
    time: '10:00:00',
    studentId: '252604',
    studentName: 'Fatimah Az-Zahra Setiawan',
    studentClass: 'B1 - Ar-Rahman (TK-B)',
    parentName: 'Agus Setiawan',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 150000,
    paymentMethod: 'QRIS',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Via Gopay',
    receiptNumber: 'KW-202607-011'
  },
  {
    id: 'TRX-M-20260710-001',
    date: '2026-07-10',
    time: '09:00:00',
    studentId: '252603',
    studentName: 'Muhammad Yusuf Rusdi',
    studentClass: 'A2 - Al-Khalik (TK-A)',
    parentName: 'Suryaman Rusdi',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 150000,
    paymentMethod: 'TRANSFER',
    bankName: 'MANDIRI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Spp bulan Juli',
    receiptNumber: 'KW-202607-012'
  },
  {
    id: 'TRX-M-20260712-001',
    date: '2026-07-12',
    time: '11:20:00',
    category: 'DONASI_INFAK',
    subCategory: 'Infak Masjid RA Darusyifa',
    amount: 500000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Infak hamba Allah untuk pembangunan aula',
    receiptNumber: 'KW-202607-013'
  },
  {
    id: 'TRX-M-20260713-001',
    date: '2026-07-13',
    time: '08:30:00',
    studentId: '252607',
    studentName: 'Bima Satria Mulyadi',
    studentClass: 'B2 - Ar-Rahim (TK-B)',
    parentName: 'Dedi Mulyadi',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 150000,
    paymentMethod: 'TUNAI',
    status: 'LUNAS',
    staffName: 'Diana Fitriani',
    note: 'Spp Juli Bima',
    receiptNumber: 'KW-202607-014'
  },
  {
    id: 'TRX-M-20260714-001', // Today's payment
    date: '2026-07-14',
    time: '08:05:00',
    studentId: '252602',
    studentName: 'Raisa Amelia Junaedi',
    studentClass: 'A1 - Al-Latif (TK-A)',
    parentName: 'H. Junaedi Sanusi',
    category: 'SPP',
    subCategory: 'SPP Juli 2026',
    amount: 150000,
    paymentMethod: 'QRIS',
    status: 'LUNAS',
    staffName: 'Guntur Saputra, S.E.',
    note: 'Melalui portal QRIS',
    receiptNumber: 'KW-202607-015'
  }
];

export const SEED_EXPENSE_TRANSACTIONS: ExpenseTransaction[] = [
  {
    id: 'TRX-K-20260702-001',
    date: '2026-07-02',
    time: '13:00:00',
    category: 'OPERASIONAL_SEKOLAH',
    subCategory: 'Langganan Internet IndiHome',
    amount: 385000,
    description: 'Langganan Wifi Kecepatan 50Mbps Bulan Juli 2026',
    recipient: 'PT Telkom Indonesia',
    receiptNo: 'TEL-20260702-12',
    staffName: 'Diana Fitriani'
  },
  {
    id: 'TRX-K-20260703-001',
    date: '2026-07-03',
    time: '11:15:00',
    category: 'OPERASIONAL_SEKOLAH',
    subCategory: 'Peralatan ATK Kantor',
    amount: 450000,
    description: 'Kertas A4 Sinar Dunia 5 Rim, Spidol Whiteboard, Tinta Refill, Stopmap',
    recipient: 'Toko Buku Restu Ibu Arjawinangun',
    receiptNo: 'RI-99812',
    staffName: 'Diana Fitriani'
  },
  {
    id: 'TRX-K-20260705-001',
    date: '2026-07-05',
    time: '15:30:00',
    category: 'SARANA_PRASARANA',
    subCategory: 'Perbaikan Kipas Angin & Lampu Kelas B1',
    amount: 280000,
    description: 'Pembelian 2 bohlam LED Philips 19W & perbaikan kipas angin gantung',
    recipient: 'Toko Sinar Listrik Arjawinangun',
    receiptNo: 'SL-0231',
    staffName: 'Guntur Saputra, S.E.'
  },
  {
    id: 'TRX-K-20260710-001',
    date: '2026-07-10',
    time: '10:00:00',
    category: 'GAJI_GURU_HONOR',
    subCategory: 'Insentif & Honor Mengajar Bulanan',
    amount: 4800000,
    description: 'Penyaluran Honor Mengajar Bulanan untuk 4 Guru Pengajar RA Darusyifa',
    recipient: 'Ustadzah Siti Maryam dkk',
    receiptNo: 'SLIP-202607-01',
    staffName: 'Guntur Saputra, S.E.'
  },
  {
    id: 'TRX-K-20260712-001',
    date: '2026-07-12',
    time: '16:00:00',
    category: 'KEGIATAN_SEKOLAH',
    subCategory: 'Persiapan PHBI Tahun Baru Islam 1448 H',
    amount: 1250000,
    description: 'Pembelian konsumsi, hadiah lomba hafalan juz amma, sewa panggung mini',
    recipient: 'Catering Berkah & Toko Hadiah Jaya',
    receiptNo: 'PHBI-01',
    staffName: 'Guntur Saputra, S.E.'
  },
  {
    id: 'TRX-K-20260714-001', // Today's expense
    date: '2026-07-14',
    time: '08:30:00',
    category: 'OPERASIONAL_SEKOLAH',
    subCategory: 'Pembelian Air Minum Galon & Konsumsi Guru',
    amount: 95000,
    description: 'Isi ulang Aqua galon 3 buah & snack pagi rapat guru',
    recipient: 'Depot Aqua Berkah Arjawinangun',
    receiptNo: 'NOT-1407-1',
    staffName: 'Diana Fitriani'
  }
];

export const SEED_AUDIT_LOGS: AuditTrailLog[] = [
  {
    id: 'AUD-001',
    timestamp: '2026-07-01T08:30:00Z',
    staffName: 'Guntur Saputra, S.E.',
    role: 'BENDAHARA',
    ipAddress: '192.168.1.101',
    action: 'INISIALISASI_SISTEM',
    details: 'Melakukan inisialisasi awal database SIMKEU RA Darusyifa Tahun Pelajaran 2025/2026.'
  },
  {
    id: 'AUD-002',
    timestamp: '2026-07-01T09:22:00Z',
    staffName: 'Guntur Saputra, S.E.',
    role: 'BENDAHARA',
    ipAddress: '192.168.1.101',
    action: 'INPUT_TRANSAKSI_PPDB',
    details: 'Mencatat pembayaran PPDB atas nama Ahmad Farhan Hermawan, nominal Rp 250.000.'
  },
  {
    id: 'AUD-003',
    timestamp: '2026-07-05T15:35:00Z',
    staffName: 'Guntur Saputra, S.E.',
    role: 'BENDAHARA',
    ipAddress: '192.168.1.101',
    action: 'INPUT_PENGELUARAN',
    details: 'Mencatat pengeluaran perbaikan kelas B1 sebesar Rp 280.000 (No Bukti: SL-0231).'
  },
  {
    id: 'AUD-004',
    timestamp: '2026-07-10T10:05:00Z',
    staffName: 'Guntur Saputra, S.E.',
    role: 'BENDAHARA',
    ipAddress: '192.168.1.101',
    action: 'PENYALURAN_GAJI',
    details: 'Membayar insentif guru bulanan total Rp 4.800.000 kepada 4 ustadzah.'
  },
  {
    id: 'AUD-005',
    timestamp: '2026-07-14T08:05:00Z',
    staffName: 'Guntur Saputra, S.E.',
    role: 'BENDAHARA',
    ipAddress: '192.168.1.110',
    action: 'PORTAL_PEMBAYARAN_SPP',
    details: 'Orang tua siswa Raisa Amelia Junaedi melakukan pembayaran SPP Juli via QRIS sebesar Rp 150.000.'
  },
  {
    id: 'AUD-006',
    timestamp: '2026-07-14T08:35:00Z',
    staffName: 'Diana Fitriani',
    role: 'OPERATOR',
    ipAddress: '192.168.1.105',
    action: 'INPUT_PENGELUARAN',
    details: 'Mencatat pengeluaran air minum & konsumsi guru sebesar Rp 95.000.'
  }
];
