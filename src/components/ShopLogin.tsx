import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, UserCheck, Key, ShieldCheck } from 'lucide-react';
import { PrintShop } from '../types';

interface ShopLoginProps {
  onLoginSuccess: (shop: PrintShop, token: string) => void;
  onSwitchToRegister: () => void;
}

export const ShopLogin: React.FC<ShopLoginProps> = ({
  onLoginSuccess,
  onSwitchToRegister,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/shops/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
      } else {
        onLoginSuccess(data.shop, data.token);
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#FFF7ED] text-[#F97316] rounded-2xl flex items-center justify-center mx-auto border border-orange-200 shadow-xs">
            <UserCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-[#1F2937]">Print Shop Portal</h1>
          <p className="text-xs text-gray-500">Log in to view incoming customer print jobs</p>
        </div>

        {error && (
          <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Shop Business Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. metro@secureprint.com"
                className="w-full pl-10 pr-4 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-4 py-2.5 text-sm font-semibold border border-gray-200 rounded-xl outline-none focus:border-[#F97316]"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-gray-300 text-[#F97316] focus:ring-[#F97316]"
              />
              <span className="text-gray-600 font-medium">Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setForgotModalOpen(true)}
              className="text-[#F97316] font-bold hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold py-3.5 rounded-2xl transition-all shadow-lg shadow-orange-500/25 text-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Sign In to Shop Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Accounts Helper */}
        <div className="bg-[#FAFAFA] p-3.5 rounded-2xl border border-gray-100 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#F97316]">
            One-Click Demo Shop Login:
          </p>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => fillDemoAccount('metro@secureprint.com')}
              className="px-2.5 py-1 bg-white border border-gray-200 hover:border-[#F97316] rounded-lg font-bold text-[#1F2937]"
            >
              Metro Print (A7K9P)
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount('quickcopy@secureprint.com')}
              className="px-2.5 py-1 bg-white border border-gray-200 hover:border-[#F97316] rounded-lg font-bold text-[#1F2937]"
            >
              QuickCopy (PR42X)
            </button>
          </div>
        </div>

        <div className="text-center pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Don't have a shop account?{' '}
            <button onClick={onSwitchToRegister} className="font-bold text-[#F97316] hover:underline">
              Register Your Shop
            </button>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-lg font-black text-[#1F2937]">Password Recovery</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              For security reasons, password resets are processed via support. Please contact support or register a new shop code.
            </p>
            <button
              onClick={() => setForgotModalOpen(false)}
              className="w-full py-2.5 bg-[#1F2937] text-white font-bold text-xs uppercase rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
