import React from 'react';
import { ShieldCheck, Lock, UserCheck, Code, Award, FileCheck } from 'lucide-react';

interface AboutUsProps {
  setCurrentView: (view: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ setCurrentView }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full border border-orange-200">
          Our Privacy Vision
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1F2937]">About SecurePrint</h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          Building a safer, temporary document transmission standard for print counters worldwide.
        </p>
      </div>

      {/* Main Core Mission Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#FFF7ED] text-[#F97316] rounded-2xl flex items-center justify-center font-black border border-orange-200 shadow-2xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[#1F2937]">Privacy-First Digital Printing</h2>
            <p className="text-xs text-gray-400">Eliminating permanent chat trails for sensitive files</p>
          </div>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed font-normal border-l-4 border-l-[#F97316] pl-4">
          <p>
            SecurePrint is a privacy-first digital platform designed to make document printing safer, simpler, and more secure.
          </p>
          <p>
            Instead of sharing sensitive documents through WhatsApp, email, or other messaging platforms, customers can securely send files directly to their selected printing shop using a unique shop code.
          </p>
          <p>
            Our goal is to reduce unnecessary file exposure and provide a temporary, secure bridge between customers and printing shops.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5 border border-gray-100">
            <Lock className="w-5 h-5 text-[#F97316]" />
            <h3 className="font-bold text-[#1F2937] text-sm">No Permanent Storage</h3>
            <p className="text-xs text-gray-500">Files are held temporarily and auto-purged upon print completion.</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5 border border-gray-100">
            <UserCheck className="w-5 h-5 text-[#F97316]" />
            <h3 className="font-bold text-[#1F2937] text-sm">No Contact Exchange</h3>
            <p className="text-xs text-gray-500">Customers don't need shop phone numbers or private email addresses.</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5 border border-gray-100">
            <FileCheck className="w-5 h-5 text-[#16A34A]" />
            <h3 className="font-bold text-[#1F2937] text-sm">Automated Auditing</h3>
            <p className="text-xs text-gray-500">Deletion logs confirm physical files are purged from disk storage.</p>
          </div>
        </div>
      </div>

      {/* Developer Credit Section (Exact required formatting) */}
      <div className="bg-[#1F2937] text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-700 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#F97316] text-white rounded-2xl flex items-center justify-center font-black shadow-lg">
              <Code className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                Lead Architecture & Engineering
              </span>
              <h2 className="text-2xl font-black text-white mt-0.5">Developed by Gyana Ranjan Kar</h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">
            <Award className="w-3.5 h-3.5 text-[#F97316]" />
            <span>SecurePrint Creator</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
          "SecurePrint was developed with the vision of creating a safer and more privacy-conscious way to send documents for printing."
        </p>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => setCurrentView('send-file')}
            className="px-6 py-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
          >
            Try Sending a Document
          </button>
        </div>
      </div>
    </div>
  );
};
