
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Utensils, 
  ClipboardList, 
  Grid2X2, 
  Settings, 
  LogOut,
  ChevronLeft,
  Store
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Sidebar: React.FC = () => {
  const { user, logout, settings } = useApp();

  const menuItems = [
    { name: 'نظرة عامة', icon: LayoutDashboard, path: '/admin' },
    { name: 'إدارة المنتجات', icon: Utensils, path: '/admin/products' },
    { name: 'إدارة الطلبات', icon: ClipboardList, path: '/admin/orders', badge: 3 },
    { name: 'إدارة التصنيفات', icon: Grid2X2, path: '/admin/categories' },
    { name: 'الإعدادات', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="h-screen w-64 bg-white border-l border-gray-100 flex flex-col fixed right-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <img src={settings?.logo} alt="Logo" className="w-8 h-8 object-contain rounded" />
        </div>
        <h1 className="text-xl font-bold text-dark">لوحة التحكم</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        <NavLink 
          to="/" 
          className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors mb-4 group"
        >
          <Store size={20} className="group-hover:text-primary" />
          <span className="font-medium">المتجر العام</span>
        </NavLink>

        <div className="border-t border-gray-50 my-4"></div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) => 
              `flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'text-gray-500 hover:bg-primary/5 hover:text-primary'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </div>
            {item.badge && (
              <span className="bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-50">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
        >
          <LogOut size={20} />
          <span>تسجيل خروج</span>
        </button>

        {user && (
          <div className="mt-4 p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-dark truncate">{user.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
