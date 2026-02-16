
import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onShopNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background with higher contrast overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.p
          /* Fix: 'tracking' is not a valid framer-motion property, changed to 'letterSpacing' */
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1 }}
          className="uppercase text-[#D4AF37] text-[10px] md:text-xs mb-8 italic"
        >
          Exclusive Haute Joaillerie Maison
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-5xl md:text-8xl mb-12 leading-tight tracking-wide"
        >
          Azi_Luxe <br />
          <span className="italic font-light text-3xl md:text-5xl opacity-80">Timeless Elegance</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <button 
            onClick={onShopNow}
            className="group relative px-16 py-5 bg-transparent border border-[#D4AF37]/50 text-[#D4AF37] uppercase tracking-[0.3em] text-[10px] font-bold overflow-hidden transition-all gold-hover"
          >
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">Kolleksiyani ko'rish</span>
            <div className="absolute inset-0 gold-bg transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
          </button>
        </motion.div>
      </div>

      {/* Luxury vertical line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
        <div className="w-px h-24 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
