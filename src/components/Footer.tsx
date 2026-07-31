import React from 'react';
import { ShieldCheck, Lock, Trash2 } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView }) => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto px-4 lg:px-12 py-6 text-xs text-gray-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left: Copyright & Developer */}
        <div className="flex flex-wrap items-center gap-3 text-center md:text-left">
          <span className="font-semibold text-[#1F2937]">SecurePrint &copy; {new Date().getFullYear()}</span>
          <span className="hidden sm:inline text-gray-300">&bull;</span>
          <span className="text-gray-600">
            Developed by <button onClick={() => setCurrentView('about')} className="font-bold text-[#F97316] hover:underline">Gyana Ranjan Kar</button>
          </span>
          <span className="hidden md:inline text-gray-300">&bull;</span>
          <span className="text-gray-400 text-[11px]">Temporary Digital File Transmission Platform</span>
        </div>

        {/* Right: Security Badge Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-4">
          <div className="flex items-center gap-1.5 text-gray-600">
            <Trash2 className="w-3.5 h-3.5 text-[#F97316]" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Auto File Purge</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600">
            <Lock className="w-3.5 h-3.5 text-[#16A34A]" />
            <span className="text-[10px] font-bold uppercase tracking-wider">AES-256 Storage</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Nodes Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
