
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ProductDetail from './components/ProductDetail';
import CheckoutForm from './components/CheckoutForm';
import Auth from './components/Auth';
import SellerDashboard from './components/SellerDashboard';
import Footer from './components/Footer';
import { Product, CartItem, View, Order } from './types';
import { MOCK_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [sellerPhone, setSellerPhone] = useState('+998 90 123 45 67');

  useEffect(() => {
    const saved = localStorage.getItem('azi_auth');
    if (saved) {
      const auth = JSON.parse(saved);
      if (auth.loggedIn) {
        setIsLoggedIn(true);
        setUsername(auth.username);
        setView('dashboard');
      }
    }
    
    // Test uchun birinchi mahsulotni qo'shib qo'yamiz (agar mahsulotlar bo'sh bo'lsa)
    if (products.length === 0) {
      // Bo'sh boshlaymiz, foydalanuvchi o'zi qo'shadi
    }
  }, []);

  const handleCheckout = async (customerData: any) => {
    const total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      customer_name: customerData.name,
      customer_phone: customerData.phone,
      customer_address: customerData.address,
      customer_city: customerData.city,
      items: [...cart],
      total_price: total,
      status: 'new',
      created_at: new Date().toISOString()
    };

    setOrders([newOrder, ...orders]);

    // Stockni kamaytirish
    setProducts(prev => prev.map(p => {
      const item = cart.find(ci => ci.id === p.id);
      if (item) return { ...p, stock_quantity: Math.max(0, p.stock_quantity - item.quantity) };
      return p;
    }));

    setCart([]);
    setView('home');
    alert("Buyurtmangiz yuborildi!");
  };

  const handleCompleteOrder = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'completed' } : o));
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <>
            <Hero onShopNow={() => setView('products')} />
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <p className="uppercase tracking-[0.4em] text-[#D4AF37] text-[10px] italic">Azi_Luxe Maison</p>
                <h2 className="font-serif text-4xl md:text-5xl tracking-widest uppercase">Eksklyuziv Buyumlar</h2>
                <div className="w-24 h-px bg-[#D4AF37] mx-auto mt-4"></div>
              </div>
              {products.length === 0 ? (
                <div className="py-20 text-center text-white/10 uppercase tracking-widest text-xs">
                  Hali mahsulotlar mavjud emas. Kabinet orqali mahsulot qo'shing.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                  {products.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onAddToCart={(e, p) => { e.stopPropagation(); setCart(prev => [...prev, { ...p, quantity: 1 }]); setIsCartOpen(true); }} 
                      onClick={(p) => { setSelectedProduct(p); setView('detail'); }} 
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        );
      case 'products':
        return (
          <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[80vh]">
            <h1 className="font-serif text-4xl mb-16 tracking-widest uppercase italic">Kolleksiya</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {products.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onAddToCart={(e, p) => { e.stopPropagation(); setCart(prev => [...prev, { ...p, quantity: 1 }]); setIsCartOpen(true); }} 
                  onClick={(p) => { setSelectedProduct(p); setView('detail'); }} 
                />
              ))}
            </div>
          </div>
        );
      case 'detail':
        return selectedProduct && <ProductDetail product={selectedProduct} onAddToCart={(p, q) => { setCart(prev => [...prev, { ...p, quantity: q }]); setIsCartOpen(true); }} onBack={() => setView('products')} />;
      case 'login':
        return <Auth onSuccess={(role, user) => { setIsLoggedIn(true); setUsername(user); setView('dashboard'); }} />;
      case 'dashboard':
        return (
          <SellerDashboard 
            myProducts={products} 
            myOrders={orders}
            sellerPhone={sellerPhone}
            onUpdatePhone={setSellerPhone}
            onCompleteOrder={handleCompleteOrder}
            onAddProduct={(newP) => setProducts([{ ...newP, id: Math.random().toString(36).substr(2, 9), seller_id: 'my-id', seller_phone: sellerPhone }, ...products])} 
            onDeleteProduct={(id) => setProducts(prev => prev.filter(p => p.id !== id))}
            onLogout={() => { localStorage.removeItem('azi_auth'); setIsLoggedIn(false); setView('home'); }} 
          />
        );
      case 'checkout':
        return <CheckoutForm items={cart} onBack={() => setView('home')} onSubmit={handleCheckout} />;
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navbar isLoggedIn={isLoggedIn} cartCount={cart.length} onCartClick={() => setIsCartOpen(true)} onHomeClick={() => setView('home')} onViewProducts={() => setView('products')} onLoginClick={() => setView('login')} onDashboardClick={() => setView('dashboard')} />
      <main>{renderView()}</main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onUpdateQuantity={(id, d) => setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + d) } : item))} onRemoveItem={(id) => setCart(prev => prev.filter(item => item.id !== id))} onCheckout={() => { setIsCartOpen(false); setView('checkout'); }} />
    </div>
  );
};

export default App;
