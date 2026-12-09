import React from 'react';
import { Sparkles, Mail, Phone, MapPin, ArrowUpLeft, Heart, Shield, CheckCircle2 } from 'lucide-react';
import { BRAND_NAME } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300 pt-16 pb-12 border-t border-neutral-800" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-400 flex items-center justify-center text-white font-bold text-lg shadow-md">
                Dx
              </div>
              <div>
                <span className="font-black text-xl text-white tracking-tight">Danix.ai</span>
                <p className="text-xs text-neutral-400">{BRAND_NAME}</p>
              </div>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              اکوسیستم جامع هوش مصنوعی شامل استودیوی راهکارهای سفارشی، آکادمی تخصصی پرامپت‌نویسی و مشاوره هوشمندسازی کسب‌وکارها.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5 bg-neutral-800 px-3 py-1.5 rounded-lg border border-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                تاییدیه ارزیابی هوش مصنوعی ایران
              </span>
              <span className="flex items-center gap-1.5 bg-neutral-800 px-3 py-1.5 rounded-lg border border-neutral-700">
                <Shield className="w-4 h-4 text-indigo-400" />
                تضمین کیفیت خدمات
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#/home" className="hover:text-indigo-400 transition-colors">صفحه اصلی</a></li>
              <li><a href="#/studio" className="hover:text-indigo-400 transition-colors">استودیوی راهکارهای سفارشی</a></li>
              <li><a href="#/academy" className="hover:text-indigo-400 transition-colors">آکادمی Danix</a></li>
              <li><a href="#/consulting" className="hover:text-indigo-400 transition-colors">رزرو مشاوره تخصصی</a></li>
              <li><a href="#/pricing" className="hover:text-indigo-400 transition-colors">تعرفه پلن‌ها و اشتراک‌ها</a></li>
            </ul>
          </div>

          {/* Popular Courses & Solutions */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">راهکارها و دوره‌ها</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">مسترکلاس پرامپت‌نویسی پیشرفته</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">ربات هوشمند تولید محتوای مارکتینگ</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">چت‌بات اختصاصی پشتیبانی مشتریان</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">کارگاه جامع پایتون و هوش مصنوعی</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">مشاوره ۱ به ۱ با متخصصین ارشد</li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">ارتباط با ما</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>تهران، خیابان ولیعصر، برج فناوری اطلاعات</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>contact@danix.ai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>۰۲۱-۸۸۷۷۶۶۵۵</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© ۱۴۰۳ Danix.ai. تمامی حقوق محفوظ است. {BRAND_NAME}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-300 transition-colors">قوانین و مقررات</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">حریم خصوصی</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">پشتیبانی آنلاین</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
