import React, { useState } from 'react';
import { 
  ArrowDownCircle, 
  User, 
  Calendar, 
  DollarSign, 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { 
  Student, 
  Parent, 
  SchoolClass, 
  IncomeTransaction, 
  IncomeCategory, 
  PaymentMethod,
  PaymentStatus 
} from '../types';

interface PemasukanProps {
  students: Student[];
  parents: Parent[];
  classes: SchoolClass[];
  onAddIncome: (transaction: Omit<IncomeTransaction, 'id' | 'time'>) => void;
  onViewReceipt: (transaction: IncomeTransaction) => void;
}

export default function Pemasukan({
  students,
  parents,
  classes,
  onAddIncome,
  onViewReceipt
}: PemasukanProps) {
  // Form state
  const [isStudentRelated, setIsStudentRelated] = useState(true);
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [category, setCategory] = useState<IncomeCategory>('SPP');
  const [subCategory, setSubCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TUNAI');
  const [bankName, setBankName] = useState('BSI');
  const [status, setStatus] = useState<PaymentStatus>('LUNAS');
  const [note, setNote] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Selected student details
  const activeStudent = students.find(s => s.id === selectedStudentId);
  const activeParent = parents.find(p => p?.id === activeStudent?.parentId);
  const activeClass = classes.find(c => c.id === activeStudent?.classId);

  // Auto-fill default prices on category change
  React.useEffect(() => {
    if (category === 'SPP' && activeStudent) {
      setAmount(activeStudent.sppTariff.toString());
      setSubCategory(`SPP Bulan ${new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`);
    } else if (category === 'PPDB') {
      setAmount('250000');
      setSubCategory('Formulir & Biaya Pendaftaran');
    } else if (category === 'DAFTAR_ULANG') {
      setAmount('1500000');
      setSubCategory('Daftar Ulang Semester Gasal');
    } else if (category === 'UANG_BUKU') {
      setAmount('320000');
      setSubCategory('Paket Buku Pelajaran RA');
    } else if (category === 'SERAGAM') {
      setAmount('550000');
      setSubCategory('Paket Seragam 4 Pasang');
    } else if (category === 'ATK') {
      setAmount('100000');
      setSubCategory('ATK Kegiatan Pembelajaran');
    } else {
      setAmount('');
      setSubCategory('');
    }
  }, [category, selectedStudentId, activeStudent]);

  const handleProofSimulate = () => {
    setIsUploading(true);
    setTimeout(() => {
      // Set a random high-quality mock transfer receipt URL
      const mocks = [
        'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=300&q=80'
      ];
      setProofUrl(mocks[Math.floor(Math.random() * mocks.length)]);
      setIsUploading(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    const todayStr = new Date().toISOString().split('T')[0];

    const data: Omit<IncomeTransaction, 'id' | 'time'> = {
      date: todayStr,
      category,
      subCategory: subCategory || undefined,
      amount: Number(amount),
      paymentMethod,
      bankName: paymentMethod !== 'TUNAI' ? bankName : undefined,
      status,
      staffName: 'Guntur Saputra, S.E.', // Active staff session
      note: note || undefined,
      proofUrl: proofUrl || undefined,
      receiptNumber: `KW-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`
    };

    if (isStudentRelated && activeStudent) {
      data.studentId = activeStudent.id;
      data.studentName = activeStudent.name;
      data.studentClass = activeClass?.name;
      data.parentName = activeParent?.name;
    }

    onAddIncome(data);

    // Show dynamic success toast
    setSuccessMsg('Transaksi pemasukan berhasil disimpan!');
    setTimeout(() => {
      setSuccessMsg('');
    }, 3000);

    // Reset inputs
    setAmount('');
    setNote('');
    setProofUrl('');
    setSubCategory('');
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Form Section */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <ArrowDownCircle className="text-emerald-800" size={24} />
          <div>
            <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">Input Pemasukan Sekolah</h3>
            <p className="text-xs text-slate-400 font-medium">Formulir pencatatan kas masuk terintegrasi real-time</p>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200/60 text-emerald-900 rounded-2xl flex items-center gap-2.5 text-xs font-bold animate-fade-in shadow-sm">
            <CheckCircle2 size={16} className="text-emerald-600" />
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Relation Toggle */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider font-mono">Tipe Pemasukan</label>
            <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-2xl max-w-xs border border-slate-200/50">
              <button
                type="button"
                onClick={() => setIsStudentRelated(true)}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-xl cursor-pointer transition-all ${
                  isStudentRelated ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/40' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Terkait Siswa
              </button>
              <button
                type="button"
                onClick={() => setIsStudentRelated(false)}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-xl cursor-pointer transition-all ${
                  !isStudentRelated ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/40' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Pemasukan Umum
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Student Field */}
            {isStudentRelated && (
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Cari / Pilih Siswa</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                  ))}
                </select>
              </div>
            )}

            {/* Financial Category */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Kategori Keuangan</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as IncomeCategory)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
              >
                {isStudentRelated ? (
                  <>
                    <option value="SPP">SPP Bulanan</option>
                    <option value="PPDB">PPDB (Pendaftaran)</option>
                    <option value="DAFTAR_ULANG">Daftar Ulang</option>
                    <option value="UANG_BUKU">Uang Buku Paket</option>
                    <option value="SERAGAM">Seragam Sekolah</option>
                    <option value="ATK">Uang ATK</option>
                    <option value="KEGIATAN">Kegiatan Sekolah / Outing</option>
                    <option value="TABUNGAN_MASUK">Setor Tabungan Siswa</option>
                  </>
                ) : (
                  <>
                    <option value="DONASI_INFAK">Donasi / Infak Masjid</option>
                    <option value="LAIN_LAIN">Penerimaan Lain-Lain</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Student Profile Preview */}
          {isStudentRelated && activeStudent && (
            <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100/60 flex justify-between items-center text-[11px] text-slate-600 animate-fade-in shadow-sm">
              <div>
                <p><strong>Siswa:</strong> <span className="font-extrabold text-slate-800">{activeStudent.name}</span></p>
                <p className="text-slate-500 mt-1">Kelas: {activeClass?.name || '—'} | Wali: {activeParent?.name || '—'}</p>
              </div>
              <div className="text-right">
                <p>Tarif Standar: <strong className="text-emerald-900 font-black">{formatIDR(activeStudent.sppTariff)}</strong></p>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">Tunggakan SPP: {activeStudent.outstandingSpp.length} Bulan</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Subcategory */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Sub Kategori / Uraian</label>
              <input
                type="text"
                required
                placeholder="Contoh: Pembayaran Buku TK-A"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
              />
            </div>

            {/* Nominal */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Nominal (Rupiah)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-extrabold text-xs font-mono">Rp</span>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors shadow-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Payment Method */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Metode Pembayaran</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
              >
                <option value="TUNAI">Kas Tunai (Cash)</option>
                <option value="TRANSFER">Transfer Bank</option>
                <option value="QRIS">QRIS RA Darusyifa</option>
              </select>
            </div>

            {/* Bank Select */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Bank Tujuan (Jika Non-Tunai)</label>
              <select
                disabled={paymentMethod === 'TUNAI'}
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full bg-slate-50 disabled:bg-slate-100/50 disabled:text-slate-400 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
              >
                <option value="BSI">Bank BSI (Syariah)</option>
                <option value="BCA">Bank BCA</option>
                <option value="MANDIRI">Bank Mandiri</option>
              </select>
            </div>

            {/* Payment Status */}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Status Pembayaran</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PaymentStatus)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
              >
                <option value="LUNAS">Lunas (Selesai)</option>
                <option value="BELUM_LUNAS">Belum Lunas (Piutang)</option>
              </select>
            </div>
          </div>

          {/* Description Note */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Catatan Transaksi</label>
            <textarea
              rows={2}
              placeholder="Tambahkan catatan jika diperlukan..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm font-medium transition-colors"
            ></textarea>
          </div>

          {/* Proof Upload Simulator */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider font-mono">Bukti Transfer / Nota Pembayaran</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleProofSimulate}
                className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl border border-slate-200/80 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Upload size={14} />
                {isUploading ? 'Mengunggah...' : 'Simulasi Bukti Transfer'}
              </button>
              {proofUrl ? (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-extrabold bg-emerald-50 p-2 px-3.5 rounded-2xl border border-emerald-100/60 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Bukti Berhasil Diupload
                </div>
              ) : (
                <span className="text-[10px] text-slate-400 font-medium">Format: JPG, PNG (Simulated)</span>
              )}
            </div>
            {proofUrl && (
              <div className="mt-3.5 relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
                <img src={proofUrl} alt="Bukti transfer" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs rounded-2xl shadow-md shadow-emerald-950/10 hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 size={14} />
              Simpan & Cetak Kwitansi
            </button>
          </div>
        </form>
      </div>

      {/* Guide Card / Outstanding SPP Info */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-6 rounded-3xl text-white shadow-lg shadow-emerald-950/10 relative overflow-hidden border border-emerald-800/20 hover:scale-[1.01] hover:shadow-xl transition-all">
          <div className="absolute right-0 bottom-0 w-24 h-24 bg-emerald-700/20 rounded-full translate-x-4 translate-y-4"></div>
          <h4 className="font-extrabold text-sm tracking-wide mb-1.5 font-mono uppercase text-amber-400">Panduan Bendahara</h4>
          <p className="text-[11px] text-emerald-200 leading-relaxed mb-4 font-medium">
            Setiap transaksi PPDB, SPP, Uang Buku, Seragam, dan Tabungan secara otomatis tersinkronisasi dengan Portal Wali Murid, meminimalisir input ganda.
          </p>

          <div className="space-y-3 pt-3 border-t border-emerald-700/50 text-[11px] font-mono">
            <div className="flex justify-between">
              <span className="text-emerald-300">Biaya Formulir PPDB:</span>
              <span className="font-extrabold text-amber-300">Rp 250.000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-300">Daftar Ulang TK:</span>
              <span className="font-extrabold text-amber-300">Rp 1.500.000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-300">Tarif SPP Standar:</span>
              <span className="font-extrabold text-amber-300">Rp 150.000 / Bulan</span>
            </div>
          </div>
        </div>

        {/* Highlight Outstanding SPP alert box */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-2 text-amber-900 mb-4 font-bold text-xs pb-2 border-b border-slate-100 font-mono uppercase tracking-wide">
            <AlertCircle size={16} className="text-amber-600" />
            <span>Tunggakan SPP Terbesar</span>
          </div>

          <div className="space-y-2.5 max-h-[180px] overflow-y-auto">
            {students.filter(s => s.outstandingSpp.length >= 2).map(student => (
              <div key={student.id} className="p-3 bg-amber-50/30 border border-amber-100/40 rounded-xl flex justify-between items-center text-[10px]">
                <div>
                  <p className="font-extrabold text-slate-800">{student.name}</p>
                  <p className="text-slate-400 font-mono mt-0.5">NIS: {student.id}</p>
                </div>
                <div className="text-right">
                  <span className="bg-amber-100/80 border border-amber-200/60 text-amber-900 font-extrabold px-2 py-0.5 rounded-full font-mono">
                    {student.outstandingSpp.length} Bulan
                  </span>
                  <p className="font-black text-amber-800 mt-1">
                    {formatIDR(student.outstandingSpp.length * student.sppTariff)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
