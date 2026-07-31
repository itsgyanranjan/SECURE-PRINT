import React, { useState, useEffect } from 'react';
import { Search, ShieldCheck, CheckCircle2, Clock, Trash2, Printer, AlertTriangle, ArrowLeft } from 'lucide-react';
import { PrintJob } from '../types';

interface TrackJobModalProps {
  initialJobId?: string;
  onBackToHome: () => void;
}

export const TrackJobModal: React.FC<TrackJobModalProps> = ({
  initialJobId = '',
  onBackToHome,
}) => {
  const [jobId, setJobId] = useState(initialJobId);
  const [loading, setLoading] = useState(false);
  const [job, setJob] = useState<PrintJob | null>(null);
  const [error, setError] = useState('');

  const fetchJobStatus = async (idToSearch?: string) => {
    const queryId = (idToSearch || jobId).trim().toUpperCase();
    if (!queryId) {
      setError('Please enter a valid Job ID (e.g. SP-9281).');
      return;
    }

    setLoading(true);
    setError('');
    setJob(null);

    try {
      const res = await fetch(`/api/printjobs/track/${queryId}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Job ID not found.');
      } else {
        setJob(data);
      }
    } catch (e) {
      setError('Failed to fetch job status. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialJobId) {
      fetchJobStatus(initialJobId);
    }
  }, [initialJobId]);

  const getStepNumber = (status: string) => {
    switch (status) {
      case 'UPLOADED':
        return 1;
      case 'RECEIVED':
        return 2;
      case 'PRINTING':
        return 3;
      case 'COMPLETED':
      case 'DELETED':
      case 'EXPIRED':
        return 4;
      default:
        return 1;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
      <button
        onClick={onBackToHome}
        className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#F97316] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full border border-orange-200">
            Real-time Status Monitor
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937]">Track Print Request</h1>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2 max-w-md mx-auto">
          <input
            type="text"
            value={jobId}
            onChange={(e) => {
              setJobId(e.target.value.toUpperCase());
              setError('');
            }}
            placeholder="Enter Job ID (e.g. SP-9281)"
            className="flex-1 px-4 py-3 text-sm font-bold border-2 border-gray-200 rounded-2xl outline-none focus:border-[#F97316] uppercase tracking-wider"
          />
          <button
            onClick={() => fetchJobStatus()}
            disabled={loading}
            className="px-6 py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-colors flex items-center gap-2 cursor-pointer"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Search</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 text-center max-w-md mx-auto">
            {error}
          </p>
        )}

        {/* Job Details Card */}
        {job && (
          <div className="space-y-6 pt-4 border-t border-gray-100">
            {/* Status Progress Bar */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
              <div className="flex justify-between items-center text-xs font-extrabold uppercase tracking-wider text-gray-500">
                <span>Status Journey</span>
                <span className="text-[#EA580C] font-black">{job.status}</span>
              </div>

              <div className="grid grid-cols-4 gap-2 relative">
                <div className={`p-2.5 rounded-xl text-center text-[10px] font-bold uppercase ${
                  getStepNumber(job.status) >= 1 ? 'bg-[#FFF7ED] text-[#EA580C] border border-orange-200' : 'bg-gray-200 text-gray-400'
                }`}>
                  1. Uploaded
                </div>
                <div className={`p-2.5 rounded-xl text-center text-[10px] font-bold uppercase ${
                  getStepNumber(job.status) >= 2 ? 'bg-[#FFF7ED] text-[#EA580C] border border-orange-200' : 'bg-gray-200 text-gray-400'
                }`}>
                  2. Received
                </div>
                <div className={`p-2.5 rounded-xl text-center text-[10px] font-bold uppercase ${
                  getStepNumber(job.status) >= 3 ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-gray-200 text-gray-400'
                }`}>
                  3. Printing
                </div>
                <div className={`p-2.5 rounded-xl text-center text-[10px] font-bold uppercase ${
                  getStepNumber(job.status) >= 4 ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-gray-200 text-gray-400'
                }`}>
                  4. Completed
                </div>
              </div>
            </div>

            {/* Permanent Deletion Badge */}
            {job.is_file_deleted && (
              <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                    File Securely Erased
                  </p>
                  <p className="text-xs text-emerald-600 mt-0.5">
                    This file was permanently deleted from disk after the print job was completed.
                  </p>
                </div>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-gray-400 font-medium">Print Shop</span>
                <p className="font-bold text-[#1F2937] text-sm mt-0.5">{job.shop_name}</p>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-gray-400 font-medium">Document File</span>
                <p className="font-bold text-[#1F2937] text-sm mt-0.5 truncate">{job.original_filename}</p>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-gray-400 font-medium">Print Preferences</span>
                <p className="font-bold text-[#1F2937] mt-0.5">
                  {job.copies} copies &bull; {job.color_mode.toUpperCase()} &bull; {job.print_side} &bull; {job.page_size}
                </p>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-gray-400 font-medium">Uploaded At</span>
                <p className="font-bold text-[#1F2937] mt-0.5">
                  {new Date(job.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
