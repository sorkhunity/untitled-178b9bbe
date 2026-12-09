import React, { useState } from 'react';
import { 
  BookOpen, Search, Filter, Star, Clock, User, 
  CheckCircle2, ArrowLeft, X, ShoppingBag, Sparkles 
} from 'lucide-react';
import { BRAND_NAME, COURSES } from '../data/mockData';

interface AcademyViewProps {
  addToCart: (item: any) => void;
  onSelectCourse: (course: any) => void;
}

export const AcademyView: React.FC<AcademyViewProps> = ({ addToCart, onSelectCourse }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCourseModal, setActiveCourseModal] = useState<any | null>(null);

  const categories = [
    { id: 'all', label: 'همه دوره‌ها و مسترکلاس‌ها' },
    { id: 'prompt', label: 'پرامپت‌نویسی پیشرفته' },
    { id: 'python', label: 'پایتون و هوش مصنوعی' },
    { id: 'marketing', label: 'مارکتینگ و محتوا' }
  ];

  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch = course.title.includes(searchQuery) || course.instructor.includes(searchQuery) || course.description.includes(searchQuery);
    const matchesCat = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" dir="rtl">
      
      {/* Academy Hero / Header */}
      <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-indigo-950 border border-neutral-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>آکادمی تخصصی {BRAND_NAME}</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              یادگیری سریع پرامپت‌نویسی و مهارت‌های هوش مصنوعی
            </h1>
            
            <p className="text-neutral-300 text-base leading-relaxed">
              مشابه تجربه الناز (محترمانویس ۲۶ ساله)؛ سردرگمی در منابع زیاد را کنار بگذارید. با دوره‌های کاربردی و پروژه‌محور آکادمی Danix، به تسلط کامل در ابزارهای هوش مصنوعی برسید.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-neutral-800/80 px-3.5 py-2 rounded-xl border border-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                دسترسی نامحدود با اشتراک ماهانه (۴۹۰ هزار تومان)
              </span>
              <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-neutral-800/80 px-3.5 py-2 rounded-xl border border-neutral-700">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                پشتیبانی اختصاصی اساتید
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-700 shadow-2xl">
              <img 
                src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                alt="آکادمی آموزشی"
                className="w-full h-72 object-cover transform hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 right-4 left-4 bg-neutral-900/90 backdrop-blur-md p-4 rounded-xl border border-neutral-700">
                <span className="text-xs font-bold text-teal-400">ویژه محتوانویسان و مارکترها</span>
                <p className="text-sm font-bold text-white mt-0.5">مسترکلاس پرامپت‌نویسی حرفه‌ای با الناز</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
        
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی دوره، مدرس یا موضوع..."
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pr-10 pl-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div 
            key={course.id}
            className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 flex flex-col group shadow-xl"
          >
            <div className="relative h-52 overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 right-3 bg-neutral-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-teal-400 border border-neutral-700">
                {course.level}
              </div>
              <div className="absolute bottom-3 left-3 bg-neutral-950/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-white border border-neutral-800 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{course.rating}</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-indigo-400" /> {course.instructor}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-teal-400" /> {course.duration}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">
                  {course.title}
                </h3>

                <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-400 block">شهریه دوره</span>
                  <span className="text-sm font-bold text-white">{course.price}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveCourseModal(course)}
                    className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold rounded-xl transition-colors"
                  >
                    جزئیات
                  </button>
                  <button
                    onClick={() => addToCart?.({ id: course.id, title: course.title, price: 490000, type: 'course' })}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>خرید</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-neutral-900 border border-neutral-800 rounded-3xl space-y-4">
          <BookOpen className="w-12 h-12 text-neutral-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">دوره‌ای یافت نشد</h3>
          <p className="text-sm text-neutral-400">لطفا عبارت جستجو یا دسته‌بندی را تغییر دهید.</p>
        </div>
      )}

      {/* Course Detail Modal */}
      {activeCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveCourseModal(null)}
              className="absolute top-6 left-6 text-neutral-400 hover:text-white p-2 rounded-xl bg-neutral-950 border border-neutral-800"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <img src={activeCourseModal.image} alt={activeCourseModal.title} className="w-20 h-20 rounded-2xl object-cover border border-neutral-700" />
              <div>
                <span className="text-xs font-bold text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">{activeCourseModal.level}</span>
                <h3 className="text-xl font-black text-white mt-2">{activeCourseModal.title}</h3>
                <p className="text-xs text-neutral-400 mt-1">مدرس: {activeCourseModal.instructor} • مدت: {activeCourseModal.duration}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-neutral-300 leading-relaxed bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
              <h4 className="font-bold text-white">درباره این دوره:</h4>
              <p>{activeCourseModal.description}</p>
              <p className="text-xs text-neutral-400 pt-2 border-t border-neutral-800">
                با خرید اشتراک آکادمی Danix (۴۹۰ هزار تومان در ماه)، به این دوره و تمامی دوره‌های دیگر دسترسی نامحدود خواهید داشت.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
              <div>
                <span className="text-xs text-neutral-400 block">هزینه دوره تکی / اشتراک ماهانه</span>
                <span className="text-lg font-black text-white">{activeCourseModal.price}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveCourseModal(null)}
                  className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold rounded-xl transition-colors"
                >
                  انصراف
                </button>
                <button
                  onClick={() => {
                    addToCart?.({ id: activeCourseModal.id, title: activeCourseModal.title, price: 490000, type: 'course' });
                    setActiveCourseModal(null);
                  }}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>افزودن به سبد خرید و ثبت‌نام</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
