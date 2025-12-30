
import React from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useApp } from '../context/AppContext';
// Added missing LayoutDashboard import
import { Search, Bell, ShoppingCart, User as UserIcon, LayoutDashboard } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex bg-[#fdfcf9] min-h-screen font-sans" dir="rtl">
      <Sidebar />
      <main className="flex-1 mr-64 p-8">
        <header className="flex items-center justify-between mb-8">
          <div className="relative w-96">
            <input 
              type="text" 
              placeholder="بحث عن منتج..." 
              className="w-full bg-white border border-gray-100 rounded-2xl px-12 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-3 bg-white border border-gray-100 rounded-2xl text-gray-500 hover:text-primary transition-all shadow-sm">
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export const PublicLayout: React.FC = () => {
  const { cart, settings, user } = useApp();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fdfcf9]" dir="rtl">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                 <img src={settings?.logo} alt="Logo" className="w-8 h-8 object-contain rounded" />
              </div>
              <span className="text-xl font-bold text-dark">{settings?.name}</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#/" className="text-primary font-medium">الرئيسية</a>
              <a href="#/" className="text-gray-500 hover:text-primary transition-colors">من نحن</a>
              <a href="#/" className="text-gray-500 hover:text-primary transition-colors">اتصل بنا</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <input 
                type="text" 
                placeholder="ابحث عن مشروبك المفضل..." 
                className="w-80 bg-gray-50 border-none rounded-full px-12 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>
            <a href="#/cart" className="relative p-3 bg-gray-50 rounded-full text-gray-600 hover:bg-primary/10 hover:text-primary transition-all">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
            {user ? (
               <a href="#/admin" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all">
                <LayoutDashboard size={18} />
                <span>لوحة التحكم</span>
              </a>
            ) : (
              <a href="#/login" className="px-6 py-2.5 border border-primary text-primary rounded-full font-medium hover:bg-primary/5 transition-all">
                تسجيل الدخول
              </a>
            )}
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
