
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AuthProps {
  onSuccess: (role: 'seller' | 'buyer', username: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      localStorage.setItem('azi_auth', JSON.stringify({ loggedIn: true, role: 'seller', username }));
      onSuccess('seller', username);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen pt-32 flex items-center justify-center px-6 bg-[#050505]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-[#0a0a0a] border border-[#D4AF37]/20 p-10 space-y-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-sm"
      >
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl gold-gradient tracking-widest uppercase italic">
            {isLogin ? 'Tizimga Kirish' : 'Ro\'yxatdan O\'tish'}
          </h2>
          <p className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Maison Azi_Luxe</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-white/60">Login (Istalgan ism)</label>
            <input 
              required
              type="text"
              value={username}
              placeholder="Masalan: aziz_luxe"
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 p-4 focus:border-[#D4AF37] outline-none transition-colors text-white placeholder:text-white/10"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-white/60">Parol</label>
            <input 
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 p-4 focus:border-[#D4AF37] outline-none transition-colors text-white"
            />
          </div>

          <button 
            disabled={loading}
            className="w-full gold-bg text-black py-4 uppercase tracking-[0.2em] text-xs font-bold gold-hover transition-all shadow-lg"
          >
            {loading ? 'Kirish...' : isLogin ? 'Tizimga Kirish' : 'Ro\'yxatdan O\'tish'}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center text-[10px] uppercase tracking-widest text-white/40 hover:text-[#D4AF37] transition-colors"
        >
          {isLogin ? 'Yangi hisob yaratish' : 'Oldin ro\'yxatdan o\'tganmisiz?'}
        </button>
      </motion.div>
    </div>
  );
};

export default Auth;
