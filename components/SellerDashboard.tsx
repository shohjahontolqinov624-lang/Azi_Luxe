
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Package, LogOut, Trash2, Image as ImageIcon, ShoppingBag, Bell, Phone, MapPin, User, CheckCircle2 } from 'lucide-react';
import { Product, Order } from '../types';

interface SellerDashboardProps {
  myProducts: Product[];
  myOrders: Order[];
  sellerPhone: string;
  onUpdatePhone: (phone: string) => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onLogout: () => void;
  onDeleteProduct: (id: string) => void;
  onCompleteOrder: (orderId: string) => void;
}

const SellerDashboard: React.FC<SellerDashboardProps> = ({ 
  myProducts, myOrders, sellerPhone, onUpdatePhone, onAddProduct, onLogout, onDeleteProduct, onCompleteOrder
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock_quantity: 1,
    category: 'Rings' as any
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) return alert("Rasm tanlang!");
    onAddProduct({ ...newProduct, price: Number(newProduct.price), image_url: imagePreview });
    setNewProduct({ name: '', description: '', price: '', stock_quantity: 1, category: 'Rings' });
    setImagePreview(null);
  };

  const newOrdersCount = myOrders.filter(o => o.status === 'new').length;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-white/5 pb-8">
        <div className="space-y-1">
          <h1 className="font-serif text-4xl tracking-widest uppercase">Kabinet</h1>
          <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em]">Azi_Luxe Maison Official Seller</p>
        </div>
        <button onClick={onLogout} className="flex items-center gap-2 text-white/40 hover:text-red-500 transition-colors uppercase tracking-widest text-[10px] border border-white/10 px-6 py-3">
          <LogOut size={14} /> Tizimdan chiqish
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 mb-12 overflow-x-auto pb-4 border-b border-white/5">
        {[
          { id: 'products', label: 'Mahsulotlar', icon: <Package size={16} /> },
          { id: 'orders', label: 'Buyurtmalar', icon: <ShoppingBag size={16} />, count: newOrdersCount },
          { id: 'settings', label: 'Sozlamalar', icon: <Phone size={16} /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-3 uppercase tracking-[0.2em] text-[11px] font-bold transition-all pb-4 relative ${
              activeTab === tab.id ? 'text-[#D4AF37]' : 'text-white/40 hover:text-white'
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full ml-1">{tab.count}</span>
            )}
            {activeTab === tab.id && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[50vh]">
        <AnimatePresence mode="wait">
          {activeTab === 'products' && (
            <motion.div key="products" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4 bg-[#0a0a0a] border border-[#D4AF37]/10 p-8 h-fit">
                <h3 className="font-serif text-lg mb-8 tracking-widest uppercase text-[#D4AF37]">Yangi mahsulot</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div onClick={() => fileInputRef.current?.click()} className="aspect-square bg-white/5 border border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-[#D4AF37]/50 transition-all overflow-hidden">
                    {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" /> : <div className="text-center space-y-2"><ImageIcon size={24} className="mx-auto opacity-20" /><p className="text-[10px] uppercase opacity-40">Rasm tanlash</p></div>}
                  </div>
                  <input type="file" ref={fileInputRef} onChange={(e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onloadend = () => setImagePreview(r.result as string); r.readAsDataURL(f); } }} accept="image/*" className="hidden" />
                  <input required placeholder="Mahsulot nomi" className="w-full bg-white/5 border border-white/10 p-4 outline-none text-sm text-white" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                  <div className="flex gap-4">
                    <input required placeholder="Narxi ($)" type="number" className="w-full bg-white/5 border border-white/10 p-4 outline-none text-sm" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                    <input required type="number" min="1" className="w-24 bg-white/5 border border-white/10 p-4 outline-none text-sm" value={newProduct.stock_quantity} onChange={e => setNewProduct({...newProduct, stock_quantity: Number(e.target.value)})} />
                  </div>
                  <select className="w-full bg-black border border-white/10 p-4 outline-none text-sm text-white" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}>
                    <option value="Rings">Uzuklar</option>
                    <option value="Necklaces">Bo'yinbog'lar</option>
                    <option value="Bracelets">Bileziklar</option>
                    <option value="Earrings">Ziraklar</option>
                  </select>
                  <textarea required placeholder="Tavsif" rows={3} className="w-full bg-white/5 border border-white/10 p-4 outline-none text-sm resize-none" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
                  <button className="w-full gold-bg text-black py-5 uppercase tracking-[0.3em] text-[10px] font-bold gold-hover">Sotuvga qo'yish</button>
                </form>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myProducts.length === 0 ? <div className="col-span-full py-20 text-center border border-dashed border-white/5 text-white/20 uppercase tracking-widest text-xs">Hali mahsulot yo'q</div> : 
                    myProducts.map(p => (
                      <div key={p.id} className="bg-[#0a0a0a] border border-white/5 p-4 flex gap-5 group hover:border-[#D4AF37]/30 transition-all">
                        <img src={p.image_url} className="w-24 h-28 object-cover border border-white/5" />
                        <div className="flex-1 flex flex-col justify-between py-1">
                          <div>
                            <h4 className="text-xs uppercase tracking-widest font-bold mb-1 truncate">{p.name}</h4>
                            <p className="text-[#D4AF37] text-lg font-serif italic">${p.price}</p>
                            <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] mt-1">{p.stock_quantity} dona mavjud</p>
                          </div>
                          <button onClick={() => onDeleteProduct(p.id)} className="text-red-500/40 hover:text-red-500 transition-colors uppercase text-[9px] tracking-widest w-fit">O'chirish</button>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              {myOrders.length === 0 ? (
                <div className="py-32 flex flex-col items-center justify-center border border-dashed border-white/5 bg-white/[0.01]">
                  <ShoppingBag size={48} className="text-white/10 mb-4" strokeWidth={1} />
                  <p className="text-white/20 uppercase tracking-[0.3em] text-[10px]">Hali buyurtmalar yo'q</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {myOrders.map(order => (
                    <div key={order.id} className={`bg-[#0a0a0a] border ${order.status === 'new' ? 'border-[#D4AF37]/30 shadow-[0_0_20px_rgba(212,175,55,0.05)]' : 'border-white/5'} p-8 rounded-sm`}>
                      <div className="flex flex-col md:flex-row justify-between gap-8">
                        {/* Customer Info */}
                        <div className="space-y-6 flex-1">
                          <div className="flex items-center justify-between">
                            <span className={`px-3 py-1 text-[8px] uppercase tracking-widest font-bold ${order.status === 'new' ? 'bg-[#D4AF37] text-black' : 'bg-white/10 text-white/40'}`}>
                              {order.status === 'new' ? 'Yangi Buyurtma' : 'Yakunlangan'}
                            </span>
                            <span className="text-[9px] text-white/30 uppercase tracking-widest">{new Date(order.created_at).toLocaleDateString()}</span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                              <p className="text-[9px] uppercase tracking-widest text-[#D4AF37]">Xaridor</p>
                              <div className="flex items-center gap-3"><User size={14} className="opacity-40" /><p className="text-sm font-medium">{order.customer_name}</p></div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-[9px] uppercase tracking-widest text-[#D4AF37]">Telefon</p>
                              <div className="flex items-center gap-3"><Phone size={14} className="opacity-40" /><p className="text-sm font-medium">{order.customer_phone}</p></div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-[9px] uppercase tracking-widest text-[#D4AF37]">Manzil</p>
                              <div className="flex items-center gap-3"><MapPin size={14} className="opacity-40" /><p className="text-sm font-medium truncate">{order.customer_city}, {order.customer_address}</p></div>
                            </div>
                          </div>
                        </div>

                        {/* Order Items & Summary */}
                        <div className="md:w-72 bg-white/5 p-6 border border-white/5 flex flex-col justify-between">
                          <div className="space-y-4 mb-6">
                            <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] border-b border-white/10 pb-2">Xaridlar</p>
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-[10px]">
                                <span className="uppercase tracking-widest truncate max-w-[120px]">{item.name}</span>
                                <span className="text-white/40">{item.quantity} dona</span>
                              </div>
                            ))}
                          </div>
                          <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                            <span className="text-[10px] uppercase tracking-widest opacity-40">Jami</span>
                            <span className="text-xl font-serif text-[#D4AF37]">${order.total_price.toLocaleString()}</span>
                          </div>
                          {order.status === 'new' && (
                            <button onClick={() => onCompleteOrder(order.id)} className="w-full mt-6 py-3 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all uppercase tracking-widest text-[9px] font-bold flex items-center justify-center gap-2">
                              <CheckCircle2 size={12} /> Yakunlash
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Fix: Removed redundant conditional check and cleaned up parenthesis */}
          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-xl">
              <div className="bg-[#0a0a0a] border border-white/5 p-10 space-y-8">
                <h3 className="font-serif text-xl tracking-widest uppercase text-[#D4AF37]">Sozlamalar</h3>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Sotuvchi bog'lanish raqami</label>
                  <p className="text-xs text-white/40 leading-relaxed mb-4">Bu raqam xaridor boshqa shahardan (Navoiydan tashqari) buyurtma qilmoqchi bo'lganida unga ko'rinadi.</p>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                      <input 
                        className="w-full bg-white/5 border border-white/10 p-4 pl-12 text-sm focus:border-[#D4AF37] outline-none text-white"
                        value={sellerPhone}
                        onChange={(e) => onUpdatePhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SellerDashboard;
