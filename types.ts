
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
  stock_quantity: number;
  seller_id?: string;
  seller_phone?: string;
  created_at?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  items: CartItem[];
  total_price: number;
  status: 'new' | 'completed';
  created_at: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  id: string;
  username: string;
  role: 'seller' | 'buyer';
  phone?: string;
}

export type View = 'home' | 'products' | 'detail' | 'checkout' | 'login' | 'dashboard';
