/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Business, Category, Product, Message } from './types';

export const CATEGORIES: Category[] = [
  { id: 'grocery', name: 'خواروبار و سوپرمارکت', emoji: '🛒', color: 'bg-emerald-500', textColor: 'text-emerald-700', bgColor: 'bg-emerald-50', count: 124 },
  { id: 'clothing', name: 'پوشاک و لباس', emoji: '👕', color: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50', count: 85 },
  { id: 'shoes-bags', name: 'کیف و کفش', emoji: '👟', color: 'bg-purple-500', textColor: 'text-purple-700', bgColor: 'bg-purple-50', count: 42 },
  { id: 'real-estate', name: 'املاک و مسکن', emoji: '🏠', color: 'bg-amber-500', textColor: 'text-amber-700', bgColor: 'bg-amber-50', count: 64 },
  { id: 'jewelry', name: 'طلا، جواهر و نقره', emoji: '💍', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgColor: 'bg-yellow-50', count: 18 },
  { id: 'furniture', name: 'مبلمان و دکوراسیون', emoji: '🛋️', color: 'bg-rose-500', textColor: 'text-rose-700', bgColor: 'bg-rose-50', count: 29 },
  { id: 'it', name: 'فناوری و کامپیوتر', emoji: '💻', color: 'bg-indigo-500', textColor: 'text-indigo-700', bgColor: 'bg-indigo-50', count: 56 },
  { id: 'auto', name: 'لوازم یدکی و خودرو', emoji: '🚗', color: 'bg-slate-500', textColor: 'text-slate-700', bgColor: 'bg-slate-50', count: 37 }
];

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'b1',
    name: 'هایپرمارکت بزرگ بهارستان',
    category: 'grocery',
    rating: 4.8,
    phone: '۰۲۱-۳۳۹۸۷۶۵۴',
    address: 'تهران، میدان بهارستان، خیابان دانشسرا، پلاک ۴۲',
    description: 'تامین و توزیع کالاهای اساسی، اقلام مصرفی خانوار، صیفی‌جات تازه و لبنیات محلی با نازل‌ترین قیمت زنجیره‌ای.',
    emoji: '🛒',
    verified: true,
    city: 'تهران',
    establishedYear: 1388
  },
  {
    id: 'b2',
    name: 'بوتیک شیک‌پوشان پایتخت',
    category: 'clothing',
    rating: 4.5,
    phone: '۰۲۱-۸۸۷۶۵۴۳۲',
    address: 'تهران، خیابان ولیعصر، نرسیده به میدان ونک، مجتمع تجاری پایتخت، طبقه همکف، واحد ۱۲',
    description: 'عرضه مدرن‌ترین پوشاک مردانه و زنانه، کت و شلوارهای مجلسی و لباس اسپرت وارداتی و تولید داخل با کیفیت تضمینی.',
    emoji: '👕',
    verified: true,
    city: 'تهران',
    establishedYear: 1395
  },
  {
    id: 'b3',
    name: 'مشاورین املاک عمارت آریا',
    category: 'real-estate',
    rating: 4.7,
    phone: '۰۳۱-۳۶۲۴۵۱۲۳',
    address: 'اصفهان، خیابان خاقانی، نبش کوچه خواجه پطرس، ساختمان آریا',
    description: 'تخصصی‌ترین مرکز مشاوره، خرید، فروش، رهن و اجاره املاک مسکونی، تجاری و اداری در اصفهان همراه با تیم وکلای حقوقی مجرب.',
    emoji: '🏠',
    verified: true,
    city: 'اصفهان',
    establishedYear: 1392
  },
  {
    id: 'b4',
    name: 'گالری طلای سلطنتی شاهان',
    category: 'jewelry',
    rating: 4.9,
    phone: '۰۵۱-۳۸۴۵۶۷۸۹',
    address: 'مشهد، بلوار سجاد، پاساژ مروارید، طبقه اول، واحد ۱۰۴',
    description: 'طراحی، ساخت و فروش انواع جواهرات فاخر و طلاهای ۱۸ عیار سفارشی با کمترین کارمزد ساخت و کدهای استاندارد اتحادیه اصناف.',
    emoji: '💍',
    verified: true,
    city: 'مشهد',
    establishedYear: 1400
  },
  {
    id: 'b5',
    name: 'صنایع چوب و دکوراسیون ماندگار',
    category: 'furniture',
    rating: 4.2,
    phone: '۰۷۱-۳۲۲۸۰۹۰۹',
    address: 'شیراز، خیابان وصال شیرازی، حدفاصل فرعی سوم و چهارم، پلاک ۱۸',
    description: 'عرضه‌کننده سرویس خواب، مبلمان استیل و راحتی، میزهای پذیرایی چوبی درجه یک با ضمانت‌نامه کتبی ۳۶ ماهه.',
    emoji: '🛋️',
    verified: false,
    city: 'شیراز',
    establishedYear: 1397
  },
  {
    id: 'b6',
    name: 'فروشگاه کامپیوتر و دیجیتال آراد',
    category: 'it',
    rating: 4.6,
    phone: '۰۲۱-۶۶۴۱۲۳۴۵',
    address: 'تهران، خیابان جمهوری، تقاطع حافظ، پاساژ علاءالدین، طبقه دوم، واحد ۲۴۱',
    description: 'مرکز معتبر تامین لپ‌تاپ‌های گیمینگ و اداری، قطعات تخصصی سخت‌افزار، تبلت و لوازم جانبی هوشمند با گارانتی‌های اصلی.',
    emoji: '💻',
    verified: true,
    city: 'تهران',
    establishedYear: 1394
  },
  {
    id: 'b7',
    name: 'قطعات یدکی خودرو کار پارت پلاس',
    category: 'auto',
    rating: 4.3,
    phone: '۰۴۱-۳۵۵۶۷۸۹۰',
    address: 'تبریز، بلوار ۷ تیر، بازار ابزار و یدکی خودرو، پلاک ۸۵',
    description: 'واردکننده مستقیم دیسک و صفحه، شمع، لنت و فیلترهای خودروهای داخلی و ژاپنی با کدهای تایید هولوگرام اتحادیه لوازم یدکی.',
    emoji: '🚗',
    verified: false,
    city: 'تبریز',
    establishedYear: 1399
  },
  {
    id: 'b8',
    name: 'فروشگاه کفش چرم دست‌دوز تبریز',
    category: 'shoes-bags',
    rating: 4.9,
    phone: '۰۴۱-۳۳۳۴۵۶۷۸',
    address: 'تبریز، بازار بزرگ سرپوشیده، راسته کفش‌فروشان، پلاک ۳',
    description: 'تبلور اصالت و کیفیت چرم صد درصد طبیعی گاوی. دوخت کاملاً دستی جفت به جفت با زیره‌های باکیفیت چرمی ارتوپدیک.',
    emoji: '👟',
    verified: true,
    city: 'تبریز',
    establishedYear: 1375
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'برنج هاشمی درجه یک (۱۰ کیلوگرم)', category: 'grocery', price: 1250000, stock: 45, code: 'HSH-88', lastUpdated: '۱۴۰۵/۰۳/۰۱' },
  { id: 'p2', name: 'روغن آفتابگردان مایع ۳ لیتری', category: 'grocery', price: 290000, stock: 120, code: 'OIL-41', lastUpdated: '۱۴۰۵/۰۲/۲۸' },
  { id: 'p3', name: 'چای عطری لاهیجان ۵۰۰ گرمی', category: 'grocery', price: 180000, stock: 0, code: 'TEA-78', lastUpdated: '۱۴۰۵/۰۲/۲۹' },
  { id: 'p4', name: 'کت و شلوار مجلسی دیپلمات مردانه', category: 'clothing', price: 6800000, stock: 12, code: 'SUIT-09', lastUpdated: '۱۴۰۵/۰۳/۰۲' },
  { id: 'p5', name: 'پیراهن نخی آستین‌کوتاه بهاره', category: 'clothing', price: 450000, stock: 55, code: 'SHRT-22', lastUpdated: '۱۴۰۵/۰۲/۲۵' },
  { id: 'p6', name: 'لپ‌تاپ گیمینگ ایسوس ROG Strix', category: 'it', price: 82000000, stock: 4, code: 'ROG-G513', lastUpdated: '۱۴۰۵/۰۳/۰۲' },
  { id: 'p7', name: 'مانیتور اداری جی‌پلاس ۲۴ اینچ FHD', category: 'it', price: 5400000, stock: 0, code: 'MON-GP24', lastUpdated: '۱۴۰۵/۰۳/۰۱' },
  { id: 'p8', name: 'مبل کلاسیک ماریو ۹ نفره با میز', category: 'furniture', price: 48000000, stock: 3, code: 'SOFA-MAR', lastUpdated: '۱۴۰۵/۰۲/۱۵' }
];

export const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', sender: 'user', text: 'سلام وقت بخیر، آیا شعبه بهارستان امروز بعد از ظهر باز هست؟', time: '۱۰:۳۰', senderName: 'علی علوی' },
  { id: 'm2', sender: 'admin', text: 'درود بر شما. بله هایپرمارکت بهارستان امروز تا ساعت ۲۲:۳۰ یکسره باز است در خدمت شما هستیم.', time: '۱۰:۳۵', senderName: 'پشتیبان صنف‌بان' },
  { id: 'm3', sender: 'user', text: 'بسیار عالی، برنج هاشمی گونی ۱۰ کیلویی موجود دارید؟', time: '۱۰:۳۶', senderName: 'علی علوی' },
  { id: 'm4', sender: 'admin', text: 'بله کامپکت جدید شارژ شده و با تخفیف ویژه دوره موجود است.', time: '۱۰:۳۹', senderName: 'پشتیبان صنف‌بان' },
  { id: 'm5', sender: 'user', text: 'سلام، آدرس دقیق بوتیک شیک‌پوشان در مرکز خرید پایتخت کجاست؟', time: '۱۳:۱۵', senderName: 'زهرا مهدوی' },
  { id: 'm6', sender: 'admin', text: 'سلام خانم مهدوی گرامی. ورودی اصلی، طبقه همکف، راهروی شرقی، واحد ۱۲. تابلوی بوتیک نصب است.', time: '۱۳:۲۲', senderName: 'پشتیبان صنف‌بان' }
];
