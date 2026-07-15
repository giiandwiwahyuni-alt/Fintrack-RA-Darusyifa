import React, { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  Layers, 
  Calendar, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  GraduationCap, 
  CreditCard,
  UserCheck,
  Smartphone,
  Tags
} from 'lucide-react';
import { 
  AcademicYear, 
  SchoolClass, 
  Teacher, 
  Parent, 
  Student, 
  BankAccount 
} from '../types';

interface MasterDataProps {
  years: AcademicYear[];
  classes: SchoolClass[];
  teachers: Teacher[];
  parents: Parent[];
  students: Student[];
  banks: BankAccount[];
  onAddStudent: (student: Omit<Student, 'outstandingSpp'>) => void;
  onAddTeacher: (teacher: Teacher) => void;
  onAddClass: (cls: SchoolClass) => void;
  onAddParent: (parent: Parent) => void;
  onAddYear: (year: AcademicYear) => void;
  incomeCategories: { id: string; name: string }[];
  expenseCategories: { id: string; name: string }[];
  onAddIncomeCategory: (cat: { id: string; name: string }) => void;
  onUpdateIncomeCategory: (id: string, name: string) => void;
  onDeleteIncomeCategory: (id: string) => void;
  onAddExpenseCategory: (cat: { id: string; name: string }) => void;
  onUpdateExpenseCategory: (id: string, name: string) => void;
  onDeleteExpenseCategory: (id: string) => void;
}

export default function MasterData({
  years,
  classes,
  teachers,
  parents,
  students,
  banks,
  onAddStudent,
  onAddTeacher,
  onAddClass,
  onAddParent,
  onAddYear,
  incomeCategories,
  expenseCategories,
  onAddIncomeCategory,
  onUpdateIncomeCategory,
  onDeleteIncomeCategory,
  onAddExpenseCategory,
  onUpdateExpenseCategory,
  onDeleteExpenseCategory
}: MasterDataProps) {
  const [activeSubTab, setActiveSubTab] = useState<'SISWA' | 'GURU' | 'KELAS' | 'TAHUN_AJARAN' | 'KAS_BANK' | 'KATEGORI'>('SISWA');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [isAddingSiswa, setIsAddingSiswa] = useState(false);
  const [newSiswa, setNewSiswa] = useState({
    id: '',
    name: '',
    classId: classes[0]?.id || '',
    parentId: parents[0]?.id || '',
    sppTariff: 150000,
    status: 'AKTIF' as const
  });

  const [isAddingGuru, setIsAddingGuru] = useState(false);
  const [newGuru, setNewGuru] = useState({
    id: '',
    name: '',
    nip: '',
    phone: ''
  });

  const [isAddingKelas, setIsAddingKelas] = useState(false);
  const [newKelas, setNewKelas] = useState({
    id: '',
    name: '',
    teacherId: teachers[0]?.id || ''
  });

  const [isAddingTahun, setIsAddingTahun] = useState(false);
  const [newTahun, setNewTahun] = useState({
    id: '',
    year: '',
    isActive: false
  });

  // Category Editing Inline States
  const [editingIncomeId, setEditingIncomeId] = useState<string | null>(null);
  const [editingIncomeValue, setEditingIncomeValue] = useState<string>('');
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null);
  const [editingExpenseValue, setEditingExpenseValue] = useState<string>('');

  // Submit handers
  const submitSiswa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiswa.id || !newSiswa.name) return;
    onAddStudent({
      ...newSiswa,
      sppTariff: Number(newSiswa.sppTariff)
    });
    setIsAddingSiswa(false);
    setNewSiswa({
      id: '',
      name: '',
      classId: classes[0]?.id || '',
      parentId: parents[0]?.id || '',
      sppTariff: 150000,
      status: 'AKTIF'
    });
  };

  const submitGuru = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuru.name) return;
    onAddTeacher({
      ...newGuru,
      id: newGuru.id || 'GUR-' + Math.floor(Math.random() * 1000)
    });
    setIsAddingGuru(false);
    setNewGuru({ id: '', name: '', nip: '', phone: '' });
  };

  const submitKelas = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKelas.name) return;
    onAddClass({
      ...newKelas,
      id: newKelas.id || 'KLS-' + Math.floor(Math.random() * 100)
    });
    setIsAddingKelas(false);
    setNewKelas({ id: '', name: '', teacherId: teachers[0]?.id || '' });
  };

  const submitTahun = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTahun.year) return;
    onAddYear({
      ...newTahun,
      id: newTahun.id || 'AY-' + Math.floor(Math.random() * 100)
    });
    setIsAddingTahun(false);
    setNewTahun({ id: '', year: '', isActive: false });
  };

  // Filters based on search
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.includes(searchTerm)
  );

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.nip?.includes(searchTerm)
  );

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Tab bar header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-2">
        <div className="flex gap-1.5 p-1.5 bg-slate-100 rounded-2xl max-w-max flex-wrap border border-slate-200/50">
          <button
            onClick={() => { setActiveSubTab('SISWA'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'SISWA' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <GraduationCap size={15} />
            Data Siswa ({students.length})
          </button>
          <button
            onClick={() => { setActiveSubTab('GURU'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'GURU' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users size={15} />
            Data Guru ({teachers.length})
          </button>
          <button
            onClick={() => { setActiveSubTab('KELAS'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'KELAS' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers size={15} />
            Data Kelas ({classes.length})
          </button>
          <button
            onClick={() => { setActiveSubTab('TAHUN_AJARAN'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'TAHUN_AJARAN' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar size={15} />
            Tahun Pelajaran
          </button>
          <button
            onClick={() => { setActiveSubTab('KAS_BANK'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'KAS_BANK' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <CreditCard size={15} />
            Kas & Bank
          </button>
          <button
            onClick={() => { setActiveSubTab('KATEGORI'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl cursor-pointer transition-all ${
              activeSubTab === 'KATEGORI' ? 'bg-white text-emerald-950 shadow-sm border border-slate-200/30 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Tags size={15} />
            Kategori Keuangan ({incomeCategories.length + expenseCategories.length})
          </button>
        </div>

        {/* Action Button & Search */}
        <div className="flex items-center gap-2">
          {activeSubTab !== 'KAS_BANK' && activeSubTab !== 'KATEGORI' && (
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder={`Cari ${activeSubTab.toLowerCase()}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2.5 border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white shadow-sm transition-colors"
              />
            </div>
          )}

          {activeSubTab === 'SISWA' && (
            <button
              onClick={() => setIsAddingSiswa(true)}
              className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <Plus size={14} />
              Siswa Baru
            </button>
          )}
          {activeSubTab === 'GURU' && (
            <button
              onClick={() => setIsAddingGuru(true)}
              className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <Plus size={14} />
              Tambah Guru
            </button>
          )}
          {activeSubTab === 'KELAS' && (
            <button
              onClick={() => setIsAddingKelas(true)}
              className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <Plus size={14} />
              Tambah Kelas
            </button>
          )}
          {activeSubTab === 'TAHUN_AJARAN' && (
            <button
              onClick={() => setIsAddingTahun(true)}
              className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <Plus size={14} />
              Tahun Baru
            </button>
          )}
        </div>
      </div>

      {/* SUBTAB 1: SISWA */}
      {activeSubTab === 'SISWA' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider border-b border-slate-200/80 font-mono">
                  <th className="p-4">NIS</th>
                  <th className="p-4">Nama Siswa</th>
                  <th className="p-4">Kelas</th>
                  <th className="p-4">Wali Murid (Ortu)</th>
                  <th className="p-4 text-right">Tarif SPP</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">Tidak ada data siswa ditemukan.</td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => {
                    const cls = classes.find(c => c.id === s.classId);
                    const ortu = parents.find(p => p.id === s.parentId);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-mono font-bold text-slate-900">{s.id}</td>
                        <td className="p-4 font-extrabold text-slate-800">{s.name}</td>
                        <td className="p-4">
                          <span className="bg-emerald-50 border border-emerald-100/60 text-emerald-900 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold font-mono">
                            {cls ? cls.name : 'Belum Ditentukan'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="font-extrabold text-slate-800">{ortu?.name || '—'}</div>
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">{ortu?.phone || ''}</div>
                        </td>
                        <td className="p-4 text-right font-black text-emerald-900">{formatIDR(s.sppTariff)}</td>
                        <td className="p-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold font-mono ${
                            s.status === 'AKTIF' ? 'bg-emerald-100/80 border border-emerald-200/60 text-emerald-950' : 'bg-slate-100 border border-slate-200 text-slate-500'
                          }`}>
                            {s.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: GURU */}
      {activeSubTab === 'GURU' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider border-b border-slate-200/80 font-mono">
                  <th className="p-4">Nama Guru / Ustadzah</th>
                  <th className="p-4">NIP</th>
                  <th className="p-4">Nomor HP / WhatsApp</th>
                  <th className="p-4">Kelas Diampu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-400 font-medium">Tidak ada data guru ditemukan.</td>
                  </tr>
                ) : (
                  filteredTeachers.map((t) => {
                    const classesDiampu = classes.filter(c => c.teacherId === t.id).map(c => c.name);
                    return (
                      <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-extrabold text-slate-800">{t.name}</td>
                        <td className="p-4 font-mono font-bold text-slate-500">{t.nip || '—'}</td>
                        <td className="p-4 font-mono font-bold">{t.phone}</td>
                        <td className="p-4">
                          {classesDiampu.length > 0 ? (
                            <div className="flex gap-1.5 flex-wrap">
                              {classesDiampu.map((cn, i) => (
                                <span key={i} className="bg-amber-100/80 border border-amber-200/60 text-amber-950 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold font-mono">
                                  {cn}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-slate-400 italic text-[10px] font-medium">Belum mengajar kelas</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 3: KELAS */}
      {activeSubTab === 'KELAS' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider border-b border-slate-200/80 font-mono">
                  <th className="p-4">ID Kelas</th>
                  <th className="p-4">Nama Kelas</th>
                  <th className="p-4">Wali Kelas / Ustadzah</th>
                  <th className="p-4 text-center">Jumlah Siswa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {classes.map((c) => {
                  const teacher = teachers.find(t => t.id === c.teacherId);
                  const countSiswa = students.filter(s => s.classId === c.id).length;
                  return (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-mono font-bold text-slate-500">{c.id}</td>
                      <td className="p-4 font-extrabold text-slate-800">{c.name}</td>
                      <td className="p-4 font-black text-emerald-900">{teacher ? teacher.name : '—'}</td>
                      <td className="p-4 text-center font-black text-slate-900">{countSiswa} Anak</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 4: TAHUN AJARAN */}
      {activeSubTab === 'TAHUN_AJARAN' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider border-b border-slate-200/80 font-mono">
                  <th className="p-4">ID</th>
                  <th className="p-4">Tahun Pelajaran</th>
                  <th className="p-4 text-center">Status Keaktifan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {years.map((y) => (
                  <tr key={y.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-400">{y.id}</td>
                    <td className="p-4 font-extrabold text-slate-800">{y.year}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-3.5 py-1 rounded-full text-[10px] font-extrabold font-mono border ${
                        y.isActive ? 'bg-emerald-100/80 border-emerald-200 text-emerald-950' : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}>
                        {y.isActive ? 'AKTIF (Berjalan)' : 'NON-AKTIF'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 5: KAS BANK */}
      {activeSubTab === 'KAS_BANK' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {banks.map((b) => (
            <div key={b.id} className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full translate-x-8 -translate-y-8 -z-10"></div>
              <div>
                <span className="text-[9px] uppercase tracking-wider bg-emerald-50 border border-emerald-100/60 text-emerald-900 px-3 py-1 rounded-full font-extrabold font-mono shadow-xs">
                  {b.name.includes('Tunai') ? 'KAS TUNAI' : 'REKENING BANK'}
                </span>
                <h4 className="font-extrabold text-slate-800 text-base mt-4 font-mono">{b.name}</h4>
                {b.accountNumber && (
                  <p className="text-slate-400 text-xs font-mono mt-1">No. Rek: {b.accountNumber}</p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Saldo Terkini</p>
                <p className="text-xl font-black text-emerald-950 mt-1">{formatIDR(b.balance)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL FORM: SISWA */}
      {isAddingSiswa && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 overflow-hidden relative animate-fade-in">
            <h3 className="text-base font-extrabold text-slate-800 mb-5 border-b border-slate-100 pb-3 font-mono uppercase tracking-wide">Registrasi Siswa Baru</h3>
            <form onSubmit={submitSiswa} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">NIS (Nomor Induk Siswa)</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 252611"
                    value={newSiswa.id}
                    onChange={(e) => setNewSiswa({...newSiswa, id: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Tarif SPP Bulanan</label>
                  <input
                    type="number"
                    required
                    value={newSiswa.sppTariff}
                    onChange={(e) => setNewSiswa({...newSiswa, sppTariff: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anak"
                  value={newSiswa.name}
                  onChange={(e) => setNewSiswa({...newSiswa, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Kelas RA</label>
                  <select
                    value={newSiswa.classId}
                    onChange={(e) => setNewSiswa({...newSiswa, classId: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                  >
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Nama Orang Tua (Wali)</label>
                  <select
                    value={newSiswa.parentId}
                    onChange={(e) => setNewSiswa({...newSiswa, parentId: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                  >
                    {parents.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex gap-2.5 pt-4 border-t mt-4">
                <button
                  type="button"
                  onClick={() => setIsAddingSiswa(false)}
                  className="flex-1 py-3 text-xs font-extrabold border border-slate-200 bg-white text-slate-500 rounded-2xl hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-black bg-emerald-900 text-white rounded-2xl hover:bg-emerald-800 shadow-sm transition-all cursor-pointer"
                >
                  Simpan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FORM: GURU */}
      {isAddingGuru && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 relative animate-fade-in">
            <h3 className="text-base font-extrabold text-slate-800 mb-5 border-b border-slate-100 pb-3 font-mono uppercase tracking-wide">Tambah Guru / Staff Pengajar</h3>
            <form onSubmit={submitGuru} className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Nama Guru + Gelar</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ustadzah Halimah, S.Pd."
                  value={newGuru.name}
                  onChange={(e) => setNewGuru({...newGuru, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">NIP (Optional)</label>
                <input
                  type="text"
                  placeholder="Nomor Induk Pegawai"
                  value={newGuru.nip}
                  onChange={(e) => setNewGuru({...newGuru, nip: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Nomor HP / WhatsApp</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 0812xxxxxxxx"
                  value={newGuru.phone}
                  onChange={(e) => setNewGuru({...newGuru, phone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div className="flex gap-2.5 pt-4 border-t mt-4">
                <button
                  type="button"
                  onClick={() => setIsAddingGuru(false)}
                  className="flex-1 py-3 text-xs font-extrabold border border-slate-200 bg-white text-slate-500 rounded-2xl hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-black bg-emerald-900 text-white rounded-2xl hover:bg-emerald-800 shadow-sm transition-all cursor-pointer"
                >
                  Simpan Guru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FORM: KELAS */}
      {isAddingKelas && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 relative animate-fade-in">
            <h3 className="text-base font-extrabold text-slate-800 mb-5 border-b border-slate-100 pb-3 font-mono uppercase tracking-wide">Tambah Kelas Baru</h3>
            <form onSubmit={submitKelas} className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">ID / Kode Kelas</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: c5"
                  value={newKelas.id}
                  onChange={(e) => setNewKelas({...newKelas, id: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Nama Kelas</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: B3 - Al-Aziz (TK-B)"
                  value={newKelas.name}
                  onChange={(e) => setNewKelas({...newKelas, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Wali Kelas (Guru)</label>
                <select
                  value={newKelas.teacherId}
                  onChange={(e) => setNewKelas({...newKelas, teacherId: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                >
                  {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              <div className="flex gap-2.5 pt-4 border-t mt-4">
                <button
                  type="button"
                  onClick={() => setIsAddingKelas(false)}
                  className="flex-1 py-3 text-xs font-extrabold border border-slate-200 bg-white text-slate-500 rounded-2xl hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-black bg-emerald-900 text-white rounded-2xl hover:bg-emerald-800 shadow-sm transition-all cursor-pointer"
                >
                  Simpan Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL FORM: TAHUN Pelajaran */}
      {isAddingTahun && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 relative animate-fade-in">
            <h3 className="text-base font-extrabold text-slate-800 mb-5 border-b border-slate-100 pb-3 font-mono uppercase tracking-wide">Tambah Tahun Pelajaran</h3>
            <form onSubmit={submitTahun} className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 mb-1.5 uppercase tracking-wider font-mono">Tahun Pelajaran</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 2026/2027"
                  value={newTahun.year}
                  onChange={(e) => setNewTahun({...newTahun, year: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm transition-colors"
                />
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={newTahun.isActive}
                  onChange={(e) => setNewTahun({...newTahun, isActive: e.target.checked})}
                  className="rounded-md border-slate-300 text-emerald-800 focus:ring-emerald-800 h-4 w-4"
                />
                <label htmlFor="isActive" className="text-xs font-semibold text-slate-600 select-none cursor-pointer">Aktifkan Langsung Tahun Pelajaran Ini</label>
              </div>

              <div className="flex gap-2.5 pt-4 border-t mt-4">
                <button
                  type="button"
                  onClick={() => setIsAddingTahun(false)}
                  className="flex-1 py-3 text-xs font-extrabold border border-slate-200 bg-white text-slate-500 rounded-2xl hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-black bg-emerald-900 text-white rounded-2xl hover:bg-emerald-800 shadow-sm transition-all cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUBTAB 6: KATEGORI KEUANGAN */}
      {activeSubTab === 'KATEGORI' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          
          {/* Card 1: Kategori Pemasukan */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-sm">
                  📥
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Kategori Pemasukan</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Sumber dana sekolah, SPP, donasi, dll</p>
                </div>
              </div>
              <span className="bg-emerald-50 text-emerald-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
                {incomeCategories.length} Kategori
              </span>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const idInput = form.elements.namedItem('catId') as HTMLInputElement;
              const nameInput = form.elements.namedItem('catName') as HTMLInputElement;
              const id = idInput.value.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '_');
              const name = nameInput.value.trim();
              if (id && name) {
                if (incomeCategories.some(c => c.id === id)) {
                  alert('ID Kategori sudah digunakan!');
                  return;
                }
                onAddIncomeCategory({ id, name });
                form.reset();
              }
            }} className="flex flex-col sm:flex-row gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <input
                name="catId"
                type="text"
                required
                placeholder="ID (misal: SPP_MINI)"
                className="w-full sm:w-1/3 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm uppercase font-mono"
              />
              <input
                name="catName"
                type="text"
                required
                placeholder="Nama Kategori (misal: SPP Mini-Class)"
                className="w-full sm:flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-sm"
              />
              <button
                type="submit"
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-black text-xs px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Tambah
              </button>
            </form>

            {/* Categories List */}
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {incomeCategories.map((cat) => {
                const isEditing = editingIncomeId === cat.id;
                return (
                  <div key={cat.id} className="flex items-center justify-between p-3 bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl transition-all shadow-xs">
                    {isEditing ? (
                      <div className="flex items-center gap-2 flex-1 mr-2">
                        <span className="text-[10px] font-bold font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
                          {cat.id}
                        </span>
                        <input
                          type="text"
                          value={editingIncomeValue}
                          onChange={(e) => setEditingIncomeValue(e.target.value)}
                          className="flex-1 bg-slate-50 border border-emerald-600 rounded-xl px-3 py-1 text-xs font-bold focus:outline-none"
                          autoFocus
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl">
                          {cat.id}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{cat.name}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1 shrink-0">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingIncomeValue.trim()) {
                                onUpdateIncomeCategory(cat.id, editingIncomeValue.trim());
                                setEditingIncomeId(null);
                              }
                            }}
                            className="px-2 py-1 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg text-xs font-extrabold cursor-pointer"
                          >
                            Simpan
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingIncomeId(null)}
                            className="px-2 py-1 text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingIncomeId(cat.id);
                              setEditingIncomeValue(cat.name);
                            }}
                            className="p-1.5 text-slate-500 hover:text-emerald-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                            title="Ubah Nama Kategori"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Apakah Anda yakin ingin menghapus kategori pemasukan "${cat.name}" (${cat.id})?`)) {
                                onDeleteIncomeCategory(cat.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                            title="Hapus Kategori"
                          >
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 2: Kategori Pengeluaran */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-sm">
                  💸
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm">Kategori Pengeluaran</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Biaya operasional, gaji, sarana, dll</p>
                </div>
              </div>
              <span className="bg-amber-50 text-amber-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
                {expenseCategories.length} Kategori
              </span>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const idInput = form.elements.namedItem('catId') as HTMLInputElement;
              const nameInput = form.elements.namedItem('catName') as HTMLInputElement;
              const id = idInput.value.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '_');
              const name = nameInput.value.trim();
              if (id && name) {
                if (expenseCategories.some(c => c.id === id)) {
                  alert('ID Kategori sudah digunakan!');
                  return;
                }
                onAddExpenseCategory({ id, name });
                form.reset();
              }
            }} className="flex flex-col sm:flex-row gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <input
                name="catId"
                type="text"
                required
                placeholder="ID (misal: GAJI)"
                className="w-full sm:w-1/3 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 shadow-sm uppercase font-mono"
              />
              <input
                name="catName"
                type="text"
                required
                placeholder="Nama Kategori (misal: Gaji Ekstrakurikuler)"
                className="w-full sm:flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 shadow-sm"
              />
              <button
                type="submit"
                className="bg-amber-900 hover:bg-amber-800 text-white font-black text-xs px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Tambah
              </button>
            </form>

            {/* Categories List */}
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {expenseCategories.map((cat) => {
                const isEditing = editingExpenseId === cat.id;
                return (
                  <div key={cat.id} className="flex items-center justify-between p-3 bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl transition-all shadow-xs">
                    {isEditing ? (
                      <div className="flex items-center gap-2 flex-1 mr-2">
                        <span className="text-[10px] font-bold font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
                          {cat.id}
                        </span>
                        <input
                          type="text"
                          value={editingExpenseValue}
                          onChange={(e) => setEditingExpenseValue(e.target.value)}
                          className="flex-1 bg-slate-50 border border-amber-600 rounded-xl px-3 py-1 text-xs font-bold focus:outline-none"
                          autoFocus
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold font-mono text-amber-800 bg-amber-50 px-2.5 py-1 rounded-xl">
                          {cat.id}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{cat.name}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1 shrink-0">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingExpenseValue.trim()) {
                                onUpdateExpenseCategory(cat.id, editingExpenseValue.trim());
                                setEditingExpenseId(null);
                              }
                            }}
                            className="px-2 py-1 text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-lg text-xs font-extrabold cursor-pointer"
                          >
                            Simpan
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingExpenseId(null)}
                            className="px-2 py-1 text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingExpenseId(cat.id);
                              setEditingExpenseValue(cat.name);
                            }}
                            className="p-1.5 text-slate-500 hover:text-amber-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                            title="Ubah Nama Kategori"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Apakah Anda yakin ingin menghapus kategori pengeluaran "${cat.name}" (${cat.id})?`)) {
                                onDeleteExpenseCategory(cat.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                            title="Hapus Kategori"
                          >
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
