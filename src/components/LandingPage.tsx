/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Phone, Star, CheckCircle, ShieldAlert, Award, Grid, Sparkles, LogIn, LogOut, ArrowLeft, RefreshCw, MessageSquare, Briefcase } from 'lucide-react';
import { Business, Category, UserSession } from '../types';
import { CATEGORIES } from '../data';

interface LandingPageProps {
  businesses: Business[];
  onLoginClick: () => void;
  session: UserSession;
  onLogout: () => void;
  onGoToDashboard: () => void;
}

export default function LandingPage({ businesses, onLoginClick, session, onLogout, onGoToDashboard }: LandingPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cityFilter, setCityFilter] = useState<string>('همه');

  // Filter businesses in real-time
  const filteredBusinesses = businesses.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory ? b.category === selectedCategory : true;
    const matchesCity = cityFilter === 'همه' ? true : b.city === cityFilter;

    return matchesSearch && matchesCategory && matchesCity;
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setCityFilter('همه');
  };

  const getCategoryName = (catId: string) => {
    return CATEGORIES.find(c => c.id === catId)?.name || 'دیگر اصناف';
  };

  return (
    <div id="landing-container" className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* Public Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xl shadow-lg shadow-indigo-200">
              ص‌ب
            </div>
            <div>
              <span className="block font-black text-slate-800 text-lg leading-tight">صنف‌بان</span>
              <span className="block text-[10px] text-indigo-600 font-bold tracking-wider">پیشخوان مدرن اصناف کشور</span>
            </div>
          </div>

          {/* Nav links Desktop */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-500">
            <button onClick={handleResetFilters} className="hover:text-indigo-600 transition-colors cursor-pointer">صفحه اصلی</button>
            <a href="#about-section" className="hover:text-indigo-600 transition-colors">درباره صنف‌بان</a>
            <a href="#categories-section" className="hover:text-indigo-600 transition-colors">صنایع و دسته‌بندی‌ها</a>
            <a href="#directory-section" className="hover:text-indigo-600 transition-colors">لیست اصناف فعال</a>
          </nav>

          {/* Action Login Board */}
          <div className="flex items-center gap-2">
            {!session.isLoggedIn ? (
              <button
                onClick={onLoginClick}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl shadow-md shadow-indigo-100 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                ورود / ثبت‌نام اصناف
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onGoToDashboard}
                  className="px-4 py-2 bg-gradient-to-l from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" />
                  ورود به پنل {session.role === 'admin' ? 'مدیریت' : 'کلاینت'}
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 border border-slate-200 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-all"
                  title="خروج از حساب"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-l from-indigo-700 to-indigo-600 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-indigo-800 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium border border-white/20 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5" />
            اتصال بدون واسطه به شبکه‌ی جامع اصناف، بازارها و اتحادیه‌های تجاری کشور
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            فردا را امروز به کسب‌و‌کار صنفی خود بیاورید
          </h1>
          
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            سامانه یکپارچه <span className="text-indigo-200 font-extrabold">صنف‌بان</span> با فعال‌سازی نسخه PWA آفلاین، پیگیری مستقیم چت بین شهروندان و مدیران، و انبارداری پویا، بستر رشد سنتی‌ترین تا مدرن‌ترین زنجیره بازارهای کشور است.
          </p>

          {/* Core Interactive Search console */}
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl border border-slate-100 flex flex-col sm:flex-row gap-2 mt-8">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute right-3 top-3" />
              <input
                type="text"
                placeholder="جستجوی نام فروشگاه، خدمات، صنف یا محلہ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-right text-slate-800 pr-10 pl-3 py-2.5 rounded-xl border-none focus:outline-none focus:ring-0 text-sm"
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="px-3 py-1 text-slate-700 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none"
              >
                <option value="همه">همه شهرها</option>
                <option value="تهران">تهران</option>
                <option value="اصفهان">اصفهان</option>
                <option value="مشهد">مشهد</option>
                <option value="شیراز">شیراز</option>
                <option value="تبریز">تبریز</option>
              </select>

              <button
                onClick={() => setSelectedCategory(null)}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer whitespace-nowrap"
              >
                پایش زنده
              </button>
            </div>
          </div>
          
          {searchQuery && (
            <p className="text-xs text-indigo-200">
              درحال نمایش نتایج جستجو به ازای: "{searchQuery}" در {cityFilter !== 'همه' ? `شهر ${cityFilter}` : 'کل کشور'}
            </p>
          )}
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-black text-slate-800">دسته‌بندی‌های تحت پوشش سامانه</h2>
            <p className="text-xs text-slate-500 mt-1">تعداد بالای رکوردهای ثبت شده در اتحادیه‌های تخصصی سراسر کشور</p>
          </div>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              نمایش همه دسته‌ها
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-2xl border transition-all text-center flex flex-col items-center justify-center gap-2 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 shadow-sm'
                  : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-sm text-slate-700'
              }`}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs font-bold leading-tight block">{cat.name}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${cat.textColor} ${cat.bgColor}`}>
                {cat.count} صنف
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Directory & Sidebar layout */}
      <section id="directory-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Business feed - 8 cols */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
              <Grid className="w-4.5 h-4.5 text-indigo-600" />
              دفتر اصناف صنفی فعال کشور ({filteredBusinesses.length} مورد)
            </h3>
            {selectedCategory && (
              <span className="px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-800 font-extrabold text-xs rounded-full animate-fade-in">
                صنف: {getCategoryName(selectedCategory)}
              </span>
            )}
          </div>

          {filteredBusinesses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredBusinesses.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border border-slate-200/80 rounded-2xl hover:border-indigo-500/45 p-5 transition-all duration-200 hover:shadow-md flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    {/* Title Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{b.emoji}</span>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-800">{b.name}</h4>
                          <span className="text-[10px] text-slate-400 block h-4">{getCategoryName(b.category)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 rounded-lg px-2 py-0.5 border border-amber-100 shrink-0">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-black text-slate-700">{b.rating}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed h-[40px]">
                      {b.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{b.address}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{b.phone}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                    {b.verified ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold border border-emerald-200">
                        <CheckCircle className="w-3 h-3" />
                        مورد تأیید اتحادیه
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-medium border border-slate-200">
                        در انتظار بازرسی
                      </span>
                    )}

                    <span className="text-[10px] text-slate-400 font-medium">
                      تأسیس: {b.establishedYear} هجری شمسی
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 flex flex-col items-center justify-center gap-3">
              <ShieldAlert className="w-12 h-12 text-amber-500" />
              <h4 className="font-bold text-slate-800 text-sm">موردی برای نمایش یافت نشد!</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                هیچ کدام از واحدهای صنفی تطابق درستی با فیلترهای جستجوی شما نداشتند.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-colors"
              >
                انصراف و لغو اعمال فیلترها
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Informative panel about features - 4 cols */}
        <div id="about-section" className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-3xl space-y-5">
            <h4 className="font-extrabold text-sm text-slate-800 border-b border-slate-100 pb-2">۳ ویژگی ممتاز صنف‌بان</h4>
            
            {/* Feature 1 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <span className="font-bold text-xs font-mono">🛒</span>
              </div>
              <div className="space-y-1">
                <h5 className="font-bold text-xs text-slate-800">بروزرسانی زنده موجودی صنف</h5>
                <p className="text-[11px] text-slate-500 leading-normal">رویت آنی اینکه کالاها و مایحتاج روزمره یا تخصصی در انبار صنف دایر هست یا ناموجود بدون نیاز به مراجعات مکرر.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h5 className="font-bold text-xs text-slate-800">ارتباط امن و مستقیم چت</h5>
                <p className="text-[11px] text-slate-500 leading-normal">انتقال پیام میان شهروند خریدار و دبیرخانه صنف پاسخگو با کدهای تایید رسمی اتحادیه‌های شهرستان مربوطه.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <span className="font-bold text-xs font-mono">📱</span>
              </div>
              <div className="space-y-1">
                <h5 className="font-bold text-xs text-slate-800">فناوری وب‌اپلیکیشن مستقل (PWA)</h5>
                <p className="text-[11px] text-slate-500 leading-normal">امکان پیمایش و مرور کاتالوگ فروشگاه‌ها در مترو، بیابان یا قطع سراسری اینترنت به کمک حافظه پنهان محلی هوشمند.</p>
              </div>
            </div>
          </div>

          {/* Quick Notice Card */}
          <div className="p-6 bg-gradient-to-tr from-indigo-50 to-indigo-100/50 border border-indigo-100 rounded-3xl">
            <h4 className="font-bold text-xs text-indigo-800 flex items-center gap-1">
              <Award className="w-4 h-4 text-indigo-600" />
              جهت ورود آزمایشی به مدیریت صنف‌بان
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed mt-2">
              بخش ورود اعضا در هدر را فشرده و تحت عنوان «مدیر صنف» رویه شبیه‌سازی را کلیک نمایید تا ساخت جدول آمار، چت و مخزن انبار صنف فعال گردد.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-14 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                صب
              </div>
              <span className="font-black text-white text-base">صنف‌بان (SenfBan)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              مرجع معتمد پایش الکترونیک و ارتباط بی‌واسطه واحدهای صنفی به بازار دیجیتال کشور با رویکرد PWA و آفلاین اول.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">اتحادیه‌های صنف همکار</h4>
            <ul className="text-xs space-y-2 text-slate-400">
              <li>اتحادیه کشوری طلا، جواهر و دکوراسیون طلایی</li>
              <li>اتحادیه صنف خواربار و هایپرمارکت‌های زنجیره‌ای</li>
              <li>سازمان نصر رایانه‌ای و صنف فناوری اطلاعات پایتخت</li>
              <li>صنف صادرکنندگان پوشاک فاخر چرمی تبریز</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">ارتباط با پشتیبانی سامانه صنف‌بان</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              تلفن پشتیبانی کلان‌شهرها: ۰۲۱-۹۱۰۰۱۲۳۴<br />
              پشتیبان تلگرامی: @SenfBan_Support<br />
              توسعه با افتخار در پیشخوان سراسری کل کشور (تست PWA فعال)
            </p>
          </div>
        </div>
        
        <div className="border-t border-slate-800 text-center py-4 text-[10px] text-slate-500">
          تمامی حقوق محفوظ و تحت نظر اتحادیه عالی اصناف کشور پیاده‌سازی شده است. پلتفرم سال ۲۰۲۶ میلادی.
        </div>
      </footer>
    </div>
  );
}
