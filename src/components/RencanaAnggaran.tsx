import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Coins, 
  FileText, 
  Settings, 
  Save, 
  ArrowUpRight,
  TrendingDown,
  Percent
} from 'lucide-react';
import { ExpenseTransaction, ExpenseCategory } from '../types';

interface RencanaAnggaranProps {
  expenses: ExpenseTransaction[];
}

interface BudgetLimit {
  category: ExpenseCategory;
  label: string;
  limit: number;
}

const DEFAULT_BUDGETS: BudgetLimit[] = [
  { category: 'GAJI_GURU_HONOR', label: 'Gaji & Honor Guru/Staf', limit: 15000000 },
  { category: 'OPERASIONAL_SEKOLAH', label: 'Operasional Sekolah (Listrik, Air, ATK)', limit: 5000000 },
  { category: 'SARANA_PRASARANA', label: 'Sarana & Prasarana (Renovasi, Gedung)', limit: 10000000 },
  { category: 'KEGIATAN_SEKOLAH', label: 'Kegiatan Siswa (PHBI, Outing, Tour)', limit: 8000000 },
  { category: 'LAIN_LAIN', label: 'Pengeluaran Lain-Lain', limit: 3000000 }
];

export default function RencanaAnggaran({ expenses }: RencanaAnggaranProps) {
  const [selectedMonth, setSelectedMonth] = useState('2026-07');
  const [budgets, setBudgets] = useState<BudgetLimit[]>(() => {
    const saved = localStorage.getItem('simkeu_rapbs_budgets');
    return saved ? JSON.parse(saved) : DEFAULT_BUDGETS;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempBudgets, setTempBudgets] = useState<Record<string, string>>({});

  // Initialize edit inputs
  useEffect(() => {
    const temp: Record<string, string> = {};
    budgets.forEach(b => {
      temp[b.category] = b.limit.toString();
    });
    setTempBudgets(temp);
  }, [budgets]);

  // Aggregate expenditures for the selected month by category
  const monthlyExpenses = expenses.filter(exp => exp.date.startsWith(selectedMonth));
  const spentByCategory = monthlyExpenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const totalBudgetLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = Object.values(spentByCategory).reduce((sum, amt) => sum + amt, 0);
  const totalRemaining = totalBudgetLimit - totalSpent;
  const totalSpentPercentage = totalBudgetLimit > 0 ? (totalSpent / totalBudgetLimit) * 100 : 0;

  const handleSaveBudgets = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = budgets.map(b => {
      const val = Number(tempBudgets[b.category]);
      return {
        ...b,
        limit: isNaN(val) || val < 0 ? b.limit : val
      };
    });
    setBudgets(updated);
    localStorage.setItem('simkeu_rapbs_budgets', JSON.stringify(updated));
    setIsEditing(false);
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white rounded-3xl p-6 shadow-md border-b-4 border-amber-400">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-emerald-800 text-amber-300 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono">
              Fitur Bendahara & Kepala Sekolah
            </span>
            <h3 className="text-xl font-bold mt-2 font-sans tracking-tight">RAPBS - Rencana Anggaran Pendapatan & Belanja Sekolah</h3>
            <p className="text-xs text-emerald-100 mt-1">Sistem kontrol preventif pemantauan pos anggaran operasional RA Darusyifa</p>
          </div>
          <div className="flex items-center gap-2.5">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-emerald-950 border border-emerald-700 rounded-xl px-3.5 py-2 text-xs font-semibold focus:outline-none focus:border-amber-400 text-white shadow"
            />
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-xs rounded-xl flex items-center gap-1.5 transition-all shadow cursor-pointer"
            >
              <Settings size={14} />
              {isEditing ? 'Batal Edit' : 'Atur Anggaran'}
            </button>
          </div>
        </div>
      </div>

      {/* Aggregate Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Pagu Anggaran</span>
            <p className="text-xl font-black text-slate-800 mt-1">{formatIDR(totalBudgetLimit)}</p>
            <span className="text-[10px] text-slate-400 font-medium font-mono mt-0.5 block">Kombinasi 5 Pos Utama</span>
          </div>
          <div className="bg-slate-50 text-slate-600 p-3 rounded-xl border border-slate-100">
            <Coins size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Realisasi Pengeluaran</span>
            <p className="text-xl font-black text-slate-800 mt-1">{formatIDR(totalSpent)}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full font-mono ${
                totalSpentPercentage > 100 ? 'bg-red-100 text-red-900' : 
                totalSpentPercentage > 85 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
              }`}>
                {totalSpentPercentage.toFixed(1)}% Terpakai
              </span>
            </div>
          </div>
          <div className={`p-3 rounded-xl border ${
            totalSpentPercentage > 100 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
          }`}>
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Sisa Anggaran Tersedia</span>
            <p className={`text-xl font-black mt-1 ${totalRemaining < 0 ? 'text-red-650' : 'text-emerald-700'}`}>
              {formatIDR(totalRemaining)}
            </p>
            <span className="text-[10px] text-slate-400 font-medium font-mono mt-0.5 block">
              {totalRemaining < 0 ? 'Mengalami Defisit Pagu' : 'Surplus / Aman'}
            </span>
          </div>
          <div className={`p-3 rounded-xl border ${
            totalRemaining < 0 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
          }`}>
            <TrendingDown size={20} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Realization Progress Bars */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm col-span-2 space-y-5">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm font-sans">Detail Penyerapan Anggaran Per Kategori</h4>
              <p className="text-xs text-slate-400 mt-0.5">Bulan Pelaporan: {selectedMonth}</p>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-600 font-mono font-bold px-2.5 py-1 rounded-full uppercase">Real-Time</span>
          </div>

          <div className="space-y-5.5">
            {budgets.map((b) => {
              const spent = spentByCategory[b.category] || 0;
              const remaining = b.limit - spent;
              const percentage = b.limit > 0 ? (spent / b.limit) * 100 : 0;

              return (
                <div key={b.category} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <span className="font-black text-slate-800 text-xs">{b.label}</span>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">Pagu: {formatIDR(b.limit)} • Terpakai: {formatIDR(spent)}</p>
                    </div>

                    <div className="text-right">
                      <span className={`text-[10px] font-mono font-black ${
                        percentage > 100 ? 'text-red-600' :
                        percentage > 80 ? 'text-amber-600' : 'text-emerald-700'
                      }`}>
                        {percentage.toFixed(1)}% {percentage > 100 ? 'Melebihi Limit' : ''}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-0.5">Sisa: {formatIDR(remaining)}</p>
                    </div>
                  </div>

                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200/40 relative">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 shadow-sm ${
                        percentage > 100 ? 'bg-red-500' :
                        percentage > 80 ? 'bg-amber-400' : 'bg-emerald-600'
                      }`} 
                      style={{ width: `${Math.min(100, percentage)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Budget Configuration & Recommendations */}
        <div className="space-y-6">
          {/* Edit Form */}
          {isEditing && (
            <div className="bg-white border border-amber-200 rounded-3xl p-5 shadow-sm animate-fade-in space-y-4">
              <div className="border-b border-amber-100 pb-2.5 flex items-center gap-2 text-amber-900">
                <Settings size={18} />
                <span className="font-extrabold text-xs uppercase tracking-wide font-mono">Ubah Limit Anggaran</span>
              </div>

              <form onSubmit={handleSaveBudgets} className="space-y-3.5">
                {budgets.map((b) => (
                  <div key={b.category}>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{b.label}</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 font-bold text-xs font-mono">Rp</span>
                      <input
                        type="number"
                        required
                        value={tempBudgets[b.category] || ''}
                        onChange={(e) => setTempBudgets({ ...tempBudgets, [b.category]: e.target.value })}
                        className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Save size={14} />
                  Simpan Limit Baru
                </button>
              </form>
            </div>
          )}

          {/* Forecast & Recommendation Engine (School Finance Advice) */}
          <div className="bg-slate-50 border border-slate-150 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-800 font-extrabold text-xs uppercase tracking-wider font-mono">
              <CheckCircle2 size={16} className="text-emerald-700" />
              <span>Rekomendasi Keuangan</span>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed font-medium">
              {totalSpentPercentage > 95 ? (
                <div className="p-3 bg-red-50 border border-red-100 rounded-2xl flex gap-2.5">
                  <AlertTriangle className="text-red-600 shrink-0 mt-0.5" size={16} />
                  <p className="text-[11px] text-red-950">
                    <strong>Peringatan Defisit:</strong> Pengeluaran sekolah telah menyerap hampir seluruh pagu anggaran bulan ini. Kepala Sekolah disarankan menunda belanja non-prioritas pada pos <strong>Sarana & Prasarana</strong>.
                  </p>
                </div>
              ) : totalSpentPercentage > 75 ? (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-2xl flex gap-2.5">
                  <AlertTriangle className="text-amber-700 shrink-0 mt-0.5" size={16} />
                  <p className="text-[11px] text-amber-950">
                    <strong>Arus Kas Ketat:</strong> Anggaran tersisa di bawah 25%. Harap Bendahara memverifikasi kembali kuitansi pengeluaran sebelum mencatatkan beban belanja baru.
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-2.5">
                  <CheckCircle2 className="text-emerald-700 shrink-0 mt-0.5" size={16} />
                  <p className="text-[11px] text-emerald-950">
                    <strong>Kondisi Sehat:</strong> Alokasi belanja sekolah berjalan sangat terkendali. Pagu anggaran bulanan masih menyisakan ruang likuiditas yang cukup.
                  </p>
                </div>
              )}

              <p className="text-[11px] text-slate-500 font-mono bg-white p-3 rounded-2xl border border-slate-100">
                • <strong>Prioritas Utama:</strong> Pos gaji guru honorer ({formatIDR(spentByCategory['GAJI_GURU_HONOR'] || 0)}) harus selalu diselesaikan di awal bulan untuk menjaga stabilitas sdm sekolah.<br className="mb-1"/>
                • <strong>Efisiensi Operasional:</strong> Gunakan dana kas tunai secara bijak untuk mencegah kebocoran anggaran kecil yang tidak tercatat formal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
