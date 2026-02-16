
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2 space-y-6">
          <h2 className="font-serif text-3xl tracking-[0.2em] font-bold gold-gradient">AZI_LUXE</h2>
          <p className="text-white/50 text-sm max-w-sm leading-relaxed">
            Crafting legacies since 1924. Every piece is a testament to our commitment to excellence, tradition, and timeless beauty.
          </p>
          <div className="flex gap-6">
            <Instagram className="cursor-pointer hover:text-[#D4AF37] transition-colors" size={20} />
            <Facebook className="cursor-pointer hover:text-[#D4AF37] transition-colors" size={20} />
            <Twitter className="cursor-pointer hover:text-[#D4AF37] transition-colors" size={20} />
            <Mail className="cursor-pointer hover:text-[#D4AF37] transition-colors" size={20} />
          </div>
        </div>

        <div>
          <h4 className="font-serif uppercase tracking-widest text-sm mb-6 text-[#D4AF37]">The Maison</h4>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-white/60">
            <li className="hover:text-white transition-colors cursor-pointer">Heritage</li>
            <li className="hover:text-white transition-colors cursor-pointer">Sustainability</li>
            <li className="hover:text-white transition-colors cursor-pointer">Store Locator</li>
            <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif uppercase tracking-widest text-sm mb-6 text-[#D4AF37]">Services</h4>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-white/60">
            <li className="hover:text-white transition-colors cursor-pointer">Care & Repair</li>
            <li className="hover:text-white transition-colors cursor-pointer">Gift Options</li>
            <li className="hover:text-white transition-colors cursor-pointer">Size Guide</li>
            <li className="hover:text-white transition-colors cursor-pointer">FAQ</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-[10px] uppercase tracking-[0.3em] text-white/30">
        <p>&copy; 2024 Azi_Luxe. All rights reserved.</p>
        <div className="flex gap-8">
          <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
          <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
