/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, PhoneCall, Check, CheckCheck, User, Store, ShieldCheck, HelpCircle } from 'lucide-react';
import { Message } from '../types';

interface Contact {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isStore: boolean;
  unread: boolean;
}

const INITIAL_CONTACTS: Contact[] = [
  { id: 'c1', name: 'علی علوی (شهروند)', role: 'مشتری هایپرمارکت بهارستان', avatar: '🛒', isStore: false, unread: true },
  { id: 'c2', name: 'مدیریت بوتیک شیک‌پوشان', role: 'دبیر اتحادیه پوشاک منطقه ۳', avatar: '👕', isStore: true, unread: false },
  { id: 'c3', name: 'مسئول املاک عمارت آریا', role: 'عضو طلایی صنف مشاوران اصفهان', avatar: '🏠', isStore: true, unread: false },
  { id: 'c4', name: 'خانم زهرا مهدوی (خریدار)', role: 'مشتری گالری طلا شیک‌پوشان', avatar: '👠', isStore: false, unread: false },
];

const AUTO_REPLIES: Record<string, string[]> = {
  c1: [
    'سپاسگزارم از پاسخگویی شما. حتماً فردا برای تهیه برنج هاشمی قبل از ساعت ۱۸ خدمت می‌رسم.',
    'آیا فردا جشنواره تخفیف پاییزی شما همچنان فعال خواهد بود؟',
    'خیلی ممنون از صبوری صنف‌بان.'
  ],
  c2: [
    'سلام همکار گرامی، بخشنامه جدید تعیین نرخ مالیات ابلاغ شده است؟',
    'ممنون، در جلسه اول هفته آینده اتحادیه موضوع را پایش و مطرح خواهیم کرد.',
    'صنف‌بان برای اطلاع‌رسانی دست اول کارآمد است.'
  ],
  c3: [
    'درود بر شما، پروانه کسب ما تمدید ۲ ساله شد، چطور نشان نقره را در پروفایل فعال کنیم؟',
    'مستندات را در پانل بارگذاری خواهم کرد. سپاس فراوان از همیاری شما.'
  ],
  c4: [
    'بسیار ممنون از راهنمایی دقیق شما. کاتالوگ مدل‌های جدید را چاشنی پیام ارسال می‌کنید؟',
    'در اولین فرصت به شعبه ونک حضوری مراجعه می‌کنم.'
  ]
};

interface ChatWidgetProps {
  initialMessages: Message[];
}

export default function ChatWidget({ initialMessages }: ChatWidgetProps) {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [activeContactId, setActiveContactId] = useState('c1');
  
  // Scoped message storage for simulating separate channels
  const [chatLogs, setChatLogs] = useState<Record<string, Message[]>>({
    c1: [
      { id: 'm1', sender: 'user', text: 'سلام وقت بخیر، آیا شعبه بهارستان امروز بعد از ظهر باز هست؟', time: '۱۰:۳۰', senderName: 'علی علوی' },
      { id: 'm2', sender: 'admin', text: 'درود بر شما. بله هایپرمارکت بهارستان امروز تا ساعت ۲۲:۳۰ یکسره باز است در خدمت شما هستیم.', time: '۱۰:۳۵', senderName: 'پشتیبان صنف‌بان' },
      { id: 'm3', sender: 'user', text: 'بسیار عالی، برنج هاشمی گونی ۱۰ کیلویی موجود دارید؟', time: '۱۰:۳۶', senderName: 'علی علوی' },
      { id: 'm4', sender: 'admin', text: 'بله کامپکت جدید شارژ شده و با تخفیف ویژه دوره موجود است.', time: '۱۰:۳۹', senderName: 'پشتیبان صنف‌بان' },
    ],
    c2: [
      { id: 'm_c2_1', sender: 'user', text: 'با سلام، تغییر آدرس واحد صنفی چقدر در سامانه فیش زمان‌بر است؟', time: '۱۲:۳۰', senderName: 'مدیریت بوتیک شیک‌پوشان' },
      { id: 'm_c2_2', sender: 'admin', text: 'سلام و احترام. معمولاً کمتر از ۲۴ ساعت پس از تایید اتحادیه متبوعه، در صنف‌بان اعمال می‌گردد.', time: '۱۲:۴۰', senderName: 'پشتیبان صنف‌بان' }
    ],
    c3: [
      { id: 'm_c3_1', sender: 'user', text: 'با تشکر از ابزار کاربردی آفلاین PWA شما، سیستم همگام‌ساز بسیار عالی کار می‌کند.', time: '۰۹:۱۵', senderName: 'مسئول املاک عمارت آریا' }
    ],
    c4: [
      { id: 'm_c4_1', sender: 'user', text: 'سلام، آدرس دقیق بوتیک شیک‌پوشان در مرکز خرید پایتخت کجاست؟', time: '۱۳:۱۵', senderName: 'زهرا مهدوی' },
      { id: 'm_c4_2', sender: 'admin', text: 'سلام خانم مهدوی گرامی. ورودی اصلی، طبقه همکف، راهروی شرقی، واحد ۱۲. تابلوی بوتیک نصب است.', time: '۱۳:۲۲', senderName: 'پشتیبان صنف‌بان' }
    ]
  });

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);

  const activeContact = contacts.find(c => c.id === activeContactId) || contacts[0];
  const messages = chatLogs[activeContactId] || [];

  useEffect(() => {
    // Auto Scroll to bottom
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsgText = inputText;
    setInputText('');

    const newAdminMsg: Message = {
      id: 'm_adm_' + Date.now(),
      sender: 'admin',
      text: userMsgText,
      time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      senderName: 'پشتیبان صنف‌بان'
    };

    // Append to current log
    setChatLogs(prev => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] || []), newAdminMsg]
    }));

    // Simulate Client Reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const possibleReplies = AUTO_REPLIES[activeContactId] || ['متشکر، پیام دریافت شد و بررسی می‌گردد.'];
      const randomReply = possibleReplies[Math.floor(Math.random() * possibleReplies.length)];

      const clientReplyMsg: Message = {
        id: 'm_cl_' + Date.now(),
        sender: 'user',
        text: randomReply,
        time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        senderName: activeContact.name
      };

      setChatLogs(prev => ({
        ...prev,
        [activeContactId]: [...(prev[activeContactId] || []), clientReplyMsg]
      }));
    }, 2000);
  };

  const handleSelectContact = (id: string) => {
    setActiveContactId(id);
    setContacts(prev => prev.map(c => c.id === id ? { ...c, unread: false } : c));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 border border-slate-200 bg-white rounded-3xl overflow-hidden shadow-sm h-[600px]">
      
      {/* Contact List Sidebar - 4 cols */}
      <div className="md:col-span-4 border-l border-slate-100 flex flex-col h-full bg-slate-50">
        <div className="p-4 border-b border-slate-100 bg-white">
          <h4 className="font-extrabold text-sm text-slate-800">گفتگوهای همزمان صنف‌بان</h4>
          <p className="text-[10px] text-slate-400 mt-0.5">پایگاه ارتباطی اصناف، اتحادیه‌ها و مصرف‌کنندگان</p>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => handleSelectContact(contact.id)}
              className={`w-full text-right p-3 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                contact.id === activeContactId 
                  ? 'bg-white shadow-xs border-r-4 border-indigo-600 text-slate-900 font-semibold' 
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-slate-200/80 flex items-center justify-center text-lg shadow-inner shrink-0">
                {contact.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h5 className="text-xs font-bold truncate text-slate-800">{contact.name}</h5>
                  {contact.unread && (
                    <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 truncate mt-0.5">{contact.role}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area - 8 cols */}
      <div className="md:col-span-8 flex flex-col h-full bg-slate-50/50">
        
        {/* Active Contact Header */}
        <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg">
              {activeContact.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-sm text-slate-800">{activeContact.name}</h4>
                {activeContact.isStore ? (
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-extrabold rounded-full border border-emerald-100 flex items-center gap-0.5">
                    <ShieldCheck className="w-3 h-3" />
                     صنف تأیید شده
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[9px] font-bold rounded-full border border-indigo-100">
                    شهروند کلاینت
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">{activeContact.role}</p>
            </div>
          </div>

          <a
            href={`tel:${activeContact.id === 'c1' ? '09121111111' : '02188888888'}`}
            className="p-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-500 hover:text-slate-800 transition-colors flex items-center justify-center"
            title="تماس مستقیم صوتی"
          >
            <PhoneCall className="w-4 h-4" />
          </a>
        </div>

        {/* Conversation Bubbles Pane */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="text-center">
            <span className="inline-block px-3 py-1 bg-slate-200/60 text-slate-500 text-[10px] rounded-full font-bold">
              امروز - شروع ارتباط امن رمزنگاری‌شده صنف‌بان
            </span>
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[75%] ${
                msg.sender === 'admin' ? 'mr-auto items-start' : 'ml-auto items-end'
              }`}
            >
              {/* Message Content */}
              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                  msg.sender === 'admin'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                }`}
              >
                <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
              </div>

              {/* Time and Info */}
              <div className="flex items-center gap-1 mt-1 px-1 text-[9px] text-slate-400">
                <span>{msg.time}</span>
                {msg.sender === 'admin' && (
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
                )}
              </div>
            </div>
          ))}

          {/* Typing simulation feedback */}
          {isTyping && (
            <div className="flex flex-col max-w-[75%] ml-auto items-end">
              <div className="p-3 bg-white border border-slate-100 rounded-2xl rounded-tl-none flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-150"></span>
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-300"></span>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 mr-1">در حال نوشتن...</span>
            </div>
          )}

          <div ref={messageEndRef} />
        </div>

        {/* Message Input Form */}
        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
          <input
            type="text"
            placeholder="پیام خود را به زبان فارسی بنویسید..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            <span className="text-xs font-bold">ارسال</span>
            <Send className="w-3.5 h-3.5 rotate-180" />
          </button>
        </form>

      </div>
    </div>
  );
}
