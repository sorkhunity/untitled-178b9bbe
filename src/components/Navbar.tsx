import React, { useState } from 'react';
import { Sparkles, ShoppingBag, Menu, X, User, BookOpen, Cpu, Calendar, CreditCard, Layers } from 'lucide-react';
import { BRAND_NAME } from '../data/mockData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  persona: 'sohrab' | 'elnaz' | null;
  setPersona: (p: 'sohrab' | 'elnaz' | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, cartCount, openCart, persona, setPersona }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: Sparkles },
    { id: 'academy', label: 'آکادمی هوش مصنوعی', icon: BookOpen },
    { id: 'studio', label: 'استودیوی ابزارها', icon: Cpu },
    { id: 'consulting', label: 'مشاوره تخصصی', icon: Calendar },
    { id: 'pricing', label: 'تعرفه‌ها و اشتراک', icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 items-center h-20 gap-4">
          
          {/* Logo / Brand (Col 3 on desktop, 8 on mobile) */}
          <div className="col-span-8 md:col-span-3 flex items-center gap-3">
            <button
              onClick={() => setActiveTab?.('home')}
              className="flex items-center gap-3 text-start group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform shrink-0 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="font-extrabold text-sm sm:text-base text-white tracking-tight truncate">
                  {BRAND_NAME}
                </span>
                <span className="text-[11px] text-teal-400 font-medium truncate">
                  آموزش و ابزارهای هوش مصنوعی
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links (Col 6 on desktop) */}
          <nav aria-label="منوی اصلی" className="hidden md:flex col-span-6 items-center justify-center gap-1 xl:gap-1.5 overflow-x-auto whitespace-nowrap py-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab?.(item.id)}
                  className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-xs font-medium transition-all shrink-0 ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900/80 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-neutral-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions / Cart & Persona (Col 3 on desktop, 4 on mobile) */}
          <div className="col-span-4 md:col-span-3 flex items-center justify-end gap-2 sm:gap-3">
            {/* Persona Switcher Quick Button */}
            <div className="hidden lg:flex items-center bg-neutral-900 border border-neutral-800 rounded-xl p-1">
              <button
                onClick={() => setPersona?.(persona === 'elnaz' ? null : 'elnaz')}
                className={`px-2.5 py-1 text-xs rounded-lg transition-all ${
                  persona === 'elnaz'
                    ? 'bg-pink-500 text-white font-bold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="مسیر تخصصی الناز (محتوانویس)"
              >
                الناز
              </button>
              <button
                onClick={() => setPersona?.(persona === 'sohrab' ? null : 'sohrab')}
                className={`px-2.5 py-1 text-xs rounded-lg transition-all ${
                  persona === 'sohrab'
                    ? 'bg-indigo-600 text-white font-bold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="مسیر تخصصی سهراب (توسعه‌دهنده/اتوماسیون)"
              >
                سهراب
              </button>
            </div>

            {/* Cart Trigger */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -start-1.5 bg-indigo-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white focus:outline-none"
              aria-label="منوی موبایل"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-800 shadow-2xl p-5 space-y-3 animate-slideDown z-50">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab?.(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                      : 'text-neutral-300 hover:bg-neutral-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-neutral-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
            <span className="text-xs text-neutral-400">انتخاب مسیر هوشمند:</span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setPersona?.(persona === 'elnaz' ? null : 'elnaz');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 text-xs rounded-lg ${persona === 'elnaz' ? 'bg-pink-500 text-white font-bold' : 'bg-neutral-900 text-neutral-300'}`}
              >
                الناز
              </button>
              <button
                onClick={() => {
                  setPersona?.(persona === 'sohrab' ? null : 'sohrab');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 text-xs rounded-lg ${persona === 'sohrab' ? 'bg-indigo-600 text-white font-bold' : 'bg-neutral-900 text-neutral-300'}`}
              >
                سهراب
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
