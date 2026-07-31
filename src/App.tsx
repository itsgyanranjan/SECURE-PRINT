import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { CustomerUploadFlow } from './components/CustomerUploadFlow';
import { TrackJobModal } from './components/TrackJobModal';
import { ShopRegistration } from './components/ShopRegistration';
import { ShopLogin } from './components/ShopLogin';
import { ShopDashboard } from './components/ShopDashboard';
import { ShopSettings } from './components/ShopSettings';
import { AboutUs } from './components/AboutUs';
import { HowItWorks } from './components/HowItWorks';
import { AdminOverview } from './components/AdminOverview';
import { PrintShop, PrintJob } from './types';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [shop, setShop] = useState<PrintShop | null>(() => {
    const saved = localStorage.getItem('secureprint_shop');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string>(() => {
    return localStorage.getItem('secureprint_token') || '';
  });

  const [targetShopCode, setTargetShopCode] = useState<string>('');
  const [trackJobId, setTrackJobId] = useState<string>('');
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);

  useEffect(() => {
    if (shop) {
      localStorage.setItem('secureprint_shop', JSON.stringify(shop));
    } else {
      localStorage.removeItem('secureprint_shop');
    }
    if (token) {
      localStorage.setItem('secureprint_token', token);
    } else {
      localStorage.removeItem('secureprint_token');
    }
  }, [shop, token]);

  const handleShopAuthSuccess = (loggedShop: PrintShop, authToken: string) => {
    setShop(loggedShop);
    setToken(authToken);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setShop(null);
    setToken('');
    setCurrentView('home');
  };

  const handleStartUpload = (shopCode: string) => {
    setTargetShopCode(shopCode);
    setCurrentView('send-file');
  };

  const handleTrackJob = (jobId: string) => {
    setTrackJobId(jobId);
    setCurrentView('track-job');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1F2937] font-sans flex flex-col selection:bg-[#FFF7ED] selection:text-[#EA580C]">
      {/* Navigation Header */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        shop={shop}
        onLogout={handleLogout}
      />

      {/* Admin Trigger Strip */}
      <div className="bg-[#1F2937] text-white px-4 py-1.5 text-[11px] font-bold flex justify-between items-center">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
            <span className="text-gray-300">Secure File Transmission Network Active</span>
          </div>
          <button
            onClick={() => setShowAdminModal(true)}
            className="text-[#F97316] hover:underline flex items-center gap-1 font-bold"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Operations & Deletion Audit</span>
          </button>
        </div>
      </div>

      {/* Main View Container */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeHero
            onStartUpload={handleStartUpload}
            onTrackJob={handleTrackJob}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'send-file' && (
          <CustomerUploadFlow
            initialShopCode={targetShopCode}
            onJobCreated={(job: PrintJob) => setTrackJobId(job.job_id)}
            onTrackJob={handleTrackJob}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'track-job' && (
          <TrackJobModal
            initialJobId={trackJobId}
            onBackToHome={() => setCurrentView('home')}
          />
        )}

        {currentView === 'how-it-works' && (
          <HowItWorks setCurrentView={setCurrentView} />
        )}

        {currentView === 'about' && (
          <AboutUs setCurrentView={setCurrentView} />
        )}

        {currentView === 'shop-login' && (
          <ShopLogin
            onLoginSuccess={handleShopAuthSuccess}
            onSwitchToRegister={() => setCurrentView('shop-register')}
          />
        )}

        {currentView === 'shop-register' && (
          <ShopRegistration
            onRegisterSuccess={handleShopAuthSuccess}
            onSwitchToLogin={() => setCurrentView('shop-login')}
          />
        )}

        {currentView === 'dashboard' && shop && (
          <ShopDashboard
            shop={shop}
            token={token}
            onOpenSettings={() => setCurrentView('shop-settings')}
          />
        )}

        {currentView === 'shop-settings' && shop && (
          <ShopSettings
            shop={shop}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}
      </main>

      {/* System Admin Audit Modal Overlay */}
      {showAdminModal && (
        <AdminOverview onClose={() => setShowAdminModal(false)} />
      )}

      {/* Footer */}
      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}
