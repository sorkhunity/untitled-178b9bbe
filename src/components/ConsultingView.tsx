import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, User, CheckCircle2, 
  Shield, Star, ArrowLeft, X, Sparkles, CreditCard, Check 
} from 'lucide-react';
import { BRAND_NAME, EXPERTS } from '../data/mockData';

interface ConsultingViewProps {
  addToCart: (item: any) => void;
}

export const ConsultingView: React.FC<ConsultingViewProps> = ({ addToCart }) => {
  const [selectedExpert, setSelectedExpert] = useState(EXPERTS[0]);
  const [selectedDate, setSelectedDate] = useState('۱۴۰۳/۱۲/۱۵');
  const [selectedTime, setSelectedTime] = useState('۱۶:۰۰ الی ۱۷:۰۰');
  const [topic, setTopic] = useState('');
  const [isSuccessModal, setIsSuccessModal] = useState(false);

  const availableSlots = [
    '۱۰:۰۰ الی ۱۱:۰۰',
    '۱۱:۳۰ الی ۱۲:۳۰',
    '۱۴:۰۰ الی ۱۵:۰۰',
    '۱۶:۰۰ الی ۱۷:۰۰',
    '۱۸:۰۰ الی ۱۹:۰۰'
  ];

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    addToCart?.({
      id: `consult-${selectedExpert.id}-${Date.now()}`,
      title: `مشاوره تخصصی ۱ به ۱ با ${selectedExpert.name}`,
      price: 1000000,
      type: 'consulting',
      details: { expert: selectedExpert.name, date: selectedDate, time: selectedTime, topic }
    });

    setIsSuccessModal(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" dir="rtl">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>سیستم مشاوره هوشمند {BRAND_NAME}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          رزرو وقت مشاوره ۱ به ۱ با متخصصین ارشد هوش مصنوعی
        </h1>
        <p className="text-neutral-400 text-sm leading-relaxed">
          برای عبور از چالش‌های فنی، پیاده‌سازی چت‌بات‌ها یا بهینه‌سازی فرآیندهای کسب‌وکار، با برترین متخصصین کشور جلسه اختصاصی رزرو کنید. (تعرفه هر ساعت: ۱,۰۰۰,۰۰۰ تومان).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Experts List */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-white font-bold text-base">انتخاب متخصص</h3>
          <div className="space-y-3">
            {EXPERTS.map((expert) => (
              <div
                key={expert.id}
                onClick={() => setSelectedExpert(expert)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-center gap-4 ${
                  selectedExpert.id === expert.id
                    ? 'bg-neutral-900 border-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'bg-neutral-900/50 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <img src={expert.image} alt={expert.name} className="w-16 h-16 rounded-2xl object-cover border border-neutral-700" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{expert.name}</h4>
                    <span className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {expert.rating}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-400 font-medium mt-0.5">{expert.role}</p>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-1">{expert.specialty}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-3 text-teal-400 text-xs font-bold">
              <Shield className="w-5 h-5 text-teal-400" />
              <span>تضمین بازگشت وجه کیفیت مشاوره</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              در صورتی که پس از جلسه مشاوره رضایت کافی نداشتید، ۱۰۰٪ مبلغ پرداختی عودت داده می‌شود.
            </p>
          </div>
        </div>

        {/* Booking Form / Calendar */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div>
              <span className="text-xs text-neutral-400 block">متخصص انتخابی:</span>
              <h3 className="text-lg font-bold text-white">{selectedExpert.name} ({selectedExpert.role})</h3>
            </div>
            <span className="text-sm font-black text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-xl border border-indigo-500/20">
              ۱,۰۰۰,۰۰۰ تومان / ساعت
            </span>
          </div>

          <form onSubmit={handleBookSession} className="space-y-6">
            
            {/* Date Selection */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-neutral-300">تاریخ جلسه (اسفند ۱۴۰۳)</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {['۱۴۰۳/۱۲/۱۵', '۱۴۰۳/۱۲/۱۶', '۱۴۰۳/۱۲/۱۸', '۱۴۰۳/۱۲/۱۹', '۱۴۰۳/۱۲/۲۰', '۱۴۰۳/۱۲/۲۲'].map((date) => (
                  <button
                    type="button"
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      selectedDate === date
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-neutral-300">ساعت جلسه</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {availableSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      selectedTime === slot
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic input */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-300">شرح چالش یا موضوع مورد بحث برای مشاور *</label>
              <textarea
                required
                rows={3}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="مثلاً: نیاز به پیاده‌سازی چت‌بات هوش مصنوعی برای پشتیبانی محصولات فروشگاه اینترنتی داریم..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
            </div>

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-400 block">مبلغ قابل پرداخت</span>
                <span className="text-base font-black text-white">۱,۰۰۰,۰۰۰ تومان</span>
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-2xl transition-all shadow-lg flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>افزودن به سبد و رزرو قطعی وقت</span>
              </button>
            </div>

          </form>
        </div>

      </div>

      {/* Success Modal */}
      {isSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto border border-teal-500/30">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">رزرو وقت مشاوره ثبت شد!</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                وقت مشاوره شما با {selectedExpert.name} در تاریخ {selectedDate} ساعت {selectedTime} به سبد خرید افزوده شد.
              </p>
            </div>

            <button
              onClick={() => setIsSuccessModal(false)}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-2xl transition-all shadow-md"
            >
              متوجه شدم، بازگشت به پنل
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
