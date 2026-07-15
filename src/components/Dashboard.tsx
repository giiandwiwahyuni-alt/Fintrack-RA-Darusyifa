import React, { useState } from 'react';
import { 
  DollarSign, 
  ArrowDownRight, 
  ArrowUpRight, 
  PiggyBank, 
  Percent, 
  AlertTriangle,
  Layers, 
  BookOpen, 
  TrendingUp, 
  FileText,
  Clock,
  Sparkles,
  Award
} from 'lucide-react';
import { Student, StudentSavings, IncomeTransaction, ExpenseTransaction, BankAccount } from '../types';

interface DashboardProps {
  students: Student[];
  savings: StudentSavings[];
  incomes: IncomeTransaction[];
  expenses: ExpenseTransaction[];
  banks: BankAccount[];
  onNavigateToTab: (tab: string) => void;
}

export default function Dashboard({
  students,
  savings,
  incomes,
  expenses,
  banks,
  onNavigateToTab
}: DashboardProps) {
  const [chartView, setChartView] = useState<'WEEKLY' | 'MONTHLY'>('MONTHLY');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Current date strings (Simulating 2026-07-14 based on local time provided)
  const TODAY_STR = '2026-07-14';
  const CURRENT_MONTH_STR = '2026-07';

  // 1. Core counters
  const totalBalance = banks.reduce((sum, b) => sum + b.balance, 0);

  const totalIncomeToday = incomes
    .filter(inc => inc.date === TODAY_STR && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const totalExpenseToday = expenses
    .filter(exp => exp.date === TODAY_STR)
    .reduce((sum, exp) => sum + exp.amount, 0);

  // Monthly sums
  const totalIncomeMonth = incomes
    .filter(inc => inc.date.startsWith(CURRENT_MONTH_STR) && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const totalExpenseMonth = expenses
    .filter(exp => exp.date.startsWith(CURRENT_MONTH_STR))
    .reduce((sum, exp) => sum + exp.amount, 0);

  const netProfitMonth = totalIncomeMonth - totalExpenseMonth;

  // Category based revenues
  const ppdbSum = incomes
    .filter(inc => (inc.category === 'PPDB' || inc.category === 'DAFTAR_ULANG') && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const sppSum = incomes
    .filter(inc => inc.category === 'SPP' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const bookSum = incomes
    .filter(inc => inc.category === 'UANG_BUKU' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const uniformSum = incomes
    .filter(inc => inc.category === 'SERAGAM' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const atkSum = incomes
    .filter(inc => inc.category === 'ATK' && inc.status === 'LUNAS')
    .reduce((sum, inc) => sum + inc.amount, 0);

  const savingsSum = savings.reduce((sum, s) => sum + s.balance, 0);

  // Tuition outstanding metrics
  const totalSppOutstandingDebt = students.reduce((sum, s) => sum + (s.outstandingSpp.length * s.sppTariff), 0);
  const countOutstandingSppMonths = students.reduce((sum, s) => sum + s.outstandingSpp.length, 0);

  // Format IDR Helper
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Custom visual values for Month-on-Month comparative bars
  const weeklyFlowData = [
    { label: 'Mgg 1', masuk: 3500000, keluar: 1200000 },
    { label: 'Mgg 2', masuk: 4800000, keluar: 2400000 },
    { label: 'Mgg 3', masuk: 5200000, keluar: 1800000 },
    { label: 'Mgg 4 (Ini)', masuk: totalIncomeToday || 2800000, keluar: totalExpenseToday || 950000 }
  ];

  const monthlyFlowData = [
    { label: 'Feb', masuk: 18000000, keluar: 12000000 },
    { label: 'Mar', masuk: 22000000, keluar: 14500000 },
    { label: 'Apr', masuk: 19500000, keluar: 15000000 },
    { label: 'Mei', masuk: 24000000, keluar: 18000000 },
    { label: 'Jun', masuk: 28500000, keluar: 22000000 },
    { label: 'Jul (Ini)', masuk: totalIncomeMonth, keluar: totalExpenseMonth }
  ];

  const activeFlowData = chartView === 'WEEKLY' ? weeklyFlowData : monthlyFlowData;

  // Find max value for responsive visual height mapping
  const maxVal = Math.max(...activeFlowData.map(d => Math.max(d.masuk, d.keluar))) * 1.1;

  return (
    <div className="space-y-6">
      
      {/* Alert / Warning Bar if outstanding debt is high */}
      {totalSppOutstandingDebt > 2000000 && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 shadow-sm animate-fade-in">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={18} />
            <div>
              <h5 className="font-bold text-xs">Pemberitahuan Tunggakan SPP Sekolah</h5>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                Terdapat total tunggakan SPP siswa aktif sebesar <strong className="text-amber-800">{formatIDR(totalSppOutstandingDebt)}</strong> ({countOutstandingSppMonths} bulan tagihan belum dilunasi). Anda dapat meninjau di laporan SPP dan mengirim notifikasi tagihan ke wali murid.
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigateToTab('LAPORAN')} 
            className="text-xs bg-amber-600 hover:bg-amber-700 text-white font-bold py-1.5 px-3 rounded-lg transition-colors shrink-0"
          >
            Tinjau SPP
          </button>
        </div>
      )}

      {/* Main Bento Executive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* CARD 1: TOTAL SALDO KAS */}
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-6 rounded-3xl text-white shadow-xl shadow-emerald-950/5 relative overflow-hidden flex flex-col justify-between min-h-[160px] border border-emerald-800/30 transition-all hover:scale-[1.01]">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-emerald-600/10 rounded-full translate-x-8 translate-y-8 blur-md"></div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-wider uppercase text-emerald-300 font-extrabold font-mono">Total Saldo Kas Terintegrasi</span>
            <span className="bg-emerald-800/60 text-emerald-200 border border-emerald-700/50 px-2 py-1 rounded-xl text-[10px] font-bold">BSI + BCA + Tunai</span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black font-sans leading-none tracking-tight text-amber-400">{formatIDR(totalBalance)}</p>
            <p className="text-[10px] text-emerald-300 mt-2 font-medium">• Gabungan Seluruh Kas Bank & Tunai</p>
          </div>
        </div>

        {/* CARD 2: PEMASUKAN HARI INI */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[160px] transition-all hover:scale-[1.01] hover:shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-wider uppercase text-slate-400 font-extrabold font-mono">Pemasukan Hari Ini</span>
            <div className="bg-emerald-50 text-emerald-800 p-2 rounded-xl border border-emerald-100">
              <ArrowDownRight size={16} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-slate-800 leading-none">{formatIDR(totalIncomeToday)}</p>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">
              Bulan ini: <strong className="text-emerald-700 font-bold">{formatIDR(totalIncomeMonth)}</strong>
            </p>
          </div>
        </div>

        {/* CARD 3: PENGELUARAN HARI INI */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[160px] transition-all hover:scale-[1.01] hover:shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-wider uppercase text-slate-400 font-extrabold font-mono">Pengeluaran Hari Ini</span>
            <div className="bg-red-50 text-red-600 p-2 rounded-xl border border-red-100">
              <ArrowUpRight size={16} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-slate-800 leading-none">{formatIDR(totalExpenseToday)}</p>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">
              Bulan ini: <strong className="text-red-600 font-bold">{formatIDR(totalExpenseMonth)}</strong>
            </p>
          </div>
        </div>

        {/* CARD 4: LABA BERSIH BULAN INI */}
        <div className={`p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[160px] border transition-all hover:scale-[1.01] hover:shadow-md ${
          netProfitMonth >= 0 
            ? 'bg-emerald-50/40 border-emerald-200/60 text-emerald-950' 
            : 'bg-red-50/40 border-red-200/60 text-red-950'
        }`}>
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-wider uppercase text-slate-500 font-extrabold font-mono">Laba Bersih Bulan Ini</span>
            <div className={`p-2 rounded-xl border ${
              netProfitMonth >= 0 
                ? 'bg-emerald-100/60 text-emerald-800 border-emerald-200' 
                : 'bg-red-100/60 text-red-800 border-red-200'
            }`}>
              <TrendingUp size={16} />
            </div>
          </div>
          <div className="mt-4">
            <p className={`text-2xl font-black leading-none ${netProfitMonth >= 0 ? 'text-emerald-900' : 'text-red-700'}`}>{formatIDR(netProfitMonth)}</p>
            <p className="text-[10px] text-slate-400 mt-2 font-medium">
              {netProfitMonth >= 0 ? '✓ Surplus Anggaran' : '⚠ Defisit Anggaran'}
            </p>
          </div>
        </div>

      </div>

      {/* Sub-Bento Grid: SPP, Buku, Tabungan, and PPDB Details */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* SPP */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">Total SPP</p>
          <p className="text-xs font-bold text-slate-800">{formatIDR(sppSum)}</p>
        </div>

        {/* PPDB */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">PPDB & Daftar Ulang</p>
          <p className="text-xs font-bold text-slate-800">{formatIDR(ppdbSum)}</p>
        </div>

        {/* Buku */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">Uang Buku</p>
          <p className="text-xs font-bold text-slate-800">{formatIDR(bookSum)}</p>
        </div>

        {/* Seragam */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">Uang Seragam</p>
          <p className="text-xs font-bold text-slate-800">{formatIDR(uniformSum)}</p>
        </div>

        {/* ATK */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">Sumbangan ATK</p>
          <p className="text-xs font-bold text-slate-800">{formatIDR(atkSum)}</p>
        </div>

        {/* Tabungan */}
        <div className="bg-white border border-slate-200/60 p-4 rounded-2xl shadow-sm text-center transition-all hover:scale-[1.02] hover:shadow-md">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5 font-mono">Total Tabungan</p>
          <p className="text-xs font-bold text-emerald-800">{formatIDR(savingsSum)}</p>
        </div>

      </div>

      {/* Main Analytical Chart & Month-on-Month comparative panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Flow Chart Display */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 transition-all hover:shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 mb-4 gap-2">
            <div>
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">Perbandingan Cash Flow Masuk / Keluar</h4>
              <p className="text-[10px] text-slate-400">Analisis visual aliran kas masuk (debit) vs belanja (kredit)</p>
            </div>
            
            {/* View selectors */}
            <div className="flex gap-1.5 p-0.5 bg-slate-100 rounded-lg border border-slate-200/50">
              <button
                onClick={() => setChartView('WEEKLY')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                  chartView === 'WEEKLY' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Mingguan
              </button>
              <button
                onClick={() => setChartView('MONTHLY')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                  chartView === 'MONTHLY' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Bulanan
              </button>
            </div>
          </div>

          {/* Custom SVG Responsive Chart */}
          <div className="h-64 flex flex-col justify-between pt-4 relative">
            
            {/* Chart grids */}
            <div className="absolute inset-x-0 top-4 bottom-8 flex flex-col justify-between pointer-events-none">
              <div className="border-b border-dashed border-slate-100 w-full h-px"></div>
              <div className="border-b border-dashed border-slate-100 w-full h-px"></div>
              <div className="border-b border-dashed border-slate-100 w-full h-px"></div>
              <div className="border-b border-dashed border-slate-100 w-full h-px"></div>
            </div>

            {/* Bars */}
            <div className="flex-1 flex justify-around items-end relative z-10 px-4">
              {activeFlowData.map((d, index) => {
                const masukHeight = (d.masuk / maxVal) * 100;
                const keluarHeight = (d.keluar / maxVal) * 100;
                return (
                  <div key={index} className="flex flex-col items-center gap-1.5 h-full justify-end w-12 group">
                    <div className="flex gap-1.5 items-end justify-center h-full w-full">
                      
                      {/* Masuk Bar */}
                      <div 
                        onMouseEnter={() => setHoveredBar(index)}
                        onMouseLeave={() => setHoveredBar(null)}
                        className="bg-emerald-700 hover:bg-emerald-800 w-4 rounded-t-md transition-all duration-300 relative cursor-pointer shadow-sm"
                        style={{ height: `${masukHeight}%` }}
                      >
                        {hoveredBar === index && (
                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold rounded px-1.5 py-0.5 whitespace-nowrap z-30 shadow-lg border border-slate-700">
                            Masuk: {formatIDR(d.masuk)}
                          </div>
                        )}
                      </div>

                      {/* Keluar Bar */}
                      <div 
                        onMouseEnter={() => setHoveredBar(index)}
                        onMouseLeave={() => setHoveredBar(null)}
                        className="bg-red-500 hover:bg-red-600 w-4 rounded-t-md transition-all duration-300 relative cursor-pointer shadow-sm"
                        style={{ height: `${keluarHeight}%` }}
                      >
                        {hoveredBar === index && (
                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold rounded px-1.5 py-0.5 whitespace-nowrap z-30 shadow-lg border border-slate-700">
                            Keluar: {formatIDR(d.keluar)}
                          </div>
                        )}
                      </div>

                    </div>
                    <span className="text-[9px] font-bold text-slate-500 truncate w-full text-center font-mono">{d.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Chart Legend */}
            <div className="flex justify-center gap-6 mt-2 pt-2 border-t border-slate-50 text-[10px]">
              <div className="flex items-center gap-1.5 font-semibold text-slate-500">
                <span className="w-2.5 h-2.5 bg-emerald-700 rounded-sm"></span>
                <span>Kas Masuk (Debit)</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-slate-500">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-sm"></span>
                <span>Belanja Operasional (Kredit)</span>
              </div>
            </div>

          </div>
        </div>

        {/* Today's Transactions Highlights */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 flex flex-col justify-between h-full transition-all hover:shadow-md">
          <div>
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-3 font-mono">Transaksi Terkini (Hari Ini)</h4>
            
            <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
              {incomes.filter(inc => inc.date === TODAY_STR).length === 0 && expenses.filter(exp => exp.date === TODAY_STR).length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs italic">
                  Belum ada transaksi hari ini.
                </div>
              ) : (
                <>
                  {/* List income today */}
                  {incomes.filter(inc => inc.date === TODAY_STR).map(inc => (
                    <div key={inc.id} className="p-3 border border-slate-100 rounded-2xl flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                      <div>
                        <p className="font-bold text-slate-800 text-[11px]">{inc.studentName || 'Pemasukan Umum'}</p>
                        <p className="text-[9px] text-slate-400 font-mono mt-0.5">{inc.category.replace('_', ' ')} • {inc.time}</p>
                      </div>
                      <span className="text-xs font-black text-emerald-700">+{formatIDR(inc.amount)}</span>
                    </div>
                  ))}

                  {/* List expense today */}
                  {expenses.filter(exp => exp.date === TODAY_STR).map(exp => (
                    <div key={exp.id} className="p-3 border border-slate-100 rounded-2xl flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                      <div>
                        <p className="font-bold text-slate-800 text-[11px]">{exp.subCategory}</p>
                        <p className="text-[9px] text-slate-400 font-mono mt-0.5">Belanja • {exp.time}</p>
                      </div>
                      <span className="text-xs font-black text-red-600">-{formatIDR(exp.amount)}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between text-[11px]">
            <button 
              onClick={() => onNavigateToTab('PEMASUKAN')} 
              className="text-emerald-800 font-bold hover:text-emerald-950 hover:underline transition-colors"
            >
              + Input Kas Masuk
            </button>
            <button 
              onClick={() => onNavigateToTab('PENGELUARAN')} 
              className="text-red-600 font-bold hover:text-red-800 hover:underline transition-colors"
            >
              + Catat Pengeluaran
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
