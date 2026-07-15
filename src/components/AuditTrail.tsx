import React, { useState } from 'react';
import { ShieldCheck, Search, Cpu, RefreshCw, Calendar, Smartphone } from 'lucide-react';
import { AuditTrailLog } from '../types';

interface AuditTrailProps {
  logs: AuditTrailLog[];
  onClearLogs?: () => void;
}

export default function AuditTrail({ logs, onClearLogs }: AuditTrailProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(log => 
    log.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.ipAddress.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-slate-950 text-amber-400 p-2.5 rounded-2xl shadow-sm border border-slate-800">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-base tracking-tight font-mono uppercase">Audit Trail (Sistem Keamanan)</h3>
            <p className="text-xs text-slate-400 font-medium">Pencatatan mutasi aktivitas, waktu, nama pengguna, IP Address, dan jejak audit</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Cari logs audit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9.5 pr-4 py-2.5 border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white shadow-sm w-full sm:w-64"
            />
          </div>
        </div>
      </div>

      {/* Main Table logs */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden hover:shadow-md transition-all">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider border-b border-slate-200/60 font-mono">
                <th className="p-4.5">Tanggal / Waktu</th>
                <th className="p-4.5">Petugas / Staff</th>
                <th className="p-4.5">Peran (Role)</th>
                <th className="p-4.5">Aktivitas Jurnal</th>
                <th className="p-4.5">Rincian Perubahan</th>
                <th className="p-4.5 font-mono">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">Tidak ada jejak audit ditemukan.</td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="p-4.5 font-mono text-slate-500 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </td>
                    <td className="p-4.5 font-extrabold text-slate-850">{log.staffName}</td>
                    <td className="p-4.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase font-mono tracking-wider border ${
                        log.role === 'ADMIN' || log.role === 'BENDAHARA'
                          ? 'bg-red-50 text-red-800 border-red-100/60'
                          : 'bg-slate-100 text-slate-600 border-slate-200/50'
                      }`}>
                        {log.role}
                      </span>
                    </td>
                    <td className="p-4.5">
                      <span className="font-black text-slate-800 bg-slate-100/80 border border-slate-200/50 px-2.5 py-0.5 rounded-full text-[9px] uppercase font-mono">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4.5 font-sans text-slate-600 leading-relaxed max-w-xs">{log.details}</td>
                    <td className="p-4.5 font-mono text-[11px] text-slate-400">{log.ipAddress}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
