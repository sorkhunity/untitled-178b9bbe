import React from 'react';
import { Check, Sparkles, Shield, Zap, ArrowLeft, Star, ShoppingBag } from 'lucide-react';
import { BRAND_NAME } from '../data/mockData';

interface PricingViewProps {
  addToCart: (item: any) => void;
  setActiveTab: (tab: string) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ addToCart, setActiveTab }) => {
  const plans = [
    {
      id: 'academy-sub',
      title: 'اشتراک ماهانه آکادمی Danix',
      price: 490000,
      period: 'ماهانه',
      desc: 'دسترسی نامحدود به تمامی دوره‌های ویدئویی پرامپت‌نویسی، کارگاه‌های تخصصی پایتون و آپدیت‌های جدید.',
      features: [
        'دسترسی به تمام دوره‌های آکادمی',
        'گواهینامه پایان دوره معتبر',
        'عضویت در انجمن اختصاصی دانشجویان',
        'آپدیت‌های هفتگی پرامپت‌ها و ابزارها',
        'پشتیبانی اختصاصی در تلگرام'
      ],
      popular: true,
      type: 'subscription'
    },
    {
      id: 'consulting-hour',
      title: 'مشاوره تخصصی هوشمندسازی',
      price: 1000000,
      period: 'هر ساعت',
      desc: 'جلسه اختصاصی ۱ به ۱ با ارشدترین متخصصین هوش مصنوعی برای چالش‌های کدنویسی، مارکتینگ یا ساخت ربات.',
      features: [
        'انتخاب متخصص مورد نظر',
        'جلسه زنده آنلاین (۶۰ دقیقه)',
        'بررسی کدها یا استراتژی مارکتینگ',
        'ارائه راهکار مکتوب و فایل‌های نمونه',
        'تضمین بازگشت وجه کیفیت'
      ],
      popular: false,
      type: 'consulting'
    },
    {
      id: 'custom-project',
      title: 'پروژه و راهکار سفارشی',
      price: 5000000,
      period: 'شروع از',
      desc: 'توسعه ربات‌های پایتون، چت‌بات‌های پیشرفته سازمانی و اتوماسیون کامل فرآیندهای کسب‌وکار شما.',
      features: [
        'توسعه کاملاً اختصاصی (سورس‌کد کامل)',
        'اتصال به وب‌سایت، تلگرام یا واتس‌اپ',
        'مشاوره رایگان معماری سیستم',
        '۳ ماه پشتیبانی و رفع باگ رایگان',
        'آموزش پرسنل مجموعه'
      ],
      popular: false,
      type: 'project'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" dir="rtl">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>تعرفه خدمات و اشتراک‌های {BRAND_NAME}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          سرمایه‌گذاری هوشمند برای رشد کسب‌وکار و مهارت‌های شما
        </h1>
        <p className="text-neutral-400 text-sm leading-relaxed">
          شفاف‌ترین تعرفه‌ها برای یادگیری پرامپت‌نویسی، دریافت مشاوره تخصصی و سفارش ربات‌های سفارشی پایتون با کیفیت حرفه‌ای.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-8 border flex flex-col justify-between transition-all relative ${
              plan.popular
                ? 'bg-gradient-to-b from-indigo-950/40 via-neutral-900 to-neutral-900 border-indigo-500 shadow-xl shadow-indigo-500/10'
                : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 right-8 bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                محبوب‌ترین پیشنهاد سهراب و الناز
              </span>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-2 pt-2 pb-4 border-b border-neutral-800">
                <span className="text-3xl sm:text-4xl font-black text-white">
                  {(plan.price ?? 0).toLocaleString('fa-IR')}
                </span>
                <span className="text-xs text-neutral-400">تومان / {plan.period}</span>
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => {
                  addToCart?.({
                    id: `${plan.id}-${Date.now()}`,
                    title: plan.title,
                    price: plan.price,
                    type: plan.type
                  });
                  setActiveTab?.('cart');
                }}
                className={`w-full py-4 rounded-2xl text-xs font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>خرید اشتراک یا ثبت سفارش</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto bg-neutral-900 border border-neutral-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <h3 className="text-xl font-black text-white text-center">سوالات متداول کاربران</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="space-y-2 bg-neutral-950 p-6 rounded-2xl border border-neutral-800">
            <h4 className="font-bold text-white text-sm">چگونه اشتراک آکادمی را فعال کنم؟</h4>
            <p className="text-neutral-400 leading-relaxed">
              پس از انتخاب پلن ۴۹۰ هزار تومانی و پرداخت در سبد خرید، دسترسی شما به تمامی دوره‌های ویدئویی و سورس‌کدها بلافاصله فعال می‌شود.
            </p>
          </div>
          <div className="space-y-2 bg-neutral-950 p-6 rounded-2xl border border-neutral-800">
            <h4 className="font-bold text-white text-sm">آیا برای سفارش ربات نیاز به دانش پایتون دارم؟</h4>
            <p className="text-neutral-400 leading-relaxed">
              خیر! در استودیوی راهکارهای سفارشی، تیم متخصص ما همه کارها از جمله کدنویسی پایتون و اتصال ربات به تلگرام یا سایت شما را انجام می‌دهند.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
