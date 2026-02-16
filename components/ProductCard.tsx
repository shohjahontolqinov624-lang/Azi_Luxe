
import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#151515] mb-4">
        <img 
          src={product.image_url} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
        
        {/* Quick Add Button */}
        <button 
          onClick={(e) => onAddToCart(e, product)}
          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D4AF37] hover:text-black"
        >
          <Plus size={20} />
        </button>
      </div>
      
      <div className="space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]">{product.category}</p>
        <h3 className="font-serif text-lg tracking-wide group-hover:text-[#D4AF37] transition-colors">{product.name}</h3>
        <p className="text-sm font-light text-white/60">${product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
