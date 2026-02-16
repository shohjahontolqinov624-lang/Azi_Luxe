
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowLeft, AlertCircle, Phone } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutFormProps {
  items: CartItem[];
  onSubmit: (data: { name: string; phone: string; address: string; city: string }) => Promise<void>;
  onBack: () => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ items, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', city: 'Navoiy' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Sotuvchi raqami
  const sellerPhone = items[0]?.seller_phone || "+998 79 221 00 00";
  const isNavoiy = formData.city.toLowerCase() === 'navoiy';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNavoiy) return;
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setIsSuccess(true);
    } catch (err) {
      alert('Xatolik!');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-[#D4AF37] mb-6">
          <CheckCircle2 size={80} />
        </motion.div>
        <h2 className="font-serif text-3xl mb-4 tracking-widest uppercase">Muvaffaqiyatli!</h2>
        <p className="text-white/50 text-xs uppercase tracking-[0.2em] mb-8">Buyurtmangiz sotuvchiga yuborildi.</p>
        <button onClick={onBack} className="px-10 py-4 gold-bg text-black uppercase tracking-widest text-[10px] font-bold">Bosh sahifaga qaytish</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-white/40 hover:text-[#D4AF37] transition-colors mb-8 uppercase tracking-[0.2em] text-[10px]">
        <ArrowLeft size={14} /> Savatga qaytish
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <h2 className="font-serif text-3xl tracking-widest uppercase">Rasmiylashtirish</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Sizning Shahringiz</label>
              <select 
                className="w-full bg-[#1a1a1a] border border-white/10 p-4 outline-none text-white text-sm font-medium focus:border-[#D4AF37] appearance-none"
                style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              >
                <option value="Navoiy" className="bg-[#1a1a1a]">Navoiy Shahri</option>
                <option value="Toshkent" className="bg-[#1a1a1a]">Toshkent</option>
                <option value="Samarqand" className="bg-[#1a1a1a]">Samarqand</option>
                <option value="Buxoro" className="bg-[#1a1a1a]">Buxoro</option>
                <option value="Boshqa" className="bg-[#1a1a1a]">Boshqa</option>
              </select>
            </div>

            <AnimatePresence>
              {!isNavoiy && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/30 p-4 space-y-3"
                >
                  <div className="flex gap-3 text-red-400">
                    <AlertCircle size={18} className="flex-shrink-0" />
                    <p className="text-[10px] uppercase tracking-widest leading-relaxed">Biz faqat Navoiy shahar ichida yetkazib beramiz.</p>
                  </div>
                  <div className="flex items-center gap-3 text-[#D4AF37] pt-2 border-t border-white/5">
                    <Phone size={14} />
                    <p className="text-[10px] font-bold tracking-[0.1em]">Sotuvchi bilan bog'laning: {sellerPhone}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Ism va Familiya</label>
              <input required className="w-full bg-white/5 border border-white/10 p-4 focus:border-[#D4AF37] outline-none text-white text-sm" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Tel Raqam</label>
              <input required type="tel" className="w-full bg-white/5 border border-white/10 p-4 focus:border-[#D4AF37] outline-none text-white text-sm" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Aniq Manzil</label>
              <textarea required rows={2} className="w-full bg-white/5 border border-white/10 p-4 focus:border-[#D4AF37] outline-none text-white text-sm resize-none" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
            </div>

            <button disabled={isSubmitting || !isNavoiy} className={`w-full py-5 uppercase tracking-[0.3em] text-[10px] font-bold transition-all ${ !isNavoiy ? 'bg-white/5 text-white/10 cursor-not-allowed' : 'gold-bg text-black hover:bg-[#BF953F] gold-hover' }`}>
              {isSubmitting ? 'Bajarilmoqda...' : 'Tasdiqlash'}
            </button>
          </form>
        </motion.div>

        <div className="bg-white/5 p-8 border border-white/5 h-fit">
          <h3 className="font-serif text-xl tracking-widest uppercase mb-8 border-b border-white/5 pb-4 text-[#D4AF37]">Xulosa</h3>
          <div className="space-y-6 mb-8">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-[10px]">
                <div className="flex items-center gap-4">
                  <img src={item.image_url} className="w-10 h-14 object-cover border border-white/5" />
                  <div>
                    <p className="uppercase tracking-widest text-white">{item.name}</p>
                    <p className="text-white/40">X {item.quantity}</p>
                  </div>
                </div>
                <p className="text-[#D4AF37] font-bold">${(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex justify-between items-end">
            <span className="uppercase tracking-widest text-[10px] opacity-40">Jami</span>
            <span className="text-2xl font-serif text-[#D4AF37]">${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
