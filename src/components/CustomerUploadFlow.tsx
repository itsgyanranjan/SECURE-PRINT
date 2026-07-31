import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  Trash2,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Building,
  Lock,
  Printer,
  Sparkles
} from 'lucide-react';
import { ColorMode, PageSize, PrintSide, PrintJob } from '../types';

interface CustomerUploadFlowProps {
  initialShopCode?: string;
  onJobCreated: (job: PrintJob) => void;
  onTrackJob: (jobId: string) => void;
  setCurrentView: (view: string) => void;
}

export const CustomerUploadFlow: React.FC<CustomerUploadFlowProps> = ({
  initialShopCode = '',
  onJobCreated,
  onTrackJob,
  setCurrentView,
}) => {
  // Step State (1: Shop Code, 2: Upload & Preferences, 3: Success)
  const [step, setStep] = useState<number>(initialShopCode ? 2 : 1);

  // Shop Code Verification State
  const [shopCode, setShopCode] = useState<string>(initialShopCode.toUpperCase());
  const [verifying, setVerifying] = useState<boolean>(false);
  const [shop, setShop] = useState<{ id: string; shop_name: string; city: string; shop_code: string } | null>(null);
  const [codeError, setCodeError] = useState<string>('');

  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Print Preferences State
  const [copies, setCopies] = useState<number>(1);
  const [colorMode, setColorMode] = useState<ColorMode>('color');
  const [printSide, setPrintSide] = useState<PrintSide>('single');
  const [pageSize, setPageSize] = useState<PageSize>('A4');
  const [pageRange, setPageRange] = useState<string>('All');
  const [customerNotes, setCustomerNotes] = useState<string>('');

  // Created Job Result State
  const [createdJob, setCreatedJob] = useState<PrintJob | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Allowed Extensions
  const allowedExts = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'xls', 'xlsx', 'ppt', 'pptx'];

  // Handle Verify Shop Code
  const verifyShopCode = async (codeToVerify?: string) => {
    const code = (codeToVerify || shopCode).trim().toUpperCase();
    if (!code) {
      setCodeError('Please enter a valid shop code (e.g. A7K9P).');
      return;
    }

    setCodeError('');
    setVerifying(true);
    setShop(null);

    try {
      const res = await fetch(`/api/shops/verify/${code}`);
      const data = await res.json();

      if (!res.ok) {
        setCodeError(data.error || 'That shop code is not valid. Please check and try again.');
      } else {
        setShop(data);
        setShopCode(code);
        setStep(2);
      }
    } catch (err) {
      setCodeError('Failed to verify shop code. Please check your network connection.');
    } finally {
      setVerifying(false);
    }
  };

  // If initial shop code was passed, auto verify on mount
  React.useEffect(() => {
    if (initialShopCode && !shop) {
      verifyShopCode(initialShopCode);
    }
  }, [initialShopCode]);

  // File Selection Handlers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    setUploadError('');
    const ext = selectedFile.name.split('.').pop()?.toLowerCase() || '';

    if (!allowedExts.includes(ext)) {
      setUploadError(`Invalid file format .${ext}. Allowed formats: PDF, DOC, DOCX, JPG, PNG, XLS, PPT.`);
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setUploadError('File size exceeds maximum allowed limit of 50 MB.');
      return;
    }

    setFile(selectedFile);
  };

  // Submit Job Handler
  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setUploadError('Please select or drop a document file to upload.');
      return;
    }

    if (!shop && !shopCode) {
      setUploadError('Missing valid shop code.');
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('shop_code', shop ? shop.shop_code : shopCode);
      formData.append('copies', copies.toString());
      formData.append('color_mode', colorMode);
      formData.append('print_side', printSide);
      formData.append('page_size', pageSize);
      formData.append('page_range', pageRange);
      formData.append('customer_notes', customerNotes);

      const res = await fetch('/api/printjobs', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setUploadError(data.error || 'Failed to submit document. Please try again.');
      } else {
        setCreatedJob(data.job);
        onJobCreated(data.job);
        setStep(3);
      }
    } catch (err) {
      setUploadError('An error occurred during submission. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const copyJobId = () => {
    if (createdJob) {
      navigator.clipboard.writeText(createdJob.job_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Header Bar */}
      <div className="text-center mb-8 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full border border-orange-200">
          Secure Digital Dispatch
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1F2937]">Send Your File to Print</h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Direct, encrypted transmission to your print shop. Automatically deleted after printing.
        </p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center mb-10 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= 1 ? 'bg-[#F97316] text-white shadow-md' : 'bg-gray-100 text-gray-400'
            }`}
          >
            1
          </div>
          <span className={`text-xs font-bold uppercase tracking-wider ${step >= 1 ? 'text-[#1F2937]' : 'text-gray-400'}`}>
            Shop Code
          </span>
        </div>

        <div className={`h-0.5 w-12 sm:w-20 mx-2 ${step >= 2 ? 'bg-[#F97316]' : 'bg-gray-200'}`}></div>

        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= 2 ? 'bg-[#F97316] text-white shadow-md' : 'bg-gray-100 text-gray-400'
            }`}
          >
            2
          </div>
          <span className={`text-xs font-bold uppercase tracking-wider ${step >= 2 ? 'text-[#1F2937]' : 'text-gray-400'}`}>
            Upload & Preferences
          </span>
        </div>

        <div className={`h-0.5 w-12 sm:w-20 mx-2 ${step >= 3 ? 'bg-[#F97316]' : 'bg-gray-200'}`}></div>

        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= 3 ? 'bg-[#16A34A] text-white shadow-md' : 'bg-gray-100 text-gray-400'
            }`}
          >
            3
          </div>
          <span className={`text-xs font-bold uppercase tracking-wider ${step >= 3 ? 'text-[#16A34A]' : 'text-gray-400'}`}>
            Dispatched
          </span>
        </div>
      </div>

      {/* STEP 1: Enter & Verify Shop Code */}
      {step === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl max-w-lg mx-auto">
          <div className="space-y-6">
            <div className="flex items-center gap-3 bg-[#FFF7ED] p-4 rounded-2xl border border-orange-200">
              <Building className="w-6 h-6 text-[#F97316]" />
              <div>
                <p className="text-xs font-bold text-[#EA580C] uppercase tracking-wider">Printing Counter Code</p>
                <p className="text-xs text-gray-600">Enter the 4-5 digit code displayed at the shop</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#1F2937] mb-2">
                Shop Code
              </label>
              <input
                type="text"
                value={shopCode}
                onChange={(e) => {
                  setShopCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5));
                  setCodeError('');
                }}
                placeholder="e.g. A7K9P"
                maxLength={5}
                className="w-full h-16 rounded-2xl border-2 border-gray-200 px-4 text-center text-3xl font-black tracking-widest uppercase text-[#EA580C] focus:border-[#F97316] outline-none transition-all shadow-inner"
              />
              {codeError && (
                <p className="text-xs font-semibold text-red-600 mt-2 bg-red-50 p-2.5 rounded-xl border border-red-100">
                  {codeError}
                </p>
              )}
            </div>

            <button
              onClick={() => verifyShopCode()}
              disabled={verifying || !shopCode}
              className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold py-4 rounded-2xl transition-all shadow-lg shadow-orange-500/25 text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {verifying ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Verify Shop Code</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-400 font-medium">
              Don't have a code? Ask the counter staff or test with code <span className="font-bold text-[#EA580C]">A7K9P</span>
            </p>
          </div>
        </div>
      )}

      {/* STEP 2: File Upload & Print Preferences */}
      {step === 2 && (
        <form onSubmit={handleSubmitJob} className="space-y-8">
          {/* Active Shop Banner */}
          <div className="bg-white border border-gray-200 p-4 rounded-2xl flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FFF7ED] rounded-xl flex items-center justify-center text-[#F97316] font-black border border-orange-200">
                {shop ? shop.shop_code : shopCode}
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                  Target Print Shop
                </span>
                <p className="text-base font-bold text-[#1F2937]">
                  {shop ? shop.shop_name : 'Verified Print Shop'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setShop(null);
              }}
              className="text-xs font-bold text-gray-500 hover:text-[#F97316] underline"
            >
              Change Shop
            </button>
          </div>

          {/* Section A: Document File Upload */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-[#1F2937]">1. Select Document File</h2>
                <p className="text-xs text-gray-500">Allowed formats: PDF, DOC, DOCX, JPG, PNG, XLS, PPT (Max 50MB)</p>
              </div>
            </div>

            {!file ? (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 hover:border-[#F97316] bg-[#FAFAFA] hover:bg-[#FFF7ED]/50 rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all group"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xls,.xlsx,.ppt,.pptx"
                  className="hidden"
                />
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-[#F97316] shadow-sm group-hover:scale-110 transition-transform mb-4">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <p className="text-base font-extrabold text-[#1F2937] group-hover:text-[#F97316] transition-colors">
                  Click to Browse or Drag & Drop File Here
                </p>
                <p className="text-xs text-gray-400 mt-1">PDF, Word, Excel, PowerPoint or Image files</p>
              </div>
            ) : (
              <div className="bg-[#FFF7ED] border-2 border-[#EA580C]/30 p-5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#EA580C] text-white rounded-xl flex items-center justify-center font-black text-sm uppercase">
                    {file.name.split('.').pop()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1F2937] truncate max-w-xs sm:max-w-md">{file.name}</p>
                    <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Remove file"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            )}

            {uploadError && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                <span>{uploadError}</span>
              </p>
            )}
          </div>

          {/* Section B: Print Options & Preferences */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-[#1F2937]">2. Print Preferences</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Number of Copies */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Number of Copies
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCopies(Math.max(1, copies - 1))}
                    className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 text-lg font-black text-[#1F2937] flex items-center justify-center"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 h-12 text-center text-xl font-black border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                  <button
                    type="button"
                    onClick={() => setCopies(copies + 1)}
                    className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 text-lg font-black text-[#1F2937] flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Color Mode */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Color Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setColorMode('color')}
                    className={`h-12 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                      colorMode === 'color'
                        ? 'bg-[#F97316] text-white border-[#EA580C] shadow-sm'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    Full Color
                  </button>
                  <button
                    type="button"
                    onClick={() => setColorMode('bw')}
                    className={`h-12 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                      colorMode === 'bw'
                        ? 'bg-[#1F2937] text-white border-black shadow-sm'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    Black & White
                  </button>
                </div>
              </div>

              {/* Print Side */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Side Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPrintSide('single')}
                    className={`h-12 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                      printSide === 'single'
                        ? 'bg-[#1F2937] text-white border-black'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    Single Sided
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrintSide('double')}
                    className={`h-12 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                      printSide === 'double'
                        ? 'bg-[#1F2937] text-white border-black'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    Double Sided
                  </button>
                </div>
              </div>

              {/* Paper Size */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Paper Size
                </label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as PageSize)}
                  className="w-full h-12 px-3 font-bold text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                >
                  <option value="A4">A4 (Standard)</option>
                  <option value="A3">A3 (Large)</option>
                  <option value="Letter">Letter</option>
                  <option value="Legal">Legal</option>
                </select>
              </div>

              {/* Page Range */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Page Range
                </label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder="e.g. All, or 1-5, 8, 11-14"
                  className="w-full h-12 px-4 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                />
              </div>

              {/* Optional Notes */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Special Notes for Shop Counter (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="e.g. Please staple on top left, or binding required."
                  className="w-full p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                />
              </div>
            </div>
          </div>

          {/* Section C: Privacy Guarantee & Submit */}
          <div className="bg-[#FFF7ED] border border-orange-200 p-6 rounded-3xl space-y-4 shadow-sm">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#EA580C] mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-[#EA580C] uppercase tracking-wider">
                  Privacy & Temporary Storage Policy
                </h3>
                <p className="text-xs text-gray-700 mt-1 leading-relaxed">
                  Your file is temporarily stored only for processing your print request. Once the print shop completes the job, the file will be permanently deleted from the server disk.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={uploading || !file}
              className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-orange-500/25 text-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {uploading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Encrypting & Sending Document...</span>
                </div>
              ) : (
                <>
                  <span>Send Document Securely</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: Dispatch Success Confirmation */}
      {step === 3 && createdJob && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-xl max-w-xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-[#16A34A] rounded-3xl flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#16A34A] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Dispatched to Print Shop
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] mt-3">
              Your file has been securely sent!
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Give this Job ID to the staff at <span className="font-bold text-[#1F2937]">{createdJob.shop_name}</span>
            </p>
          </div>

          {/* Job ID Card */}
          <div className="bg-[#FAFAFA] border-2 border-dashed border-[#F97316]/40 p-6 rounded-2xl space-y-2">
            <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Your Secure Job ID</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl font-black tracking-widest text-[#EA580C]">
                {createdJob.job_id}
              </span>
              <button
                onClick={copyJobId}
                className="p-2 bg-white border border-gray-200 hover:border-[#F97316] rounded-xl text-gray-600 transition-all shadow-2xs"
                title="Copy Job ID"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#F97316]" />}
              </button>
            </div>
          </div>

          {/* Job Summary */}
          <div className="text-left bg-gray-50 p-4 rounded-2xl text-xs space-y-2 border border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Document:</span>
              <span className="font-bold text-[#1F2937]">{createdJob.original_filename}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Preferences:</span>
              <span className="font-bold text-[#1F2937]">
                {createdJob.copies} copy ({createdJob.color_mode.toUpperCase()}, {createdJob.page_size})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Status:</span>
              <span className="font-bold text-[#16A34A] uppercase bg-emerald-50 px-2 py-0.5 rounded">
                {createdJob.status}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => onTrackJob(createdJob.job_id)}
              className="flex-1 bg-[#1F2937] hover:bg-black text-white font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider transition-colors"
            >
              Track Status Live
            </button>
            <button
              onClick={() => {
                setFile(null);
                setStep(2);
                setCreatedJob(null);
              }}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#1F2937] font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider transition-colors"
            >
              Send Another File
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
