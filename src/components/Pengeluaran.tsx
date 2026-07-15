import React, { useState } from 'react';
import { 
  ArrowUpCircle, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { ExpenseTransaction, ExpenseCategory } from '../types';

interface PengeluaranProps {
  onAddExpense: (transaction: Omit<ExpenseTransaction, 'id' | 'time'>) => void;
}

export default function Pengeluaran({ onAddExpense }: PengeluaranProps) {
  const [category, setCategory] = useState<ExpenseCategory>('OPERASIONAL_SEKOLAH');
  const [subCategory, setSubCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [recipient, setRecipient] = useState('');
  const [receiptNo, setReceiptNo] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleProofSimulate = () => {
    setIsUploading(true);
    setTimeout(() => {
      const mocks = [
        'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=300&q=80'
      ];
      setProofUrl(mocks[Math.floor(Math.random() * mocks.length)]);
      setIsUploading(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || !subCategory || !recipient) return;

    const todayStr = new Date().toISOString().split('T')[0];

    const data: Omit<ExpenseTransaction, 'id' | 'time'> = {
      date: todayStr,
      category,
      subCategory,
      amount: Number(amount),
      description,
      recipient,
      receiptNo: receiptNo || `EXP-${new Date().getTime().toString().slice(-6)}`,
      proofUrl: proofUrl || undefined,
      staffName: 'Guntur Saputra, S.E.' // Session-based
    };

    onAddExpense(data);

    // Show success alert
    setSuccessMsg('Transaksi pengeluaran berhasil disimpan!');
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);

    // Reset inputs
    setAmount('');
    setSubCategory('');
    setDescription('');
    setRecipient('');
    setReceiptNo('');
    setProofUrl('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Form Section */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <ArrowUpCircle className="text-red-700" size={24} />
          <div>
            <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">Input Pengeluaran Sekolah</h3>
            <p className="text-xs text-slate-400 font-medium">Formulir pencatatan kas keluar operasional dan gaji guru</p>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200/60 text-emerald-900 rounded-2xl flex items-center gap-2.5 text-xs font-bold animate-fade-in shadow-sm">
            <CheckCircle2 size={16} className="text-emerald-600" />
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Kategori Pengeluaran</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 shadow-sm font-medium transition-colors"
              >
                <option value="OPERASIONAL_SEKOLAH">Operasional Sekolah (Listrik, Internet, ATK, Air)</option>
                <option value="GAJI_GURU_HONOR">Gaji Guru & Honor Staff</option>
                <option value="SARANA_PRASARANA">Sarana Prasarana (Renovasi, Peralatan, Perawatan)</option>
                <option value="KEGIATAN_SEKOLAH">Kegiatan Siswa (PHBI, Market Day, Outing)</option>
                <option value="LAIN_LAIN">Pengeluaran Lain-Lain</option>
              </select>
            </div>

            {/* Subcategory */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Sub Kategori / Nama Pengeluaran</label>
              <input
                type="text"
                required
                placeholder="Contoh: Tagihan Listrik PLN Juli"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 shadow-sm font-medium transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nominal */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Nominal Pengeluaran (Rupiah)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-extrabold text-xs font-mono">Rp</span>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-colors shadow-sm"
                />
              </div>
            </div>

            {/* Recipient */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Penerima Uang</label>
              <input
                type="text"
                required
                placeholder="Contoh: Ustadzah Siti Maryam / PLN / Toko ATK"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 shadow-sm font-medium transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Receipt No */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">No. Nota / Kwitansi Bukti</label>
              <input
                type="text"
                placeholder="Contoh: NOT-1407-2"
                value={receiptNo}
                onChange={(e) => setReceiptNo(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 shadow-sm font-medium transition-colors"
              />
            </div>

            {/* Simulated Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Nota Fisik / Lampiran Nota</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleProofSimulate}
                  className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl border border-slate-200/80 flex items-center gap-1.5 transition-colors cursor-pointer animate-fade-in"
                >
                  <Upload size={14} />
                  {isUploading ? 'Mengunggah...' : 'Unggah Nota'}
                </button>
                {proofUrl && (
                  <span className="text-[10px] text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100/60 font-extrabold shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Nota Terlampir
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Uraian / Deskripsi Lengkap</label>
            <textarea
              rows={3}
              required
              placeholder="Uraikan peruntukan pengeluaran ini secara detil..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 shadow-sm font-medium transition-colors"
            ></textarea>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-red-700 hover:bg-red-800 text-white font-black text-xs rounded-2xl shadow-md shadow-red-950/10 hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowUpCircle size={14} />
              Simpan Pengeluaran
            </button>
          </div>
        </form>
      </div>

      {/* Expense Budgets Information */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 p-6 rounded-3xl text-white shadow-lg shadow-slate-950/10 relative overflow-hidden border border-slate-800 hover:scale-[1.01] hover:shadow-xl transition-all">
          <div className="absolute right-0 bottom-0 w-24 h-24 bg-slate-700/20 rounded-full translate-x-4 translate-y-4"></div>
          <h4 className="font-extrabold text-sm tracking-wide mb-1.5 font-mono uppercase text-amber-400">Kebijakan Anggaran</h4>
          <p className="text-[11px] text-slate-300 leading-relaxed mb-4 font-medium">
            Setiap pencatatan pengeluaran wajib menyertakan nomor nota fisik (No Bukti) dan nama penerima untuk keperluan audit internal Yayasan.
          </p>

          <div className="space-y-3 pt-3 border-t border-slate-800 text-[11px] font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Gaji Guru Mengajar:</span>
              <span className="font-extrabold text-amber-300">Sesuai SK Yayasan</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Batas Pengeluaran ATK:</span>
              <span className="font-extrabold text-amber-300">Max Rp 1.000.000/bln</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Persetujuan Renovasi:</span>
              <span className="font-extrabold text-amber-300">Wajib Persetujuan Kepala</span>
            </div>
          </div>
        </div>

        {/* Suggestion alert */}
        <div className="bg-amber-50/50 border border-amber-200/60 rounded-3xl p-5 flex gap-3 text-amber-950 shadow-sm hover:shadow-md transition-all">
          <div className="bg-amber-100/80 border border-amber-200/60 p-2 h-max rounded-xl text-amber-800">
            <AlertCircle size={16} />
          </div>
          <div>
            <h5 className="font-extrabold text-xs mb-1 uppercase tracking-wider font-mono">Informasi Buku Besar</h5>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              Pengeluaran yang Anda catat akan secara otomatis memotong saldo akun kas asal (Tunai / Rekening BSI / Bank Mandiri) yang berkorelasi dan tercatat dalam buku kas harian.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
