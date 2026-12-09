import React, { useState } from 'react';
import { Sparkles, ShoppingBag, BookOpen, Bot, Calendar, DollarSign, Menu, X, ArrowLeft, UserCheck } from 'lucide-react';
import { BRAND_NAME } from '../data/mockData';
import OrganizationServices from './OrganizationServices';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  persona: 'sohrab' | 'elnaz' | null;
  setPersona: (p: 'sohrab' | 'elnaz' | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, cartCount, openCart, persona, setPersona }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: Sparkles },
    { id: 'studio', label: 'استودیوی راهکارها', icon: Bot },
    { id: 'academy', label: 'آکادمی Danix', icon: BookOpen },
    { id: 'consulting', label: 'مشاوره تخصصی', icon: Calendar },
    { id: 'pricing', label: 'تعرفه و اشتراک', icon: DollarSign },
  ];

  return (
    <header className="sticky top-0 z-40 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800 text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Improved Responsive Header Grid: 3 columns on lg for Logo, Nav, and Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-12 items-center h-20 gap-4">
          
          {/* Logo & Brand - spans 3 cols on desktop */}
          <div className="col-span-1 lg:col-span-3 flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab?.('home')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-teal-400 flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/20 text-white shrink-0">
              Dx
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-black text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-neutral-200 to-indigo-300 bg-clip-text text-transparent truncate">
                  Danix.ai
                </span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30 font-medium hidden sm:inline-block">
                  هوش مصنوعی جامع
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation - spans 6 cols on desktop, centered nicely */}
          <nav className="hidden lg:flex lg:col-span-6 items-center justify-center gap-1 bg-neutral-800/60 p-1.5 rounded-2xl border border-neutral-700/50">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab?.(item.id)}
                  className={`flex items-center gap-2 px-3 xl:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-indigo-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Persona switch & Cart - spans 3 cols on desktop */}
          <div className="col-span-1 lg:col-span-3 flex items-center justify-end gap-3">
            
            {/* Organization Services button */}
            <div className="hidden 2xl:block">
              <OrganizationServices business="آموزش هوش مصنوعی و خدمات سازمانی" />
            </div>
            
            {/* Persona Quick Switcher for Demo */}
            <div className="hidden xl:flex items-center gap-2 bg-neutral-800/80 px-3 py-1.5 rounded-xl border border-neutral-700 text-xs shrink-0">
              <UserCheck className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-neutral-400">پرسونا:</span>
              <button
                onClick={() => setPersona?.(persona === 'sohrab' ? null : 'sohrab')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  persona === 'sohrab' ? 'bg-indigo-600 text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
                title="سهراب (۳۸ ساله، مدیر مارکتینگ - کاهش هزینه تولید محتوا)"
              >
                سهراب
              </button>
              <span className="text-neutral-600">|</span>
              <button
                onClick={() => setPersona?.(persona === 'elnaz' ? null : 'elnaz')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  persona === 'elnaz' ? 'bg-teal-600 text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
                title="الناز (۲۶ ساله، محتوانویس - یادگیری پرامپت‌نویسی)"
              >
                الناز
              </button>
            </div>

            {/* Organization Services */}
            <div className="hidden lg:block shrink-0">
              <OrganizationServices business="آموزش هوش مصنوعی و خدمات سازمانی" />
            </div>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white transition-all border border-neutral-700 flex items-center justify-center shrink-0"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5 text-indigo-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-pink-500 to-indigo-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all border border-neutral-700 shrink-0"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          {/* Persona selector in mobile */}
          <div className="flex items-center justify-between bg-neutral-800 p-3 rounded-xl border border-neutral-700 text-xs mb-3">
            <span className="text-neutral-300 font-medium flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-teal-400" />
              حالت تست پرسونای نمایشی:
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => { setPersona?.(persona === 'sohrab' ? null : 'sohrab'); setMobileMenuOpen(false); }}
                className={`px-2.5 py-1 rounded-lg ${persona === 'sohrab' ? 'bg-indigo-600 text-white font-bold' : 'bg-neutral-700 text-neutral-200'}`}
              >
                سهراب
              </button>
              <button
                onClick={() => { setPersona?.(persona === 'elnaz' ? null : 'elnaz'); setMobileMenuOpen(false); }}
                className={`px-2.5 py-1 rounded-lg ${persona === 'elnaz' ? 'bg-teal-600 text-white font-bold' : 'bg-neutral-700 text-neutral-200'}`}
              >
                الناز
              </button>
            </div>
          </div>

          <nav className="space-y-1.5">
            <div className="py-2">
              <OrganizationServices business="آموزش هوش مصنوعی و خدمات سازمانی" />
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab?.(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow'
                      : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-indigo-400" />
                    <span>{item.label}</span>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-neutral-400" />
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
