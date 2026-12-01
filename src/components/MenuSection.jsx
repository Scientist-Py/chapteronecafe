import React, { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  Heart,
  Plus,
  ArrowRight,
  Utensils,
  Flame,
  ShieldCheck,
  Tag,
  MessageCircle,
  X,
  Award,
  Star,
  Sparkles,
} from 'lucide-react';
import { menuCategoriesList, menuItemsData } from '../data/menuData';
import {
  buildMenuVocabulary,
  correctSearchQuery,
  scoreMenuItem,
} from '../utils/fuzzySearch';

function FoodCard({ item, isFavorite, onToggleFavorite, onSelectItem, eager = false }) {
  const isSpecialBurger = item.id === 'bg-1';

  return (
    <div
      onClick={() => !item.isOutOfStock && onSelectItem(item)}
      className={`rounded-2xl p-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_22px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col justify-between group relative ${
        isSpecialBurger
          ? 'bg-[#F0FDFA] border-2 border-[#0D9488] hover:border-[#1D4ED8]'
          : 'bg-white border border-[#EFEAE2] hover:border-[#E31837]/30'
      } ${item.isOutOfStock ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {/* Top Row: Badge + Heart */}
      <div className="flex items-center justify-between gap-1 mb-1.5 min-h-[20px]">
        {item.badge ? (
          <span
            className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
              item.isOutOfStock
                ? 'bg-gray-200 text-gray-600'
                : isSpecialBurger
                ? 'bg-[#0D9488] text-white'
                : 'bg-[#E31837] text-white'
            }`}
          >
            {item.badge}
          </span>
        ) : (
          <div
            className="w-3.5 h-3.5 rounded-sm border border-green-600 flex items-center justify-center p-0.5"
            title="Pure Veg"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id);
          }}
          aria-label="Favorite"
          className="p-1 rounded-full hover:bg-[#FAF7F2] transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite
                ? isSpecialBurger
                  ? 'fill-[#1D4ED8] text-[#1D4ED8]'
                  : 'fill-[#E31837] text-[#E31837]'
                : 'text-gray-400 hover:text-[#E31837]'
            }`}
          />
        </button>
      </div>

      {/* Image Container */}
      <div
        className={`w-full h-28 sm:h-32 rounded-xl flex items-center justify-center p-2 mb-2 overflow-hidden ${
          isSpecialBurger ? 'bg-white' : 'bg-[#FAF7F2]/70'
        }`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={`max-h-full max-w-full object-contain transition-transform duration-200 ${
              item.isOutOfStock ? 'grayscale' : 'group-hover:scale-105'
            }`}
          />
        ) : (
          <Utensils className="w-7 h-7 text-gray-300" />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3
            className={`text-xs sm:text-sm font-bold font-heading leading-snug line-clamp-1 transition-colors ${
              isSpecialBurger
                ? 'text-[#1E3A8A] group-hover:text-[#0D9488]'
                : 'text-[#1A1A1A] group-hover:text-[#E31837]'
            }`}
          >
            {item.name}
          </h3>
          <p className="text-[11px] text-[#6B7280] leading-snug mt-0.5 line-clamp-2 min-h-[2.2em]">
            {item.description}
          </p>
        </div>

        {/* Category / Veg + Size Tag */}
        <div className="flex items-center gap-1.5 mt-2 text-[10px] text-[#6B7280] font-medium flex-wrap">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-600 inline-block" />
            Pure Veg
          </span>
          {item.hasSizes && (
            <span className="text-[#E31837] font-semibold bg-[#FDF2F4] px-1.5 py-0.2 rounded">
              • Sizes
            </span>
          )}
        </div>

        {item.orderStat && (
          <div
            className={`mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full w-fit ${
              isSpecialBurger
                ? 'text-[#0F766E] bg-white border border-[#99F6E4]'
                : 'text-[#E31837] bg-[#FDF2F4]'
            }`}
          >
            <Flame
              className={`w-3 h-3 flex-shrink-0 ${
                isSpecialBurger ? 'fill-[#0D9488] text-[#0D9488]' : 'fill-[#E31837] text-[#E31837]'
              }`}
            />
            <span>{item.orderStat}</span>
          </div>
        )}

        {/* Bottom Row: Price + Add Button */}
        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-gray-100">
          <div
            className={`text-sm sm:text-base font-extrabold ${
              isSpecialBurger ? 'text-[#1E3A8A]' : 'text-[#1A1A1A]'
            }`}
          >
            {item.displayPrice}
          </div>

          {item.isOutOfStock ? (
            <span className="text-[9px] font-bold uppercase text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              Out of Stock
            </span>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectItem(item);
              }}
              aria-label={`Add ${item.name}`}
              className={`w-8 h-8 rounded-full text-white flex items-center justify-center shadow-sm active:scale-90 transition-all ${
                isSpecialBurger
                  ? 'bg-[#1D4ED8] hover:bg-[#1E40AF]'
                  : 'bg-[#E31837] hover:bg-[#C81430]'
              }`}
            >
              <Plus className="w-4 h-4 stroke-[2.75]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchBar({ searchQuery, setSearchQuery, quickFilter, setQuickFilter }) {
  const [showFilters, setShowFilters] = useState(false);

  const filters = [
    { id: 'all', label: 'All Items' },
    { id: 'popular', label: 'Popular Picks' },
    { id: 'under150', label: 'Under ₹150' },
    { id: 'instock', label: 'In Stock Only' },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('all-menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-3">
      <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pizza, burger, coffee (even with typos)..."
            className="w-full pl-10 pr-24 py-2.5 rounded-2xl bg-white border border-[#EFEAE2] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#9CA3AF] focus:outline-none focus:border-[#E31837] shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-[72px] top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1A1A1A] p-1"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#1A1A1A] hover:bg-[#E31837] text-white text-[11px] font-bold transition-colors"
          >
            Search
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          aria-label="Filter menu"
          className={`w-10 h-10 rounded-2xl border flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all flex-shrink-0 ${
            showFilters || quickFilter !== 'all'
              ? 'bg-[#E31837] border-[#E31837] text-white'
              : 'bg-white border-[#EFEAE2] text-[#1A1A1A] hover:border-[#E31837]/40'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </form>

      {showFilters && (
        <div className="flex items-center gap-2 overflow-x-auto pt-2.5 pb-1 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setQuickFilter(f.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                quickFilter === f.id
                  ? 'bg-[#E31837] text-white shadow-xs'
                  : 'bg-white text-[#1A1A1A] border border-[#EFEAE2] hover:border-[#E31837]/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuSection({
  activeCategory,
  setActiveCategory,
  searchQuery,
  quickFilter,
  onSelectItem,
}) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('chapter_one_favs');
      return saved ? JSON.parse(saved) : ['bg-1'];
    } catch {
      return ['bg-1'];
    }
  });

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('chapter_one_favs', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const menuVocabulary = useMemo(() => buildMenuVocabulary(menuItemsData), []);

  const { corrected: correctedQuery, wasCorrected } = useMemo(
    () => correctSearchQuery(searchQuery, menuVocabulary),
    [searchQuery, menuVocabulary]
  );

  const popularItems = useMemo(
    () =>
      menuItemsData
        .filter((item) => item.isPopular && !item.isOutOfStock)
        .sort((a, b) => (b.isMostOrdered ? 1 : 0) - (a.isMostOrdered ? 1 : 0)),
    []
  );

  const isSearching = searchQuery.trim().length > 0;

  const filteredItems = useMemo(() => {
    const activeQ = correctedQuery || searchQuery.toLowerCase().trim();
    return menuItemsData
      .map((item) => {
        const matchesCategory = isSearching || activeCategory === 'all' || item.category === activeCategory;
        let matchesQuick = true;
        if (quickFilter === 'popular') matchesQuick = Boolean(item.isPopular);
        if (quickFilter === 'under150') matchesQuick = item.price <= 150;
        if (quickFilter === 'instock') matchesQuick = !item.isOutOfStock;

        if (!matchesCategory || !matchesQuick) {
          return { item, score: 0 };
        }

        const score = activeQ ? scoreMenuItem(item, activeQ) : 1;
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => (activeQ ? b.score - a.score : 0))
      .map((entry) => entry.item);
  }, [activeCategory, searchQuery, correctedQuery, quickFilter, isSearching]);

  const showPopularSection =
    activeCategory === 'all' && !isSearching && quickFilter === 'all';

  const scrollToAllMenu = (catId = null) => {
    if (catId) setActiveCategory(catId);
    const el = document.getElementById('all-menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 space-y-6 pb-8">
      {/* Category Thumbnail Strip (hidden while searching so results appear immediately) */}
      {!isSearching && (
        <section aria-label="Categories" className="pt-2">
        <div className="flex items-start gap-3 sm:gap-4 overflow-x-auto pb-2 no-scrollbar">
          {menuCategoriesList.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="flex flex-col items-center gap-1.5 flex-shrink-0 group focus:outline-none"
              >
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1.5 flex items-center justify-center transition-all duration-200 shadow-xs ${
                    isActive
                      ? 'border-2 border-[#E31837] shadow-sm scale-[1.03]'
                      : 'border border-[#EFEAE2] group-hover:border-[#E31837]/40'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#E31837] font-bold border-b-2 border-[#E31837] pb-0.5'
                      : 'text-[#4B5563] group-hover:text-[#1A1A1A]'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>
      )}

      {/* Popular Picks (Featured Burger + Horizontal Scroll / Grid) */}
      {showPopularSection && (
        <section id="popular" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1A1A1A] font-heading">
              Popular Picks
            </h2>
            <button
              type="button"
              onClick={() => scrollToAllMenu('all')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#E31837] hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Highlighted #1 Most Ordered Burger Card */}
          {popularItems[0] && popularItems[0].isMostOrdered && (() => {
            const topBurger = popularItems[0];
            const isFav = favorites.includes(topBurger.id);
            return (
              <div
                onClick={() => onSelectItem(topBurger)}
                className="cursor-pointer rounded-2xl bg-[#F0FDFA] border-2 border-[#0D9488] p-3.5 sm:p-5 shadow-[0_2px_12px_rgba(13,148,136,0.1)] hover:border-[#1D4ED8] transition-all flex items-center justify-between gap-3 sm:gap-5 group"
              >
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-[11px] font-extrabold text-[#0D9488] uppercase tracking-wide">
                    Most Ordered • {topBurger.orderStat}
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#1E3A8A] font-heading leading-snug">
                    {topBurger.name}
                  </h3>

                  <p className="text-xs text-[#334155] leading-snug line-clamp-2 max-w-lg">
                    {topBurger.description}
                  </p>

                  <div className="pt-1 flex items-center gap-3">
                    <span className="text-base sm:text-lg font-extrabold text-[#0F766E]">
                      {topBurger.displayPrice}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(topBurger);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold active:scale-95 transition-all"
                    >
                      + Add
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(topBurger.id);
                      }}
                      aria-label="Favorite"
                      className="p-1.5 rounded-lg bg-white border border-[#99F6E4] hover:border-[#0D9488] transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#1D4ED8] text-[#1D4ED8]' : 'text-[#0D9488]/60'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl bg-white p-2 flex items-center justify-center flex-shrink-0">
                  <img
                    src={topBurger.image}
                    alt={topBurger.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </div>
            );
          })()}

          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 no-scrollbar">
            {popularItems
              .filter((item) => !item.isMostOrdered)
              .map((item) => (
                <div key={item.id} className="w-[170px] sm:w-auto flex-shrink-0">
                  <FoodCard
                    item={item}
                    eager={true}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={toggleFavorite}
                    onSelectItem={onSelectItem}
                  />
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Full Menu Grid (Shown directly on Home Page) */}
      <section id="all-menu" className="space-y-3 pt-1">
        {wasCorrected && searchQuery.trim() && (
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[#FFF8EB] border border-[#FCD34D] text-xs text-[#78350F]">
            <Sparkles className="w-4 h-4 text-[#D97706] flex-shrink-0" />
            <span>
              Showing results for{' '}
              <strong className="font-extrabold text-[#1C1917]">"{correctedQuery}"</strong>{' '}
              <span className="text-[#92400E]">(searched "{searchQuery.trim()}")</span>
            </span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1A1A1A] font-heading">
              {isSearching
                ? 'Search Results'
                : activeCategory === 'all'
                ? 'Full Menu'
                : menuCategoriesList.find((c) => c.id === activeCategory)?.name || activeCategory}
            </h2>
            <p className="text-xs text-[#6B7280]">
              {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'} available
            </p>
          </div>

          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="text-xs font-bold text-[#E31837] hover:underline"
            >
              Show All
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#EFEAE2] p-6">
            <Utensils className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-[#1A1A1A]">No Dishes Found</h3>
            <p className="text-xs text-[#6B7280] mt-1">
              Try adjusting your search or selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filteredItems.map((item, idx) => (
              <FoodCard
                key={item.id}
                item={item}
                eager={idx < 4}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={toggleFavorite}
                onSelectItem={onSelectItem}
              />
            ))}
          </div>
        )}
      </section>

      {/* Exclusive Combos Banner */}
      {showPopularSection && (
        <section id="offers" className="pt-1">
          <div className="rounded-3xl bg-gradient-to-r from-[#FDF2F4] via-[#FAF0E6] to-[#FDF2F4] border border-[#F5DCE0] p-4 sm:p-6 flex items-center justify-between gap-3 shadow-xs relative overflow-hidden">
            <div className="space-y-1.5 sm:space-y-2 z-10 flex-1">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#E31837] block">
                EXCLUSIVE COMBOS
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-[#1A1A1A] font-heading leading-tight">
                COMBOS FROM ₹189
              </h3>
              <p className="text-[11px] sm:text-xs text-[#6B7280]">
                Group feasts, family pizza boxes & daily crave bundles.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToAllMenu('Feasts')}
                  className="inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#E31837] hover:bg-[#C81430] text-white font-bold text-xs shadow-sm active:scale-95 transition-all"
                >
                  <span>Order Now</span>
                  <span className="w-5 h-5 rounded-full bg-white text-[#E31837] flex items-center justify-center">
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <img
                src="/food/birthday celebration feast.webp"
                alt="Exclusive Combos"
                loading="lazy"
                decoding="async"
                className="w-24 h-24 sm:w-32 sm:h-32 object-contain drop-shadow-md"
              />
              <div className="hidden sm:flex w-16 h-16 rounded-full bg-[#E31837] text-white flex-col items-center justify-center text-center shadow-md -rotate-6">
                <span className="text-xs font-extrabold leading-none">SAVE</span>
                <span className="text-[10px] font-bold leading-tight">BIG</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust / Value Strip */}
      {showPopularSection && (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-white rounded-2xl border border-[#EFEAE2] p-3 sm:p-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FDF2F4] text-[#E31837] flex items-center justify-center flex-shrink-0">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#1A1A1A] leading-tight">Freshly Made</div>
              <div className="text-[10px] text-[#6B7280]">Hot & Crispy</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FDF2F4] text-[#E31837] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#1A1A1A] leading-tight">Best Quality</div>
              <div className="text-[10px] text-[#6B7280]">100% Pure Veg</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FDF2F4] text-[#E31837] flex items-center justify-center flex-shrink-0">
              <Tag className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#1A1A1A] leading-tight">Monday Offer</div>
              <div className="text-[10px] text-[#6B7280]">Buy 1 Get 1 Med</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FDF2F4] text-[#E31837] flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#1A1A1A] leading-tight">Instant Order</div>
              <div className="text-[10px] text-[#6B7280]">Direct WhatsApp</div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
