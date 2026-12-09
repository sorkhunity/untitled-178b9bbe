import React, { useState } from 'react';
import { 
  Sparkles, Bot, BookOpen, Calendar, ArrowLeft, CheckCircle2, 
  Star, Shield, Users, Zap, TrendingUp, Play, ChevronLeft, Award, Check
} from 'lucide-react';
import { BRAND_NAME, AI_TOOLS, COURSES } from '../data/mockData';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  persona: 'sohrab' | 'elnaz' | null;
  setPersona: (p: 'sohrab' | 'elnaz' | null) => void;
  addToCart: (item: any) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, persona, setPersona, addToCart }) => {
  const [selectedToolFilter, setSelectedToolFilter] = useState<string>('all');

  const filteredTools = selectedToolFilter === 'all' 
    ? AI_TOOLS 
    : AI_TOOLS.filter(t => t.category === selectedToolFilter);

  return (
    <div className="space-y-20 pb-24" dir="rtl">
      
      {/* Persona Greeting Banner (if persona selected) */}
      {persona && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-gradient-to-r from-indigo-950 via-neutral-900 to-teal-950 border border-indigo-500/40 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-2 relative z-10">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full border border-indigo-500/30">
                  خوش آمدید، {persona === 'sohrab' ? 'سهراب (مدیر مارکتینگ)' : 'الناز (محتوانویس)'}
                </span>
                <span className="text-xs text-neutral-400">پیشنهاد اختصاصی مبتنی بر نیاز شما</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {persona === 'sohrab' 
                  ? 'کاهش ۷۰٪ هزینه‌های تولید محتوا با ربات‌های اختصاصی مارکتینگ' 
                  : 'یادگیری سریع پرامپت‌نویسی پیشرفته بدون سردرگمی در منابع متفرقه'}
              </h3>
              <p className="text-sm text-neutral-300">
                {persona === 'sohrab'
                  ? 'سهراب عزیز، پیشنهاد می‌کنیم ربات پایتون تولید محتوا را در استودیوی راهکارها سفارش دهید.'
                  : 'الناز عزیز، دوره «مسترکلاس پرامپت‌نویسی» و اشتراک ماهانه آکادمی سریع‌ترین مسیر پیشرفت شماست.'}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 relative z-10">
              <button
                onClick={() => setActiveTab?.(persona === 'sohrab' ? 'studio' : 'academy')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/30 hover:opacity-90 transition-all flex items-center gap-2"
              >
                <span>{persona === 'sohrab' ? 'ورود به استودیوی ربات‌ها' : 'مشاهده دوره‌های آکادمی'}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPersona?.(null)}
                className="px-3 py-2.5 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white text-xs border border-neutral-700"
              >
                بستن راهنما
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 lg:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-neutral-950 to-neutral-950 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>{BRAND_NAME} — اکوسیستم جامع هوش مصنوعی ایران</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.2]">
                قدرت <span className="bg-gradient-to-r from-indigo-400 via-teal-300 to-indigo-200 bg-clip-text text-transparent">هوش مصنوعی</span> در دستان کسب‌وکار شما
              </h1>
              
              <p className="text-lg text-neutral-300 leading-relaxed max-w-2xl">
                از استودیوی تخصصی راهکارهای سفارشی پایتون و چت‌بات تا آکادمی پیشرفته پرامپت‌نویسی و مشاوره هوشمندسازی ۱ به ۱؛ همه چیز برای تحول دیجیتال شما آماده است.
              </p>

              {/* Persona quick selector cards */}
              <div className="pt-2 pb-2">
                <p className="text-xs text-neutral-400 mb-3">مشاهده سناریوی اختصاصی کاربران نمونه:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div 
                    onClick={() => setPersona?.('sohrab')}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                      persona === 'sohrab' ? 'bg-indigo-950/80 border-indigo-500 shadow-md' : 'bg-neutral-900/80 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
                      س
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">سهراب، مدیر مارکتینگ (۳۸ ساله)</h4>
                      <p className="text-xs text-neutral-400">هدف: کاهش هزینه تولید محتوا</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => setPersona?.('elnaz')}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                      persona === 'elnaz' ? 'bg-teal-950/80 border-teal-500 shadow-md' : 'bg-neutral-900/80 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-600/20 text-teal-400 flex items-center justify-center font-bold">
                      ال
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">الناز، محتوانویس (۲۶ ساله)</h4>
                      <p className="text-xs text-neutral-400">هدف: یادگیری سریع پرامپت‌نویسی</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setActiveTab?.('studio')}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-3 group"
                >
                  <Bot className="w-5 h-5" />
                  <span>ثبت سفارش در استودیو</span>
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setActiveTab?.('academy')}
                  className="px-8 py-4 rounded-2xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-base border border-neutral-700 transition-all flex items-center gap-3"
                >
                  <BookOpen className="w-5 h-5 text-teal-400" />
                  <span>آکادمی Danix</span>
                </button>
              </div>

              {/* Trust badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-neutral-800/80 text-neutral-400 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>بیش از ۱,۲۰۰ پروژه موفق هوش مصنوعی</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>تضمین بازگشت وجه کیفیت خدمات</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>اساتید برتر و متخصصین ارشد</span>
                </div>
              </div>

            </div>

            {/* Hero Image — Education / Tech Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-teal-400 rounded-3xl blur-xl opacity-30 animate-pulse" />
                <div className="relative rounded-3xl overflow-hidden border border-neutral-700 shadow-2xl bg-neutral-900">
                  <img 
                    src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                    alt="آکادمی و استودیوی هوش مصنوعی Danix.ai"
                    className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                  
                  {/* Floating card inside hero */}
                  <div className="absolute bottom-6 right-6 left-6 bg-neutral-900/90 backdrop-blur-md p-4 rounded-2xl border border-neutral-700/80 shadow-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow">
                        AI
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">مسترکلاس تخصصی پرامپت‌نویسی</h4>
                        <p className="text-xs text-neutral-300">مدرس: دکتر کیوان نیازی • مدرک بین‌المللی</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab?.('academy')}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      ورود
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Overview Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-indigo-400 text-xs font-bold tracking-wider uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            خدمات جامع Danix.ai
          </span>
          <h2 className="text-3xl font-extrabold text-white">سه ستون اصلی اکوسیستم هوش مصنوعی</h2>
          <p className="text-neutral-400 text-sm">هرآنچه برای ورود حرفه‌ای به دنیای هوش مصنوعی و اتوماسیون کسب‌وکار نیاز دارید.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Service 1: Studio */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-8 hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bot className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">استودیوی راهکارهای سفارشی</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                سفارش ربات پایتون، اتوماسیون مارکتینگ، و چت‌بات اختصاصی متناسب با نیاز دقیق کسب‌وکار شما با فرم اعتبارسنجی آنلاین.
              </p>
              <ul className="space-y-2 text-xs text-neutral-300 pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> توسعه ربات اختصاصی پایتون</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> چت‌بات پشتیبانی ۲۴ ساعته</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> اتصال به APIهای پیشرفته هوش مصنوعی</li>
              </ul>
            </div>
            <div className="pt-8">
              <button
                onClick={() => setActiveTab?.('studio')}
                className="w-full py-3 rounded-xl bg-neutral-800 hover:bg-indigo-600 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:bg-indigo-600"
              >
                <span>ثبت سفارش ربات</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 2: Academy */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-8 hover:border-teal-500/50 transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-600/20 text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">آکادمی Danix</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                دوره‌های تخصصی پرامپت‌نویسی، ابزارهای تولید محتوا و هوش مصنوعی با گواهینامه معتبر و تمرین‌های عملی.
              </p>
              <ul className="space-y-2 text-xs text-neutral-300 pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> مسترکلاس پرامپت‌نویسی پیشرفته</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> آموزش ابزارهای ساخت ویدیو و متن</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> مناسب برای محتوانویسان و مارکترها</li>
              </ul>
            </div>
            <div className="pt-8">
              <button
                onClick={() => setActiveTab?.('academy')}
                className="w-full py-3 rounded-xl bg-neutral-800 hover:bg-teal-600 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:bg-teal-600"
              >
                <span>مشاهده دوره‌ها</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 3: Consulting */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-8 hover:border-pink-500/50 transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-pink-600/20 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">مشاوره تخصصی هوشمندسازی</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                جلسات مشاوره ۱ به ۱ با متخصصین ارشد هوش مصنوعی جهت عارضه‌یابی کسب‌وکار و تدوین استراتژی پیاده‌سازی.
              </p>
              <ul className="space-y-2 text-xs text-neutral-300 pt-2">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> رزرو آنلاین وقت مشاوره</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> بررسی تخصصی چالش‌های مارکتینگ</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> نقشه راه اختصاصی اتوماسیون</li>
              </ul>
            </div>
            <div className="pt-8">
              <button
                onClick={() => setActiveTab?.('consulting')}
                className="w-full py-3 rounded-xl bg-neutral-800 hover:bg-pink-600 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:bg-pink-600"
              >
                <span>رزرو وقت مشاوره</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* AI Tools Gallery with Professional Photography */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-teal-400 text-xs font-bold tracking-wider uppercase bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
              گالری ابزارهای هوش مصنوعی
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">ابزارهای پیشرفته تولید محتوا و اتوماسیون</h2>
            <p className="text-neutral-400 text-sm mt-1">منتخب برترین راهکارهای کاربردی برای مارکترها و محتوانویسان</p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedToolFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedToolFilter === 'all' 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              همه ابزارها
            </button>
            <button
              onClick={() => setSelectedToolFilter('Content')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedToolFilter === 'Content' 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              تولید محتوا
            </button>
            <button
              onClick={() => setSelectedToolFilter('Automation')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedToolFilter === 'Automation' 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              اتوماسیون پایتون
            </button>
            <button
              onClick={() => setSelectedToolFilter('Support')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedToolFilter === 'Support' 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              چت‌بات و پشتیبانی
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <div 
              key={tool.id} 
              className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={tool.image} 
                  alt={tool.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                <span className="absolute top-3 right-3 bg-neutral-900/80 backdrop-blur-md text-teal-400 text-[11px] font-bold px-3 py-1 rounded-full border border-neutral-700">
                  {tool.category === 'Content' ? 'تولید محتوا' : tool.category === 'Automation' ? 'اتوماسیون' : 'پشتیبانی'}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-500 block">شروع قیمت</span>
                    <span className="text-sm font-black text-white">{tool.price}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab?.('studio')}
                    className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold transition-all border border-indigo-500/30"
                  >
                    استعلام و سفارش
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Academy Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-neutral-900/50 border border-neutral-800/80 rounded-3xl p-8 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-indigo-400 text-xs font-bold tracking-wider uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              آکادمی Danix
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">دوره‌های پرطرفدار و تخصصی هوش مصنوعی</h2>
            <p className="text-neutral-400 text-sm mt-1">با دسترسی به اشتراک ماهانه آکادمی، به تمامی دوره‌ها دسترسی داشته باشید.</p>
          </div>
          <button
            onClick={() => setActiveTab?.('academy')}
            className="px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-sm border border-neutral-700 transition-all flex items-center gap-2 self-start md:self-auto"
          >
            <span>مشاهده همه دوره‌ها ({COURSES.length})</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSES.slice(0, 3).map((course) => (
            <div 
              key={course.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-teal-500/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent" />
                  <span className="absolute top-3 right-3 bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                    {course.category}
                  </span>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-neutral-900/90 px-2 py-1 rounded-lg text-xs font-bold text-yellow-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-neutral-400 pt-2 border-t border-neutral-800">
                    <span>مدرس: {course.instructor}</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>
              <div className="p-5 pt-0 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-500 block">هزینه دوره</span>
                  <span className="text-sm font-black text-white">{(course.price ?? 0).toLocaleString()} تومان</span>
                </div>
                <button
                  onClick={() => addToCart?.({ id: course.id, title: course.title, price: course.price, type: 'course' })}
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-all shadow-md shadow-teal-600/20"
                >
                  افزودن به سبد
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-900 via-neutral-900 to-teal-950 border border-indigo-500/30 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-teal-400 text-xs font-bold tracking-wider uppercase bg-teal-500/10 px-3.5 py-1.5 rounded-full border border-teal-500/20">
              آماده تحول در کسب‌وکار خود هستید؟
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">همین امروز هوش مصنوعی را به سازمان خود بیاورید</h2>
            <p className="text-sm text-neutral-300">
              فرقی نمی‌کند مانند سهراب به دنبال کاهش هزینه تولید محتوا باشید یا مانند الناز بخواهید پرامپت‌نویسی را حرفه‌ای بیاموزید؛ Danix.ai در کنار شماست.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab?.('studio')}
                className="px-8 py-4 rounded-2xl bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 transition-all shadow-xl flex items-center gap-2"
              >
                <Bot className="w-5 h-5 text-indigo-600" />
                <span>ثبت سفارش استودیو</span>
              </button>
              <button
                onClick={() => setActiveTab?.('pricing')}
                className="px-8 py-4 rounded-2xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-sm border border-neutral-700 transition-all flex items-center gap-2"
              >
                <span>مشاهده تعرفه‌ها (اشتراک ۴۹۰ هزار تومانی)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
