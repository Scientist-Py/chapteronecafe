import React from 'react';
import { Home, LayoutGrid, Tag, MapPin, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function BottomNav({ activeTab, onNavigate }) {
  const { totalItemCount, setIsCartOpen } = useCart();

  const handleOrderClick = () => {
    if (totalItemCount > 0) {
      setIsCartOpen(true);
    } else {
      onNavigate('menu');
    }
  };

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EFEAE2] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <div className="max-w-lg mx-auto px-3 h-16 flex items-center justify-around relative">
        {/* Home */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors ${
            activeTab === 'home' ? 'text-[#E31837]' : 'text-[#6B7280] hover:text-[#1A1A1A]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        {/* Menu */}
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors ${
            activeTab === 'menu' ? 'text-[#E31837]' : 'text-[#6B7280] hover:text-[#1A1A1A]'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-bold">Menu</span>
        </button>

        {/* Center Raised Order Button */}
        <button
          type="button"
          onClick={handleOrderClick}
          className="relative -mt-6 w-14 h-14 rounded-full bg-[#E31837] hover:bg-[#C81430] text-white shadow-lg border-4 border-[#FAF7F2] flex flex-col items-center justify-center active:scale-95 transition-all"
          aria-label="Order"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[9px] font-extrabold leading-none mt-0.5">Order</span>
          {totalItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#1A1A1A] text-white text-[9px] font-extrabold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-white">
              {totalItemCount}
            </span>
          )}
        </button>

        {/* Offers */}
        <button
          type="button"
          onClick={() => onNavigate('offers')}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors ${
            activeTab === 'offers' ? 'text-[#E31837]' : 'text-[#6B7280] hover:text-[#1A1A1A]'
          }`}
        >
          <Tag className="w-5 h-5" />
          <span className="text-[10px] font-bold">Offers</span>
        </button>

        {/* Contact */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 transition-colors ${
            activeTab === 'contact' ? 'text-[#E31837]' : 'text-[#6B7280] hover:text-[#1A1A1A]'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[10px] font-bold">Visit</span>
        </button>
      </div>
    </nav>
  );
}
