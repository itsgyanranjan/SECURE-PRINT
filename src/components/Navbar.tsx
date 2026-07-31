import React from 'react';
import { ShieldCheck, Printer, LogOut, LayoutDashboard, UserCheck, HelpCircle, Info, Send } from 'lucide-react';
import { PrintShop } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  shop: PrintShop | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  shop,
  onLogout,
}) => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 px-4 lg:px-12 py-4 flex justify-between items-center shadow-xs">
      {/* Brand Logo */}
      <div
        onClick={() => setCurrentView('home')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-10 h-10 bg-[#F97316] rounded-xl flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:bg-[#EA580C] transition-all">
          <div className="relative">
            <Printer className="w-5 h-5" />
            <ShieldCheck className="w-3.5 h-3.5 text-white absolute -bottom-1 -right-1 bg-[#EA580C] rounded-full p-0.5" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-xl lg:text-2xl font-black tracking-tight text-[#1F2937]">
            Secure<span className="text-[#F97316]">Print</span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 -mt-1 hidden sm:inline">
            Print Securely. Share Privately.
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-3 md:gap-6 text-sm font-medium">
        <button
          onClick={() => setCurrentView('how-it-works')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
            currentView === 'how-it-works'
              ? 'text-[#F97316] font-bold bg-[#FFF7ED]'
              : 'text-[#1F2937]/70 hover:text-[#F97316] hover:bg-gray-50'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span className="hidden md:inline">How It Works</span>
        </button>

        <button
          onClick={() => setCurrentView('about')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
            currentView === 'about'
              ? 'text-[#F97316] font-bold bg-[#FFF7ED]'
              : 'text-[#1F2937]/70 hover:text-[#F97316] hover:bg-gray-50'
          }`}
        >
          <Info className="w-4 h-4" />
          <span className="hidden md:inline">About Us</span>
        </button>

        <button
          onClick={() => setCurrentView('send-file')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-colors ${
            currentView === 'send-file'
              ? 'bg-[#F97316] text-white font-bold shadow-xs'
              : 'text-[#F97316] bg-[#FFF7ED] font-semibold hover:bg-orange-100'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Send File</span>
        </button>

        {shop ? (
          <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-[#1F2937] text-white'
                  : 'bg-gray-100 text-[#1F2937] hover:bg-gray-200'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#F97316]" />
              <span className="hidden sm:inline">{shop.shop_name}</span>
            </button>
            <button
              onClick={onLogout}
              title="Logout"
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentView('shop-login')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                currentView === 'shop-login' || currentView === 'shop-register'
                  ? 'bg-[#1F2937] text-white shadow-sm'
                  : 'border border-gray-200 text-[#1F2937] hover:border-[#F97316] hover:text-[#F97316]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Shop Portal</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
