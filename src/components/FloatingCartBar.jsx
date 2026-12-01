import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FloatingCartBar() {
  const { totalItemCount, cartSubtotal, setIsCartOpen } = useCart();

  if (totalItemCount === 0) return null;

  return (
    <div className="fixed bottom-20 left-3.5 right-3.5 sm:left-auto sm:right-6 sm:w-80 z-30">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="w-full bg-[#1A1A1A] text-white p-3 sm:px-4 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between group active:scale-98 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E31837] flex items-center justify-center text-white relative flex-shrink-0">
            <ShoppingBag className="w-4.5 h-4.5" />
            <span className="absolute -top-1.5 -right-1.5 bg-white text-[#E31837] text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
              {totalItemCount}
            </span>
          </div>
          <div className="text-left">
            <div className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">
              {totalItemCount} {totalItemCount === 1 ? 'ITEM' : 'ITEMS'} IN BASKET
            </div>
            <div className="text-sm font-extrabold text-white">₹{cartSubtotal}</div>
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs font-bold text-[#E31837] bg-white px-3 py-1.5 rounded-xl group-hover:translate-x-0.5 transition-transform">
          <span>Checkout</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </button>
    </div>
  );
}
