import React, { useState } from 'react';
import { 
  Bot, Code, Sparkles, Send, CheckCircle2, AlertCircle, 
  ArrowLeft, Shield, Clock, HelpCircle, FileText, Check
} from 'lucide-react';
import { BRAND_NAME, AI_TOOLS } from '../data/mockData';

interface StudioViewProps {
  onOrderSubmitted: (order: any) => void;
  addToCart: (item: any) => void;
}

export const StudioView: React.FC<StudioViewProps> = ({ onOrderSubmitted, addToCart }) => {
  const [formData, setFormData] = useState({
    fullName: 'سهراب مرادی',
    company: 'آژانس دیجیتال مارکتینگ نوین',
    email: 'sohrab@marketing.ir',
    phone: '09123456789',
    projectType: 'python_bot',
    budgetRange: '5m_15m',
    description: 'نیاز به ربات پایتون برای تولید خودکار مقالات سئو شده و کپشن‌های اینستاگرام با اتصال به API هوش مصنوعی داریم.',
    timeline: '2_weeks'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'لطفا نام و نام خانوادگی را وارد کنید.';
    if (!formData.company.trim()) newErrors.company = 'نام کسب‌وکار یا سازمان الزامی است.';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'ایمیل معتبر وارد کنید.';
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = 'شماره تماس معتبر وارد کنید (حداقل ۱۰ رقم).';
    if (!formData.description.trim() || formData.description.length < 15) newErrors.description = 'لطفا جزئیات پروژه را حداقل در ۱۵ کاراکتر شرح دهید.';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const newOrder = {
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        title: formData.projectType === 'python_bot' ? 'ربات پایتون تولید محتوا' : formData.projectType === 'chatbot' ? 'چت‌بات هوشمند پشتیبانی' : 'راهکار سفارشی هوش مصنوعی',
        clientName: formData.fullName,
        company: formData.company,
        amount: formData.budgetRange === '5m_15m' ? 7500000 : 15000000,
        status: 'در حال بررسی تخصصی',
        createdAt: new Date().toLocaleDateString('fa-IR')
      };

      onOrderSubmitted?.(newOrder);
      setSuccessMessage('سفارش شما با موفقیت در استودیوی Danix ثبت شد! کارشناسان ما تا ۲ ساعت آینده با شما تماس خواهند گرفت.');
      
      // also add to cart for payment simulation
      addToCart?.({
        id: newOrder.id,
        title: newOrder.title,
        price: newOrder.amount,
        type: 'studio_order'
      });
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" dir="rtl">
      
      {/* Studio Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <Bot className="w-4 h-4 text-teal-400" />
          <span>استودیوی راهکارهای سفارشی {BRAND_NAME}</span>
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight">
          طراحی و توسعه ربات پایتون و چت‌بات اختصاصی
        </h1>
        <p className="text-neutral-300 text-base leading-relaxed">
          سهراب عزیز و سایر مدیران مارکتینگ؛ با فرم زیر می‌توانید پروژه اتوماسیون و تولید محتوای خود را ثبت کنید تا تیم فنی ما در سریع‌ترین زمان ممکن پلتفرم اختصاصی شما را پیاده‌سازی کند.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Order Form (7 cols) */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
          
          {successMessage ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto border border-teal-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">سفارش شما با موفقیت ثبت شد</h3>
              <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
                {successMessage}
              </p>
              <button
                onClick={() => setSuccessMessage(null)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
              >
                ثبت سفارش جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-neutral-800 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <span>فرم استعلام و ثبت سفارش پروژه سفارشی</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-1">تمام فیلدهای ستاره‌دار را با دقت تکمیل کنید.</p>
              </div>

              {/* Full Name & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">
                    نام و نام خانوادگی <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="مثال: سهراب مرادی"
                    className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-neutral-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.fullName}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">
                    نام کسب‌وکار / سازمان <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="مثال: آژانس دیجیتال مارکتینگ نوین"
                    className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors ${
                      errors.company ? 'border-red-500' : 'border-neutral-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.company && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.company}</p>}
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">
                    ایمیل سازمانی یا شخصی <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.ir"
                    className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors text-left ${
                      errors.email ? 'border-red-500' : 'border-neutral-800 focus:border-indigo-500'
                    }`}
                    dir="ltr"
                  />
                  {errors.email && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">
                    شماره تماس همراه <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="09123456789"
                    className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors text-left ${
                      errors.phone ? 'border-red-500' : 'border-neutral-800 focus:border-indigo-500'
                    }`}
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.phone}</p>}
                </div>
              </div>

              {/* Project Type & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">نوع راهکار و سیستم مورد نیاز</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="python_bot">ربات پایتون تولید محتوا و سئو (پیشنهاد سهراب)</option>
                    <option value="chatbot">چت‌بات هوشمند پشتیبانی مشتریان</option>
                    <option value="automation">اتوماسیون شبکه‌های اجتماعی و مارکتینگ</option>
                    <option value="custom">استودیوی راهکار سفارشی اختصاصی (از ۵ میلیون)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-300">بودجه پیشنهادی</label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="5m_15m">۵ تا ۱۵ میلیون تومان</option>
                    <option value="15m_30m">۱۵ تا ۳۰ میلیون تومان</option>
                    <option value="30m_plus">بیش از ۳۰ میلیون تومان (پروژه‌های سازمانی)</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-300">
                  شرح کامل نیاز و اهداف پروژه <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="لطفا توضیح دهید ربات یا سیستم مورد نظرتان چه کارهایی باید انجام دهد..."
                  className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors ${
                    errors.description ? 'border-red-500' : 'border-neutral-800 focus:border-indigo-500'
                  }`}
                />
                {errors.description && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.description}</p>}
                <p className="text-[11px] text-neutral-500">حداقل ۱۵ کاراکتر شامل جزئیات خروجی‌های مورد انتظار.</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>ارسال درخواست و استعلام قیمت</span>
                  </>
                )}
              </button>
            </form>
          )}

        </div>

        {/* Studio Info & Features (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                <Code className="w-5 h-5" />
              </div>
              <span>چرا استودیوی Danix؟</span>
            </h3>

            <div className="space-y-4 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-white">توسعه اختصاصی پایتون</h4>
                  <p className="text-xs text-neutral-400 mt-1">کدنویسی استاندارد با معماری ماژولار، سرعت اجرای بالا و اتصال امن به مدل‌های زبانی بزرگ.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-white">کاهش چشمگیر هزینه‌های مارکتینگ</h4>
                  <p className="text-xs text-neutral-400 mt-1">مشابه تجربه سهراب در کاهش هزینه‌های تولید محتوا تا ۷۰٪ با اتوماسیون هوشمند.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-white">پشتیبانی و به‌روزرسانی مستمر</h4>
                  <p className="text-xs text-neutral-400 mt-1">گارانتی عملکرد ربات و ارتقای مداوم همگام با آخرین آپدیت‌های هوش مصنوعی دنیا.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800">
              <div className="flex items-center gap-3 bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
                <Shield className="w-8 h-8 text-teal-400 shrink-0" />
                <div className="text-xs">
                  <span className="font-bold text-white block">گارانتی عودت وجه بی قید و شرط</span>
                  <span className="text-neutral-400">تا ۷ روز پس از تحویل نسخه اولیه پروژه در صورت نارضایتی.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Ready Tools */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-bold text-white">نمونه راهکارهای آماده تحویل فوری</h4>
            <div className="space-y-3">
              {AI_TOOLS.slice(0, 3).map((tool) => (
                <div key={tool.id} className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800/80">
                  <div className="flex items-center gap-3">
                    <img src={tool.image} alt={tool.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h5 className="text-xs font-bold text-white">{tool.name}</h5>
                      <span className="text-[10px] text-neutral-400">{tool.price}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart?.({ id: tool.id, title: tool.name, price: 5000000, type: 'tool' })}
                    className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold rounded-lg transition-colors border border-indigo-500/30"
                  >
                    افزودن
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
