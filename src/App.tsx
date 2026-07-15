import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  ArrowDownLeft, 
  ArrowUpRight, 
  FileText, 
  PiggyBank, 
  BarChart3, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Download, 
  RefreshCw, 
  Smartphone,
  ChevronRight,
  ChevronLeft,
  Menu,
  LogOut,
  Bell,
  HardDrive,
  Coins
} from 'lucide-react';

// Domain imports
import { 
  UserRole, 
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
  NotificationLog, 
  BankAccount,
  PaymentMethod
} from './types';

// Seed data imports
import { 
  SEED_ACADEMIC_YEARS, 
  SEED_TEACHERS, 
  SEED_CLASSES, 
  SEED_PARENTS, 
  SEED_STUDENTS, 
  SEED_SAVINGS, 
  SEED_SAVINGS_MUTATIONS, 
  SEED_BANK_ACCOUNTS, 
  SEED_INCOME_TRANSACTIONS, 
  SEED_EXPENSE_TRANSACTIONS, 
  SEED_AUDIT_LOGS 
} from './data/seedData';

// Component imports
import Dashboard from './components/Dashboard';
import MasterData from './components/MasterData';
import Pemasukan from './components/Pemasukan';
import Pengeluaran from './components/Pengeluaran';
import BukuKas from './components/BukuKas';
import Tabungan from './components/Tabungan';
import Laporan from './components/Laporan';
import AuditTrail from './components/AuditTrail';
import KwitansiModal from './components/KwitansiModal';
import OrangTuaPortal from './components/OrangTuaPortal';
import RencanaAnggaran from './components/RencanaAnggaran';

export default function App() {
  // 1. Role-Based Access Control State
  const [role, setRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('simkeu_role');
    return (saved as UserRole) || 'BENDAHARA';
  });

  // Active Main Navigation Tab
  const [activeTab, setActiveTab] = useState<string>(() => {
    const saved = localStorage.getItem('simkeu_active_tab');
    return saved || 'DASHBOARD';
  });

  // 2. Core Entities States (Initialized from localStorage or Seed Data)
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(() => {
    const saved = localStorage.getItem('simkeu_academic_years');
    return saved ? JSON.parse(saved) : SEED_ACADEMIC_YEARS;
  });

  const [classes, setClasses] = useState<SchoolClass[]>(() => {
    const saved = localStorage.getItem('simkeu_classes');
    return saved ? JSON.parse(saved) : SEED_CLASSES;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('simkeu_teachers');
    return saved ? JSON.parse(saved) : SEED_TEACHERS;
  });

  const [parents, setParents] = useState<Parent[]>(() => {
    const saved = localStorage.getItem('simkeu_parents');
    return saved ? JSON.parse(saved) : SEED_PARENTS;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('simkeu_students');
    return saved ? JSON.parse(saved) : SEED_STUDENTS;
  });

  const [savings, setSavings] = useState<StudentSavings[]>(() => {
    const saved = localStorage.getItem('simkeu_savings');
    return saved ? JSON.parse(saved) : SEED_SAVINGS;
  });

  const [savingsMutations, setSavingsMutations] = useState<SavingsMutation[]>(() => {
    const saved = localStorage.getItem('simkeu_savings_mutations');
    return saved ? JSON.parse(saved) : SEED_SAVINGS_MUTATIONS;
  });

  const [incomes, setIncomes] = useState<IncomeTransaction[]>(() => {
    const saved = localStorage.getItem('simkeu_incomes');
    return saved ? JSON.parse(saved) : SEED_INCOME_TRANSACTIONS;
  });

  const [expenses, setExpenses] = useState<ExpenseTransaction[]>(() => {
    const saved = localStorage.getItem('simkeu_expenses');
    return saved ? JSON.parse(saved) : SEED_EXPENSE_TRANSACTIONS;
  });

  const [banks, setBanks] = useState<BankAccount[]>(() => {
    const saved = localStorage.getItem('simkeu_banks');
    return saved ? JSON.parse(saved) : SEED_BANK_ACCOUNTS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditTrailLog[]>(() => {
    const saved = localStorage.getItem('simkeu_audit_logs');
    return saved ? JSON.parse(saved) : SEED_AUDIT_LOGS;
  });

  const [notificationLogs, setNotificationLogs] = useState<NotificationLog[]>(() => {
    const saved = localStorage.getItem('simkeu_notification_logs');
    return saved ? JSON.parse(saved) : [
      {
        id: 'NOT-INI-01',
        timestamp: new Date().toISOString(),
        studentName: 'Raisa Amelia Junaedi',
        parentPhone: '081322223333',
        type: 'SPP_LUNAS',
        message: 'Info RA Darusyifa: Alhamdulillah, pembayaran SPP Juli 2026 atas nama Raisa Amelia sebesar Rp 150.000 telah lunas diterima oleh Bendahara Sekolah. Terima kasih.',
        status: 'SENT'
      }
    ];
  });

  const [incomeCategories, setIncomeCategories] = useState<{ id: string; name: string }[]>(() => {
    const saved = localStorage.getItem('simkeu_income_categories');
    return saved ? JSON.parse(saved) : [
      { id: 'SPP', name: 'SPP Bulanan' },
      { id: 'PPDB', name: 'PPDB (Pendaftaran)' },
      { id: 'DAFTAR_ULANG', name: 'Daftar Ulang' },
      { id: 'UANG_BUKU', name: 'Uang Buku Paket' },
      { id: 'SERAGAM', name: 'Seragam Sekolah' },
      { id: 'ATK', name: 'Uang ATK' },
      { id: 'KEGIATAN', name: 'Kegiatan Sekolah / Outing' },
      { id: 'TABUNGAN_MASUK', name: 'Setor Tabungan Siswa' },
      { id: 'DONASI_INFAK', name: 'Donasi / Infak Masjid' },
      { id: 'LAIN_LAIN', name: 'Penerimaan Lain-Lain' }
    ];
  });

  const [expenseCategories, setExpenseCategories] = useState<{ id: string; name: string }[]>(() => {
    const saved = localStorage.getItem('simkeu_expense_categories');
    return saved ? JSON.parse(saved) : [
      { id: 'OPERASIONAL_SEKOLAH', name: 'Operasional Sekolah (Listrik, Internet, ATK, Air)' },
      { id: 'GAJI_GURU_HONOR', name: 'Gaji Guru & Honor Staff' },
      { id: 'SARANA_PRASARANA', name: 'Sarana Prasarana (Renovasi, Peralatan, Perawatan)' },
      { id: 'KEGIATAN_SEKOLAH', name: 'Kegiatan Siswa (PHBI, Market Day, Outing)' },
      { id: 'LAIN_LAIN', name: 'Pengeluaran Lain-Lain' }
    ];
  });

  // Receipt Modal State
  const [selectedReceipt, setSelectedReceipt] = useState<IncomeTransaction | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // Backup & Restore states
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupSuccess, setBackupSuccess] = useState(false);

  // Sidebar State (Collapsible)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem('simkeu_sidebar_collapsed');
    return saved === 'true';
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem('simkeu_sidebar_open');
    return saved !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('simkeu_sidebar_collapsed', String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  useEffect(() => {
    localStorage.setItem('simkeu_sidebar_open', String(isSidebarOpen));
  }, [isSidebarOpen]);

  // Sync to local storage on state change
  useEffect(() => {
    localStorage.setItem('simkeu_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('simkeu_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('simkeu_academic_years', JSON.stringify(academicYears));
    localStorage.setItem('simkeu_classes', JSON.stringify(classes));
    localStorage.setItem('simkeu_teachers', JSON.stringify(teachers));
    localStorage.setItem('simkeu_parents', JSON.stringify(parents));
    localStorage.setItem('simkeu_students', JSON.stringify(students));
    localStorage.setItem('simkeu_savings', JSON.stringify(savings));
    localStorage.setItem('simkeu_savings_mutations', JSON.stringify(savingsMutations));
    localStorage.setItem('simkeu_incomes', JSON.stringify(incomes));
    localStorage.setItem('simkeu_expenses', JSON.stringify(expenses));
    localStorage.setItem('simkeu_banks', JSON.stringify(banks));
    localStorage.setItem('simkeu_audit_logs', JSON.stringify(auditLogs));
    localStorage.setItem('simkeu_notification_logs', JSON.stringify(notificationLogs));
    localStorage.setItem('simkeu_income_categories', JSON.stringify(incomeCategories));
    localStorage.setItem('simkeu_expense_categories', JSON.stringify(expenseCategories));
  }, [academicYears, classes, teachers, parents, students, savings, savingsMutations, incomes, expenses, banks, auditLogs, notificationLogs, incomeCategories, expenseCategories]);

  // If active user switches to ORANG_TUA, force portal tab
  useEffect(() => {
    if (role === 'ORANG_TUA') {
      setActiveTab('PORTAL_ORTU');
    } else if (activeTab === 'PORTAL_ORTU') {
      setActiveTab('DASHBOARD');
    }
  }, [role]);

  // Helper: Append Security Log Action
  const logSecurityAction = (action: string, details: string) => {
    const newLog: AuditTrailLog = {
      id: `AUD-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toISOString(),
      staffName: role === 'ORANG_TUA' ? 'Wali Murid (Online)' : 'Guntur Saputra, S.E.',
      role: role,
      ipAddress: '192.168.1.' + (Math.floor(Math.random() * 200) + 50),
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Helper: Format IDR
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // --- ACTIONS & MUTATORS ---

  const handleAddStudent = (newS: Omit<Student, 'outstandingSpp'>) => {
    const studentWithSpp: Student = {
      ...newS,
      outstandingSpp: ['2026-07', '2026-08', '2026-09', '2026-10'] // default first semester outstanding
    };
    setStudents(prev => [...prev, studentWithSpp]);

    // Create corresponding empty savings record
    const newSavingsRecord: StudentSavings = {
      studentId: newS.id,
      studentName: newS.name,
      className: classes.find(c => c.id === newS.classId)?.name || 'TK-A',
      balance: 0,
      lastUpdated: new Date().toISOString()
    };
    setSavings(prev => [...prev, newSavingsRecord]);

    logSecurityAction('REGISTRASI_SISWA_BARU', `Menambahkan siswa baru: ${newS.name} (${newS.id}) Kelas ID: ${newS.classId}`);
  };

  const handleAddTeacher = (teacher: Teacher) => {
    setTeachers(prev => [...prev, teacher]);
    logSecurityAction('TAMBAH_DATA_GURU', `Menambahkan guru baru: ${teacher.name}`);
  };

  const handleAddClass = (cls: SchoolClass) => {
    setClasses(prev => [...prev, cls]);
    logSecurityAction('TAMBAH_DATA_KELAS', `Menambahkan kelas baru: ${cls.name}`);
  };

  const handleAddParent = (parent: Parent) => {
    setParents(prev => [...prev, parent]);
    logSecurityAction('TAMBAH_DATA_ORANGTUA', `Menambahkan orang tua baru: ${parent.name}`);
  };

  const handleAddYear = (year: AcademicYear) => {
    setAcademicYears(prev => [...prev, year]);
    logSecurityAction('TAMBAH_TAHUN_PELAJARAN', `Menambahkan tahun pelajaran baru: ${year.year}`);
  };

  const handleAddIncomeCategory = (newCat: { id: string; name: string }) => {
    setIncomeCategories(prev => [...prev, newCat]);
    logSecurityAction('TAMBAH_KATEGORI_MASUK', `Menambah kategori pemasukan baru: ${newCat.name} (${newCat.id})`);
  };

  const handleUpdateIncomeCategory = (id: string, updatedName: string) => {
    setIncomeCategories(prev => prev.map(c => c.id === id ? { ...c, name: updatedName } : c));
    logSecurityAction('EDIT_KATEGORI_MASUK', `Mengubah kategori pemasukan ID ${id} menjadi: ${updatedName}`);
  };

  const handleDeleteIncomeCategory = (id: string) => {
    setIncomeCategories(prev => prev.filter(c => c.id !== id));
    logSecurityAction('HAPUS_KATEGORI_MASUK', `Menghapus kategori pemasukan ID: ${id}`);
  };

  const handleAddExpenseCategory = (newCat: { id: string; name: string }) => {
    setExpenseCategories(prev => [...prev, newCat]);
    logSecurityAction('TAMBAH_KATEGORI_KELUAR', `Menambah kategori pengeluaran baru: ${newCat.name} (${newCat.id})`);
  };

  const handleUpdateExpenseCategory = (id: string, updatedName: string) => {
    setExpenseCategories(prev => prev.map(c => c.id === id ? { ...c, name: updatedName } : c));
    logSecurityAction('EDIT_KATEGORI_KELUAR', `Mengubah kategori pengeluaran ID ${id} menjadi: ${updatedName}`);
  };

  const handleDeleteExpenseCategory = (id: string) => {
    setExpenseCategories(prev => prev.filter(c => c.id !== id));
    logSecurityAction('HAPUS_KATEGORI_KELUAR', `Menghapus kategori pengeluaran ID: ${id}`);
  };

  // Record an Income Transaction (Back-office Bendahara)
  const handleAddIncome = (transaction: Omit<IncomeTransaction, 'id' | 'time'>) => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    const trxId = `TRX-M-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

    const fullTrx: IncomeTransaction = {
      ...transaction,
      id: trxId,
      time: timeStr
    };

    setIncomes(prev => [fullTrx, ...prev]);

    // Update target Bank account balance
    const targetBankId = transaction.paymentMethod === 'TUNAI' ? 'b1' : (transaction.bankName === 'BCA' ? 'b3' : (transaction.bankName === 'MANDIRI' ? 'b4' : 'b2'));
    setBanks(prev => prev.map(b => b.id === targetBankId ? { ...b, balance: b.balance + transaction.amount } : b));

    // Side effect triggers based on Category:
    
    // CASE A: SPP PAYMENT
    if (transaction.category === 'SPP' && transaction.studentId) {
      // Deduct outstanding month of the student
      setStudents(prev => prev.map(s => {
        if (s.id === transaction.studentId) {
          // Remove the oldest outstanding month (usually head of array) or matching parsed month
          const updatedOustanding = [...s.outstandingSpp];
          updatedOustanding.shift(); // simple pop head of list to represent one month cleared
          return { ...s, outstandingSpp: updatedOustanding };
        }
        return s;
      }));

      // Queue WhatsApp notification to Parent
      const targetStudent = students.find(s => s.id === transaction.studentId);
      const targetParent = parents.find(p => p.id === targetStudent?.parentId);
      if (targetStudent && targetParent) {
        const waMsg: NotificationLog = {
          id: `NOT-WA-${Date.now()}`,
          timestamp: new Date().toISOString(),
          studentName: targetStudent.name,
          parentPhone: targetParent.phone,
          type: 'SPP_LUNAS',
          message: `Info RA Darusyifa Arjawinangun:\nAlhamdulillah, pembayaran SPP atas nama ${targetStudent.name} sebesar ${formatIDR(transaction.amount)} telah LUNAS diterima.\nNo. Kwitansi: ${fullTrx.receiptNumber}.\nTerima kasih.`,
          status: 'SENT'
        };
        setNotificationLogs(prev => [waMsg, ...prev]);
      }
    }

    // CASE B: STUDENT SAVINGS DEPOSIT (TABUNGAN_MASUK)
    if (transaction.category === 'TABUNGAN_MASUK' && transaction.studentId) {
      setSavings(prev => prev.map(sav => {
        if (sav.studentId === transaction.studentId) {
          return {
            ...sav,
            balance: sav.balance + transaction.amount,
            lastUpdated: new Date().toISOString()
          };
        }
        return sav;
      }));

      // Log mutation
      const newSavingsMut: SavingsMutation = {
        id: `SMUT-${Math.floor(1000 + Math.random() * 9000)}`,
        date: transaction.date,
        time: timeStr,
        studentId: transaction.studentId,
        studentName: transaction.studentName || '',
        type: 'SETOR',
        amount: transaction.amount,
        balanceAfter: (savings.find(s => s.studentId === transaction.studentId)?.balance || 0) + transaction.amount,
        staffName: transaction.staffName,
        note: transaction.note || 'Setor tabungan rutin'
      };
      setSavingsMutations(prev => [newSavingsMut, ...prev]);

      // Queue WA
      const targetStudent = students.find(s => s.id === transaction.studentId);
      const targetParent = parents.find(p => p.id === targetStudent?.parentId);
      if (targetStudent && targetParent) {
        const waMsg: NotificationLog = {
          id: `NOT-WA-${Date.now()}`,
          timestamp: new Date().toISOString(),
          studentName: targetStudent.name,
          parentPhone: targetParent.phone,
          type: 'TABUNGAN_BERTAMBAH',
          message: `Info RA Darusyifa Arjawinangun:\nTabungan putra/putri Anda atas nama ${targetStudent.name} telah bertambah sebesar +${formatIDR(transaction.amount)}.\nSaldo saat ini: ${formatIDR((savings.find(s => s.studentId === targetStudent.id)?.balance || 0) + transaction.amount)}.\nTerima kasih.`,
          status: 'SENT'
        };
        setNotificationLogs(prev => [waMsg, ...prev]);
      }
    }

    logSecurityAction('CATAT_PEMASUKAN', `Mencatat pemasukan [${transaction.category}] atas nama ${transaction.studentName || 'Umum'} nominal: ${formatIDR(transaction.amount)}`);

    // Auto trigger Kwitansi receipt modal
    setSelectedReceipt(fullTrx);
    setIsReceiptOpen(true);
  };

  // Record an Expense (Belanja)
  const handleAddExpense = (transaction: Omit<ExpenseTransaction, 'id' | 'time'>) => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    const trxId = `TRX-K-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

    const fullTrx: ExpenseTransaction = {
      ...transaction,
      id: trxId,
      time: timeStr
    };

    setExpenses(prev => [fullTrx, ...prev]);

    // Deduct from general cash account (b1)
    setBanks(prev => prev.map(b => b.id === 'b1' ? { ...b, balance: b.balance - transaction.amount } : b));

    logSecurityAction('CATAT_PENGELUARAN', `Mencatat pengeluaran [${transaction.category}] perihal "${transaction.subCategory}" ke ${transaction.recipient} sebesar ${formatIDR(transaction.amount)}`);
  };

  const handleDeleteIncome = (id: string) => {
    const trx = incomes.find(i => i.id === id);
    if (!trx) return;

    setIncomes(prev => prev.filter(i => i.id !== id));

    let bankAccountId = 'b1';
    if (trx.paymentMethod === 'TRANSFER') bankAccountId = 'b2';
    if (trx.paymentMethod === 'QRIS') bankAccountId = 'b5';
    setBanks(prev => prev.map(b => b.id === bankAccountId ? { ...b, balance: Math.max(0, b.balance - trx.amount) } : b));

    if (trx.category === 'SPP' && trx.studentId && trx.subCategory) {
      const match = trx.subCategory.match(/\d{4}-\d{2}/);
      const monthStr = match ? match[0] : '2026-07';
      setStudents(prev => prev.map(s => {
        if (s.id === trx.studentId && !s.outstandingSpp.includes(monthStr)) {
          return {
            ...s,
            outstandingSpp: [...s.outstandingSpp, monthStr].sort()
          };
        }
        return s;
      }));
    }

    if (trx.category === 'TABUNGAN_MASUK' && trx.studentId) {
      setSavings(prev => prev.map(sav => {
        if (sav.studentId === trx.studentId) {
          return {
            ...sav,
            balance: Math.max(0, sav.balance - trx.amount),
            lastUpdated: new Date().toISOString()
          };
        }
        return sav;
      }));
    }

    logSecurityAction('HAPUS_PEMASUKAN', `Menghapus transaksi masuk: ${id}, Kategori: ${trx.category}, Nominal: ${formatIDR(trx.amount)}`);
  };

  const handleDeleteExpense = (id: string) => {
    const trx = expenses.find(e => e.id === id);
    if (!trx) return;

    setExpenses(prev => prev.filter(e => e.id !== id));

    setBanks(prev => prev.map(b => b.id === 'b1' ? { ...b, balance: b.balance + trx.amount } : b));

    logSecurityAction('HAPUS_PENGELUARAN', `Menghapus transaksi keluar: ${id}, Kategori: ${trx.category}, Nominal: ${formatIDR(trx.amount)}`);
  };

  const handleUpdateIncome = (id: string, updated: IncomeTransaction) => {
    const original = incomes.find(i => i.id === id);
    if (!original) return;

    const amountDiff = updated.amount - original.amount;

    setIncomes(prev => prev.map(i => i.id === id ? updated : i));

    let bankAccountId = 'b1';
    if (updated.paymentMethod === 'TRANSFER') bankAccountId = 'b2';
    if (updated.paymentMethod === 'QRIS') bankAccountId = 'b5';
    setBanks(prev => prev.map(b => b.id === bankAccountId ? { ...b, balance: Math.max(0, b.balance + amountDiff) } : b));

    if (updated.category === 'TABUNGAN_MASUK' && updated.studentId) {
      setSavings(prev => prev.map(sav => {
        if (sav.studentId === updated.studentId) {
          return {
            ...sav,
            balance: Math.max(0, sav.balance + amountDiff),
            lastUpdated: new Date().toISOString()
          };
        }
        return sav;
      }));
    }

    logSecurityAction('EDIT_PEMASUKAN', `Mengubah transaksi masuk ${id}: Nominal berubah dari ${formatIDR(original.amount)} menjadi ${formatIDR(updated.amount)}`);
  };

  const handleUpdateExpense = (id: string, updated: ExpenseTransaction) => {
    const original = expenses.find(e => e.id === id);
    if (!original) return;

    const amountDiff = updated.amount - original.amount;

    setExpenses(prev => prev.map(e => e.id === id ? updated : e));

    setBanks(prev => prev.map(b => b.id === 'b1' ? { ...b, balance: Math.max(0, b.balance - amountDiff) } : b));

    logSecurityAction('EDIT_PENGELUARAN', `Mengubah transaksi keluar ${id}: Nominal berubah dari ${formatIDR(original.amount)} menjadi ${formatIDR(updated.amount)}`);
  };

  // Process savings mutation (Setor / Tarik)
  const handleProcessSavingsMutation = (mutation: Omit<SavingsMutation, 'id' | 'time'>) => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    const mutId = `SMUT-${Math.floor(1000 + Math.random() * 9000)}`;

    const fullMut: SavingsMutation = {
      ...mutation,
      id: mutId,
      time: timeStr
    };

    setSavingsMutations(prev => [fullMut, ...prev]);

    // Update students active saving balance
    setSavings(prev => prev.map(sav => {
      if (sav.studentId === mutation.studentId) {
        return {
          ...sav,
          balance: mutation.type === 'SETOR' ? sav.balance + mutation.amount : sav.balance - mutation.amount,
          lastUpdated: new Date().toISOString()
        };
      }
      return sav;
    }));

    // Sync cash/bank: setor increases cash, tarik deducts cash
    setBanks(prev => prev.map(b => {
      if (b.id === 'b1') { // Kas tunai
        return {
          ...b,
          balance: mutation.type === 'SETOR' ? b.balance + mutation.amount : b.balance - mutation.amount
        };
      }
      return b;
    }));

    // Trigger WA Notification
    const targetStudent = students.find(s => s.id === mutation.studentId);
    const targetParent = parents.find(p => p.id === targetStudent?.parentId);
    if (targetStudent && targetParent) {
      const isDeposit = mutation.type === 'SETOR';
      const balanceAfter = isDeposit 
        ? (savings.find(s => s.studentId === targetStudent.id)?.balance || 0) + mutation.amount
        : (savings.find(s => s.studentId === targetStudent.id)?.balance || 0) - mutation.amount;

      const waMsg: NotificationLog = {
        id: `NOT-WA-${Date.now()}`,
        timestamp: new Date().toISOString(),
        studentName: targetStudent.name,
        parentPhone: targetParent.phone,
        type: 'TABUNGAN_BERTAMBAH',
        message: `Info RA Darusyifa Arjawinangun:\nBuku Tabungan ${targetStudent.name} berhasil dimutasi.\nJenis: ${isDeposit ? 'SETORAN' : 'PENARIKAN'}\nNominal: ${isDeposit ? '+' : '-'}${formatIDR(mutation.amount)}\nSaldo akhir: ${formatIDR(balanceAfter)}.\nTerima kasih.`,
        status: 'SENT'
      };
      setNotificationLogs(prev => [waMsg, ...prev]);
    }

    logSecurityAction(
      mutation.type === 'SETOR' ? 'SETOR_TABUNGAN' : 'TARIK_TABUNGAN', 
      `Memproses mutasi tabungan ${mutation.type} untuk ${mutation.studentName} sebesar ${formatIDR(mutation.amount)}`
    );
  };

  // Online Tuition payment from Parent Portal Viewport
  const handleMockPaySpp = (
    studentId: string, 
    month: string, 
    amount: number, 
    method: PaymentMethod,
    bankName?: string
  ) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toTimeString().split(' ')[0];
    const trxId = `TRX-M-${todayStr.replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

    const targetStudent = students.find(s => s.id === studentId);
    const targetParent = parents.find(p => p.id === targetStudent?.parentId);

    const newTrx: IncomeTransaction = {
      id: trxId,
      date: todayStr,
      time: timeStr,
      studentId,
      studentName: targetStudent?.name || '',
      studentClass: classes.find(c => c.id === targetStudent?.classId)?.name || 'TK-A',
      parentName: targetParent?.name || 'Wali Murid',
      category: 'SPP',
      subCategory: `SPP Bulan ${new Date(month + '-02').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`,
      amount,
      paymentMethod: method,
      bankName,
      status: 'LUNAS',
      staffName: 'Gerbang Otomatis Portal Ortu',
      receiptNumber: `KW-PORT-${todayStr.replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`
    };

    setIncomes(prev => [newTrx, ...prev]);

    // Increase Bank balance (Online payments go directly to Bank BSI (b2) or QRIS (b5))
    const bankAccountId = method === 'QRIS' ? 'b5' : 'b2';
    setBanks(prev => prev.map(b => b.id === bankAccountId ? { ...b, balance: b.balance + amount } : b));

    // Deduct student's outstanding SPP months
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          outstandingSpp: s.outstandingSpp.filter(m => m !== month)
        };
      }
      return s;
    }));

    // Append WA Notification log
    if (targetStudent && targetParent) {
      const waMsg: NotificationLog = {
        id: `NOT-WA-${Date.now()}`,
        timestamp: new Date().toISOString(),
        studentName: targetStudent.name,
        parentPhone: targetParent.phone,
        type: 'SPP_LUNAS',
        message: `Info RA Darusyifa Arjawinangun:\nTerima kasih! Pembayaran SPP online bulan ${new Date(month + '-02').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })} atas nama ${targetStudent.name} sebesar ${formatIDR(amount)} telah sukses diterima.\nStatus: LUNAS.\nNo. Kwitansi: ${newTrx.receiptNumber}.`,
        status: 'SENT'
      };
      setNotificationLogs(prev => [waMsg, ...prev]);
    }

    logSecurityAction('PORTAL_PEMBAYARAN_SPP', `Wali murid melakukan pembayaran online SPP bulan ${month} untuk ${targetStudent?.name} sebesar ${formatIDR(amount)}`);
  };

  // Google Drive Cloud Backup Simulator
  const handleBackupNow = () => {
    setIsBackingUp(true);
    setTimeout(() => {
      setIsBackingUp(false);
      setBackupSuccess(true);
      logSecurityAction('BACKUP_DATABASE_CLOUD', 'Melakukan sinkronisasi backup otomatis basis data terintegrasi ke Google Drive & Cloud Server.');
      setTimeout(() => {
        setBackupSuccess(false);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      
      {/* 1. School Identity Global Header */}
      <header className="bg-emerald-950 text-white shadow-md border-b-4 border-amber-400 py-3 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Sidebar toggle button (hamburger) */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 bg-emerald-900 hover:bg-emerald-800 border border-emerald-800/80 rounded-xl text-amber-400 focus:outline-none transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm shrink-0"
              title="Sembunyikan / Tampilkan Navigasi"
            >
              <Menu size={18} />
              <span className="hidden md:inline text-[10px] font-extrabold text-white uppercase tracking-wider">Menu</span>
            </button>

            {/* Elegant Logo Image */}
            <div className="w-12 h-12 rounded-full bg-white border-2 border-amber-400 flex items-center justify-center p-0.5 overflow-hidden shrink-0">
              <img 
                src="/WhatsApp Image 2026-06-12 at 13.09.51.jpeg" 
                alt="Logo RA Darusyifa" 
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">SIMKEU RA DARUSYIFA</h1>
              <p className="text-[10px] text-emerald-200 mt-1 uppercase font-mono font-bold tracking-widest">
                Sistem Informasi Manajemen Keuangan Arjawinangun Cirebon
              </p>
            </div>
          </div>

          {/* Role Switching Access Controls Bar */}
          <div className="flex items-center gap-2.5 bg-emerald-900/60 p-2 rounded-xl border border-emerald-800/80">
            <span className="text-[10px] text-emerald-200 font-extrabold uppercase font-mono tracking-wider pl-1.5">
              Pilih Hak Akses:
            </span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="bg-emerald-950 text-amber-400 border border-emerald-700 rounded-lg px-2 py-1 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer"
            >
              <option value="BENDAHARA">Bendahara (Akses Penuh / Operator)</option>
              <option value="KEPALA_SEKOLAH">Kepala Sekolah (Akses Pemantauan & Laporan)</option>
            </select>
          </div>
        </div>
      </header>

      {/* 2. Main Executive Content Layout */}
      <div className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-6 flex-1 flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Navigation Sidebar Drawer */}
        {isSidebarOpen && (
          <aside className={`w-full shrink-0 transition-all duration-300 lg:sticky lg:top-24 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto lg:overflow-x-hidden ${isSidebarCollapsed ? 'lg:w-20' : 'lg:w-72'}`}>
          <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm p-4 w-full relative overflow-hidden transition-all duration-300 hover:shadow-md">
            
            {/* Header/Toggle Row */}
            <div className={`flex items-center pb-3 border-b border-slate-100 mb-4 ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}>
              {!isSidebarCollapsed && (
                <p className="text-[10px] uppercase font-black text-emerald-800 tracking-wider font-mono">Navigasi Utama</p>
              )}
              {/* Desktop Collapse Toggle Button */}
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="hidden lg:flex items-center justify-center w-7 h-7 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-emerald-950 shadow-sm transition-all cursor-pointer"
                title={isSidebarCollapsed ? "Perbesar Sidebar" : "Perkecil Sidebar"}
              >
                {isSidebarCollapsed ? <Menu size={14} /> : <ChevronLeft size={14} />}
              </button>
            </div>

            {/* Profile / Role Identity Card */}
            <div className={`p-3 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/20 border border-slate-100 mb-6 transition-all ${isSidebarCollapsed ? 'lg:p-2 lg:flex lg:justify-center' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-0.5 shadow-sm transition-transform hover:scale-105 overflow-hidden">
                    <img 
                      src="/WhatsApp Image 2026-06-12 at 13.09.51.jpeg" 
                      alt="Logo RA Darusyifa" 
                      className="w-full h-full object-contain rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Status Indicator (Pulse) */}
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
                    <span className="absolute w-full h-full bg-emerald-400 rounded-full animate-ping opacity-75"></span>
                  </span>
                </div>
                {!isSidebarCollapsed && (
                  <div className="min-w-0 flex-1">
                    <h4 className="font-extrabold text-xs text-slate-800 truncate leading-none">RA Darusyifa</h4>
                    <span className={`inline-block px-2 py-0.5 mt-1.5 rounded-full text-[9px] font-extrabold tracking-wide font-mono leading-none ${
                      role === 'BENDAHARA' ? 'bg-amber-100 text-amber-900 border border-amber-200' :
                      role === 'YAYASAN' ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' :
                      role === 'ORANG_TUA' ? 'bg-rose-100 text-rose-900 border border-rose-200' :
                      role === 'OPERATOR' ? 'bg-teal-100 text-teal-900 border border-teal-200' :
                      'bg-purple-100 text-purple-900 border border-purple-200'
                    }`}>
                      {role}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar nav keys based on Role Permissions */}
            <nav className="space-y-4">
              {/* GROUP 1: UTAMA */}
              {role !== 'ORANG_TUA' && (
                <div className="space-y-1">
                  {!isSidebarCollapsed && (
                    <p className="px-2.5 text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono mb-2">Utama</p>
                  )}
                  <button
                    onClick={() => setActiveTab('DASHBOARD')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'DASHBOARD' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Dashboard Ringkasan" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LayoutDashboard size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'DASHBOARD' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Dashboard</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className={`opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0 ${activeTab === 'DASHBOARD' ? 'text-amber-400' : ''}`} />}
                    {activeTab === 'DASHBOARD' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('MASTER')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'MASTER' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Master Parameter" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Database size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'MASTER' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Master Parameter</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className={`opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0 ${activeTab === 'MASTER' ? 'text-amber-400' : ''}`} />}
                    {activeTab === 'MASTER' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>
                </div>
              )}

              {/* GROUP 2: KEUANGAN */}
              {role !== 'ORANG_TUA' && (
                <div className="space-y-1">
                  {!isSidebarCollapsed && (
                    <p className="px-2.5 text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono mb-2 mt-3">Keuangan & Kas</p>
                  )}
                  {/* Operational mutators disabled for read-only Yayasan */}
                  <button
                    disabled={role === 'YAYASAN'}
                    onClick={() => setActiveTab('PEMASUKAN')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group relative ${
                      role === 'YAYASAN' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                    } ${
                      activeTab === 'PEMASUKAN' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Input Kas Masuk" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ArrowDownLeft size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'PEMASUKAN' ? 'text-emerald-400 font-bold' : 'text-emerald-600 group-hover:text-emerald-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Input Kas Masuk</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'PEMASUKAN' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>

                  <button
                    disabled={role === 'YAYASAN'}
                    onClick={() => setActiveTab('PENGELUARAN')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group relative ${
                      role === 'YAYASAN' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                    } ${
                      activeTab === 'PENGELUARAN' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Catat Pengeluaran" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ArrowUpRight size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'PENGELUARAN' ? 'text-red-400 font-bold' : 'text-red-600 group-hover:text-red-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Catat Pengeluaran</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'PENGELUARAN' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('BUKUKAS')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'BUKUKAS' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Buku Kas Ledger" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'BUKUKAS' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Buku Kas Ledger</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'BUKUKAS' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>

                  <button
                    disabled={role === 'YAYASAN'}
                    onClick={() => setActiveTab('TABUNGAN')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group relative ${
                      role === 'YAYASAN' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                    } ${
                      activeTab === 'TABUNGAN' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Tabungan Siswa" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PiggyBank size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'TABUNGAN' ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Tabungan Siswa</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'TABUNGAN' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>
                </div>
              )}

              {/* GROUP 3: INTEGRASI & LAPORAN */}
              <div className="space-y-1">
                {!isSidebarCollapsed && (
                  <p className="px-2.5 text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono mb-2 mt-3">Laporan & Integrasi</p>
                )}
                <button
                  onClick={() => setActiveTab('LAPORAN')}
                  className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                    activeTab === 'LAPORAN' 
                      ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                  title={isSidebarCollapsed ? "Laporan Keuangan" : ""}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <BarChart3 size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'LAPORAN' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                    {!isSidebarCollapsed && <span className="truncate">Laporan Keuangan</span>}
                  </div>
                  {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                  {activeTab === 'LAPORAN' && (
                    <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                  )}
                </button>

                {role !== 'ORANG_TUA' && (
                  <button
                    onClick={() => setActiveTab('RAPBS')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'RAPBS' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Rencana Anggaran (RAPBS)" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Coins size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'RAPBS' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Rencana Anggaran (RAPBS)</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'RAPBS' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>
                )}

                {role !== 'ORANG_TUA' && (
                  <button
                    onClick={() => setActiveTab('AUDIT')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'AUDIT' 
                        ? 'bg-emerald-950 text-white shadow-md shadow-emerald-950/10' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Audit Trail Log" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ShieldCheck size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activeTab === 'AUDIT' ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Audit Trail Log</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'AUDIT' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full"></span>
                    )}
                  </button>
                )}

                {role === 'ORANG_TUA' && (
                  <button
                    onClick={() => setActiveTab('PORTAL_ORTU')}
                    className={`w-full flex items-center p-2.5 rounded-2xl text-xs font-extrabold transition-all group cursor-pointer relative ${
                      activeTab === 'PORTAL_ORTU' 
                        ? 'bg-amber-500 text-emerald-950 shadow-md shadow-amber-500/20' 
                        : 'bg-amber-50 text-amber-900 border border-amber-100 hover:bg-amber-100/50'
                    } ${isSidebarCollapsed ? 'lg:justify-center' : 'justify-between'}`}
                    title={isSidebarCollapsed ? "Portal Wali Murid" : ""}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Smartphone size={16} className={`shrink-0 transition-transform duration-200 group-hover:scale-115 ${activeTab === 'PORTAL_ORTU' ? 'text-emerald-950 animate-bounce' : 'text-amber-700'}`} />
                      {!isSidebarCollapsed && <span className="truncate">Portal Ortu Online</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={12} className="opacity-40 transition-transform group-hover:translate-x-0.5 shrink-0" />}
                    {activeTab === 'PORTAL_ORTU' && (
                      <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-emerald-950 rounded-r-full"></span>
                    )}
                  </button>
                )}
              </div>
            </nav>

            {/* Simulated Cloud Backup Box */}
            {role !== 'ORANG_TUA' && (
              <div className="mt-8 pt-4 border-t border-slate-100 space-y-3">
                {!isSidebarCollapsed && (
                  <p className="px-2.5 text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono">Cadangan Cloud</p>
                )}
                <div className={`p-3 rounded-2xl bg-slate-50 border border-slate-100 text-[10px] text-slate-500 space-y-2.5 ${isSidebarCollapsed ? 'lg:p-1.5 lg:flex lg:flex-col lg:items-center' : ''}`}>
                  <div className="flex items-center gap-1.5 text-emerald-900 font-extrabold">
                    <HardDrive size={12} className="text-emerald-700 shrink-0" />
                    {!isSidebarCollapsed && <span className="font-mono truncate">Google Drive Aktif</span>}
                  </div>
                  {!isSidebarCollapsed && <p className="text-slate-400 text-[9px] font-medium leading-none">Sinkronisasi Real-Time</p>}
                  
                  {backupSuccess ? (
                    <div className="p-1.5 text-center bg-emerald-100 text-emerald-950 font-black rounded-xl w-full">
                      {!isSidebarCollapsed ? 'Selesai!' : '✓'}
                    </div>
                  ) : (
                    <button
                      onClick={handleBackupNow}
                      disabled={isBackingUp}
                      className={`w-full py-2 bg-white hover:bg-slate-100 text-[10px] text-emerald-900 font-black border border-slate-200 rounded-xl transition-all hover:border-emerald-600/30 text-center cursor-pointer ${isSidebarCollapsed ? 'lg:p-1 lg:w-8 lg:h-8 lg:flex lg:items-center lg:justify-center' : ''}`}
                      title={isSidebarCollapsed ? "Backup ke Cloud" : ""}
                    >
                      {isBackingUp ? (
                        <RefreshCw size={10} className="animate-spin text-emerald-800" />
                      ) : (
                        !isSidebarCollapsed ? 'Backup Sekarang' : <Download size={10} />
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
        )}

        {/* Dynamic Display Stage */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          
          {/* DISPLAY 1: DASHBOARD RINGKASAN */}
          {activeTab === 'DASHBOARD' && role !== 'ORANG_TUA' && (
            <Dashboard 
              students={students}
              savings={savings}
              incomes={incomes}
              expenses={expenses}
              banks={banks}
              onNavigateToTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* DISPLAY 2: MASTER PARAMETERS */}
          {activeTab === 'MASTER' && role !== 'ORANG_TUA' && (
            <MasterData 
              years={academicYears}
              classes={classes}
              teachers={teachers}
              parents={parents}
              students={students}
              banks={banks}
              onAddStudent={handleAddStudent}
              onAddTeacher={handleAddTeacher}
              onAddClass={handleAddClass}
              onAddParent={handleAddParent}
              onAddYear={handleAddYear}
              incomeCategories={incomeCategories}
              expenseCategories={expenseCategories}
              onAddIncomeCategory={handleAddIncomeCategory}
              onUpdateIncomeCategory={handleUpdateIncomeCategory}
              onDeleteIncomeCategory={handleDeleteIncomeCategory}
              onAddExpenseCategory={handleAddExpenseCategory}
              onUpdateExpenseCategory={handleUpdateExpenseCategory}
              onDeleteExpenseCategory={handleDeleteExpenseCategory}
            />
          )}

          {/* DISPLAY 3: INPUT PEMASUKAN */}
          {activeTab === 'PEMASUKAN' && role !== 'ORANG_TUA' && role !== 'YAYASAN' && (
            <Pemasukan 
              students={students}
              parents={parents}
              classes={classes}
              onAddIncome={handleAddIncome}
              categories={incomeCategories}
              onViewReceipt={(trx) => {
                setSelectedReceipt(trx);
                setIsReceiptOpen(true);
              }}
            />
          )}

          {/* DISPLAY 4: INPUT PENGELUARAN */}
          {activeTab === 'PENGELUARAN' && role !== 'ORANG_TUA' && role !== 'YAYASAN' && (
            <ExpenseTransactionComponent onAddExpense={handleAddExpense} categories={expenseCategories} />
          )}

          {/* DISPLAY 5: BUKU KAS LEDGER */}
          {activeTab === 'BUKUKAS' && role !== 'ORANG_TUA' && (
            <BukuKas 
              incomes={incomes}
              expenses={expenses}
              onViewReceipt={(trx) => {
                setSelectedReceipt(trx);
                setIsReceiptOpen(true);
              }}
              onDeleteIncome={handleDeleteIncome}
              onDeleteExpense={handleDeleteExpense}
              onUpdateIncome={handleUpdateIncome}
              onUpdateExpense={handleUpdateExpense}
            />
          )}

          {/* DISPLAY 6: TABUNGAN SISWA */}
          {activeTab === 'TABUNGAN' && role !== 'ORANG_TUA' && role !== 'YAYASAN' && (
            <Tabungan 
              students={students}
              savings={savings}
              mutations={savingsMutations}
              onProcessMutation={handleProcessSavingsMutation}
            />
          )}

          {/* DISPLAY 7: MULTI-REPORT CARD & YAYASAN */}
          {activeTab === 'LAPORAN' && (
            <Laporan 
              students={students}
              savings={savings}
              incomes={incomes}
              expenses={expenses}
              isYayasanView={role === 'YAYASAN'}
            />
          )}

          {/* DISPLAY 8: AUDIT TRAIL LOG */}
          {activeTab === 'AUDIT' && role !== 'ORANG_TUA' && (
            <AuditTrail logs={auditLogs} />
          )}

          {/* DISPLAY 9: PORTAL ORANG TUA */}
          {activeTab === 'PORTAL_ORTU' && role === 'ORANG_TUA' && (
            <OrangTuaPortal 
              students={students}
              transactions={incomes}
              savings={savings}
              savingsMutations={savingsMutations}
              onMockPaySpp={handleMockPaySpp}
            />
          )}

          {/* DISPLAY 10: RENCANA ANGGARAN & REALISASI BELANJA (RAPBS) */}
          {activeTab === 'RAPBS' && role !== 'ORANG_TUA' && (
            <RencanaAnggaran expenses={expenses} />
          )}
        </main>
      </div>

      {/* Kwitansi Printable Modal Overlay */}
      <KwitansiModal 
        transaction={selectedReceipt}
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
      />

      {/* Footer credits */}
      <footer className="bg-slate-900 text-slate-500 text-center py-6 text-xs border-t border-slate-800 print:hidden">
        <p>© 2026 RA Darusyifa Arjawinangun. Seluruh hak cipta dilindungi.</p>
        <p className="text-[10px] text-slate-600 mt-1">Platform Keuangan Digital Terintegrasi Sekolah Muslim Profesional</p>
      </footer>
    </div>
  );
}

// Wrapper to prevent circular binding of components inside same file
function ExpenseTransactionComponent({ 
  onAddExpense, 
  categories 
}: { 
  onAddExpense: (transaction: Omit<ExpenseTransaction, 'id' | 'time'>) => void;
  categories: { id: string; name: string }[];
}) {
  return <Pengeluaran onAddExpense={onAddExpense} categories={categories} />;
}
