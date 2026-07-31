import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Lock, FileCheck, Search, Copy, Check } from 'lucide-react';

interface HomeHeroProps {
  onStartUpload: (shopCode: string) => void;
  onTrackJob: (jobId: string) => void;
  setCurrentView: (view: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  onStartUpload,
  onTrackJob,
  setCurrentView,
}) => {
  const [shopCodeInput, setShopCodeInput] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verifiedShop, setVerifiedShop] = useState<{ id: string; shop_name: string; city: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [trackJobIdInput, setTrackJobIdInput] = useState('');
  const [copiedCode, setCopiedCode] = useState('');

  const demoShops = [
    { code: 'A7K9P', name: 'Metro Print Solutions', city: 'Metropolis' },
    { code: 'PR42X', name: 'QuickCopy Center', city: 'Downtown' },
    { code: 'ABC12', name: 'Alpha Digital Print', city: 'Cyber City' },
    { code: 'SHOP8', name: 'Express Print Hub', city: 'Central' },
  ];

  const handleVerify = async (codeToVerify?: string) => {
    const code = (codeToVerify || shopCodeInput).trim().toUpperCase();
    if (!code) {
      setErrorMsg('Please enter a shop code (4-5 characters).');
      return;
    }
    setErrorMsg('');
    setVerifying(true);
    setVerifiedShop(null);

    try {
      const res = await fetch(`/api/shops/verify/${code}`);
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid shop code.');
      } else {
        setVerifiedShop(data);
        setShopCodeInput(code);
      }
    } catch (e) {
      setErrorMsg('Failed to connect to verification server.');
    } finally {
      setVerifying(false);
    }
  };

  const handleProceed = () => {
    if (verifiedShop) {
      onStartUpload(verifiedShop.shop_code || shopCodeInput);
    } else {
      handleVerify();
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    setShopCodeInput(val);
    setErrorMsg('');
    setVerifiedShop(null);
    if (val.length >= 4) {
      handleVerify(val);
    }
  };

  const handleSelectDemo = (code: string) => {
    setShopCodeInput(code);
    handleVerify(code);
  };

  const copyDemoCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className="flex flex-col gap-12 max-w-7xl mx-auto px-4 lg:px-12 py-8 lg:py-12">
      {/* Top Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Bold Headline & Intro */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFF7ED] border border-orange-200 rounded-full text-xs font-bold text-[#EA580C] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#F97316]" />
            Privacy-First Printing Infrastructure
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.92] tracking-tighter text-[#1F2937]">
            PRINT<br />
            <span className="text-[#F97316]">SECURELY.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#1F2937]/80 max-w-xl leading-relaxed font-normal">
            Upload your documents directly to a trusted print shop without sharing sensitive personal files through WhatsApp, Gmail, or Telegram.
          </p>

          {/* Security Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-2 max-w-lg">
            <div className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-2xs">
              <div className="w-6 h-6 mt-0.5 rounded-full bg-[#16A34A]/15 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">Auto-Deletion</p>
                <p className="text-xs text-gray-500 mt-0.5">Files purged after print completion</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-2xs">
              <div className="w-6 h-6 mt-0.5 rounded-full bg-[#16A34A]/15 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">Privacy First</p>
                <p className="text-xs text-gray-500 mt-0.5">No permanent messaging history</p>
              </div>
            </div>
          </div>

          {/* Secondary Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setCurrentView('shop-register')}
              className="px-6 py-3.5 bg-[#1F2937] hover:bg-black text-white font-bold rounded-2xl transition-all shadow-md text-sm flex items-center gap-2"
            >
              <span>For Print Shops &mdash; Get Code</span>
              <ArrowRight className="w-4 h-4 text-[#F97316]" />
            </button>
            <button
              onClick={() => setCurrentView('how-it-works')}
              className="px-6 py-3.5 bg-white border border-gray-200 hover:border-[#F97316] text-[#1F2937] hover:text-[#F97316] font-bold rounded-2xl transition-all text-sm"
            >
              Learn How It Works
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl shadow-orange-900/10 border border-[#FFF7ED] p-6 sm:p-8 relative">
            <div className="mb-6">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#F97316] bg-[#FFF7ED] px-2.5 py-1 rounded-md">
                Quick Document Dispatch
              </span>
              <h2 className="text-2xl font-black text-[#1F2937] mt-2">Start Printing</h2>
              <p className="text-xs text-gray-500 mt-1">
                Enter the 4-5 digit shop code provided by your printing shop.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
                  Enter Shop Code
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={shopCodeInput}
                    onChange={handleCodeChange}
                    placeholder="e.g. A7K9P"
                    maxLength={5}
                    className="w-full h-16 rounded-2xl border-2 border-[#EA580C]/30 bg-[#FFF7ED]/50 px-4 text-center text-3xl font-black tracking-widest text-[#EA580C] uppercase focus:border-[#F97316] focus:bg-white outline-none transition-all shadow-inner"
                  />
                  {verifying && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="w-5 h-5 border-2 border-[#F97316] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600 mt-2 bg-red-50 p-2.5 rounded-xl border border-red-100">
                    {errorMsg}
                  </p>
                )}
              </div>

              {/* Shop Details Preview Card */}
              {verifiedShop && (
                <div className="bg-[#FAFAFA] border border-orange-200 p-4 rounded-2xl flex items-center justify-between shadow-2xs">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                      Verified Shop Code
                    </p>
                    <p className="text-base font-bold text-[#1F2937]">{verifiedShop.shop_name}</p>
                    <p className="text-xs text-gray-500">{verifiedShop.city}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
                    <span className="text-[10px] font-bold text-[#16A34A]">READY</span>
                  </div>
                </div>
              )}

              {/* CTA Button */}
              <button
                onClick={handleProceed}
                disabled={verifying}
                className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold py-4 rounded-2xl transition-all shadow-lg shadow-orange-500/25 text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{verifiedShop ? 'Continue to File Upload' : 'Verify Code & Proceed'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Track Existing Job Input */}
              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 font-medium mb-2">Already sent a document? Track status:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackJobIdInput}
                    onChange={(e) => setTrackJobIdInput(e.target.value.toUpperCase())}
                    placeholder="Enter Job ID (e.g. SP-9281)"
                    className="flex-1 px-3 py-2 text-xs font-semibold rounded-xl border border-gray-200 outline-none focus:border-[#F97316]"
                  />
                  <button
                    onClick={() => trackJobIdInput && onTrackJob(trackJobIdInput)}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-[#1F2937] font-bold text-xs rounded-xl flex items-center gap-1"
                  >
                    <Search className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Track</span>
                  </button>
                </div>
              </div>

              <p className="text-center text-[10px] text-gray-400 font-medium leading-relaxed">
                By continuing, you agree that your files are temporarily processed and deleted automatically upon print completion or 24 hours max.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Print Shop Codes Strip */}
      <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">Quick Test Shops</span>
            <h3 className="text-lg font-bold text-[#1F2937]">Select a Sample Shop Code to Try Instantly</h3>
          </div>
          <span className="text-xs text-gray-500 font-medium">Click any code to auto-fill above</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {demoShops.map((shop) => (
            <div
              key={shop.code}
              onClick={() => handleSelectDemo(shop.code)}
              className="group p-3.5 bg-[#FAFAFA] hover:bg-[#FFF7ED] border border-gray-200 hover:border-[#F97316] rounded-2xl cursor-pointer transition-all flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#EA580C] text-white font-black text-sm rounded-lg tracking-wider">
                    {shop.code}
                  </span>
                  <button
                    onClick={(e) => copyDemoCode(shop.code, e)}
                    title="Copy code"
                    className="text-gray-400 hover:text-[#F97316]"
                  >
                    {copiedCode === shop.code ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <p className="text-xs font-bold text-[#1F2937] mt-1.5 group-hover:text-[#EA580C] transition-colors">
                  {shop.name}
                </p>
                <p className="text-[11px] text-gray-400">{shop.city}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#F97316] group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </div>

      {/* 4-Step Process Section */}
      <div className="space-y-6 pt-4">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">How It Works</span>
          <h2 className="text-3xl font-extrabold text-[#1F2937]">How SecurePrint Keeps Your Documents Private</h2>
          <p className="text-sm text-gray-600">
            A temporary, encrypted file bridge between your device and the local print shop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-[#FFF7ED] text-[#F97316] font-black flex items-center justify-center text-sm border border-orange-200">
              01
            </div>
            <h3 className="font-bold text-[#1F2937] text-base">Enter Shop Code</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Ask the printing counter for their 4-5 digit shop code. No phone numbers required.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-[#FFF7ED] text-[#F97316] font-black flex items-center justify-center text-sm border border-orange-200">
              02
            </div>
            <h3 className="font-bold text-[#1F2937] text-base">Upload Document</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Select PDF, DOC, or images, choose copies, color mode, paper size & custom notes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-[#FFF7ED] text-[#F97316] font-black flex items-center justify-center text-sm border border-orange-200">
              03
            </div>
            <h3 className="font-bold text-[#1F2937] text-base">Shop Receives File</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              The shop opens the document inside their dedicated dashboard and prints it immediately.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3 relative border-l-4 border-l-[#16A34A]">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16A34A] font-black flex items-center justify-center text-sm border border-emerald-200">
              04
            </div>
            <h3 className="font-bold text-[#1F2937] text-base">Automatic Deletion</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Upon marking completion, the physical file is permanently erased from memory.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
