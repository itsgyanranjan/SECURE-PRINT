import React, { useState } from 'react';
import { Building, ShieldCheck, Copy, Check, ArrowRight, Lock, UserCheck } from 'lucide-react';
import { PrintShop } from '../types';

interface ShopRegistrationProps {
  onRegisterSuccess: (shop: PrintShop, token: string) => void;
  onSwitchToLogin: () => void;
}

export const ShopRegistration: React.FC<ShopRegistrationProps> = ({
  onRegisterSuccess,
  onSwitchToLogin,
}) => {
  const [formData, setFormData] = useState({
    shop_name: '',
    owner_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [registeredShop, setRegisteredShop] = useState<PrintShop | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.shop_name || !formData.owner_name || !formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/shops/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed.');
      } else {
        setRegisteredShop(data.shop);
        onRegisterSuccess(data.shop, data.token);
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyShopCode = () => {
    if (registeredShop) {
      navigator.clipboard.writeText(registeredShop.shop_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl space-y-6">
        {!registeredShop ? (
          <>
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full border border-orange-200">
                Print Shop Onboarding
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937]">Register Your Print Shop</h1>
              <p className="text-xs text-gray-500">
                Receive a unique 4-5 digit shop code to accept secure document uploads from customers.
              </p>
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Shop Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.shop_name}
                    onChange={(e) => setFormData({ ...formData, shop_name: e.target.value })}
                    placeholder="e.g. Metro Print Solutions"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Owner Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.owner_name}
                    onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. shop@secureprint.com"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +1 555-0192"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. 104 Main Street"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Metropolis"
                    className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Create password"
                  className="w-full px-3.5 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold py-3.5 rounded-2xl transition-all shadow-lg shadow-orange-500/25 text-sm flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Register & Generate Shop Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Already have a shop account?{' '}
                <button onClick={onSwitchToLogin} className="font-bold text-[#F97316] hover:underline">
                  Sign In
                </button>
              </p>
            </div>
          </>
        ) : (
          /* Registration Success Banner with Generated Code */
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-[#FFF7ED] text-[#F97316] rounded-3xl flex items-center justify-center mx-auto border border-orange-200 shadow-md">
              <ShieldCheck className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#16A34A] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Registration Complete
              </span>
              <h2 className="text-2xl font-black text-[#1F2937] mt-3">Welcome to SecurePrint!</h2>
              <p className="text-xs text-gray-500 mt-1">Your shop account is active and ready.</p>
            </div>

            <div className="bg-[#FFF7ED] border-2 border-[#EA580C] p-6 rounded-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                Your Unique SecurePrint Shop Code
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl font-black tracking-widest text-[#EA580C]">
                  {registeredShop.shop_code}
                </span>
                <button
                  onClick={copyShopCode}
                  className="p-2.5 bg-white border border-orange-300 rounded-xl text-[#EA580C] shadow-2xs hover:bg-orange-50"
                  title="Copy Shop Code"
                >
                  {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-600 bg-white/70 p-2.5 rounded-xl border border-orange-100 font-medium">
                ⚠️ Share this code only with your counter customers so they can send files directly to your dashboard.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
