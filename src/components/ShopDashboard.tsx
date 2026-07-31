import React, { useState, useEffect } from 'react';
import {
  Printer,
  Copy,
  Check,
  Clock,
  CheckCircle2,
  Trash2,
  FileText,
  Download,
  AlertTriangle,
  Play,
  XCircle,
  RefreshCw,
  Search,
  Filter,
  Eye,
  ShieldCheck,
  Settings
} from 'lucide-react';
import { PrintShop, PrintJob, ShopStats, JobStatus } from '../types';

interface ShopDashboardProps {
  shop: PrintShop;
  token: string;
  onOpenSettings: () => void;
}

export const ShopDashboard: React.FC<ShopDashboardProps> = ({
  shop,
  token,
  onOpenSettings,
}) => {
  const [jobs, setJobs] = useState<PrintJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');
  const [selectedJob, setSelectedJob] = useState<PrintJob | null>(null);
  const [activePrintJob, setActivePrintJob] = useState<PrintJob | null>(null);

  // Fetch Jobs from Server
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/shops/jobs', {
        headers: {
          'x-shop-id': shop.id,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setJobs(data);
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    // Auto refresh every 10 seconds
    const interval = setInterval(fetchJobs, 10000);
    return () => clearInterval(interval);
  }, [shop.id]);

  // Handle Status Update & File Deletion
  const handleUpdateStatus = async (jobId: string, newStatus: JobStatus) => {
    try {
      const res = await fetch(`/api/shops/jobs/${jobId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-shop-id': shop.id,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (res.ok) {
        setActionSuccessMsg(data.message);
        setTimeout(() => setActionSuccessMsg(''), 4000);
        fetchJobs();
        if (selectedJob && selectedJob.job_id === jobId) {
          setSelectedJob(data.job);
        }
      } else {
        alert(data.error || 'Failed to update job status.');
      }
    } catch (err) {
      alert('An error occurred. Please try again.');
    }
  };

  // Print Job Handler (Opens Live Print Preview & PC System Print Dialog)
  const handlePrintJob = (job: PrintJob) => {
    if (job.is_file_deleted) {
      alert('This file has been permanently deleted from storage after job completion.');
      return;
    }

    // Auto-update status to PRINTING if job is currently in UPLOADED or RECEIVED state
    if (job.status === 'UPLOADED' || job.status === 'RECEIVED') {
      handleUpdateStatus(job.job_id, 'PRINTING');
    }

    // Open the Print Preview Station modal
    setActivePrintJob(job);
  };

  const copyShopCode = () => {
    navigator.clipboard.writeText(shop.shop_code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Calculate Statistics
  const pendingCount = jobs.filter((j) => j.status === 'UPLOADED' || j.status === 'RECEIVED').length;
  const printingCount = jobs.filter((j) => j.status === 'PRINTING').length;
  const completedTodayCount = jobs.filter((j) => j.status === 'COMPLETED').length;
  const deletedFilesCount = jobs.filter((j) => j.is_file_deleted).length;

  // Filter & Search Jobs
  const filteredJobs = jobs.filter((j) => {
    const matchesFilter =
      filterStatus === 'ALL'
        ? true
        : filterStatus === 'PENDING'
        ? j.status === 'UPLOADED' || j.status === 'RECEIVED'
        : filterStatus === 'PRINTING'
        ? j.status === 'PRINTING'
        : filterStatus === 'COMPLETED'
        ? j.status === 'COMPLETED'
        : filterStatus === 'DELETED'
        ? j.is_file_deleted
        : true;

    const matchesSearch =
      j.job_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.original_filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (j.customer_notes && j.customer_notes.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-12 py-8 space-y-8">
      {/* Top Banner: Welcome & Prominent Shop Code */}
      <div className="bg-[#1F2937] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-1 text-center md:text-left z-10">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] bg-white/10 px-3 py-1 rounded-full">
            Print Shop Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            Welcome, {shop.shop_name}
          </h1>
          <p className="text-xs text-gray-400">
            {shop.city} &bull; Owner: {shop.owner_name}
          </p>
        </div>

        {/* Shop Code Display Box */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 rounded-2xl flex items-center gap-4 z-10 shrink-0">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
              YOUR SHOP CODE
            </p>
            <p className="text-3xl font-black text-white tracking-widest mt-0.5">
              {shop.shop_code}
            </p>
          </div>
          <button
            onClick={copyShopCode}
            className="px-4 py-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-md"
          >
            {copiedCode ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {actionSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs font-bold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>{actionSuccessMsg}</span>
          </div>
          <button onClick={() => setActionSuccessMsg('')} className="text-emerald-600 hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Pending Jobs</span>
            <div className="w-8 h-8 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#1F2937]">{pendingCount}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Printing Now</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Printer className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#1F2937]">{printingCount}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Completed</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#1F2937]">{completedTodayCount}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2 border-l-4 border-l-[#16A34A]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Files Purged</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-[#16A34A] flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#1F2937]">{deletedFilesCount}</p>
        </div>
      </div>

      {/* Main Print Jobs Control Panel */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6 space-y-6">
        {/* Controls Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[#1F2937]">Incoming Print Requests</h2>
            <p className="text-xs text-gray-500">Files automatically delete upon completion</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={fetchJobs}
              className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Refresh Jobs List"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={onOpenSettings}
              className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Shop Settings</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-gray-100">
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {['ALL', 'PENDING', 'PRINTING', 'COMPLETED', 'DELETED'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-xl font-extrabold text-[11px] uppercase tracking-wider transition-colors ${
                  filterStatus === status
                    ? 'bg-[#F97316] text-white shadow-2xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search filename or Job ID..."
              className="w-full pl-9 pr-3 py-1.5 text-xs font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Jobs Table */}
        <div className="overflow-x-auto">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200 space-y-2">
              <Printer className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-gray-600">No print jobs found matching filters.</p>
              <p className="text-xs text-gray-400">Share code <span className="font-bold text-[#EA580C]">{shop.shop_code}</span> with customers to receive files.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50/50">
                  <th className="p-3">Job ID</th>
                  <th className="p-3">Document</th>
                  <th className="p-3">Preferences</th>
                  <th className="p-3">Uploaded</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {filteredJobs.map((job) => (
                  <tr key={job.job_id} className="hover:bg-gray-50/80 transition-colors">
                    {/* Job ID */}
                    <td className="p-3 font-black text-[#EA580C] whitespace-nowrap">
                      {job.job_id}
                    </td>

                    {/* Document */}
                    <td className="p-3 max-w-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 bg-[#FFF7ED] text-[#EA580C] font-black text-[10px] rounded uppercase border border-orange-200">
                          {job.file_type}
                        </span>
                        <span className="font-bold text-[#1F2937] truncate" title={job.original_filename}>
                          {job.original_filename}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-400">{formatFileSize(job.file_size)}</span>
                    </td>

                    {/* Preferences */}
                    <td className="p-3 whitespace-nowrap">
                      <span className="font-bold text-[#1F2937]">{job.copies} Copy</span> &bull;{' '}
                      <span className="uppercase text-gray-600">{job.color_mode}</span> &bull;{' '}
                      <span className="text-gray-600">{job.page_size}</span>
                      {job.customer_notes && (
                        <p className="text-[10px] text-amber-600 font-medium truncate max-w-xs">
                          Note: "{job.customer_notes}"
                        </p>
                      )}
                    </td>

                    {/* Uploaded Time */}
                    <td className="p-3 text-gray-500 whitespace-nowrap">
                      {new Date(job.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>

                    {/* Status Badge */}
                    <td className="p-3 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          job.status === 'UPLOADED' || job.status === 'RECEIVED'
                            ? 'bg-orange-50 text-[#EA580C] border border-orange-200'
                            : job.status === 'PRINTING'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : job.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {job.status}
                      </span>
                      {job.is_file_deleted && (
                        <span className="ml-1 text-[9px] font-bold text-emerald-600 block">
                          [File Purged]
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View Details */}
                        <button
                          onClick={() => setSelectedJob(job)}
                          className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Print Document Button */}
                        {!job.is_file_deleted ? (
                          <button
                            onClick={() => handlePrintJob(job)}
                            className="px-2.5 py-1.5 bg-[#F97316] hover:bg-[#EA580C] text-white font-black rounded-lg text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-2xs"
                            title="Open Document & Launch PC Print Popup"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print Document</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-300 font-bold px-1.5">Purged</span>
                        )}

                        {/* Complete & Purge File */}
                        {job.status !== 'COMPLETED' && job.status !== 'EXPIRED' && (
                          <button
                            onClick={() => {
                              if (confirm(`Mark ${job.job_id} completed? The physical file will be permanently deleted from storage.`)) {
                                handleUpdateStatus(job.job_id, 'COMPLETED');
                              }
                            }}
                            className="px-2 py-1.5 bg-[#16A34A] hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] uppercase flex items-center gap-1"
                            title="Mark Job Completed & Permanently Delete File"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Complete & Purge</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-[#EA580C]">Print Job Details</span>
                <h3 className="text-lg font-black text-[#1F2937]">{selectedJob.job_id}</h3>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 text-gray-400 hover:text-black"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                <p className="font-bold text-[#1F2937]">Document: {selectedJob.original_filename}</p>
                <p className="text-gray-500">Size: {formatFileSize(selectedJob.file_size)} &bull; Type: {selectedJob.file_type}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <span className="text-gray-400">Copies</span>
                  <p className="font-bold text-[#1F2937]">{selectedJob.copies}</p>
                </div>
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <span className="text-gray-400">Color Mode</span>
                  <p className="font-bold text-[#1F2937] uppercase">{selectedJob.color_mode}</p>
                </div>
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <span className="text-gray-400">Side Mode</span>
                  <p className="font-bold text-[#1F2937] uppercase">{selectedJob.print_side}</p>
                </div>
                <div className="p-2.5 bg-gray-50 rounded-xl">
                  <span className="text-gray-400">Paper Size</span>
                  <p className="font-bold text-[#1F2937]">{selectedJob.page_size}</p>
                </div>
              </div>

              {selectedJob.customer_notes && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <span className="font-bold text-amber-800">Customer Notes:</span>
                  <p className="text-amber-900 mt-1">{selectedJob.customer_notes}</p>
                </div>
              )}

              {selectedJob.is_file_deleted && (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2 text-emerald-800 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Physical File Permanently Deleted</span>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              {!selectedJob.is_file_deleted && (
                <button
                  onClick={() => {
                    const jobToPrint = selectedJob;
                    setSelectedJob(null);
                    handlePrintJob(jobToPrint);
                  }}
                  className="px-4 py-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-black rounded-xl text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  <span>Open Print Preview & System Dialog</span>
                </button>
              )}
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 bg-gray-100 font-bold rounded-xl text-xs hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Print Preview & PC Print Station Modal */}
      {activePrintJob && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto no-print backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-4 sm:p-6 space-y-5 shadow-2xl border border-gray-100 max-h-[95vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FFF7ED] text-[#EA580C] rounded-xl flex items-center justify-center font-black border border-orange-200 shadow-2xs">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase text-[#EA580C] tracking-wider">
                      Shop Print Station & Preview
                    </span>
                    <span className="px-2 py-0.5 bg-orange-100 text-[#EA580C] font-black rounded-full text-[10px]">
                      Job #{activePrintJob.job_id}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#1F2937] truncate max-w-md">
                    {activePrintJob.original_filename}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActivePrintJob(null)}
                className="p-2 text-gray-400 hover:text-black rounded-xl hover:bg-gray-100 transition-colors"
                title="Close Print Preview"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Printer & Save-as-PDF Selection Banner */}
            <div className="p-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-2xl shadow-md space-y-1">
              <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wide">
                <Printer className="w-4 h-4 text-orange-200" />
                <span>Printer Selection & Save as PDF Instructions</span>
              </div>
              <p className="text-xs text-orange-50 font-medium leading-relaxed">
                Click <strong>"Launch System Print Dialog"</strong> below to open Chrome's printer window. Under <strong>Destination</strong>, pick your connected physical printer, or select <strong>"Save as PDF"</strong> / <strong>"Adobe Acrobat PDF"</strong> to save the document to your PC.
              </p>
            </div>

            {/* Work Order Specifications Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 bg-[#FFF7ED] border border-orange-200 rounded-2xl">
                <span className="text-[10px] font-black uppercase text-[#EA580C] block">Copies Required</span>
                <p className="text-xl font-black text-[#EA580C] mt-0.5">{activePrintJob.copies} Copy/Copies</p>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl">
                <span className="text-[10px] font-black uppercase text-gray-500 block">Color Mode</span>
                <p className="text-sm font-black text-[#1F2937] uppercase mt-0.5">{activePrintJob.color_mode}</p>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl">
                <span className="text-[10px] font-black uppercase text-gray-500 block">Paper Specs</span>
                <p className="text-sm font-black text-[#1F2937] mt-0.5">
                  {activePrintJob.page_size} &bull; {activePrintJob.print_side.toUpperCase()}
                </p>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl">
                <span className="text-[10px] font-black uppercase text-amber-700 block">Customer Notes</span>
                <p className="text-xs font-semibold text-amber-900 mt-0.5 truncate">
                  {activePrintJob.customer_notes || 'No special note'}
                </p>
              </div>
            </div>

            {/* Action Buttons Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-gray-900 text-white rounded-2xl shadow-md">
              <div className="flex items-center gap-2">
                {/* PRIMARY NATIVE PRINT POPUP BUTTON */}
                <button
                  onClick={() => {
                    const printUrl = `/api/shops/jobs/${activePrintJob.job_id}/print-page?shop_id=${shop.id}`;
                    window.open(printUrl, '_blank', 'width=1000,height=850');
                  }}
                  className="px-6 py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-black rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2.5 shadow-lg transition-all cursor-pointer"
                  title="Open Dedicated Window & Trigger System Print / Save as PDF Dialog"
                >
                  <Printer className="w-5 h-5" />
                  <span>🖨️ Launch Print Window (Choose Printer / Save as PDF)</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (confirm(`Mark job ${activePrintJob.job_id} as Completed and permanently purge file?`)) {
                      handleUpdateStatus(activePrintJob.job_id, 'COMPLETED');
                      setActivePrintJob(null);
                    }
                  }}
                  className="px-5 py-3 bg-[#16A34A] hover:bg-emerald-700 text-white font-black rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Mark Printed & Purge File</span>
                </button>
              </div>
            </div>

            {/* Document Live On-Screen Print Preview Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                <span>📄 Live On-Screen Document Print Preview</span>
                <span>Type: {activePrintJob.file_type} &bull; Size: {formatFileSize(activePrintJob.file_size)}</span>
              </div>

              <div className="bg-gray-100 p-3 sm:p-5 rounded-2xl border border-gray-200 shadow-inner min-h-[480px] flex items-center justify-center relative overflow-hidden">
                {activePrintJob.is_file_deleted ? (
                  <div className="text-center p-8 text-gray-500 space-y-2">
                    <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto" />
                    <p className="font-bold text-sm">Physical file has been permanently deleted from storage.</p>
                  </div>
                ) : activePrintJob.original_filename.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) ? (
                  <img
                    src={`/api/shops/jobs/${activePrintJob.job_id}/raw?shop_id=${shop.id}`}
                    alt={activePrintJob.original_filename}
                    className="max-h-[540px] w-auto mx-auto object-contain bg-white p-3 rounded-xl border border-gray-300 shadow-xl"
                  />
                ) : (
                  <iframe
                    id="print-iframe-target"
                    src={`/api/shops/jobs/${activePrintJob.job_id}/raw?shop_id=${shop.id}`}
                    className="w-full h-[540px] rounded-xl border border-gray-300 bg-white shadow-xl"
                    title="Document Print Preview"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Printable Document Area (Appears ONLY when browser window.print() is executed) */}
      {activePrintJob && (
        <div className="printable-job-area hidden print:block">
          <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <div style={{ borderBottom: '2px solid #F97316', paddingBottom: '12px', marginBottom: '16px' }}>
              <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, color: '#1F2937' }}>
                {shop.shop_name} &bull; Work Order #{activePrintJob.job_id}
              </h1>
              <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px' }}>
                Customer Print Instructions & Document Sheet
              </p>
            </div>

            <table style={{ width: '100%', marginBottom: '20px', borderCollapse: 'collapse', fontSize: '14px' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '8px', fontWeight: 'bold', border: '1px solid #E5E7EB', width: '25%' }}>Document Name:</td>
                  <td style={{ padding: '8px', border: '1px solid #E5E7EB' }}>{activePrintJob.original_filename}</td>
                  <td style={{ padding: '8px', fontWeight: 'bold', border: '1px solid #E5E7EB', width: '25%' }}>Copies Required:</td>
                  <td style={{ padding: '8px', border: '1px solid #E5E7EB', fontWeight: 'bold', color: '#EA580C' }}>{activePrintJob.copies} Copy/Copies</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px', fontWeight: 'bold', border: '1px solid #E5E7EB' }}>Color Mode:</td>
                  <td style={{ padding: '8px', border: '1px solid #E5E7EB', textTransform: 'uppercase' }}>{activePrintJob.color_mode}</td>
                  <td style={{ padding: '8px', fontWeight: 'bold', border: '1px solid #E5E7EB' }}>Paper Size & Side:</td>
                  <td style={{ padding: '8px', border: '1px solid #E5E7EB' }}>{activePrintJob.page_size} ({activePrintJob.print_side})</td>
                </tr>
                {activePrintJob.customer_notes && (
                  <tr>
                    <td style={{ padding: '8px', fontWeight: 'bold', border: '1px solid #E5E7EB' }}>Customer Note:</td>
                    <td colSpan={3} style={{ padding: '8px', border: '1px solid #E5E7EB', color: '#92400E' }}>{activePrintJob.customer_notes}</td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Document Content for Print */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              {activePrintJob.original_filename.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) ? (
                <img
                  src={`/api/shops/jobs/${activePrintJob.job_id}/raw?shop_id=${shop.id}`}
                  alt={activePrintJob.original_filename}
                  style={{ maxWidth: '100%', maxHeight: '800px', display: 'block', margin: '0 auto' }}
                />
              ) : (
                <iframe
                  src={`/api/shops/jobs/${activePrintJob.job_id}/raw?shop_id=${shop.id}`}
                  style={{ width: '100%', height: '800px', border: 'none' }}
                  title="Print Document"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
