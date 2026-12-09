import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { StudioView } from './components/StudioView';
import { AcademyView } from './components/AcademyView';
import { ConsultingView } from './components/ConsultingView';
import { PricingView } from './components/PricingView';
import { CartDrawer } from './components/CartDrawer';
import { CartItem } from './types';
import { Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { BRAND_NAME } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [persona, setPersona] = useState<'sohrab' | 'elnaz' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<any | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`«${item.title}» با موفقیت به سبد خرید اضافه شد.`);
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    showToast('محصول از سبد خرید حذف شد.');
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('سبد خرید پاک شد.');
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCart([]);
    showToast('سفارش شما با موفقیت ثبت شد! دسترسی‌ها بلافاصله فعال شدند.');
  };

  const handleOrderSubmitted = (order: any) => {
    showToast('سفارش استودیوی هوش مصنوعی ثبت شد و متخصصان ما با شما تماس خواهند گرفت.');
  };

  return (
    <div className="min-h-dvh bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white" dir="rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <aside aria-label="پیام سیستم" className="fixed bottom-6 right-6 z-50 bg-neutral-900 border border-teal-500/50 shadow-2xl rounded-2xl p-4 flex items-center gap-3 text-white text-xs animate-slideUp">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-neutral-100">اطلاعیه {BRAND_NAME}</p>
            <p className="text-neutral-300">{toastMessage}</p>
          </div>
        </aside>
      )}

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((acc, item) => acc + (item.quantity || 1), 0)}
        openCart={() => setIsCartOpen(true)}
        persona={persona}
        setPersona={setPersona}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            setPersona={setPersona}
            addToCart={addToCart}
          />
        )}
        {activeTab === 'studio' && (
          <StudioView
            onOrderSubmitted={handleOrderSubmitted}
            addToCart={addToCart}
          />
        )}
        {activeTab === 'academy' && (
          <AcademyView
            addToCart={addToCart}
            onSelectCourse={(course) => setSelectedCourseForModal(course)}
          />
        )}
        {activeTab === 'consulting' && (
          <ConsultingView
            addToCart={addToCart}
          />
        )}
        {activeTab === 'pricing' && (
          <PricingView
            addToCart={addToCart}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
