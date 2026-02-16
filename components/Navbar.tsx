
import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Menu, X, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
  onViewProducts: () => void;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  isLoggedIn: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, onCartClick, onHomeClick, onViewProducts, onLoginClick, onDashboardClick, isLoggedIn 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-12 flex items-center justify-between ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.3em] font-light">
        <button onClick={onViewProducts} className="hover:text-[#D4AF37] transition-colors">Kolleksiya</button>
        <button className="hover:text-[#D4AF37] transition-colors">Biz Haqimizda</button>
      </div>

      <div className="flex-1 text-center">
        <button onClick={onHomeClick} className="font-serif text-2xl md:text-3xl tracking-[0.2em] font-bold gold-gradient">
          AZI_LUXE
        </button>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        {isLoggedIn ? (
          <button 
            onClick={onDashboardClick}
            className="flex items-center gap-2 text-[#D4AF37] hover:opacity-80 transition-all uppercase tracking-widest text-[10px]"
          >
            <LayoutDashboard size={18} />
            <span className="hidden md:block">Kabinet</span>
          </button>
        ) : (
          <button 
            onClick={onLoginClick}
            className="hover:text-[#D4AF37] transition-colors flex items-center gap-2"
          >
            <User size={20} strokeWidth={1.5} />
            <span className="hidden md:block text-[10px] uppercase tracking-widest">Sotuvchi</span>
          </button>
        )}
        
        <button onClick={onCartClick} className="relative hover:text-[#D4AF37] transition-colors">
          <ShoppingBag size={22} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
