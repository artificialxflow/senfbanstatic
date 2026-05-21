/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  MessageCircle, 
  Smartphone, 
  LogOut, 
  Menu, 
  X, 
  Users, 
  Activity, 
  FileText, 
  ChevronRight, 
  Globe, 
  Award, 
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Product, Message, UserSession, Business } from '../types';
import InventoryManager from './InventoryManager';
import ChatWidget from './ChatWidget';
import PWASettings from './PWASettings';

interface AdminDashboardProps {
  session: UserSession;
  onLogout: () => void;
  onBackToHome: () => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  businesses: Business[];
  setBusinesses: React.Dispatch<React.SetStateAction<Business[]>>;
  initialMessages: Message[];
}

export default function AdminDashboard({ 
  session, 
  onLogout, 
  onBackToHome, 
  products, 
  setProducts,
  businesses,
  setBusinesses,
  initialMessages
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'chat' | 'pwa'>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pdfMessage, setPdfMessage] = useState<string | null>(null);

  // Stats
  const totalStockItems = products.reduce((acc, p) => acc + p.stock, 0);
  const outOfStockCount = products.filter(p => p.stock === 0).length;
  const verifiedStoresCount = businesses.filter(b => b.verified).length;

  return (
    <div className="min-h-screen bg-slate-100 flex relative font-sans text-slate-800">
      
      {/* Mobile Toggle Button */}
      <div className="lg:hidden absolute top-4 right-4 z-40 bg-white p-2 rounded-xl shadow-md border border-slate-200">
        <button
          onClick={() => setSidebarOpen(prev => !prev)}
          className="text-slate-700 hover:text-indigo-600 focus:outline-none cursor-pointer"
          aria-label={sidebarOpen ? "بستن منو" : "بازکردن منو"}
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Collapsible Vertical Sidebar - Right Aligned (RTL) */}
      <aside
        className={`w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col h-screen fixed lg:sticky top-0 right-0 z-30 transition-transform duration-300 ease-in-out border-l border-slate-800 shadow-xl ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-extrabold text-base">
              ص‌ب
            </div>
            <div>
              <span className="block font-black text-white text-base leading-none">صنف‌بان</span>
              <span className="block text-[9px] text-indigo-400 font-bold mt-1">پیشخوان مدیریت و کنترل</span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 bg-slate-800 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Info Bar */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-800 font-black text-xs shrink-0 select-none">
            {session.name.substring(0, 1)}
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-bold text-white truncate">{session.name}</span>
            <span className="block text-[9px] text-emerald-400 font-semibold mt-0.5">سمت: دبیر صنف همگام</span>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          
          <button
            onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }}
            className={`w-full text-right p-3 rounded-xl transition-all text-xs font-bold flex items-center gap-3 cursor-pointer ${
              activeTab === 'overview' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                : 'hover:bg-slate-800 hover:text-white text-slate-400'
            }`}
          >
            <LayoutDashboard className="w-4.5 h-4.5" />
            پیشخوان و آمار اصناف
          </button>

          <button
            onClick={() => { setActiveTab('inventory'); setSidebarOpen(false); }}
            className={`w-full text-right p-3 rounded-xl transition-all text-xs font-bold flex items-center gap-3 cursor-pointer ${
              activeTab === 'inventory' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                : 'hover:bg-slate-800 hover:text-white text-slate-400'
            }`}
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            انبارداری و محصولات
          </button>

          <button
            onClick={() => { setActiveTab('chat'); setSidebarOpen(false); }}
            className={`w-full text-right p-3 rounded-xl transition-all text-xs font-bold flex items-center gap-3 cursor-pointer ${
              activeTab === 'chat' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                : 'hover:bg-slate-800 hover:text-white text-slate-400'
            }`}
          >
            <MessageCircle className="w-4.5 h-4.5" />
            اتاق گفتگوی زنده
            <span className="mr-auto px-1.5 py-0.5 bg-rose-500 text-white text-[9px] rounded-full font-bold">جدید</span>
          </button>

          <button
            onClick={() => { setActiveTab('pwa'); setSidebarOpen(false); }}
            className={`w-full text-right p-3 rounded-xl transition-all text-xs font-bold flex items-center gap-3 cursor-pointer ${
              activeTab === 'pwa' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' 
                : 'hover:bg-slate-800 hover:text-white text-slate-400'
            }`}
          >
            <Smartphone className="w-4.5 h-4.5" />
            تنظیمات وب‌اپلیکیشن PWA
          </button>

        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-2">
          <button
            onClick={onBackToHome}
            className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-white rounded-xl text-xs font-bold transition-transform active:scale-95 text-center block cursor-pointer"
          >
            صفحه اصلی سایت
          </button>
          
          <button
            onClick={onLogout}
            className="w-full py-2 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            خروج از حساب مدیریت
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="flex-1 min-w-0 flex flex-col p-4 sm:p-6 lg:p-8 space-y-6 lg:mr-0 mr-0 mt-14 lg:mt-0">
        
        {/* Workspace Top Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4 bg-white/40 p-4 rounded-2xl">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">👩‍💻</span>
              <h2 className="text-xl font-extrabold text-slate-950">پنل مدیریت یکپارچه صنف‌بان</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">کنترل اطلاعات سراسری، نظارت بر تراکم بازار و بروزرسانی کانال ارتباطی اصناف</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 px-3 py-1 bg-slate-200 rounded-full">
              تقویم امروز: ۱۴۰۵/۰۳/۰۱
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="سیستم پکیج‌ها متصل"></div>
            <span className="text-[10px] text-slate-400 font-bold">بستر متصل و پایدار</span>
          </div>
        </div>

        {/* Dashboard Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* 4 Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1 */}
              <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">واحدهای صنفی ثبت شده</span>
                  <Users className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900">{businesses.length}</span>
                  <span className="text-[10px] text-emerald-600 font-bold">۹۹٪ تایید نهایی</span>
                </div>
                <p className="text-[10px] text-slate-400 italic">بروزرسانی مستقیم از سامانه مرکزی اتحادیه</p>
              </div>

              {/* Card 2 */}
              <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">کالاهای موجود سیستم</span>
                  <ShoppingBag className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900">{products.length}</span>
                  <span className="text-[10px] text-amber-600 font-bold">{outOfStockCount} مورد ناموجود</span>
                </div>
                <p className="text-[10px] text-slate-400 italic">انبار هم‌زمان هماهنگ با کلاینت‌ها</p>
              </div>

              {/* Card 3 */}
              <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-emerald-600"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">کل رکوردهای انبارداری</span>
                  <Activity className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900">{totalStockItems.toLocaleString('fa-IR')}</span>
                  <span className="text-[11px] text-slate-500">عدد کل کالاها</span>
                </div>
                <p className="text-[10px] text-slate-400 italic">میزان تبادلات ثبت شده در روز گذشته</p>
              </div>

              {/* Card 4 */}
              <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-purple-600"></div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">واحد صحت همگام‌سازی</span>
                  <Smartphone className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900">۹۸.۶٪</span>
                  <span className="text-[10px] text-indigo-600 font-bold">بسیار عالی</span>
                </div>
                <p className="text-[10px] text-slate-400 italic">عملکرد آفلاین کلاینت در مرورگرها</p>
              </div>

            </div>

            {/* Quick Informative Graph Simulator */}
            <div className="p-6 bg-white border border-slate-200 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800">تراکم تراکنش و فعالیت اصناف در ماه اخیر</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">آمارهای تجمیعی از وضعیت رضایت شهروندان و سرعت ثبت کاتالوگ</p>
                </div>
                <span className="text-xs p-1 px-2.5 bg-slate-100 text-slate-600 rounded-lg font-bold">شهروند کلاینت فعال</span>
              </div>

              {/* Columns Simulation */}
              <div className="h-44 flex items-end gap-3 pt-6 px-4">
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-slate-150 rounded-lg h-20 relative"><div className="absolute bottom-0 w-full h-8 bg-indigo-500/60 rounded-lg"></div></div>
                  <span className="text-[10px] font-bold text-slate-500">فروردین</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-slate-150 rounded-lg h-28 relative"><div className="absolute bottom-0 w-full h-16 bg-indigo-600 rounded-lg"></div></div>
                  <span className="text-[10px] font-bold text-slate-500">اردیبهشت</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-slate-150 rounded-lg h-36 relative"><div className="absolute bottom-0 w-full h-32 bg-indigo-500 rounded-lg"></div></div>
                  <span className="text-[10px] font-bold text-slate-500">خرداد (جاری)</span>
                </div>
              </div>
            </div>

            {/* Registered Businesses Quick Table */}
            <div className="p-6 bg-white border border-slate-200 rounded-3xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800">لیست اصناف ثبت‌شده تحت کدهای اختصاصی</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">فهرست اصناف تایید شده این دوره با قابلیت نظارت بر مجوز</p>
                </div>
                <div className="flex items-center gap-2">
                  {pdfMessage && (
                    <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-1.5 rounded-lg font-bold animate-pulse">
                      {pdfMessage}
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setPdfMessage('📄 گزارش صادر و به مرکز عالی اتحادیه ارسال گردید.');
                      setTimeout(() => setPdfMessage(null), 4000);
                    }}
                    className="p-1.5 px-3 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 text-[10px] font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    صدور گزارش پی‌دی‌اف
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-3 font-bold text-slate-600">نام صنف واحد تجاری</th>
                      <th className="p-3 font-bold text-slate-600">دسته</th>
                      <th className="p-3 font-bold text-slate-600">کد پروانه کسب</th>
                      <th className="p-3 font-bold text-slate-600">شهر مربوطه</th>
                      <th className="p-3 font-bold text-slate-600 text-center">وضعیت مجوز</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {businesses.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-bold text-slate-800">{b.name}</td>
                        <td className="p-3 text-slate-500">{b.category}</td>
                        <td className="p-3 font-mono">UNION-FA-{b.establishedYear}-{b.id}</td>
                        <td className="p-3">{b.city}</td>
                        <td className="p-3 text-center">
                          {b.verified ? (
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-bold border border-emerald-100">
                              تأیید فعال
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-rose-50 text-rose-700 rounded-full font-bold border border-rose-100">
                              بازرسی معلق
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Inventory Desktop Sub-tab */}
        {activeTab === 'inventory' && (
          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
            <InventoryManager products={products} setProducts={setProducts} />
          </div>
        )}

        {/* Chat Desktop Sub-tab */}
        {activeTab === 'chat' && (
          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
            <ChatWidget initialMessages={initialMessages} />
          </div>
        )}

        {/* PWA Configurations Sub-tab */}
        {activeTab === 'pwa' && (
          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
            <PWASettings />
          </div>
        )}

      </main>
    </div>
  );
}
