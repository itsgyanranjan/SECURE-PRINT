import React, { useState, useEffect } from 'react';
import { ShieldCheck, Building, Trash2, Clock, RefreshCw, X } from 'lucide-react';

interface AdminOverviewProps {
  onClose: () => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onClose }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview');
      const json = await res.json();
      if (res.ok) {
        setData(json);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const triggerCleanup = async () => {
    try {
      const res = await fetch('/api/admin/cleanup-expired', { method: 'POST' });
      const json = await res.json();
      alert(json.message);
      fetchOverview();
    } catch (e) {
      alert('Cleanup failed');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl border border-gray-100">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FFF7ED] text-[#F97316] rounded-xl flex items-center justify-center font-black border border-orange-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-[#F97316]">System Admin Audit</span>
              <h2 className="text-xl font-black text-[#1F2937]">SecurePrint Operations</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-[#F97316] border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : data ? (
          <div className="space-y-6 text-xs">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <span className="text-gray-400 font-bold uppercase text-[10px]">Total Shops</span>
                <p className="text-2xl font-black text-[#1F2937]">{data.total_shops}</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <span className="text-gray-400 font-bold uppercase text-[10px]">Total Jobs</span>
                <p className="text-2xl font-black text-[#1F2937]">{data.total_jobs}</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <span className="text-gray-400 font-bold uppercase text-[10px]">Active Jobs</span>
                <p className="text-2xl font-black text-[#EA580C]">{data.pending_jobs}</p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                <span className="text-emerald-700 font-bold uppercase text-[10px]">Files Purged</span>
                <p className="text-2xl font-black text-[#16A34A]">{data.files_deleted}</p>
              </div>
            </div>

            {/* Expired Cleanup Action */}
            <div className="bg-[#FFF7ED] p-4 rounded-2xl border border-orange-200 flex items-center justify-between">
              <div>
                <p className="font-bold text-[#EA580C]">Automatic Cleanup Engine</p>
                <p className="text-gray-600 text-[11px]">Purges files older than 24 hours automatically.</p>
              </div>
              <button
                onClick={triggerCleanup}
                className="px-4 py-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-2xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Run Cleanup Now</span>
              </button>
            </div>

            {/* Audit Logs Table */}
            <div>
              <h3 className="font-black text-[#1F2937] text-sm mb-2">File Deletion Audit Logs</h3>
              <div className="overflow-x-auto border border-gray-100 rounded-xl">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[10px] font-black uppercase text-gray-400">
                    <tr>
                      <th className="p-2">Job ID</th>
                      <th className="p-2">Filename</th>
                      <th className="p-2">Reason</th>
                      <th className="p-2">Purged At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {data.deletion_logs.map((log: any) => (
                      <tr key={log.id}>
                        <td className="p-2 font-bold text-[#EA580C]">{log.job_id}</td>
                        <td className="p-2 truncate max-w-xs">{log.filename}</td>
                        <td className="p-2 uppercase text-[10px] font-bold text-emerald-700">{log.deletion_reason}</td>
                        <td className="p-2 text-gray-500">{new Date(log.deleted_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
