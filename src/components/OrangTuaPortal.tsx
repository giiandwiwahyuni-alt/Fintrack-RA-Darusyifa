import React, { useState } from 'react';
import { 
  CreditCard, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  ArrowDownLeft, 
  ArrowUpRight, 
  CheckCircle, 
  AlertCircle, 
  QrCode, 
  Smartphone,
  CheckCheck,
  Award
} from 'lucide-react';
import { 
  Student, 
  IncomeTransaction, 
  StudentSavings, 
  SavingsMutation, 
  PaymentMethod 
} from '../types';

interface OrangTuaPortalProps {
  students: Student[];
  transactions: IncomeTransaction[];
  savings: StudentSavings[];
  savingsMutations: SavingsMutation[];
  onMockPaySpp: (
    studentId: string, 
    month: string, 
    amount: number, 
    method: PaymentMethod,
    bankName?: string
  ) => void;
}

export default function OrangTuaPortal({ 
  students, 
  transactions, 
  savings, 
  savingsMutations,
  onMockPaySpp
}: OrangTuaPortalProps) {
  // Select first student as active by default
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'TAGIHAN' | 'TABUNGAN' | 'RIWAYAT'>('TAGIHAN');
  const [payingMonth, setPayingMonth] = useState<string | null>(null);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('QRIS');
  const [selectedBank, setSelectedBank] = useState<string>('BSI');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  const student = students.find(s => s.id === selectedStudentId);
  if (!student) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-100">
        <p className="text-slate-500 text-sm">Tidak ada data siswa terkait orang tua ini.</p>
      </div>
    );
  }

  // Find student's savings
  const studentSavings = savings.find(sav => sav.studentId === student.id);
  const studentSavingsMutations = savingsMutations.filter(m => m.studentId === student.id);

  // Find student's payment history
  const paymentHistory = transactions.filter(t => t.studentId === student.id && t.status === 'LUNAS');

  // Helper to convert YYYY-MM to Indonesian Month Name
  const formatMonth = (monthStr: string) => {
    const [year, month] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payingMonth) return;

    setIsProcessing(true);
    setTimeout(() => {
      onMockPaySpp(
        student.id,
        payingMonth,
        student.sppTariff,
        payMethod,
        payMethod === 'TRANSFER' ? selectedBank : undefined
      );
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setPayingMonth(null);
      }, 2000);
    }, 1500);
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Portal Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 p-6 rounded-3xl text-white shadow-lg shadow-emerald-950/10 relative overflow-hidden border border-emerald-800/10">
        {/* Background decorations */}
        <div className="absolute right-0 bottom-0 w-44 h-44 rounded-full bg-emerald-600/15 translate-x-12 translate-y-12"></div>
        <div className="absolute top-0 right-1/4 w-28 h-28 rounded-full bg-teal-600/10 -translate-y-8"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="bg-amber-400 text-emerald-950 px-3 py-1 rounded-full text-[10px] font-black font-sans uppercase tracking-wider">
                Portal Wali Murid RA Darusyifa
              </span>
              <span className="text-emerald-200 text-[10px] font-mono font-bold">• Terintegrasi Real-Time</span>
            </div>
            <h2 className="text-2xl font-extrabold font-sans tracking-tight">Selamat Datang, Bapak/Ibu Wali Murid</h2>
            <p className="text-emerald-100 text-xs mt-1.5 max-w-xl leading-relaxed font-medium">
              Pantau tagihan SPP, mutasi tabungan siswa, dan riwayat pembayaran putra-putri Anda secara langsung di sini.
            </p>
          </div>

          {/* Student Selector Switcher */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 min-w-[240px] shadow-sm">
            <label className="block text-[10px] uppercase tracking-wider text-emerald-200 font-extrabold mb-1.5 font-sans">
              Pilih Nama Siswa / Putra-Putri
            </label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full bg-emerald-900/80 text-white border-0 rounded-xl p-2.5 text-xs font-semibold focus:ring-2 focus:ring-amber-400 font-medium focus:outline-none"
            >
              {students.map(s => (
                <option key={s.id} value={s.id} className="bg-emerald-950 text-white">
                  {s.name} ({s.id})
                </option>
              ))}
            </select>
            <p className="text-[10px] text-amber-300 font-mono font-bold mt-2 text-right">
              Status Kelas: {student.classId === 'c1' || student.classId === 'c2' ? 'TK-A' : 'TK-B'}
            </p>
          </div>
        </div>
      </div>

      {/* Student Quick Profile Card */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100/70 flex items-center justify-center text-emerald-800 font-extrabold text-lg border border-emerald-200/50">
            {student.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-base">{student.name}</h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">NIS: {student.id} | Kelas: {student.classId.toUpperCase()}</p>
          </div>
        </div>

        <div className="flex gap-4 border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
          <div className="text-center md:text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Tarif SPP Bulanan</p>
            <p className="text-sm font-black text-emerald-950 mt-0.5">{formatIDR(student.sppTariff)}</p>
          </div>
          <div className="w-px bg-slate-200"></div>
          <div className="text-center md:text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Tunggakan SPP</p>
            <p className={`text-sm font-black mt-0.5 ${student.outstandingSpp.length > 0 ? 'text-amber-600' : 'text-emerald-700'}`}>
              {student.outstandingSpp.length} Bulan
            </p>
          </div>
          <div className="w-px bg-slate-200"></div>
          <div className="text-center md:text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Saldo Tabungan Siswa</p>
            <p className="text-sm font-black text-blue-900 mt-0.5">{formatIDR(studentSavings?.balance || 0)}</p>
          </div>
        </div>
      </div>

      {/* Portal Tabs Navigation */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1.5 border border-slate-200/60 max-w-md">
        <button
          onClick={() => setActiveTab('TAGIHAN')}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-xl cursor-pointer transition-all ${
            activeTab === 'TAGIHAN' 
              ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/40 font-black' 
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Tagihan SPP ({student.outstandingSpp.length})
        </button>
        <button
          onClick={() => setActiveTab('TABUNGAN')}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-xl cursor-pointer transition-all ${
            activeTab === 'TABUNGAN' 
              ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/40 font-black' 
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Tabungan Siswa
        </button>
        <button
          onClick={() => setActiveTab('RIWAYAT')}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-xl cursor-pointer transition-all ${
            activeTab === 'RIWAYAT' 
              ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/40 font-black' 
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Riwayat Transaksi
        </button>
      </div>

      {/* Tab Contents */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 min-h-[300px]">
        {/* TAB 1: TAGIHAN SPP */}
        {activeTab === 'TAGIHAN' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h4 className="font-extrabold text-slate-800 text-sm font-mono uppercase tracking-wide">Daftar Tagihan SPP Belum Dibayar</h4>
              <span className="text-[10px] text-slate-400 font-bold font-sans">Pilih bulan untuk membayar secara online</span>
            </div>

            {student.outstandingSpp.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle size={24} />
                </div>
                <h5 className="font-black text-slate-800">Alhamdulillah, Bebas Tunggakan!</h5>
                <p className="text-xs text-slate-400 max-w-sm font-medium">
                  Seluruh pembayaran SPP untuk tahun pelajaran aktif atas nama {student.name} telah lunas terbayar. Terima kasih atas kerja samanya.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {student.outstandingSpp.map((month) => (
                  <div 
                    key={month} 
                    className="p-4 border border-amber-200/50 bg-amber-50/20 rounded-2xl flex items-center justify-between gap-4 hover:border-amber-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-amber-100/80 border border-amber-200/60 text-amber-900 p-2 rounded-xl mt-0.5">
                        <AlertCircle size={18} />
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-800 text-xs font-mono uppercase tracking-wide">SPP {formatMonth(month)}</p>
                        <p className="text-[11px] text-slate-400 font-medium mt-0.5">Jatuh tempo tanggal 10 tiap bulannya</p>
                        <p className="text-sm font-black text-emerald-950 mt-1">{formatIDR(student.sppTariff)}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setPayingMonth(month)}
                      className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <CreditCard size={14} />
                      Bayar Online
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TABUNGAN */}
        {activeTab === 'TABUNGAN' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Savings Balance Panel */}
              <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white rounded-3xl p-6 shadow-lg shadow-blue-950/10 md:col-span-1 border border-blue-800/10">
                <span className="text-[9px] bg-blue-700/60 border border-blue-600/30 text-blue-100 px-3 py-1 rounded-full uppercase font-extrabold font-mono shadow-xs">
                  Buku Tabungan Sekolah
                </span>
                <p className="text-slate-200 text-xs mt-4 font-medium">Saldo Aktif Tabungan Siswa</p>
                <p className="text-2xl font-black mt-1 font-mono text-amber-300">{formatIDR(studentSavings?.balance || 0)}</p>
                <div className="mt-4 pt-4 border-t border-blue-800 flex justify-between text-[11px] text-blue-200 font-mono">
                  <span>Terakhir update:</span>
                  <span className="font-extrabold">{studentSavings ? new Date(studentSavings.lastUpdated).toLocaleDateString('id-ID') : '-'}</span>
                </div>
              </div>

              {/* Mutation History Panel */}
              <div className="md:col-span-2 space-y-4">
                <h5 className="font-extrabold text-slate-800 text-sm font-mono uppercase tracking-wide">Mutasi Tabungan Terakhir</h5>
                {studentSavingsMutations.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl font-medium">
                    Belum ada riwayat setoran atau penarikan tabungan.
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {studentSavingsMutations.map((mut) => (
                      <div key={mut.id} className="p-3 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4 bg-slate-50/40 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl border ${
                            mut.type === 'SETOR' ? 'bg-emerald-100/80 border-emerald-200 text-emerald-950' : 'bg-red-100/80 border-red-200 text-red-950'
                          }`}>
                            {mut.type === 'SETOR' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                          </div>
                          <div>
                            <p className="font-extrabold text-slate-800 text-xs">{mut.type === 'SETOR' ? 'Setoran Tabungan' : 'Penarikan Tabungan'}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{mut.date} • {mut.time}</p>
                            {mut.note && <p className="text-[10px] text-slate-500 italic mt-0.5 font-medium">Catatan: {mut.note}</p>}
                          </div>
                        </div>

                        <div className="text-right">
                          <p className={`font-black text-xs ${
                            mut.type === 'SETOR' ? 'text-emerald-800' : 'text-red-700'
                          }`}>
                            {mut.type === 'SETOR' ? '+' : '-'}{formatIDR(mut.amount)}
                          </p>
                          <p className="text-[9px] text-slate-400 font-mono mt-0.5">Saldo: {formatIDR(mut.balanceAfter)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RIWAYAT PEMBAYARAN */}
        {activeTab === 'RIWAYAT' && (
          <div className="space-y-4 animate-fade-in">
            <h5 className="font-extrabold text-slate-800 text-sm pb-2 border-b border-slate-100 font-mono uppercase tracking-wide">Riwayat Pembayaran Keuangan Lunas</h5>
            {paymentHistory.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs font-medium">
                Belum ada catatan pembayaran lunas yang terdaftar.
              </div>
            ) : (
              <div className="space-y-2.5">
                {paymentHistory.map((trx) => (
                  <div key={trx.id} className="p-4 border border-slate-200/80 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white hover:bg-slate-50/50 hover:shadow-sm transition-all">
                    <div className="flex items-start gap-3">
                      <div className="bg-emerald-100/80 border border-emerald-200 text-emerald-950 p-2 rounded-xl mt-0.5">
                        <CheckCircle size={16} />
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-800 text-xs font-mono uppercase tracking-wide">
                          {trx.category.replace('_', ' ')} {trx.subCategory ? `— ${trx.subCategory}` : ''}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">No. Kwitansi: {trx.receiptNumber || `KW-${trx.id}`} • {trx.date} {trx.time}</p>
                        <p className="text-[10px] text-slate-500 mt-1 font-semibold">Metode: {trx.paymentMethod} {trx.bankName ? `(${trx.bankName})` : ''}</p>
                      </div>
                    </div>

                    <div className="text-right flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 border-slate-100 pt-2.5 md:pt-0">
                      <span className="text-emerald-950 bg-emerald-100/80 border border-emerald-200/60 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold font-mono">LUNAS</span>
                      <p className="font-black text-sm text-slate-900 mt-1.5">{formatIDR(trx.amount)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Online Payment Simulator Dialog */}
      {payingMonth && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 p-6 relative animate-fade-in">
            <h3 className="text-lg font-black text-slate-800 mb-2 font-mono uppercase tracking-wide">Simulasi Gerbang QRIS / Transfer</h3>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              Silakan lakukan pembayaran simulasi SPP untuk bulan <strong className="text-slate-700">{formatMonth(payingMonth)}</strong> sebesar <strong className="text-emerald-800">{formatIDR(student.sppTariff)}</strong>.
            </p>

            {paymentSuccess ? (
              <div className="py-6 text-center space-y-3 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto border-2 border-emerald-300 shadow-sm">
                  <CheckCheck size={32} />
                </div>
                <h4 className="font-black text-emerald-950 text-sm uppercase tracking-wide font-mono">Pembayaran Sukses Ditransfer!</h4>
                <p className="text-xs text-emerald-700 font-semibold">Status siswa terupdate otomatis dan Kwitansi Lunas diterbitkan.</p>
              </div>
            ) : (
              <form onSubmit={handlePaySubmit} className="space-y-4">
                {/* Method selector */}
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Metode Pembayaran</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPayMethod('QRIS')}
                      className={`py-2.5 px-3.5 text-xs font-bold rounded-xl border text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        payMethod === 'QRIS'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-black'
                          : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <QrCode size={14} />
                      QRIS RA Darusyifa
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayMethod('TRANSFER')}
                      className={`py-2.5 px-3.5 text-xs font-bold rounded-xl border text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        payMethod === 'TRANSFER'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-black'
                          : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <CreditCard size={14} />
                      Transfer Bank
                    </button>
                  </div>
                </div>

                {payMethod === 'QRIS' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-xs">
                    {/* Simulated elegant QR code visual */}
                    <div className="bg-white p-3 border-2 border-slate-300 rounded-2xl shadow-sm w-36 h-36 flex flex-col items-center justify-center">
                      <svg viewBox="0 0 29 29" className="w-full h-full text-slate-900 fill-current">
                        <path d="M0 0h7v7H0zm1 1v5h5V1zm1 1h3v3H2zm6-2h1v1H8zm1 1h1v1H9zm-1 1h1v1H8zm3-3h7v7h-7zm1 1v5h5V1zm1 1h3v3H22zm-22 13h7v7H0zm1 1v5h5v-5zm1 1h3v3H2zm10-5h1v1h-1zm1 1h1v1h-1zm1-1h1v1h-1zm2 1h1v1h-1zm1-1h1v1h-1zm1 1h1v1h-1zm-6 2h1v1h-1zm2 0h1v1h-1zm3 0h1v1h-1zm-5 1h1v1h-1zm2 0h1v1h-1zm1 0h1v1h-1zm3 0h1v1h-1zm-6 2h1v1h-1zm2 0h1v1h-1zm2 0h1v1h-1zm1 0h1v1h-1z" />
                        <rect x="11" y="11" width="7" height="7" fill="#064e3b" rx="1" />
                        <text x="14.5" y="15.5" fontSize="4.5" fontWeight="bold" textAnchor="middle" fill="#ffffff" fontFamily="sans-serif">QRIS</text>
                      </svg>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-3.5 font-medium leading-relaxed">Dukung Gopay, ShopeePay, OVO, Dana, LinkAja, BSI Mobile</p>
                  </div>
                )}

                {payMethod === 'TRANSFER' && (
                  <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <label className="block text-[10px] uppercase font-extrabold text-slate-400 mb-1.5 font-mono">Pilih Rekening Tujuan</label>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
                      >
                        <option value="BSI">BSI (104478129) - RA DARUSYIFA</option>
                        <option value="BCA">BCA (09841122) - YAYASAN DARUSYIFA</option>
                        <option value="MANDIRI">MANDIRI (134002981) - SEKOLAH</option>
                      </select>
                    </div>
                    <div className="p-2.5 border border-dashed border-slate-300 bg-white rounded-xl text-center font-mono text-xs font-black text-slate-700 shadow-sm">
                      Simulasi Transfer: Rp {student.sppTariff.toLocaleString('id-ID')}
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayingMonth(null)}
                    className="flex-1 py-3 text-xs font-extrabold border border-slate-200 rounded-2xl bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 py-3 text-xs font-black bg-emerald-900 text-white rounded-2xl hover:bg-emerald-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    {isProcessing ? (
                      <>
                        <Smartphone size={14} className="animate-bounce" />
                        Memproses...
                      </>
                    ) : (
                      'Konfirmasi Bayar'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
