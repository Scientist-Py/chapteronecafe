import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection, { SearchBar } from './components/MenuSection';
import FoodModal from './components/FoodModal';
import CartDrawer from './components/CartDrawer';
import FloatingCartBar from './components/FloatingCartBar';
import ToastNotification from './components/ToastNotification';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

export default function App() {
  const [selectedFood, setSelectedFood] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('home');

  const handleHeroOrderNow = (itemOrCategory) => {
    if (itemOrCategory && typeof itemOrCategory === 'object') {
      setSelectedFood(itemOrCategory);
      return;
    }
    if (itemOrCategory) setActiveCategory(itemOrCategory);
    const el = document.getElementById('all-menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBottomNavigate = (tab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'menu') {
      const el = document.getElementById('all-menu');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (tab === 'offers') {
      setActiveCategory('Feasts');
      const el = document.getElementById('all-menu');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (tab === 'contact') {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A] selection:bg-[#E31837] selection:text-white pb-24">
        <Navbar onSelectOffers={() => handleBottomNavigate('offers')} />
        <ToastNotification />

        <main>
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            quickFilter={quickFilter}
            setQuickFilter={setQuickFilter}
          />
          {!searchQuery.trim() && <Hero onOrderNow={handleHeroOrderNow} />}
          <MenuSection
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
            quickFilter={quickFilter}
            onSelectItem={(item) => setSelectedFood(item)}
          />
          <ContactSection />
        </main>

        <Footer />
        <FloatingCartBar />
        <BottomNav activeTab={activeTab} onNavigate={handleBottomNavigate} />

        {selectedFood && (
          <FoodModal item={selectedFood} onClose={() => setSelectedFood(null)} />
        )}

        <CartDrawer />
      </div>
    </CartProvider>
  );
}
