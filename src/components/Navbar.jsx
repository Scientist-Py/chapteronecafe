import React, { useState } from 'react';
import { Menu as MenuIcon, X, Bell, ShoppingBag, Phone, Sparkles } from 'lucide-react';
import { restaurantInfo } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function Navbar({ onSelectOffers }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItemCount, setIsCartOpen } = useCart();

  const navLinks = [
    { name: 'Home', href: '#top' },
    { name: 'Popular Picks', href: '#popular' },
    { name: 'Full Menu', href: '#all-menu' },
    { name: 'Contact & Location', href: '#contact' },
  ];

  const handleBellClick = () => {
    if (onSelectOffers) {
      onSelectOffers();
    }
    const el = document.getElementById('offers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFEAE2]/80">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Left: Hamburger Menu Button */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="w-10 h-10 rounded-xl bg-white border border-[#EFEAE2] shadow-sm flex items-center justify-center text-[#1A1A1A] hover:border-[#E31837]/40 active:scale-95 transition-all flex-shrink-0"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#E31837]" /> : <MenuIcon className="w-5 h-5" />}
        </button>

        {/* Center: Brand */}
        <a href="#top" className="flex items-center gap-2 text-center min-w-0">
          <img
            src="/logo.jpg"
            alt="Chapter One Cafe"
            className="w-7 h-7 rounded-full object-cover border border-[#EFEAE2] flex-shrink-0"
          />
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#1A1A1A] font-heading leading-none truncate">
            Chapter One <span className="text-[#E31837]">Cafe</span>
          </span>
        </a>

        {/* Right: Bell + Bag */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handleBellClick}
            className="w-10 h-10 rounded-xl bg-white border border-[#EFEAE2] shadow-sm flex items-center justify-center text-[#1A1A1A] hover:border-[#E31837]/40 active:scale-95 transition-all relative"
            aria-label="View Offers"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute -top-1 -right-1 bg-[#E31837] text-white text-[9px] font-extrabold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center border-2 border-[#FAF7F2]">
              1
            </span>
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="w-10 h-10 rounded-xl bg-white border border-[#EFEAE2] shadow-sm flex items-center justify-center text-[#1A1A1A] hover:border-[#E31837]/40 active:scale-95 transition-all relative"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {totalItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E31837] text-white text-[9px] font-extrabold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center border-2 border-[#FAF7F2]">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="bg-white border-t border-[#EFEAE2] shadow-lg px-4 py-4 space-y-2 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF7F2] hover:text-[#E31837] transition-colors"
              >
                <span>{link.name}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#E31837]/50" />
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold bg-[#1A1A1A] text-white text-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#E31837]" />
              <span>View Basket ({totalItemCount})</span>
            </button>
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold bg-[#E31837] text-white text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {restaurantInfo.phoneFormatted}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
