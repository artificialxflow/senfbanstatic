/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Plus, Edit2, RotateCcw, AlertTriangle, Trash2, Check, PackageOpen } from 'lucide-react';
import { Product } from '../types';

interface InventoryManagerProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

export default function InventoryManager({ products, setProducts }: InventoryManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'instock' | 'out' | 'low'>('all');
  
  // Modals status
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  // Add / Edit form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState('grocery');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [code, setCode] = useState('');

  // Handle forms
  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) return;

    const newPrd: Product = {
      id: 'p_' + Date.now(),
      name,
      category,
      price: Number(price) || 0,
      stock: Number(stock) || 0,
      code,
      lastUpdated: new Date().toLocaleDateString('fa-IR')
    };

    setProducts(prev => [newPrd, ...prev]);
    setIsAdding(false);
    resetForm();
  };

  const handleEditInit = (prd: Product) => {
    setIsEditing(prd.id);
    setName(prd.name);
    setCategory(prd.category);
    setPrice(prd.price);
    setStock(prd.stock);
    setCode(prd.code);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditing) return;

    setProducts(prev => prev.map(p => {
      if (p.id === isEditing) {
        return {
          ...p,
          name,
          category,
          price: Number(price) || 0,
          stock: Number(stock) || 0,
          code,
          lastUpdated: new Date().toLocaleDateString('fa-IR')
        };
      }
      return p;
    }));

    setIsEditing(null);
    resetForm();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('آیا از حذف این کالا اطمینان دارید؟')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const resetForm = () => {
    setName('');
    setCategory('grocery');
    setPrice(0);
    setStock(0);
    setCode('');
  };

  // Filter items
  const filteredProducts = products.filter(prd => {
    const matchesSearch = prd.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          prd.code.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (statusFilter === 'instock') return prd.stock > 10;
    if (statusFilter === 'out') return prd.stock === 0;
    if (statusFilter === 'low') return prd.stock > 0 && prd.stock <= 10;
    
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">مدیریت موجودی کالا و انبار</h3>
          <p className="text-xs text-slate-500 mt-1">امکان تعریف اقلام، ویرایش گنجایش انبار صنف و صدور نشانگرهای موجودی به سایت</p>
        </div>

        <button
          onClick={() => { resetForm(); setIsAdding(true); }}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md hover:shadow-indigo-600/10 transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          افزودن کالای جدید
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-center">
          <span className="block text-slate-500 text-xs font-semibold">کل ردیف‌های انبار</span>
          <span className="block text-2xl font-extrabold text-slate-800 mt-1">{products.length}</span>
        </div>
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center">
          <span className="block text-emerald-600 text-xs font-semibold">اقلام در وضعیت عالی</span>
          <span className="block text-2xl font-extrabold text-emerald-800 mt-1">
            {products.filter(p => p.stock > 10).length}
          </span>
        </div>
        <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-center">
          <span className="block text-amber-600 text-xs font-semibold">اقلام رو به اتمام (کمتر از ۱۰)</span>
          <span className="block text-2xl font-extrabold text-amber-800 mt-1 col-span-1">
            {products.filter(p => p.stock > 0 && p.stock <= 10).length}
          </span>
        </div>
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center">
          <span className="block text-rose-600 text-xs font-semibold">اقلام کاملاً ناموجود (سفارش مجدد)</span>
          <span className="block text-2xl font-extrabold text-rose-800 mt-1">
            {products.filter(p => p.stock === 0).length}
          </span>
        </div>
      </div>

      {/* Filters & Control Panel */}
      <div className="bg-white p-4 border border-slate-200 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
          <input
            type="text"
            placeholder="جستجوی کالا با نام یا شناسه..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-right pr-9 pl-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-slate-50"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              statusFilter === 'all' 
                ? 'bg-slate-800 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-100 bg-slate-50'
            }`}
          >
            همه اقلام
          </button>
          <button
            onClick={() => setStatusFilter('instock')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              statusFilter === 'instock' 
                ? 'bg-emerald-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-100 bg-emerald-50'
            }`}
          >
            دارای موجودی کافی
          </button>
          <button
            onClick={() => setStatusFilter('low')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              statusFilter === 'low' 
                ? 'bg-amber-500 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-100 bg-amber-50'
            }`}
          >
            رو به اتمام
          </button>
          <button
            onClick={() => setStatusFilter('out')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
              statusFilter === 'out' 
                ? 'bg-rose-600 text-white shadow-xs' 
                : 'text-slate-600 hover:bg-slate-100 bg-rose-50'
            }`}
          >
            کالاهای ناموجود
          </button>
        </div>
      </div>

      {/* Main Stock Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div id="table-scroll-container" className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-600 uppercase text-xs border-b border-slate-100">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold">نام کالا</th>
                <th scope="col" className="px-6 py-4 font-bold">کد سیستمی</th>
                <th scope="col" className="px-6 py-4 font-bold">بخش / دسته</th>
                <th scope="col" className="px-6 py-4 font-bold">قیمت مصرف‌کننده</th>
                <th scope="col" className="px-6 py-4 font-bold">موجودی انبار</th>
                <th scope="col" className="px-6 py-4 font-bold">وضعیت عرضه</th>
                <th scope="col" className="px-6 py-4 font-bold">تاریخ بروزرسانی</th>
                <th scope="col" className="px-6 py-4 font-bold text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((prd) => (
                  <tr key={prd.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800 whitespace-nowrap">{prd.name}</td>
                    <td className="px-6 py-4 font-mono text-xs whitespace-nowrap">{prd.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                        {prd.category === 'grocery' ? '🛒 مواد مصرفی' : prd.category === 'clothing' ? '👕 پوشاک و مد' : prd.category === 'it' ? '💻 فناوری دیجیتال' : '🛋️ مبلمان'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-900">
                      {prd.price.toLocaleString('fa-IR')} ریال
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold">
                      {prd.stock === 0 ? (
                        <span className="text-rose-600">۰ عدد</span>
                      ) : (
                        <span>{prd.stock.toLocaleString('fa-IR')} عدد</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {prd.stock > 10 ? (
                        <span className="px-2.5 py-1 text-[10px] font-extrabold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                          🟢 موجود در انبار
                        </span>
                      ) : prd.stock > 0 ? (
                        <span className="px-2.5 py-1 text-[10px] font-extrabold bg-amber-50 text-amber-700 rounded-full border border-amber-200 animate-pulse">
                          ⚠️ مرز اتمام
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[10px] font-extrabold bg-rose-50 text-rose-700 rounded-full border border-rose-200">
                          🛑 ناموجود
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 whitespace-nowrap">{prd.lastUpdated}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditInit(prd)}
                          title="ویرایش کالا"
                          className="p-1 px-2.5 text-xs text-indigo-600 hover:bg-indigo-50 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          ویرایش
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prd.id)}
                          title="حذف کالا"
                          className="p-1 px-2.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2 justify-center">
                      <PackageOpen className="w-10 h-10 text-slate-300" />
                      <span>هیچ کالایی متناسب با فیلتر جستجوی شما یافت نشد!</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modals */}
      {(isAdding || isEditing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl p-6">
            <h4 className="text-base font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
              {isAdding ? 'تعریف کالای جدید برای صنف' : 'ویرایش مشخصات کالا'}
            </h4>

            <form onSubmit={isAdding ? handleAddNewProduct : handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نام دقیق کالا</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: قابلمه چدنی سایز ۲۸"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-right p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">کد اختصاصی کالا</label>
                  <input
                    type="text"
                    required
                    placeholder="SKU-990-P"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    dir="ltr"
                    className="w-full text-right p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">دسته‌بندی صنف</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50 h-[38px]"
                  >
                    <option value="grocery">مواد خواروبار</option>
                    <option value="clothing">کت و شلوار و لباس</option>
                    <option value="it">فناوری اطلاعات</option>
                    <option value="furniture">مبلمان منزل</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">قیمت (ریال)</label>
                  <input
                    type="number"
                    required
                    value={price || ''}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    dir="ltr"
                    className="w-full text-right p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">موجودی کالا (عدد)</label>
                  <input
                    type="number"
                    required
                    value={stock || ''}
                    onChange={(e) => setStock(Number(e.target.value))}
                    dir="ltr"
                    className="w-full text-right p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setIsAdding(false); setIsEditing(null); resetForm(); }}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-xs font-semibold cursor-pointer"
                >
                  {isAdding ? 'ثبت و درج' : 'بروزرسانی نهایی'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
