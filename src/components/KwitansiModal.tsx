import React from 'react';
import { Printer, X, CheckCircle, FileText } from 'lucide-react';
import { IncomeTransaction } from '../types';

interface KwitansiModalProps {
  transaction: IncomeTransaction | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function KwitansiModal({ transaction, isOpen, onClose }: KwitansiModalProps) {
  if (!isOpen || !transaction) return null;

  // Format IDR helper
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Terbilang (Spelled-out words in Indonesian) helper
  const terbilang = (nilai: number): string => {
    const bilangan = [
      '', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 
      'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'
    ];
    let temp = '';
    if (nilai < 12) {
      temp = ' ' + bilangan[nilai];
    } else if (nilai < 20) {
      temp = terbilang(nilai - 10) + ' Belas';
    } else if (nilai < 100) {
      temp = terbilang(Math.floor(nilai / 10)) + ' Puluh' + terbilang(nilai % 10);
    } else if (nilai < 200) {
      temp = ' Seratus' + terbilang(nilai - 100);
    } else if (nilai < 1000) {
      temp = terbilang(Math.floor(nilai / 100)) + ' Ratus' + terbilang(nilai % 100);
    } else if (nilai < 2000) {
      temp = ' Seribu' + terbilang(nilai - 1000);
    } else if (nilai < 1000000) {
      temp = terbilang(Math.floor(nilai / 1000)) + ' Ribu' + terbilang(nilai % 1000);
    } else if (nilai < 100000000) {
      temp = terbilang(Math.floor(nilai / 1000000)) + ' Juta' + terbilang(nilai % 1000000);
    }
    return temp.trim() + ' Rupiah';
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto print:bg-white print:p-0">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col my-8 print:shadow-none print:my-0 print:rounded-none">
        {/* Header - Screen only */}
        <div className="bg-emerald-800 text-white p-4 flex justify-between items-center print:hidden">
          <div className="flex items-center gap-2">
            <Printer size={20} className="text-amber-400" />
            <span className="font-semibold text-lg font-sans">Kwitansi Pembayaran Digital</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-emerald-700 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Kwitansi Body - Printable */}
        <div id="print-area" className="p-8 bg-white text-slate-800 flex-1 relative print:p-4">
          
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none">
            <svg width="240" height="240" viewBox="0 0 100 100" className="text-emerald-800 opacity-[0.03]">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M50,15 L62,40 L90,45 L68,63 L75,90 L50,75 L25,90 L32,63 L10,45 L38,40 Z" fill="currentColor" />
            </svg>
          </div>

          {/* School Header Identity */}
          <div className="border-b-4 border-double border-emerald-800 pb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Custom SVG Logo RA Darusyifa */}
              <div className="w-16 h-16 rounded-full bg-emerald-800 flex items-center justify-center text-white p-1 shadow border border-amber-400 print:w-14 print:h-14">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#fbbf24" strokeWidth="3" />
                  {/* Mosque dome silhouette */}
                  <path d="M50 20 C42 20 35 28 35 38 C35 50 50 65 50 65 C50 65 65 50 65 38 C65 28 58 20 50 20 Z" fill="#fbbf24" />
                  <path d="M40 68 L60 68 L60 80 L40 80 Z" fill="#ffffff" />
                  <text x="50" y="52" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#065f46">RA</text>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-emerald-800 tracking-tight font-sans print:text-lg">RA DARUSYIFA ARJAWINANGUN</h1>
                <p className="text-xs text-slate-500 max-w-sm font-sans print:text-[10px]">
                  Sistem Informasi Manajemen Keuangan • Akreditasi A<br />
                  Alamat: Jl. Ki Hajar Dewantara, Arjawinangun, Kabupaten Cirebon, Jawa Barat
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold rounded-full mb-1 print:hidden">
                LUNAS
              </span>
              <p className="text-xs text-slate-400 font-mono">No. Kwitansi</p>
              <p className="font-bold font-mono text-sm text-emerald-900 print:text-xs">
                {transaction.receiptNumber || `KW-${transaction.id.replace('TRX-M-', '')}`}
              </p>
            </div>
          </div>

          {/* Receipt Title */}
          <div className="text-center my-6">
            <h2 className="text-xl font-serif tracking-widest text-emerald-950 underline font-bold print:text-base print:my-3">KWITANSI PEMBAYARAN</h2>
          </div>

          {/* Kwitansi Details Grid */}
          <div className="grid grid-cols-1 gap-4 text-sm border-b border-dashed border-slate-200 pb-6 print:text-xs print:pb-3">
            <div className="flex border-b border-slate-100 py-1.5">
              <span className="w-40 font-semibold text-slate-500">Telah Terima Dari :</span>
              <span className="flex-1 font-medium">{transaction.parentName || 'Orang Tua Siswa'}</span>
            </div>
            {transaction.studentName && (
              <div className="flex border-b border-slate-100 py-1.5">
                <span className="w-40 font-semibold text-slate-500">Nama Siswa / NIS :</span>
                <span className="flex-1 font-bold text-emerald-900">
                  {transaction.studentName} {transaction.studentId ? `(${transaction.studentId})` : ''}
                </span>
              </div>
            )}
            {transaction.studentClass && (
              <div className="flex border-b border-slate-100 py-1.5">
                <span className="w-40 font-semibold text-slate-500">Kelas :</span>
                <span className="flex-1">{transaction.studentClass}</span>
              </div>
            )}
            <div className="flex border-b border-slate-100 py-1.5">
              <span className="w-40 font-semibold text-slate-500">Kategori Keuangan :</span>
              <span className="flex-1 font-semibold text-slate-700">
                {transaction.category.replace('_', ' ')} {transaction.subCategory ? `— ${transaction.subCategory}` : ''}
              </span>
            </div>
            <div className="flex border-b border-slate-100 py-1.5">
              <span className="w-40 font-semibold text-slate-500">Untuk Pembayaran :</span>
              <span className="flex-1 italic text-slate-600">
                {transaction.note || `Pembayaran ${transaction.category.toLowerCase().replace('_', ' ')} RA Darusyifa Arjawinangun.`}
              </span>
            </div>
            <div className="flex border-b border-slate-100 py-1.5">
              <span className="w-40 font-semibold text-slate-500">Terbilang :</span>
              <span className="flex-1 font-semibold text-emerald-800 italic bg-slate-50 p-2 rounded border border-slate-100">
                # {terbilang(transaction.amount)} #
              </span>
            </div>
          </div>

          {/* Amount and Signatures Row */}
          <div className="mt-6 flex justify-between items-end print:mt-4">
            {/* Amount Box */}
            <div className="bg-emerald-800 text-white px-6 py-3 rounded-xl border-2 border-amber-400 font-sans shadow-md flex items-center gap-3 print:px-4 print:py-2 print:rounded-lg">
              <span className="text-xs uppercase tracking-wider text-emerald-300 font-semibold">Jumlah</span>
              <span className="text-xl font-extrabold print:text-base">{formatIDR(transaction.amount)}</span>
            </div>

            {/* QR Code Security Badge */}
            <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-2 bg-slate-50 print:hidden">
              <div className="w-12 h-12 bg-white p-1 border border-slate-300 flex items-center justify-center">
                {/* Custom inline SVG representing QR Code with School Initial */}
                <svg viewBox="0 0 29 29" className="w-full h-full text-slate-900 fill-current">
                  <path d="M0 0h7v7H0zm1 1v5h5V1zm1 1h3v3H2zm6-2h1v1H8zm1 1h1v1H9zm-1 1h1v1H8zm3-3h7v7h-7zm1 1v5h5V1zm1 1h3v3H22zm-22 13h7v7H0zm1 1v5h5v-5zm1 1h3v3H2zm10-5h1v1h-1zm1 1h1v1h-1zm1-1h1v1h-1zm2 1h1v1h-1zm1-1h1v1h-1zm1 1h1v1h-1zm-6 2h1v1h-1zm2 0h1v1h-1zm3 0h1v1h-1zm-5 1h1v1h-1zm2 0h1v1h-1zm1 0h1v1h-1zm3 0h1v1h-1zm-6 2h1v1h-1zm2 0h1v1h-1zm2 0h1v1h-1zm1 0h1v1h-1z" />
                  <rect x="11" y="11" width="7" height="7" fill="#065f46" rx="1" />
                  <text x="14.5" y="16" fontSize="6" fontWeight="bold" textAnchor="middle" fill="#ffffff">RA</text>
                </svg>
              </div>
              <div className="text-[10px] text-slate-500 leading-tight max-w-[100px]">
                <p className="font-bold text-slate-700">QR Verifikasi</p>
                <p>Scan untuk validasi keaslian kwitansi</p>
              </div>
            </div>

            {/* Signatures */}
            <div className="text-center w-52">
              <p className="text-xs text-slate-500 mb-10 font-sans">
                Arjawinangun, {new Date(transaction.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <div className="relative inline-block">
                {/* Simulated signature stamp for high quality print */}
                <span className="absolute -top-7 -left-6 border-2 border-dashed border-emerald-500/30 text-emerald-600/30 font-bold text-[10px] rounded px-1 rotate-12 select-none print:border-emerald-500/20 print:text-emerald-500/20">
                  RA DARUSYIFA
                </span>
                <p className="font-bold underline text-slate-800 font-sans">{transaction.staffName}</p>
                <p className="text-xs text-slate-400 font-sans">Bendahara Sekolah</p>
              </div>
            </div>
          </div>

          {/* Footer Warning - Printable */}
          <div className="mt-8 pt-4 border-t border-slate-100 text-center text-[10px] text-slate-400 font-sans">
            Kwitansi ini sah, dikeluarkan oleh RA Darusyifa Arjawinangun secara otomatis melalui SIMKEU.
          </div>
        </div>

        {/* Footer actions - Screen only */}
        <div className="bg-slate-100 p-4 flex justify-between gap-3 border-t border-slate-200 print:hidden rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors"
          >
            Tutup
          </button>
          
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-emerald-800 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:bg-emerald-900 transition-all shadow hover:shadow-md"
            >
              <Printer size={16} />
              Cetak / Simpan PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
