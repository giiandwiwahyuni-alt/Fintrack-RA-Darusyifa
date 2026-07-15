import React, { useState } from 'react';
import { 
  PiggyBank, 
  Search, 
  Plus, 
  ArrowDownLeft, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { Student, StudentSavings, SavingsMutation } from '../types';

interface TabunganProps {
  students: Student[];
  savings: StudentSavings[];
  mutations: SavingsMutation[];
  onProcessMutation: (mutation: Omit<SavingsMutation, 'id' | 'time'>) => void;
}

export default function Tabungan({ students, savings, mutations, onProcessMutation }: TabunganProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMutating, setIsMutating] = useState(false);
  
  // Mutation Form States
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [mutationType, setMutationType] = useState<'SETOR' | 'TARIK'>('SETOR');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Selected student's savings stats
  const activeStudent = students.find(s => s.id === selectedStudentId);
  const activeSavings = savings.find(sav => sav.studentId === selectedStudentId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    const numAmount = Number(amount);
    if (mutationType === 'TARIK' && (!activeSavings || activeSavings.balance < numAmount)) {
      setErrorMsg(`Saldo tidak mencukupi! Saldo aktif saat ini adalah ${formatIDR(activeSavings?.balance || 0)}.`);
      setTimeout(() => setErrorMsg(''), 4000);
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];

    onProcessMutation({
      date: todayStr,
      studentId: selectedStudentId,
      studentName: activeStudent?.name || '',
      type: mutationType,
      amount: numAmount,
      balanceAfter: mutationType === 'SETOR' 
        ? (activeSavings?.balance || 0) + numAmount 
        : (activeSavings?.balance || 0) - numAmount,
      staffName: 'Guntur Saputra, S.E.',
      note: note || undefined
    });

    setSuccessMsg(`Berhasil memproses ${mutationType === 'SETOR' ? 'Setoran' : 'Penarikan'} sebesar ${formatIDR(numAmount)}!`);
    setTimeout(() => setSuccessMsg(''), 3000);

    // Reset Form
    setAmount('');
    setNote('');
    setIsMutating(false);
  };

  const filteredSavings = savings.filter(s => 
    s.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.studentId.includes(searchTerm) ||
    s.className.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Top action header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-800 p-3 rounded-2xl border border-emerald-100">
            <PiggyBank size={24} />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">Tabungan Siswa RA Darusyifa</h3>
            <p className="text-xs text-slate-400 font-sans">Kelola setoran (tabungan masuk) dan penarikan (tabungan keluar) murid</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Cari tabungan siswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white shadow-sm w-56 font-medium"
            />
          </div>

          <button
            onClick={() => setIsMutating(true)}
            className="bg-emerald-900 hover:bg-emerald-800 text-white font-extrabold text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-md shadow-emerald-900/10 transition-all cursor-pointer hover:scale-[1.02]"
          >
            <Plus size={14} />
            Setor / Tarik Tunai
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-semibold animate-fade-in">
          <CheckCircle2 size={16} className="text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Main Grid: Student Balance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Savings Balances Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden transition-all hover:shadow-md">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">Saldo Buku Tabungan Murid</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/30 text-slate-500 font-bold text-[10px] uppercase tracking-wider border-b border-slate-100">
                  <th className="p-4 pl-6">NIS</th>
                  <th className="p-4">Nama Siswa</th>
                  <th className="p-4">Kelas</th>
                  <th className="p-4 text-right pr-6">Saldo Aktif</th>
                  <th className="p-4 text-center">Mutasi Terakhir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {filteredSavings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">Tidak ada rekening tabungan siswa ditemukan.</td>
                  </tr>
                ) : (
                  filteredSavings.map((s) => (
                    <tr key={s.studentId} className="hover:bg-slate-50/40 transition-colors">
                      <td className="p-4 pl-6 font-mono font-bold text-slate-400">{s.studentId}</td>
                      <td className="p-4 font-extrabold text-slate-800">{s.studentName}</td>
                      <td className="p-4">
                        <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-[9px] font-extrabold border border-emerald-100/50">
                          {s.className}
                        </span>
                      </td>
                      <td className="p-4 text-right pr-6 font-black text-emerald-800">{formatIDR(s.balance)}</td>
                      <td className="p-4 text-center text-[10px] text-slate-400 font-mono">
                        {new Date(s.lastUpdated).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Savings Mutations Feed */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 flex flex-col h-[420px] transition-all hover:shadow-md">
          <h4 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider font-mono">Aktivitas Mutasi Tabungan (10 Terakhir)</h4>
          
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {mutations.slice(0, 10).map((m) => (
              <div 
                key={m.id} 
                className="p-3.5 border border-slate-100 rounded-2xl flex flex-col gap-1.5 hover:bg-slate-50/50 transition-colors bg-slate-50/30"
              >
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${
                    m.type === 'SETOR' 
                      ? 'bg-emerald-100/50 text-emerald-800 border-emerald-200/50' 
                      : 'bg-red-100/50 text-red-800 border-red-200/50'
                  }`}>
                    {m.type === 'SETOR' ? 'SETORAN' : 'PENARIKAN'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono font-medium">{m.date}</span>
                </div>
                
                <h5 className="font-extrabold text-slate-800 text-xs">{m.studentName}</h5>
                {m.note && <p className="text-[10px] text-slate-500 italic">“{m.note}”</p>}

                <div className="flex justify-between items-center border-t border-slate-100 pt-2 mt-1.5">
                  <span className="text-[9px] text-slate-400 font-mono">Saldo: {formatIDR(m.balanceAfter)}</span>
                  <span className={`font-black text-xs ${
                    m.type === 'SETOR' ? 'text-emerald-700' : 'text-red-600'
                  }`}>
                    {m.type === 'SETOR' ? '+' : '-'}{formatIDR(m.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Setor / Tarik Modal Dialog */}
      {isMutating && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative border border-slate-200/50 animate-fade-in">
            <h3 className="text-base font-extrabold text-slate-800 mb-4 border-b border-slate-100 pb-2.5 uppercase tracking-wide font-mono">Transaksi Mutasi Tabungan</h3>
            
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-1.5 text-xs font-semibold animate-shake">
                <AlertCircle size={14} />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4.5">
              {/* Type selector */}
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-2 uppercase tracking-wide font-mono">Jenis Transaksi</label>
                <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200/40">
                  <button
                    type="button"
                    onClick={() => setMutationType('SETOR')}
                    className={`flex-1 py-2 text-center text-xs font-black rounded-xl transition-all cursor-pointer ${
                      mutationType === 'SETOR' ? 'bg-white text-emerald-850 shadow-sm' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Setor Tunai
                  </button>
                  <button
                    type="button"
                    onClick={() => setMutationType('TARIK')}
                    className={`flex-1 py-2 text-center text-xs font-black rounded-xl transition-all cursor-pointer ${
                      mutationType === 'TARIK' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Tarik Tunai
                  </button>
                </div>
              </div>

              {/* Student selection */}
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5 uppercase tracking-wide font-mono">Nama Siswa</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-600"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                  ))}
                </select>
              </div>

              {/* Balance preview */}
              {activeSavings && (
                <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-xs flex justify-between items-center text-slate-600">
                  <span className="font-medium">Saldo Aktif Saat Ini:</span>
                  <strong className="text-emerald-800 font-black">{formatIDR(activeSavings.balance)}</strong>
                </div>
              )}

              {/* Nominal */}
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5 uppercase tracking-wide font-mono">Nominal (Rupiah)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-extrabold text-xs">Rp</span>
                  <input
                    type="number"
                    required
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {/* Note */}
              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-1.5 uppercase tracking-wide font-mono">Keterangan / Memo</label>
                <input
                  type="text"
                  placeholder="Contoh: Tabungan Qurban / Uang Saku"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 pt-3 border-t border-slate-100 mt-4">
                <button
                  type="button"
                  onClick={() => setIsMutating(false)}
                  className="flex-1 py-2.5 text-xs font-extrabold border border-slate-200 bg-white text-slate-600 rounded-2xl hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`flex-1 py-2.5 text-xs font-black text-white rounded-2xl shadow-sm transition-all cursor-pointer hover:scale-[1.02] ${
                    mutationType === 'SETOR' ? 'bg-emerald-900 hover:bg-emerald-800 shadow-emerald-950/10' : 'bg-red-600 hover:bg-red-700 shadow-red-950/10'
                  }`}
                >
                  {mutationType === 'SETOR' ? 'Proses Setor' : 'Proses Tarik'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
