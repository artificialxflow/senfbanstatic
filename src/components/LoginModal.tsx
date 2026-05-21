/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Lock, Phone, Store, CreditCard, ShieldCheck } from 'lucide-react';
import { UserSession } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (session: UserSession) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [storeName, setStoreName] = useState('');
  const [unionCode, setUnionCode] = useState('');
  const [role, setRole] = useState<'admin' | 'guest'>('admin');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || !password) {
      setError('لطفاً شماره همراه و رمز عبور را وارد نمایید.');
      return;
    }

    // Dynamic clean session creation
    onLoginSuccess({
      name: role === 'admin' ? (phone === '09123456789' ? 'مهندس رضایی (مدیر صنف)' : 'مدیر کسب‌وکار') : 'کاربر مهمان',
      phone: phone,
      role: role,
      isLoggedIn: true
    });
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!storeName || !phone || !unionCode || !password) {
      setError('تکمیل تمامی فیلدهای الزامی برای ثبت صنف اجباری است.');
      return;
    }

    if (phone.length < 11) {
      setError('شماره تلفن همراه باید حداقل ۱۱ رقم باشد.');
      return;
    }

    // Register sets them up as Admin of their newly created store!
    onLoginSuccess({
      name: `پشتیبان ${storeName}`,
      phone: phone,
      role: 'admin',
      isLoggedIn: true
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        id="login-modal-container"
        className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
            <h3 className="font-bold text-slate-800 text-lg">احراز هویت پیشخوان صنف‌بان</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => { setTab('login'); setError(''); }}
            className={`w-1/2 py-3 text-center font-medium text-sm transition-colors border-b-2 ${
              tab === 'login' 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/40' 
                : 'border-transparent text-slate-500 hover:bg-slate-50'
            }`}
          >
            ورود اعضای اصناف
          </button>
          <button
            onClick={() => { setTab('register'); setError(''); }}
            className={`w-1/2 py-3 text-center font-medium text-sm transition-colors border-b-2 ${
              tab === 'register' 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/40' 
                : 'border-transparent text-slate-500 hover:bg-slate-50'
            }`}
          >
            ثبت‌نام فروشگاه جدید
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs font-semibold">
              ⚠️ {error}
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شماره همراه تماس</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="tel"
                    placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    dir="ltr"
                    className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">رمز نمونه برای آزمایش دلخواه است.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">گذرواژه پنل</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    dir="ltr"
                    className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">سطح کاربری جهت تست</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`py-2 px-3 border rounded-xl text-xs font-medium transition-colors ${
                      role === 'admin' 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold' 
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    پنل ادمین (مدیر صنف)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('guest')}
                    className={`py-2 px-3 border rounded-xl text-xs font-medium transition-colors ${
                      role === 'guest' 
                        ? 'border-amber-600 bg-amber-50 text-amber-700 font-bold' 
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    پنل کلاینت (عضو صنف)
                  </button>
                </div>
              </div>

              <button
                type="submit"
                id="btn-login-submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-indigo-650/20 transition-all duration-150 text-sm mt-3"
              >
                ورود ایمن به پیشخوان
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نام صنف یا واحد صنفی</label>
                <div className="relative">
                  <Store className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    placeholder="مثال: فروشگاه لوستر پارس"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شماره پروانه کسب (اتحادیه)</label>
                <div className="relative">
                  <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    placeholder="مثال: ۱۲۴۵۷۸۹۳۰"
                    value={unionCode}
                    onChange={(e) => setUnionCode(e.target.value)}
                    dir="ltr"
                    className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شماره همراه جهت تایید نهایی</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="tel"
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    dir="ltr"
                    className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">تنظیم رمز عبور دلخواه</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    dir="ltr"
                    className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50"
                  />
                </div>
              </div>

              <p className="text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2 border border-slate-100 rounded-lg">
                ⚠️ با ثبت‌نام اولیه، برای تأیید صحت پروانه کسب اتحادیه، مستندات شما مورد بررسی کارشناسان صنف‌بان قرار خواهد گرفت.
              </p>

              <button
                type="submit"
                id="btn-register-submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-600/20 transition-all duration-150 text-sm mt-3"
              >
                ثبت صنف و دریافت دسترسی مدیریت
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
