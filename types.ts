
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subCategory: string;
  image: string;
  stock: number;
  status: 'active' | 'inactive';
  isPopular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  count?: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  total: number;
  status: 'new' | 'preparing' | 'completed' | 'cancelled';
  items: CartItem[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  avatar: string;
}

export interface StoreSettings {
  name: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  currency: string;
}
