import React from 'react';
import { menuItemsData } from '../data/menuData';

export default function Hero({ onOrderNow }) {
  const specialBurger = menuItemsData.find((item) => item.id === 'bg-1') || menuItemsData[0];

  const handleOrderBurger = () => {
    if (onOrderNow) {
      onOrderNow(specialBurger);
    }
  };

  return (
    <section id="top" className="pt-3 pb-1 px-3.5 sm:px-6 max-w-6xl mx-auto">
      <div
        onClick={handleOrderBurger}
        className="cursor-pointer rounded-2xl bg-white border border-[#CCFBF1] shadow-[0_2px_10px_rgba(13,148,136,0.08)] hover:shadow-md transition-shadow overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 p-4 sm:p-6">
          {/* Left Content */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D9488]">
              Best Seller • 100+ ordered this week
            </p>

            <h1 className="text-lg sm:text-2xl font-extrabold font-heading leading-snug">
              <span className="text-[#0F172A]">Chapter One Special </span>
              <span className="text-[#1D4ED8]">Wheat Burger</span>
            </h1>

            <p className="text-xs text-[#475569] line-clamp-2 max-w-md">
              {specialBurger.description}
            </p>

            <div className="pt-1.5 flex items-center gap-3">
              <span className="text-base sm:text-lg font-extrabold text-[#0F766E]">
                {specialBurger.displayPrice}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOrderBurger();
                }}
                className="px-4 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-bold active:scale-95 transition-all"
              >
                Order Now
              </button>
            </div>
          </div>

          {/* Right Clean Photo */}
          <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-xl bg-[#F0FDFA] flex items-center justify-center flex-shrink-0 p-2">
            <img
              src={specialBurger.image}
              alt={specialBurger.name}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
