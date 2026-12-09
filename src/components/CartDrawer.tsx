import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_NAME } from '../data/mockData';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items = [], onRemoveItem, onClearCart, onCheckout }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.09);
  const total = subtotal + tax;

  const handleCheckoutClick = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onCheckout?.();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" dir="rtl">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 start-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-e border-neutral-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">سبد خرید و سفارش‌ها</h3>
                <p className="text-xs text-neutral-400">{items.length} آیتم در سبد شما</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
              aria-label="بستن سبد خرید"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-lg font-bold text-white">پرداخت و ثبت سفارش موفق!</h4>
                <p className="text-sm text-neutral-400">
                  سفارش شما در اکوسیستم Danix.ai ثبت شد و جزئیات به ایمیل شما ارسال گردید.
                </p>
                <span className="text-xs text-indigo-400 font-medium">{BRAND_NAME}</span>
              </div>
            ) : items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 bg-neutral-800 text-neutral-500 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">سبد خرید شما خالی است</h4>
                <p className="text-sm text-neutral-400">
                  دوره‌های آموزشی، راهکارهای استودیو یا رزرو مشاوره را به سبد خرید خود اضافه کنید.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-4 rounded-xl bg-neutral-800/50 border border-neutral-700/60 flex items-start justify-between gap-4 group hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-medium">
                          {item.type === 'course' ? 'د دوره آموزشی' : item.type === 'solution' ? 'راهکار استودیو' : 'مشاوره ۱ به ۱'}
                        </span>
                      </div>
                      <h5 className="font-semibold text-white text-sm">{item.title}</h5>
                      <div className="text-indigo-400 font-bold text-sm">
                        {(item.price ?? 0).toLocaleString()} <span className="text-xs font-normal text-neutral-400">تومان</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem?.(item.id)}
                      className="text-neutral-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                      title="حذف از سبد"
                      aria-label="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {!isSuccess && items.length > 0 && (
            <div className="p-6 border-t border-neutral-800 bg-neutral-900/90 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-neutral-400">
                  <span>جمع کل اقلام:</span>
                  <span>{(subtotal ?? 0).toLocaleString()} تومان</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>مالیات بر ارزش افزوده (۹٪):</span>
                  <span>{(tax ?? 0).toLocaleString()} تومان</span>
                </div>
                <div className="border-t border-neutral-800 pt-2 flex justify-between text-white font-bold text-base">
                  <span>مبلغ قابل پرداخت:</span>
                  <span className="text-teal-400">{(total ?? 0).toLocaleString()} تومان</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleCheckoutClick}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <span>پرداخت امن و ثبت نهایی</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onClearCart}
                  className="w-full py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium rounded-xl transition-colors"
                >
                  خالی کردن سبد خرید
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-neutral-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>گارانتی بازگشت وجه تا ۷ روز در صورت عدم رضایت</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
