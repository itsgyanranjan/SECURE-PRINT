import React, { useState } from 'react';
import { ArrowLeft, Save, Copy, Check, ShieldCheck, Building } from 'lucide-react';
import { PrintShop } from '../types';

interface ShopSettingsProps {
  shop: PrintShop;
  onBackToDashboard: () => void;
}

export const ShopSettings: React.FC<ShopSettingsProps> = ({
  shop,
  onBackToDashboard,
}) => {
  const [phone, setPhone] = useState(shop.phone || '');
  const [address, setAddress] = useState(shop.address || '');
  const [city, setCity] = useState(shop.city || '');
  const [isActive, setIsActive] = useState(shop.is_active);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(shop.shop_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
      <button
        onClick={onBackToDashboard}
        className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#F97316] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
              Shop Profile Configuration
            </span>
            <h1 className="text-2xl font-black text-[#1F2937]">{shop.shop_name}</h1>
          </div>
          <span className="text-xs text-gray-400">Registered {new Date(shop.created_at).toLocaleDateString()}</span>
        </div>

        {/* Shop Code Display Box */}
        <div className="bg-[#FFF7ED] border-2 border-[#EA580C]/30 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#EA580C]">
              Permanent Shop Code
            </p>
            <p className="text-3xl font-black text-[#EA580C] tracking-widest mt-0.5">
              {shop.shop_code}
            </p>
          </div>
          <button
            onClick={copyCode}
            className="px-4 py-2 bg-white border border-orange-300 hover:bg-orange-50 text-[#EA580C] font-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-2xs"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Code'}</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Owner Name
              </label>
              <input
                type="text"
                disabled
                value={shop.owner_name}
                className="w-full px-3.5 py-2.5 text-sm font-semibold bg-gray-100 border border-gray-200 rounded-xl text-gray-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                Business Email
              </label>
              <input
                type="text"
                disabled
                value={shop.email}
                className="w-full px-3.5 py-2.5 text-sm font-semibold bg-gray-100 border border-gray-200 rounded-xl text-gray-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Shop Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
            />
          </div>

          {/* Active Status Toggle */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1F2937]">Accepting Customer Print Jobs</p>
              <p className="text-[11px] text-gray-500">When disabled, customers entering code will be notified shop is inactive.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#16A34A]"></div>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1F2937] hover:bg-black text-white font-black py-3.5 rounded-2xl transition-all shadow-md text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#F97316]" />
            <span>{saved ? 'Settings Saved Successfully!' : 'Save Profile Changes'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
