
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, Order, Category, CartItem, User, StoreSettings } from '../types';
import { api } from '../services/api';

interface AppContextType {
  products: Product[];
  categories: Category[];
  orders: Order[];
  cart: CartItem[];
  user: User | null;
  settings: StoreSettings | null;
  loading: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  login: (email: string) => void;
  logout: () => void;
  refreshData: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: string } | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [p, c, o, s] = await Promise.all([
        api.getProducts(),
        api.getCategories(),
        api.getOrders(),
        api.getSettings(),
      ]);
      setProducts(p);
      setCategories(c);
      setOrders(o);
      setSettings(s);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Load user from storage if available
    const savedUser = localStorage.getItem('leszest_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, [fetchData]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`تم إضافة ${product.name} إلى السلة`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const login = (email: string) => {
    const mockUser: User = {
      id: '1',
      name: 'مدير النظام',
      email: email,
      role: 'admin',
      avatar: 'https://ui-avatars.com/api/?name=Admin&background=cfa760&color=fff'
    };
    setUser(mockUser);
    localStorage.setItem('leszest_user', JSON.stringify(mockUser));
    showToast('تم تسجيل الدخول بنجاح');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('leszest_user');
    showToast('تم تسجيل الخروج');
  };

  return (
    <AppContext.Provider value={{
      products, categories, orders, cart, user, settings, loading,
      addToCart, removeFromCart, clearCart, updateCartQuantity,
      login, logout, refreshData: fetchData, showToast
    }}>
      {children}
      {toast && (
        <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full shadow-lg text-white z-50 transition-all duration-300 ${
          toast.type === 'error' ? 'bg-red-500' : toast.type === 'info' ? 'bg-blue-500' : 'bg-primary'
        }`}>
          {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
