/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Wifi, WifiOff, CloudLightning, Database, Sparkles, CheckCircle2 } from 'lucide-react';

export default function PWASettings() {
  const [isReadyForInstall, setIsReadyForInstall] = useState(true);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [cachedEntries, setCachedEntries] = useState(148);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'pending'>('synced');

  const handleInstallApp = () => {
    setIsInstalled(true);
    setIsReadyForInstall(false);
  };

  const toggleOfflineMode = () => {
    setIsOfflineMode(prev => !prev);
    if (!isOfflineMode) {
      setSyncStatus('pending');
    } else {
      setSyncStatus('synced');
    }
  };

  const handleClearCache = () => {
    setCachedEntries(0);
    setTimeout(() => {
      setCachedEntries(142); // simulated self-healing Cache Storage API
    }, 1200);
  };

  return (
    <div id="pwa-settings-view" className="space-y-6">
      {/* Introduction Card */}
      <div className="p-6 bg-gradient-to-l from-indigo-900 to-slate-900 border border-slate-800 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              پیشخوان وب‌اپلیکیشن مستقل (PWA)
            </div>
            <h3 className="font-extrabold text-xl md:text-2xl">صنف‌بان برای دسترسی آفلاین و سریع شماست</h3>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
              با فعال‌سازی PWA، سامانه صنف‌بان دقیقاً همانند یک اپلیکیشن بومی روی صفحه خانه موبایل یا دسکتاپ شما نصب شده و در صورت نبود اینترنت نیز تمام اطلاعات قبلی قابل دسترسی خواهند بود.
            </p>
          </div>
          {isReadyForInstall && !isInstalled && (
            <button
              onClick={handleInstallApp}
              className="px-6 py-3 bg-gradient-to-l from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-extrabold rounded-2xl shadow-lg transition-transform active:scale-95 text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4 animate-bounce" />
              افزودن صنف‌بان به صفحه خانه
            </button>
          )}
          {isInstalled && (
            <div className="px-6 py-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-2xl flex items-center gap-2 text-sm font-bold animate-pulse">
              <CheckCircle2 className="w-5 h-5" />
              روی دستگاه شما نصب شده است
            </div>
          )}
        </div>
      </div>

      {/* Grid Status Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Connection Simulator Card */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${isOfflineMode ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
              {isOfflineMode ? <WifiOff className="w-6 h-6" /> : <Wifi className="w-6 h-6" />}
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">وضعیت اتصال به شبکه</h4>
              <p className="text-xs text-slate-500 mt-0.5">وضعیت آنلاین بودن بستر سامانه</p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">شبکه اینترنتی:</span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              isOfflineMode 
                ? 'bg-rose-100 text-rose-700' 
                : 'bg-emerald-100 text-emerald-700'
            }`}>
              {isOfflineMode ? 'قطع اتصال (شبیه‌ساز آفلاین)' : 'متصل به سرور مرکزی'}
            </span>
          </div>

          <button
            onClick={toggleOfflineMode}
            className={`w-full py-2 border rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 ${
              isOfflineMode 
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-rose-600 bg-rose-50 text-rose-700 hover:bg-rose-100'
            }`}
          >
            {isOfflineMode ? 'اتصال مجدد به شبکه' : 'ورود به حالت آفلاین'}
          </button>
        </div>

        {/* Sync Status Card */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
              <CloudLightning className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">همگام‌سازی پس‌زمینه</h4>
              <p className="text-xs text-slate-500 mt-0.5">تبادل خودکار داده با وب‌سرویس</p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">در صف پرداخت و ارسال:</span>
            <span className="text-xs font-bold text-slate-800">
              {syncStatus === 'synced' ? 'داده‌ها همگام هستند' : '۱ مورد آماده ارسال'}
            </span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-1.5">
            <div className={`h-1.5 rounded-full transition-all duration-500 ${
              syncStatus === 'synced' ? 'bg-emerald-500 w-full' : 'bg-amber-500 w-4/12'
            }`}></div>
          </div>

          <p className="text-[10px] text-slate-400 italic text-center">
            تغییرات جدول زمانی انبار در وضعیت آفلاین ذخیره شده و پس از برقراری اینترنت آپلود می‌شوند.
          </p>
        </div>

        {/* Storage Indexer Cache Card */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">حافظه پنهان آفلاین</h4>
              <p className="text-xs text-slate-500 mt-0.5">کنترل پایگاه داده محلی IndexedDB</p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">رکوردهای محلی ذخیره شده:</span>
            <span className="text-xs font-bold text-slate-800">
              {cachedEntries} رکورد صنف و محصول
            </span>
          </div>

          <button
            onClick={handleClearCache}
            disabled={cachedEntries === 0}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-50 text-xs font-semibold rounded-xl text-center border border-slate-200 transition-colors cursor-pointer"
          >
            پاکسازی و بازسازی حافظه پنهان جدید
          </button>
        </div>

      </div>

      {/* Guide Card */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
        <h4 className="font-bold text-slate-800 text-sm">مراحل نصب دستی بر روی مرورگرهای مختلف تلفن همراه</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
            <p className="font-bold text-slate-700">📱 مرورگر Google Chrome (اندروید/ویندوز)</p>
            <ol className="list-decimal pl-4 space-y-1 text-slate-500 leading-relaxed pr-2">
              <li>بر روی سه نقطه عمودی سمت چپ بالای صفحه کلیک کنید.</li>
              <li>گزینه <span className="font-bold text-slate-700">"Install App"</span> یا <span className="font-bold text-slate-700">"نصب برنامه صنف‌بان"</span> را بفشارید.</li>
              <li>صفحه تایید را فشرده و ترجیحاً چند ثانیه صبر کنید تا آیکون روی صفحه قرار گیرد.</li>
            </ol>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
            <p className="font-bold text-slate-700">🍎 مرورگر Safari (iOS / آیفون)</p>
            <ol className="list-decimal pl-4 space-y-1 text-slate-500 leading-relaxed pr-2">
              <li>دکمه <span className="font-bold text-slate-700">Share (اشتراک‌گذاری)</span> در کادر پایانی سافاری را لمس کنید.</li>
              <li>در لیست باز شده به پایین اسکرول کرده و <span className="font-bold text-slate-700">"Add to Home Screen"</span> را بزنید.</li>
              <li>عنوان صنف‌بان را تایید کرده و گزینه <span className="font-bold text-slate-700">Add</span> را نگه دارید.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
