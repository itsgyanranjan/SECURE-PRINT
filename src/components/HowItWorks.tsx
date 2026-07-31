import React from 'react';
import { Building, UploadCloud, Printer, Trash2, ArrowRight, ShieldCheck, Lock } from 'lucide-react';

interface HowItWorksProps {
  setCurrentView: (view: string) => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ setCurrentView }) => {
  const steps = [
    {
      num: '01',
      title: 'Find the Shop Code',
      icon: Building,
      description: 'Every print shop has a unique 4-5 character shop code (e.g. A7K9P). Simply ask the shop owner or look at their counter display.',
      bg: 'bg-orange-50 text-[#F97316]',
    },
    {
      num: '02',
      title: 'Upload Your Document',
      icon: UploadCloud,
      description: 'Enter the shop code on SecurePrint, select your document (PDF, Word, Images), and choose your print preferences (color, copies, paper size).',
      bg: 'bg-orange-50 text-[#EA580C]',
    },
    {
      num: '03',
      title: 'The Shop Receives Your File',
      icon: Printer,
      description: 'The print shop instantly sees your request on their dashboard, downloads the document safely, and prints it out on paper.',
      bg: 'bg-[#FFF7ED] text-[#1F2937]',
    },
    {
      num: '04',
      title: 'File Gets Deleted After Printing',
      icon: Trash2,
      description: 'As soon as the print job is completed, the physical file is permanently erased from memory. No residual copies remain.',
      bg: 'bg-emerald-50 text-[#16A34A]',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full border border-orange-200">
          Simple & Secure Workflow
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1F2937]">How SecurePrint Works</h1>
        <p className="text-sm text-gray-600">
          A seamless 4-step process that replaces risky chat file transfers with temporary encrypted dispatch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-lg space-y-4 relative group hover:border-[#F97316] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${s.bg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black text-gray-200 group-hover:text-[#F97316] transition-colors">
                  {s.num}
                </span>
              </div>

              <h2 className="text-xl font-extrabold text-[#1F2937]">{s.title}</h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{s.description}</p>
            </div>
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="bg-[#1F2937] text-white rounded-3xl p-8 text-center space-y-4 shadow-xl">
        <h2 className="text-2xl font-black">Ready to Print Privately?</h2>
        <p className="text-xs text-gray-300 max-w-md mx-auto">
          Start now by entering your local print shop's code or register your print shop to get your own code.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => setCurrentView('send-file')}
            className="px-6 py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
          >
            Send File to Shop
          </button>
          <button
            onClick={() => setCurrentView('shop-register')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
          >
            Register Print Shop
          </button>
        </div>
      </div>
    </div>
  );
};
