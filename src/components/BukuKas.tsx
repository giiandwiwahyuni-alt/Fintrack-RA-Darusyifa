import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Printer, 
  Search, 
  SlidersHorizontal, 
  ArrowDownLeft, 
  ArrowUpRight, 
  TrendingUp, 
  CheckCircle,
  Eye,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  Save,
  Trash
} from 'lucide-react';
import { IncomeTransaction, ExpenseTransaction } from '../types';

interface BukuKasProps {
  incomes: IncomeTransaction[];
  expenses: ExpenseTransaction[];
  onViewReceipt: (transaction: IncomeTransaction) => void;
  onDeleteIncome?: (id: string) => void;
  onDeleteExpense?: (id: string) => void;
  onUpdateIncome?: (id: string, updated: IncomeTransaction) => void;
  onUpdateExpense?: (id: string, updated: ExpenseTransaction) => void;
}

export default function BukuKas({ 
  incomes, 
  expenses, 
  onViewReceipt,
  onDeleteIncome,
  onDeleteExpense,
  onUpdateIncome,
  onUpdateExpense
}: BukuKasProps) {
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMonth, setFilterMonth] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterMethod, setFilterMethod] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewProofUrl, setViewProofUrl] = useState<string | null>(null);

  // Edit State
  const [editingTransaction, setEditingTransaction] = useState<any | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editSubCategory, setEditSubCategory] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editNoteOrDesc, setEditNoteOrDesc] = useState('');
  const [editPaymentMethod, setEditPaymentMethod] = useState<'TUNAI' | 'TRANSFER' | 'QRIS'>('TUNAI');
  const [editBankName, setEditBankName] = useState('');
  const [editRecipient, setEditRecipient] = useState('');
  const [editReceiptNo, setEditReceiptNo] = useState('');

  // Delete Confirmation State
  const [deletingId, setDeletingId] = useState<{ id: string; type: 'MASUK' | 'KELUAR'; amount: number; label: string } | null>(null);

  // Combine and sort transactions by date and time descending
  const allTransactions = [
    ...incomes.map(inc => ({
      ...inc,
      type: 'MASUK' as const,
      categoryLabel: inc.category.replace(/_/g, ' '),
      description: inc.note || '',
      note: inc.note || ''
    })),
    ...expenses.map(exp => ({
      ...exp,
      type: 'KELUAR' as const,
      categoryLabel: exp.category.replace(/_/g, ' '),
      paymentMethod: 'TRANSFER' as const, // Default for expenses
      studentName: undefined,
      studentClass: undefined,
      bankName: undefined,
      note: exp.description || '',
      description: exp.description || ''
    }))
  ].sort((a, b) => {
    const dateTimeA = `${a.date}T${a.time}`;
    const dateTimeB = `${b.date}T${b.time}`;
    return dateTimeB.localeCompare(dateTimeA); // latest first
  });

  // Apply filters
  const filteredTransactions = allTransactions.filter(trx => {
    // Search Term match
    const matchesSearch = 
      (trx.studentName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      trx.subCategory?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trx.id.includes(searchTerm) ||
      (trx.description?.toLowerCase() || '').includes(searchTerm.toLowerCase());

    // Month match
    const matchesMonth = filterMonth ? trx.date.startsWith(filterMonth) : true;

    // Category match
    const matchesCategory = filterCategory ? trx.category === filterCategory : true;

    // Payment Method match
    const matchesMethod = filterMethod ? trx.paymentMethod === filterMethod : true;

    return matchesSearch && matchesMonth && matchesCategory && matchesMethod;
  });

  // Calculate Running Balances or Total Debits & Credits
  const totals = filteredTransactions.reduce((acc, curr) => {
    if (curr.type === 'MASUK') {
      acc.masuk += curr.amount;
    } else {
      acc.keluar += curr.amount;
    }
    return acc;
  }, { masuk: 0, keluar: 0 });

  const balance = totals.masuk - totals.keluar;

  // Export to CSV simulation
  const handleExportCSV = () => {
    const headers = ['ID Transaksi', 'Tanggal', 'Jam', 'Tipe', 'Siswa', 'Kelas', 'Kategori', 'Sub Kategori', 'Nominal', 'Metode', 'Petugas', 'Catatan'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(t => [
        t.id,
        t.date,
        t.time,
        t.type,
        t.studentName || '—',
        t.studentClass || '—',
        t.category,
        t.subCategory || '—',
        t.amount,
        t.paymentMethod,
        t.staffName,
        (t.note || t.description || '').replace(/,/g, ';')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Buku_Kas_RA_Darusyifa_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEditClick = (t: any) => {
    setEditingTransaction(t);
    setEditDate(t.date);
    setEditSubCategory(t.subCategory || t.categoryLabel || '');
    setEditAmount(t.amount.toString());
    setEditNoteOrDesc(t.type === 'MASUK' ? (t.note || '') : (t.description || ''));
    if (t.type === 'MASUK') {
      setEditPaymentMethod(t.paymentMethod || 'TUNAI');
      setEditBankName(t.bankName || 'BSI');
    } else {
      setEditRecipient(t.recipient || '');
      setEditReceiptNo(t.receiptNo || '');
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTransaction) return;

    const amt = Number(editAmount);
    if (isNaN(amt) || amt <= 0) {
      alert('Nominal harus berupa angka positif!');
      return;
    }

    if (editingTransaction.type === 'MASUK') {
      if (onUpdateIncome) {
        onUpdateIncome(editingTransaction.id, {
          ...editingTransaction,
          date: editDate,
          subCategory: editSubCategory,
          amount: amt,
          paymentMethod: editPaymentMethod,
          bankName: editPaymentMethod !== 'TUNAI' ? editBankName : undefined,
          note: editNoteOrDesc || undefined
        });
      }
    } else {
      if (onUpdateExpense) {
        onUpdateExpense(editingTransaction.id, {
          ...editingTransaction,
          date: editDate,
          subCategory: editSubCategory,
          amount: amt,
          recipient: editRecipient,
          receiptNo: editReceiptNo || editingTransaction.receiptNo,
          description: editNoteOrDesc
        });
      }
    }

    setEditingTransaction(null);
  };

  const handleDeleteClick = (t: any) => {
    setDeletingId({
      id: t.id,
      type: t.type,
      amount: t.amount,
      label: t.subCategory || t.categoryLabel
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingId) return;

    if (deletingId.type === 'MASUK') {
      if (onDeleteIncome) {
        onDeleteIncome(deletingId.id);
      }
    } else {
      if (onDeleteExpense) {
        onDeleteExpense(deletingId.id);
      }
    }

    setDeletingId(null);
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6 print:bg-white print:p-0">
      {/* Overview Cards - Screen only */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-emerald-800 text-xs font-semibold">Total Debit (Masuk)</span>
            <p className="text-2xl font-extrabold text-emerald-950 mt-1">{formatIDR(totals.masuk)}</p>
          </div>
          <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl">
            <ArrowDownLeft size={24} />
          </div>
        </div>

        <div className="bg-red-50 border border-red-100 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-red-700 text-xs font-semibold">Total Kredit (Keluar)</span>
            <p className="text-2xl font-extrabold text-red-950 mt-1">{formatIDR(totals.keluar)}</p>
          </div>
          <div className="bg-red-100 text-red-700 p-3 rounded-xl">
            <ArrowUpRight size={24} />
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-blue-700 text-xs font-semibold">Saldo Kas Terfilter</span>
            <p className="text-2xl font-extrabold text-blue-950 mt-1">{formatIDR(balance)}</p>
          </div>
          <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
            <TrendingUp size={24} />
          </div>
        </div>
      </div>

      {/* Control Actions & Filter Bar */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex flex-col gap-4 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1">
            <div className="relative flex-1 max-w-sm">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Cari nama siswa, deskripsi, id..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-slate-50/50"
              />
            </div>
            
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs transition-all ${
                isFilterOpen || filterMonth || filterCategory || filterMethod
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <FileSpreadsheet size={14} className="text-emerald-800" />
              Ekspor ke Excel
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow hover:shadow-md transition-all cursor-pointer"
            >
              <Printer size={14} />
              Cetak PDF
            </button>
          </div>
        </div>

        {/* Collapsible Filters */}
        {isFilterOpen && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-50 animate-fade-in">
            {/* Filter Month */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Filter Bulan</label>
              <input
                type="month"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none"
              />
            </div>

            {/* Filter Method */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Metode Pembayaran</label>
              <select
                value={filterMethod}
                onChange={(e) => setFilterMethod(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none"
              >
                <option value="">Semua Metode</option>
                <option value="TUNAI">Kas Tunai</option>
                <option value="TRANSFER">Transfer Bank</option>
                <option value="QRIS">QRIS RA Darusyifa</option>
              </select>
            </div>

            {/* Reset Filter Button */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  setFilterMonth('');
                  setFilterCategory('');
                  setFilterMethod('');
                  setSearchTerm('');
                }}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-lg transition-colors text-center cursor-pointer"
              >
                Atur Ulang Semua
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden print:shadow-none print:border-none">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center print:bg-white print:border-b-2 print:border-slate-800 print:px-0">
          <div className="print:text-center print:w-full">
            <h4 className="font-bold text-slate-800 text-sm print:text-lg">Buku Kas Jurnal Umum Terintegrasi</h4>
            <p className="text-xs text-slate-400 font-mono mt-0.5 print:text-[10px]">RA Darusyifa Arjawinangun • Tahun Pelajaran 2025/2026</p>
          </div>
          <span className="text-xs text-slate-500 font-mono print:hidden">Menampilkan {filteredTransactions.length} baris</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 font-bold text-[11px] uppercase tracking-wider border-b border-slate-100 print:border-b print:border-slate-800 print:bg-white">
                <th className="p-4 print:p-2">ID Transaksi</th>
                <th className="p-4 print:p-2">Tanggal</th>
                <th className="p-4 print:p-2">Uraian / Kategori</th>
                <th className="p-4 print:p-2">Siswa / Kelas</th>
                <th className="p-4 print:p-2 text-right">Debit (Masuk)</th>
                <th className="p-4 print:p-2 text-right">Kredit (Keluar)</th>
                <th className="p-4 print:p-2 text-center print:hidden">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700 print:text-[10px] print:divide-slate-200">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">Tidak ada riwayat transaksi ditemukan.</td>
                </tr>
              ) : (
                filteredTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/20 transition-colors">
                    <td className="p-4 print:p-2 font-mono font-bold text-slate-500">{t.id}</td>
                    <td className="p-4 print:p-2">
                      <div className="font-semibold text-slate-800">{t.date}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{t.time}</div>
                    </td>
                    <td className="p-4 print:p-2">
                      <div className="font-bold text-slate-900">{t.subCategory || t.categoryLabel}</div>
                      <div className="text-[10px] text-slate-500 max-w-xs">{t.note || t.description || '—'}</div>
                      <div className="text-[10px] text-emerald-800 font-mono mt-0.5">
                        {t.paymentMethod} {t.bankName ? `(${t.bankName})` : ''} • Oleh: {t.staffName}
                      </div>
                    </td>
                    <td className="p-4 print:p-2">
                      {t.studentName ? (
                        <>
                          <div className="font-bold text-slate-800">{t.studentName}</div>
                          <div className="text-[10px] text-slate-500">{t.studentClass}</div>
                        </>
                      ) : (
                        <span className="text-slate-400 italic text-[10px]">Umum (Bukan Siswa)</span>
                      )}
                    </td>
                    <td className="p-4 print:p-2 text-right font-extrabold text-emerald-700">
                      {t.type === 'MASUK' ? formatIDR(t.amount) : '—'}
                    </td>
                    <td className="p-4 print:p-2 text-right font-extrabold text-red-600">
                      {t.type === 'KELUAR' ? formatIDR(t.amount) : '—'}
                    </td>
                    <td className="p-4 print:p-2 text-center print:hidden">
                      <div className="flex justify-center items-center gap-1.5">
                        {/* 1. View Detail Button */}
                        {t.type === 'MASUK' ? (
                          <button
                            onClick={() => onViewReceipt(t as IncomeTransaction)}
                            className="bg-emerald-50 text-emerald-800 border border-emerald-100 hover:bg-emerald-100 p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                            title="Cetak Kwitansi"
                          >
                            <Eye size={12} />
                          </button>
                        ) : t.proofUrl ? (
                          <button
                            onClick={() => setViewProofUrl(t.proofUrl || null)}
                            className="bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 p-1.5 rounded-lg text-xs transition-all flex items-center gap-1 cursor-pointer"
                            title="Lihat Nota"
                          >
                            <Eye size={12} />
                          </button>
                        ) : null}

                        {/* 2. Edit Action */}
                        <button
                          onClick={() => handleEditClick(t)}
                          className="bg-amber-50 text-amber-800 border border-amber-100 hover:bg-amber-100 p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                          title="Edit Transaksi"
                        >
                          <Pencil size={12} />
                        </button>

                        {/* 3. Delete Action */}
                        <button
                          onClick={() => handleDeleteClick(t)}
                          className="bg-red-50 text-red-800 border border-red-100 hover:bg-red-100 p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                          title="Hapus Transaksi"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT MODAL DIALOG */}
      {editingTransaction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative shadow-2xl border border-slate-100 animate-fade-in">
            <button 
              onClick={() => setEditingTransaction(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full p-1.5 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-100">
              <div className={`p-2 rounded-xl ${editingTransaction.type === 'MASUK' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                <Pencil size={18} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-base">Edit Transaksi {editingTransaction.id}</h4>
                <p className="text-xs text-slate-400">Modifikasi data catatan keuangan sekolah</p>
              </div>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              {/* Date */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Tanggal Transaksi</label>
                <input
                  type="date"
                  required
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              {/* SubCategory / Label */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Uraian / Deskripsi Singkat</label>
                <input
                  type="text"
                  required
                  value={editSubCategory}
                  onChange={(e) => setEditSubCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Nominal (Rupiah)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 font-bold text-xs font-mono">Rp</span>
                  <input
                    type="number"
                    required
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {editingTransaction.type === 'MASUK' ? (
                <>
                  {/* Payment Method */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Metode Pembayaran</label>
                    <select
                      value={editPaymentMethod}
                      onChange={(e) => setEditPaymentMethod(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                    >
                      <option value="TUNAI">Kas Tunai</option>
                      <option value="TRANSFER">Transfer Bank</option>
                      <option value="QRIS">QRIS RA Darusyifa</option>
                    </select>
                  </div>

                  {editPaymentMethod !== 'TUNAI' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Nama Bank Tujuan</label>
                      <select
                        value={editBankName}
                        onChange={(e) => setEditBankName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                      >
                        <option value="BSI">Bank Syariah Indonesia (BSI)</option>
                        <option value="BCA">Bank BCA</option>
                        <option value="MANDIRI">Bank Mandiri</option>
                      </select>
                    </div>
                  )}

                  {/* Note */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Catatan</label>
                    <textarea
                      value={editNoteOrDesc}
                      onChange={(e) => setEditNoteOrDesc(e.target.value)}
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                      placeholder="Catatan tambahan..."
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Recipient */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Penerima Dana</label>
                    <input
                      type="text"
                      required
                      value={editRecipient}
                      onChange={(e) => setEditRecipient(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Receipt No */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Nomor Nota / Kwitansi</label>
                    <input
                      type="text"
                      required
                      value={editReceiptNo}
                      onChange={(e) => setEditReceiptNo(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 font-mono uppercase">Keterangan Pengeluaran</label>
                    <textarea
                      value={editNoteOrDesc}
                      onChange={(e) => setEditNoteOrDesc(e.target.value)}
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                      placeholder="Detail pengeluaran..."
                    />
                  </div>
                </>
              )}

              <div className="flex gap-2 pt-3 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setEditingTransaction(null)}
                  className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  <Save size={14} />
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deletingId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 relative shadow-2xl border border-slate-100 text-center animate-fade-in">
            <div className="mx-auto w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle size={28} />
            </div>
            
            <h4 className="font-extrabold text-slate-800 text-base mb-1">Konfirmasi Hapus Transaksi</h4>
            <p className="text-xs text-slate-400 mb-5">Apakah Anda yakin ingin menghapus data transaksi ini secara permanen dari pembukuan?</p>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-left text-xs mb-6 space-y-2 font-mono">
              <div><span className="text-slate-400">ID Transaksi:</span> <span className="font-bold text-slate-700">{deletingId.id}</span></div>
              <div><span className="text-slate-400">Jenis:</span> <span className={`font-bold ${deletingId.type === 'MASUK' ? 'text-emerald-700' : 'text-red-600'}`}>{deletingId.type === 'MASUK' ? 'Kas Masuk (Debit)' : 'Kas Keluar (Kredit)'}</span></div>
              <div><span className="text-slate-400">Uraian:</span> <span className="font-bold text-slate-700">{deletingId.label}</span></div>
              <div><span className="text-slate-400">Nominal:</span> <span className="font-black text-slate-900">{formatIDR(deletingId.amount)}</span></div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
                className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <Trash size={14} />
                Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Nota Viewer Dialog */}
      {viewProofUrl && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 relative shadow-2xl border border-slate-100">
            <button 
              onClick={() => setViewProofUrl(null)}
              className="absolute top-4 right-4 bg-slate-900 text-white rounded-full p-1.5 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
            <h4 className="font-bold text-slate-800 text-sm mb-4">Lampiran Nota Pengeluaran Fisik</h4>
            <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-100">
              <img src={viewProofUrl} alt="Nota" className="w-full h-full object-contain bg-slate-50" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
