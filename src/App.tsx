/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_BUSINESSES, INITIAL_PRODUCTS, INITIAL_MESSAGES } from './data';
import { Business, Product, Message, UserSession } from './types';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import LoginModal from './components/LoginModal';

export default function App() {
  // Database States
  const [businesses, setBusinesses] = useState<Business[]>(INITIAL_BUSINESSES);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);

  // Router view toggle: 'landing' or 'dashboard'
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  // Authenticated Session State
  const [session, setSession] = useState<UserSession>({
    name: '',
    phone: '',
    role: 'guest',
    isLoggedIn: false
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(
    '💎 به سامانه صنف‌بان خوش آمدید. طرح اولیه برای ارزیابی PWA و مدیریت انبار دایر شد.'
  );

  // Close banner notice after some seconds
  useEffect(() => {
    if (bannerNotice) {
      const timer = setTimeout(() => {
        setBannerNotice(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [bannerNotice]);

  const handleLoginSuccess = (newSession: UserSession) => {
    setSession(newSession);
    setBannerNotice(`🎉 ورود موفقیت‌آمیز کاربر: ${newSession.name} به پیشخوان صنف‌بان.`);
    
    // Automatically transition to workspace for immediate agile evaluation!
    setView('dashboard');
  };

  const handleLogout = () => {
    setSession({
      name: '',
      phone: '',
      role: 'guest',
      isLoggedIn: false
    });
    setBannerNotice('🔒 خروج از حساب کاربری انجام گرفت.');
    setView('landing');
  };

  const handleGoToDashboard = () => {
    if (session.isLoggedIn) {
      setView('dashboard');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <div className="font-sans min-h-screen text-slate-800 antialiased bg-slate-50 flex flex-col relative">
      
      {/* Banner Notifications */}
      {bannerNotice && (
        <div id="banner-notification-bar" className="bg-indigo-600 text-white text-xs font-bold py-2.5 px-4 text-center relative z-50 flex items-center justify-between shadow-md">
          <div className="flex-1 text-center">
            {bannerNotice}
          </div>
          <button 
            onClick={() => setBannerNotice(null)}
            className="text-white/80 hover:text-white font-extrabold focus:outline-none cursor-pointer"
            aria-label="بستن اعلان"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Layout Routing */}
      <div className="flex-1 transition-all duration-300">
        {view === 'landing' ? (
          <LandingPage
            businesses={businesses}
            onLoginClick={() => setIsLoginModalOpen(true)}
            session={session}
            onLogout={handleLogout}
            onGoToDashboard={handleGoToDashboard}
          />
        ) : (
          <AdminDashboard
            session={session}
            onLogout={handleLogout}
            onBackToHome={() => setView('landing')}
            products={products}
            setProducts={setProducts}
            businesses={businesses}
            setBusinesses={setBusinesses}
            initialMessages={messages}
          />
        )}
      </div>

      {/* Interactive Account Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
