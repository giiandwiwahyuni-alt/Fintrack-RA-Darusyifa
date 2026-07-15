export type UserRole = 'ADMIN' | 'KEPALA_SEKOLAH' | 'BENDAHARA' | 'OPERATOR' | 'YAYASAN' | 'GURU' | 'ORANG_TUA';

export interface AcademicYear {
  id: string;
  year: string; // e.g., "2025/2026"
  isActive: boolean;
}

export interface SchoolClass {
  id: string;
  name: string; // e.g., "A1-Al-Latif", "B2-Ash-Shomad"
  teacherId: string;
}

export interface Teacher {
  id: string;
  name: string;
  nip?: string;
  phone: string;
}

export interface Parent {
  id: string;
  name: string;
  phone: string;
  address: string;
}

export interface Student {
  id: string; // NIS
  name: string;
  classId: string;
  parentId: string;
  status: 'AKTIF' | 'LULUS' | 'KELUAR';
  sppTariff: number; // monthly tuition
  outstandingSpp: string[]; // array of months, e.g., ["2026-07", "2026-08"]
}

export type PaymentMethod = 'TUNAI' | 'TRANSFER' | 'QRIS';

export type PaymentStatus = 'LUNAS' | 'BELUM_LUNAS';

export type IncomeCategory = 
  | 'PPDB' 
  | 'DAFTAR_ULANG' 
  | 'SPP' 
  | 'UANG_BUKU' 
  | 'SERAGAM' 
  | 'ATK' 
  | 'KEGIATAN' 
  | 'TABUNGAN_MASUK' 
  | 'DONASI_INFAK' 
  | 'LAIN_LAIN';

export interface IncomeTransaction {
  id: string; // Auto transaction ID e.g., "TRX-M-20260714-001"
  date: string; // YYYY-MM-DD
  time: string; // HH:mm:ss
  studentId?: string; // Optional (e.g. general donations don't have studentId)
  studentName?: string;
  studentClass?: string;
  parentName?: string;
  category: IncomeCategory;
  subCategory?: string; // e.g., "Spp Juli 2026", "Buku Paket Agama"
  amount: number;
  paymentMethod: PaymentMethod;
  bankName?: string; // e.g. "BSI", "BCA", "MANDIRI" or null
  status: PaymentStatus;
  staffName: string;
  note?: string;
  proofUrl?: string; // simulated image upload
  receiptNumber?: string; // e.g., "KW-2026-0001"
}

export type ExpenseCategory =
  | 'GAJI_GURU_HONOR'
  | 'OPERASIONAL_SEKOLAH' // Listrik, Internet, Air, ATK, Kebersihan
  | 'SARANA_PRASARANA' // Renovasi, Peralatan, Perawatan Gedung
  | 'KEGIATAN_SEKOLAH' // PHBI, Market Day, Study Tour, Outing Class
  | 'LAIN_LAIN';

export interface ExpenseTransaction {
  id: string; // Auto transaction ID e.g., "TRX-K-20260714-001"
  date: string;
  time: string;
  category: ExpenseCategory;
  subCategory: string; // e.g. "Pembelian Modem Internet"
  amount: number;
  description: string;
  recipient: string;
  receiptNo: string;
  proofUrl?: string; // simulated receipt image
  staffName: string;
}

export interface StudentSavings {
  studentId: string;
  studentName: string;
  className: string;
  balance: number;
  lastUpdated: string;
}

export interface SavingsMutation {
  id: string;
  date: string;
  time: string;
  studentId: string;
  studentName: string;
  type: 'SETOR' | 'TARIK';
  amount: number;
  balanceAfter: number;
  staffName: string;
  note?: string;
}

export interface AuditTrailLog {
  id: string;
  timestamp: string; // ISO string
  staffName: string;
  role: UserRole;
  ipAddress: string;
  action: string; // e.g., "MENAMBAH_TRANSAKSI_SPP", "MENGUBAH_DATA_SISWA"
  details: string; // e.g., "Siswa: Ahmad, Nominal: Rp 150.000"
}

export interface NotificationLog {
  id: string;
  timestamp: string;
  studentName: string;
  parentPhone: string;
  type: 'SPP_JATUH_TEMPO' | 'SPP_LUNAS' | 'PPDB_LUNAS' | 'TABUNGAN_BERTAMBAH' | 'TAGIHAN_BARU' | 'PENGUMUMAN';
  message: string;
  status: 'SENT' | 'FAILED';
}

export interface BankAccount {
  id: string;
  name: string; // e.g., "Kas Tunai", "Bank BSI (Syariah)", "Bank BCA", "Bank Mandiri", "QRIS"
  accountNumber?: string;
  balance: number;
}
