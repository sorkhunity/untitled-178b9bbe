export const BRAND_NAME = "نمایش در هدر، فوتر و لوگو با چیدمان RTL فارسی";

import { Course, AITool, CartItem } from '../types';

export type { CartItem };

export const CATEGORY_LABELS: Record<string, string> = {
  prompt: 'پرامپت‌نویسی',
  python: 'هوش مصنوعی و پایتون',
  content: 'مارکتینگ',
  business: 'کسب‌وکار',
  content_prod: 'تولید محتوا',
  custom_solutions: 'راهکارهای سفارشی',
  support: 'پشتیبانی'
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'مسترکلاس جامع پرامپت‌نویسی پیشرفته',
    category: 'prompt',
    categoryLabel: 'پرامپت‌نویسی',
    description: 'تسلط کامل بر مهندسی پرامپت، متدولوژی‌های زنجیره تفکر و ساختاردهی خروجی LLM بدون نیاز به دانش برنامه‌نویسی پیشرفته.',
    price: 490000,
    duration: '۱۲ ساعت ویدیو + پروژه عملی',
    level: 'مقدماتی تا پیشرفته',
    instructor: 'دکتر آرش راد',
    rating: 4.9,
    studentsCount: 1420,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    features: [
      'یادگیری سریع پرامپت‌نویسی برای محتوانویسان (مخصوص الناز)',
      'تولید محتوای سئو شده در چند ثانیه',
      'فرمول‌های پیشرفته چندمرحله‌ای',
      'گواهی‌نامه معتبر پایان دوره'
    ],
    popularFor: 'الناز (محور یادگیری سریع پرامپت‌نویسی)'
  },
  {
    id: 'course-2',
    title: 'پایتون برای هوش مصنوعی و اتوماسیون محتوا',
    category: 'python',
    categoryLabel: 'هوش مصنوعی و پایتون',
    description: 'کاهش هزینه‌های تولید محتوا با اسکریپت‌نویسی پایتون و اتصال مستقیم به APIهای هوش مصنوعی.',
    price: 790000,
    duration: '۱۶ ساعت آموزش تخصصی',
    level: 'متوسط',
    instructor: 'مهندس سهراب مرادی',
    rating: 4.8,
    studentsCount: 980,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    features: [
      'کاهش هزینه تولید محتوا با اتوماسیون (مخصوص سهراب)',
      'ساخت ربات‌های مترجم و خلاصه‌ساز',
      'مدیریت بودجه محدود در پروژه‌های هوش مصنوعی',
      'سورس کدهای آماده در گیت‌هاب'
    ],
    popularFor: 'سهراب (کاهش هزینه تولید محتوا)'
  },
  {
    id: 'course-3',
    title: 'بازاریابی محتوایی با کمک هوش مصنوعی (AI Content)',
    category: 'content',
    categoryLabel: 'مارکتینگ',
    description: 'چگونه تقویم محتوایی یک‌ساله را در یک روز با ابزارهای هوش مصنوعی تدوین و اجرا کنیم.',
    price: 490000,
    duration: '۱۰ ساعت کارگاه عملی',
    level: 'مقدماتی',
    instructor: 'سارا ناصری',
    rating: 4.9,
    studentsCount: 2150,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    features: [
      'استراتژی کمپین‌های شبکه‌های اجتماعی',
      'نگارش کپی‌رایتینگ متقاعدکننده',
      'بهینه‌سازی نرخ تبدیل با AI',
      'ابزارهای رایگان و حرفه‌ای بازار'
    ]
  },
  {
    id: 'course-4',
    title: 'هوشمندسازی فرآیند فروش و CRM با ربات‌ها',
    category: 'business',
    categoryLabel: 'کسب‌وکار',
    description: 'پیاده‌سازی چت‌بات‌های پاسخگو و اتوماسیون پیگیری لیدها برای افزایش فروش بدون افزایش نیروی انسانی.',
    price: 990000,
    duration: '۱۴ ساعت ویدیو تخصصی',
    level: 'پیشرفته',
    instructor: 'کامران نیازی',
    rating: 4.7,
    studentsCount: 640,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    features: [
      'اتصال واتساپ و تلگرام به هوش مصنوعی',
      'دسته‌بندی خودکار سرنخ‌های فروش',
      'داشبورد تحلیل عملکرد ربات'
    ]
  }
];

export const MOCK_TOOLS: AITool[] = [
  {
    id: 'tool-1',
    name: 'Danix Content Studio Pro',
    tagline: 'تولید محتوای چندزبانه با لحن اختصاصی برند',
    category: 'content_prod',
    categoryLabel: 'تولید محتوا',
    description: 'ابزار تخصصی مارکتینگ برای ساخت مقالات، پست‌های شبکه‌های اجتماعی و کمپین‌های تبلیغاتی با کمترین هزینه.',
    pricing: 'رایگان / اشتراک ویژه',
    rating: 4.9,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    iconName: 'Sparkles',
    tags: ['سهراب', 'محتوا', 'کاهش هزینه']
  },
  {
    id: 'tool-2',
    name: 'Prompt Optimizer AI',
    tagline: 'تبدیل پرامپت‌های ساده به دستورات فوق‌حرفه‌ای LLM',
    category: 'prompt',
    categoryLabel: 'پرامپت‌نویسی',
    description: 'راهکار ویژه الناز برای رفع سردرگمی در منابع پرامپت‌نویسی و دریافت بهترین خروجی از مدل‌های هوش مصنوعی.',
    pricing: 'اشتراک آکادمی',
    rating: 4.8,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    iconName: 'Code',
    tags: ['الناز', 'پرامپت', 'بهینه‌سازی']
  },
  {
    id: 'tool-3',
    name: 'Python Bot Builder CLI',
    tagline: 'ساخت ربات‌های پایتون سفارشی بدون کدنویسی پیچیده',
    category: 'custom_solutions',
    categoryLabel: 'راهکارهای سفارشی',
    description: 'استودیوی اختصاصی برای پیاده‌سازی ربات‌های اتوماسیون کارهای تکراری مارکتینگ و تحلیل داده.',
    pricing: 'پروژه‌ای',
    rating: 4.9,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    iconName: 'Bot',
    tags: ['سهراب', 'پایتون', 'اتوماسیون']
  },
  {
    id: 'tool-4',
    name: 'Smart CRM & Chatbot Assistant',
    tagline: 'چت‌بات هوشمند پشتیبانی و فروش ۲۴ ساعته',
    category: 'support',
    categoryLabel: 'پشتیبانی',
    description: 'پاسخگویی خودکار به مشتریان با پایگاه دانش اختصاصی شرکت شما.',
    pricing: 'اشتراک ماهانه',
    rating: 4.7,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    iconName: 'MessageSquare',
    tags: ['فروش', 'پشتیبانی', 'چت‌بات']
  }
];

export const MOCK_EXPERTS = [
  {
    id: 'expert-1',
    name: 'دکتر آرش راد',
    role: 'متخصص ارشد مهندسی پرامپت و LLM',
    specialty: 'طراحی سیستم‌های تولید محتوا و بهینه‌سازی مدل‌های زبانی',
    rating: 4.9,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
  },
  {
    id: 'expert-2',
    name: 'مهندس سهراب مرادی',
    role: 'معمار اتوماسیون پایتون و هوش مصنوعی',
    specialty: 'کاهش هزینه‌های مارکتینگ با ربات‌های پایتون و API',
    rating: 4.8,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
  },
  {
    id: 'expert-3',
    name: 'سارا ناصری',
    role: 'استراتژیست بازاریابی محتوایی با AI',
    specialty: 'تدوین تقویم محتوایی و سئو پیشرفته با ابزارهای هوش مصنوعی',
    rating: 4.9,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
  }
];

export const COURSES = MOCK_COURSES;
export const AI_TOOLS = MOCK_TOOLS;
export const EXPERTS = MOCK_EXPERTS;
