
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowLeft, Shield, Truck, RotateCcw, Package } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-white/40 hover:text-[#D4AF37] transition-colors mb-12 uppercase tracking-[0.2em] text-[10px]"
      >
        <ArrowLeft size={14} /> Kolleksiyaga qaytish
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
        {/* Gallery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square bg-[#0a0a0a] border border-white/5 overflow-hidden"
        >
          <img 
            src={product.image_url} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="uppercase tracking-[0.3em] text-[#D4AF37] text-[10px]">{product.category}</span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span className="uppercase tracking-[0.3em] text-white/40 text-[10px] flex items-center gap-1">
              <Package size={10} /> {product.stock_quantity} dona mavjud
            </span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl mb-8 tracking-wide uppercase">{product.name}</h1>
          <p className="text-3xl font-light text-[#D4AF37] mb-10">${product.price.toLocaleString()}</p>
          
          <div className="prose prose-invert mb-12">
            <p className="text-white/60 leading-relaxed font-light text-lg">
              {product.description}
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-8">
              <span className="uppercase tracking-[0.2em] text-[10px] opacity-40">Miqdor</span>
              <div className="flex items-center border border-white/10 px-6 py-3 gap-10">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="text-xl font-medium w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(product, quantity)}
              className="w-full gold-bg text-black py-6 uppercase tracking-[0.3em] text-sm font-bold hover:bg-[#BF953F] transition-all gold-hover shadow-2xl"
            >
              Savatchaga qo'shish
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/5 pt-12">
            <div className="text-center space-y-3">
              <Shield size={24} strokeWidth={1} className="mx-auto text-[#D4AF37]" />
              <p className="text-[9px] uppercase tracking-widest text-white/40 leading-relaxed">Sug'urtalangan yetkazish</p>
            </div>
            <div className="text-center space-y-3">
              <Truck size={24} strokeWidth={1} className="mx-auto text-[#D4AF37]" />
              <p className="text-[9px] uppercase tracking-widest text-white/40 leading-relaxed">Tezkor yetkazish</p>
            </div>
            <div className="text-center space-y-3">
              <RotateCcw size={24} strokeWidth={1} className="mx-auto text-[#D4AF37]" />
              <p className="text-[9px] uppercase tracking-widest text-white/40 leading-relaxed">30 kunlik kafolat</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
