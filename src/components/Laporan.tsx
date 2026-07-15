import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  AlertCircle, 
  Percent, 
  BookOpen, 
  Activity, 
  BarChart2, 
  Calendar,
  Layers,
  Sparkles,
  Search,
  FileSpreadsheet
} from 'lucide-react';
import { Student, StudentSavings, IncomeTransaction, ExpenseTransaction } from '../types';

interface LaporanProps {
  students: Student[];
  savings: StudentSavings[];
  incomes: IncomeTransaction[];
  expenses: ExpenseTransaction[];
  isYayasanView?: boolean;
}

export default function Laporan({
  students,
  savings,
  incomes,
  expenses,
  isYayasanView = false
}: LaporanProps) {
  const [activeReportTab, setActiveReportTab] = useState<'LABA_RUGI' | 'NERACA' | 'SPP' | 'PPDB' | 'BUKU_TABUNGAN'>('LABA_RUGI');
  const [selectedMonth, setSelectedMonth] = useState('2026-07');

  // Format IDR Helper
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Compute stats based on chosen month
  const monthlyIncomes = incomes.filter(inc => inc.date.startsWith(selectedMonth));
  const monthlyExpenses = expenses.filter(exp => exp.date.startsWith(selectedMonth));

  const totalMonthlyIncome = monthlyIncomes.reduce((sum, inc) => sum + inc.amount, 0);
  const totalMonthlyExpense = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const netProfitLoss = totalMonthlyIncome - totalMonthlyExpense;

  // SPP general stats
  const totalSppBilled = students.length * 150000; // total nominal monthly expectation
  const totalSppPaid = incomes
    .filter(inc => inc.category === 'SPP' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);
  const totalSppOutstanding = students.reduce((sum, s) => sum + (s.outstandingSpp.length * s.sppTariff), 0);

  // PPDB stats
  const totalPendaftar = students.length;
  const countDaftarUlang = incomes.filter(inc => inc.category === 'DAFTAR_ULANG').length;
  const totalPpdbRevenue = incomes
    .filter(inc => (inc.category === 'PPDB' || inc.category === 'DAFTAR_ULANG') && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  // Uang Buku & Seragam stats
  const totalBukuRevenue = incomes
    .filter(inc => inc.category === 'UANG_BUKU' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);
  const totalSeragamRevenue = incomes
    .filter(inc => inc.category === 'SERAGAM' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  // Savings stats
  const totalSavingsBalance = savings.reduce((sum, s) => sum + s.balance, 0);

  // Category aggregations (Income)
  const incomeCategorySums = incomes.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  // Category aggregations (Expense)
  const expenseCategorySums = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const handleExportExcel = () => {
    const rows: string[] = [];

    // Header Metadata
    rows.push("=================================================================================");
    rows.push("LAPORAN KEUANGAN BULANAN - RA DARUSYIFA ARJAWINANGUN");
    rows.push("=================================================================================");
    rows.push(`Periode Laporan: ,${selectedMonth}`);
    rows.push(`Tanggal Unduh: ,${new Date().toLocaleDateString('id-ID')} ${new Date().toLocaleTimeString('id-ID')}`);
    rows.push(`Dicetak Oleh: ,${isYayasanView ? 'Yayasan (Read-Only)' : 'Bendahara / Kepala Sekolah'}`);
    rows.push("");

    // Section 1: Executive Summary
    rows.push("---------------------------------------------------------------------------------");
    rows.push("1. RINGKASAN EKSEKUTIF BULANAN");
    rows.push("---------------------------------------------------------------------------------");
    rows.push("Indikator Keuangan,Nominal Rupiah");
    rows.push(`Total Pemasukan Kas (Debit),${totalMonthlyIncome}`);
    rows.push(`Total Pengeluaran Kas (Kredit),${totalMonthlyExpense}`);
    rows.push(`Laba/Rugi Bersih (Surplus/Defisit),${netProfitLoss}`);
    rows.push(`Total Dana Tabungan Murid Terhimpun,${totalSavingsBalance}`);
    rows.push(`Total Tunggakan SPP Aktif,${totalSppOutstanding}`);
    rows.push("");

    // Section 2: Pemasukan Kas Detail
    rows.push("---------------------------------------------------------------------------------");
    rows.push(`2. RINCIAN KAS MASUK (DEBIT) - BULAN ${selectedMonth}`);
    rows.push("---------------------------------------------------------------------------------");
    rows.push("ID Transaksi,Tanggal,Jam,Kategori,Uraian,Siswa,Kelas,Metode Pembayaran,Nama Bank,Nominal (IDR),Petugas,Catatan");
    
    if (monthlyIncomes.length === 0) {
      rows.push("Tidak ada transaksi pemasukan pada periode ini");
    } else {
      monthlyIncomes.forEach(t => {
        rows.push([
          t.id,
          t.date,
          t.time,
          t.category,
          (t.subCategory || '—').replace(/,/g, ';'),
          (t.studentName || '—').replace(/,/g, ';'),
          (t.studentClass || '—').replace(/,/g, ';'),
          t.paymentMethod,
          t.bankName || '—',
          t.amount,
          (t.staffName || '—').replace(/,/g, ';'),
          (t.note || '').replace(/,/g, ';').replace(/\n/g, ' ')
        ].join(','));
      });
    }
    rows.push("");

    // Section 3: Pengeluaran Kas Detail
    rows.push("---------------------------------------------------------------------------------");
    rows.push(`3. RINCIAN KAS KELUAR (KREDIT) - BULAN ${selectedMonth}`);
    rows.push("---------------------------------------------------------------------------------");
    rows.push("ID Transaksi,Tanggal,Jam,Kategori,Uraian,Penerima Dana,No Kwitansi,Nominal (IDR),Petugas,Keterangan");
    
    if (monthlyExpenses.length === 0) {
      rows.push("Tidak ada transaksi pengeluaran pada periode ini");
    } else {
      monthlyExpenses.forEach(t => {
        rows.push([
          t.id,
          t.date,
          t.time,
          t.category,
          (t.subCategory || '—').replace(/,/g, ';'),
          (t.recipient || '—').replace(/,/g, ';'),
          (t.receiptNo || '—').replace(/,/g, ';'),
          t.amount,
          (t.staffName || '—').replace(/,/g, ';'),
          (t.description || '').replace(/,/g, ';').replace(/\n/g, ' ')
        ].join(','));
      });
    }
    rows.push("");

    // Section 4: Tabungan Siswa
    rows.push("---------------------------------------------------------------------------------");
    rows.push("4. DAFTAR SALDO TABUNGAN MURID");
    rows.push("---------------------------------------------------------------------------------");
    rows.push("NIS (Siswa ID),Nama Siswa,Nama Kelas,Saldo Tabungan (IDR),Pembaharuan Terakhir");
    
    savings.forEach(s => {
      rows.push([
        s.studentId,
        (s.studentName || '').replace(/,/g, ';'),
        (s.className || '').replace(/,/g, ';'),
        s.balance,
        s.lastUpdated
      ].join(','));
    });
    rows.push("");

    // Section 5: Tunggakan SPP Siswa
    rows.push("---------------------------------------------------------------------------------");
    rows.push("5. DAFTAR TUNGGAKAN SPP SISWA");
    rows.push("---------------------------------------------------------------------------------");
    rows.push("NIS (Siswa ID),Nama Siswa,ID Kelas,Tarif SPP (IDR),Jumlah Bulan Tunggakan,Total Tunggakan (IDR),Daftar Bulan Tunggakan");
    
    students.forEach(s => {
      const totalDebt = s.outstandingSpp.length * s.sppTariff;
      rows.push([
        s.id,
        (s.name || '').replace(/,/g, ';'),
        s.classId,
        s.sppTariff,
        s.outstandingSpp.length,
        totalDebt,
        `"${s.outstandingSpp.join('; ')}"`
      ].join(','));
    });
    rows.push("");

    // Combine into Blob and trigger download with BOM
    const csvContent = "\uFEFF" + rows.join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Laporan_Keuangan_RA_Darusyifa_${selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Yayasan Read-Only Badge Warning */}
      {isYayasanView && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-semibold shadow-sm animate-fade-in">
          <Sparkles className="text-amber-500 animate-spin" size={18} />
          <span>
            <strong>Mode Yayasan Aktif:</strong> Anda memiliki akses baca seluruh laporan keuangan dan cash flow sekolah tanpa izin pengeditan data.
          </span>
        </div>
      )}

      {/* Report Switcher Tabs */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-slate-100 pb-3">
        <div className="flex gap-1.5 p-1 bg-slate-100 rounded-2xl overflow-x-auto max-w-full border border-slate-200/50">
          <button
            onClick={() => setActiveReportTab('LABA_RUGI')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeReportTab === 'LABA_RUGI' ? 'bg-white text-emerald-900 shadow-sm border border-slate-200/40' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart2 size={14} />
            Laba / Rugi Bulanan
          </button>
          <button
            onClick={() => setActiveReportTab('NERACA')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeReportTab === 'NERACA' ? 'bg-white text-emerald-900 shadow-sm border border-slate-200/40' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Activity size={14} />
            Neraca Kas Bulanan
          </button>
          <button
            onClick={() => setActiveReportTab('SPP')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeReportTab === 'SPP' ? 'bg-white text-emerald-900 shadow-sm border border-slate-200/40' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar size={14} />
            Analisis SPP Sekolah
          </button>
          <button
            onClick={() => setActiveReportTab('PPDB')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeReportTab === 'PPDB' ? 'bg-white text-emerald-900 shadow-sm border border-slate-200/40' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers size={14} />
            Laporan PPDB & Buku
          </button>
          <button
            onClick={() => setActiveReportTab('BUKU_TABUNGAN')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeReportTab === 'BUKU_TABUNGAN' ? 'bg-white text-emerald-900 shadow-sm border border-slate-200/40' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <TrendingUp size={14} />
            Tabungan & Dana Siswa
          </button>
        </div>

        {/* Date Selector and Print Actions */}
        <div className="flex items-center gap-2.5">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm print:hidden"
          />
          <button
            onClick={handleExportExcel}
            className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-extrabold text-xs rounded-2xl flex items-center gap-1.5 transition-all shadow-sm cursor-pointer print:hidden"
            title="Tarik data lengkap Excel/CSV"
          >
            <FileSpreadsheet size={14} className="text-emerald-800" />
            Tarik Data Excel
          </button>
          <button
            onClick={() => window.print()}
            className="px-4.5 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-2xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-950/10 cursor-pointer"
          >
            <Printer size={14} />
            Cetak Laporan
          </button>
        </div>
      </div>

      {/* Tab 1: LABA RUGI */}
      {activeReportTab === 'LABA_RUGI' && (
        <div className="space-y-6">
          {/* Summary Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-200/60 p-6 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
              <span className="text-[10px] bg-emerald-100/80 text-emerald-900 border border-emerald-200/60 px-2.5 py-1 rounded-full font-extrabold uppercase font-mono tracking-wider">PEMASUKAN BULANAN</span>
              <p className="text-xs text-slate-400 mt-3 font-medium">Total Pendapatan Terinput</p>
              <p className="text-2xl font-black text-emerald-950 mt-0.5">{formatIDR(totalMonthlyIncome)}</p>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-orange-50/30 border border-red-200/60 p-6 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all">
              <span className="text-[10px] bg-red-100/80 text-red-900 border border-red-200/60 px-2.5 py-1 rounded-full font-extrabold uppercase font-mono tracking-wider">PENGELUARAN BULANAN</span>
              <p className="text-xs text-slate-400 mt-3 font-medium">Total Belanja Operasional</p>
              <p className="text-2xl font-black text-red-950 mt-0.5">{formatIDR(totalMonthlyExpense)}</p>
            </div>

            <div className={`p-6 rounded-3xl border hover:shadow-md hover:scale-[1.01] transition-all shadow-sm ${
              netProfitLoss >= 0 
                ? 'bg-gradient-to-br from-blue-50 to-indigo-50/40 border-blue-200/60 text-blue-950' 
                : 'bg-gradient-to-br from-red-50 to-rose-50/40 border-red-200/60 text-red-950'
            }`}>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-extrabold uppercase font-mono tracking-wider border ${
                netProfitLoss >= 0 
                  ? 'bg-blue-100/80 text-blue-900 border-blue-200/60' 
                  : 'bg-red-100/80 text-red-900 border-red-200/60'
              }`}>
                LABA / RUGI BERSIH
              </span>
              <p className="text-xs text-slate-400 mt-3 font-medium">Pemasukan dikurangi Pengeluaran</p>
              <p className="text-2xl font-black mt-0.5">{formatIDR(netProfitLoss)}</p>
            </div>
          </div>

          {/* Graphical Breakdown (Custom gorgeous SVG bar/pie visual charts) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <h4 className="font-bold text-slate-800 text-xs mb-4 uppercase tracking-wide font-mono">Breakdown Sumber Pemasukan ({selectedMonth})</h4>
              {Object.keys(incomeCategorySums).length === 0 ? (
                <p className="text-slate-400 text-xs py-8 text-center">Tidak ada transaksi bulan ini.</p>
              ) : (
                <div className="space-y-3.5">
                  {Object.entries(incomeCategorySums).map(([cat, val]) => {
                    const percentage = totalMonthlyIncome > 0 ? (val / totalMonthlyIncome) * 100 : 0;
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between text-xs text-slate-600 font-medium">
                          <span>{cat.replace('_', ' ')}</span>
                          <span className="font-bold text-emerald-800">{formatIDR(val)} ({percentage.toFixed(1)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/20">
                          <div className="bg-emerald-700 h-full rounded-full transition-all duration-500 shadow-sm" style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <h4 className="font-bold text-slate-800 text-xs mb-4 uppercase tracking-wide font-mono">Breakdown Pos Pengeluaran ({selectedMonth})</h4>
              {Object.keys(expenseCategorySums).length === 0 ? (
                <p className="text-slate-400 text-xs py-8 text-center">Tidak ada transaksi pengeluaran bulan ini.</p>
              ) : (
                <div className="space-y-3.5">
                  {Object.entries(expenseCategorySums).map(([cat, val]) => {
                    const percentage = totalMonthlyExpense > 0 ? (val / totalMonthlyExpense) * 100 : 0;
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between text-xs text-slate-600 font-medium">
                          <span>{cat.replace('_', ' ')}</span>
                          <span className="font-bold text-red-600">{formatIDR(val)} ({percentage.toFixed(1)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/20">
                          <div className="bg-red-500 h-full rounded-full transition-all duration-500 shadow-sm" style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: NERACA KAS */}
      {activeReportTab === 'NERACA' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-6 hover:shadow-md transition-all">
          <div className="border-b border-slate-100 pb-4 mb-4 text-center">
            <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">NERACA KAS BULANAN</h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">RA Darusyifa Arjawinangun • Bulan: {selectedMonth}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            {/* Activa Side */}
            <div className="space-y-4 p-5 bg-slate-50/50 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-emerald-800 text-xs uppercase tracking-wider border-b border-emerald-100/50 pb-2.5 font-mono">SUMBER DANA MASUK (DEBIT)</h4>
              <div className="space-y-3">
                {monthlyIncomes.length === 0 ? (
                  <p className="text-slate-400 text-xs py-4 italic">Belum ada pendapatan bulan ini.</p>
                ) : (
                  monthlyIncomes.map((inc) => (
                    <div key={inc.id} className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 hover:bg-slate-50 transition-colors rounded px-1.5 py-1">
                      <div>
                        <p className="font-extrabold text-slate-800">{inc.subCategory || inc.category}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{inc.date} • {inc.paymentMethod}</p>
                      </div>
                      <span className="font-black text-emerald-700">{formatIDR(inc.amount)}</span>
                    </div>
                  ))
                )}
                <div className="flex justify-between items-center border-t border-slate-200 pt-3 font-extrabold text-slate-800 text-xs font-mono">
                  <span>TOTAL PEMASUKAN</span>
                  <span className="text-emerald-800 text-sm font-black">{formatIDR(totalMonthlyIncome)}</span>
                </div>
              </div>
            </div>

            {/* Passiva Side */}
            <div className="space-y-4 p-5 bg-slate-50/50 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-red-800 text-xs uppercase tracking-wider border-b border-red-100/50 pb-2.5 font-mono">BELANJA & PENGELUARAN (KREDIT)</h4>
              <div className="space-y-3">
                {monthlyExpenses.length === 0 ? (
                  <p className="text-slate-400 text-xs py-4 italic">Belum ada belanja bulan ini.</p>
                ) : (
                  monthlyExpenses.map((exp) => (
                    <div key={exp.id} className="flex justify-between items-center text-xs pb-2 border-b border-slate-100 hover:bg-slate-50 transition-colors rounded px-1.5 py-1">
                      <div>
                        <p className="font-extrabold text-slate-800">{exp.subCategory}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{exp.date} • Penerima: {exp.recipient}</p>
                      </div>
                      <span className="font-black text-red-600">{formatIDR(exp.amount)}</span>
                    </div>
                  ))
                )}
                <div className="flex justify-between items-center border-t border-slate-200 pt-3 font-extrabold text-slate-800 text-xs font-mono">
                  <span>TOTAL PENGELUARAN</span>
                  <span className="text-red-700 text-sm font-black">{formatIDR(totalMonthlyExpense)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-100 p-4.5 rounded-2xl border border-slate-200/60 mt-8 flex justify-between items-center font-bold text-xs font-mono">
            <span className="text-slate-600 uppercase">SALDO KAS AKHIR BULAN INI ({selectedMonth}):</span>
            <span className={`text-sm font-black ${netProfitLoss >= 0 ? 'text-emerald-800' : 'text-red-600'}`}>
              {formatIDR(netProfitLoss)}
            </span>
          </div>
        </div>
      )}

      {/* Tab 3: ANALISIS SPP */}
      {activeReportTab === 'SPP' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-200/60 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <h4 className="text-[10px] font-extrabold text-emerald-900 uppercase font-mono tracking-wider">SPP Terbayar Lunas</h4>
              <p className="text-xs text-slate-400 mt-1 font-medium">Total pembayaran masuk siswa</p>
              <p className="text-xl font-black text-emerald-950 mt-1.5">{formatIDR(totalSppPaid)}</p>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50/30 border border-amber-200/60 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <h4 className="text-[10px] font-extrabold text-amber-900 uppercase font-mono tracking-wider">Tunggakan SPP Aktif</h4>
              <p className="text-xs text-slate-400 mt-1 font-medium">Total tagihan siswa belum dibayar</p>
              <p className="text-xl font-black text-amber-950 mt-1.5">{formatIDR(totalSppOutstanding)}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-200/60 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <h4 className="text-[10px] font-extrabold text-blue-900 uppercase font-mono tracking-wider">Siswa Terdaftar Aktif</h4>
              <p className="text-xs text-slate-400 mt-1 font-medium">Siswa dikenai tagihan bulanan</p>
              <p className="text-xl font-black text-blue-950 mt-1.5">{students.length} Anak</p>
            </div>
          </div>

          {/* List of outstanding students */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 hover:shadow-md transition-all">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wide font-mono">Daftar Tunggakan Pembayaran SPP Per Murid</h4>
              <span className="text-[10px] text-amber-800 font-extrabold bg-amber-50 border border-amber-100/50 px-3 py-1 rounded-full uppercase font-mono">Tindakan Diperlukan</span>
            </div>

            <div className="space-y-3.5">
              {students.map((student) => {
                const totalDebt = student.outstandingSpp.length * student.sppTariff;
                return (
                  <div key={student.id} className="p-4 border border-slate-100 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="font-extrabold text-slate-800 text-xs">{student.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">NIS: {student.id} | Kelas ID: {student.classId}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      {student.outstandingSpp.length > 0 ? (
                        <div className="text-right">
                          <span className="bg-red-50 text-red-800 border border-red-100/55 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase font-mono">
                            {student.outstandingSpp.length} Bulan Tunggakan
                          </span>
                          <p className="text-[10px] font-mono text-slate-400 mt-1">
                            Bulan: {student.outstandingSpp.join(', ')}
                          </p>
                          <p className="text-xs font-black text-red-600 mt-0.5">{formatIDR(totalDebt)}</p>
                        </div>
                      ) : (
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-100/55 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase font-mono">
                          LUNAS BEBAS TUNGGAKAN
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: PPDB & BUKU */}
      {activeReportTab === 'PPDB' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PPDB Revenue Card */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <h4 className="font-extrabold text-slate-800 text-xs mb-4 uppercase tracking-wide font-mono">Laporan Penerimaan PPDB (Siswa Baru)</h4>
              <div className="space-y-4">
                <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <span className="text-[9px] uppercase font-bold text-emerald-800 font-mono">PPDB Gelombang 1 & 2</span>
                  <p className="text-2xl font-black text-emerald-950 mt-1">{formatIDR(totalPpdbRevenue)}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                    <p className="text-slate-400 text-[10px] font-bold">TOTAL PENDAFTAR</p>
                    <p className="font-extrabold text-slate-800 text-base mt-1">{totalPendaftar} Siswa</p>
                  </div>
                  <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                    <p className="text-slate-400 text-[10px] font-bold">DAFTAR ULANG</p>
                    <p className="font-extrabold text-slate-800 text-base mt-1">{countDaftarUlang} Siswa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Uang Buku & Seragam Card */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <h4 className="font-extrabold text-slate-800 text-xs mb-4 uppercase tracking-wide font-mono">Laporan Penjualan Buku & Seragam</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                    <p className="text-[10px] uppercase font-bold text-blue-800 font-mono">Uang Buku Paket</p>
                    <p className="text-base font-black text-blue-950 mt-1">{formatIDR(totalBukuRevenue)}</p>
                  </div>
                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                    <p className="text-[10px] uppercase font-bold text-amber-800 font-mono">Paket Seragam</p>
                    <p className="text-base font-black text-amber-950 mt-1">{formatIDR(totalSeragamRevenue)}</p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs text-slate-500 font-medium">
                  Seluruh penerimaan buku paket dan paket seragam sekolah dikelola langsung untuk pengadaan bahan ajar RA Darusyifa.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: BUKU TABUNGAN */}
      {activeReportTab === 'BUKU_TABUNGAN' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 hover:shadow-md transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-4">
            <div>
              <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">LAPORAN MUTASI DAN SALDO TABUNGAN</h3>
              <p className="text-xs text-slate-400 mt-0.5">Jumlah dana simpanan siswa yang dititipkan pada sekolah</p>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white px-6 py-4 rounded-2xl border border-emerald-800/20 flex items-center gap-3.5 shadow-lg shadow-emerald-950/5">
              <span className="text-[10px] uppercase font-black tracking-wider text-emerald-300 font-mono">Total Tabungan Murid</span>
              <span className="text-xl font-black text-amber-400">{formatIDR(totalSavingsBalance)}</span>
            </div>
          </div>

          <div className="space-y-3.5">
            {savings.map((sav) => (
              <div key={sav.studentId} className="p-4 border border-slate-100 rounded-2xl flex items-center justify-between gap-4 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-extrabold text-slate-800 text-xs">{sav.studentName}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">NIS: {sav.studentId} • Kelas: {sav.className}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-extrabold text-slate-400 font-mono uppercase">Saldo Akhir</p>
                  <p className="text-sm font-black text-emerald-850 mt-0.5">{formatIDR(sav.balance)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
