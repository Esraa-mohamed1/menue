
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User, LogIn, ChevronLeft, Store } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('admin@leszest.com');
  const [password, setPassword] = useState('123456');
  const { login, settings } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#fdfcf9] relative overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        <div className="grid grid-cols-12 gap-4 w-full h-full p-20 opacity-10">
           {Array.from({length: 100}).map((_, i) => (
             <div key={i} className="text-primary text-xl font-light">+</div>
           ))}
        </div>
      </div>

      <div className="w-full max-w-lg bg-white p-12 rounded-[3rem] shadow-2xl shadow-primary/5 border border-white z-10 animate-in zoom-in-95 duration-700">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner">
             <img src={settings?.logo} alt="Logo" className="w-14 h-14 object-contain rounded" />
          </div>
          <h1 className="text-3xl font-extrabold text-dark mb-2">تسجيل الدخول للوحة التحكم</h1>
          <p className="text-gray-400 font-medium">أدخل بيانات اعتمادك للوصول إلى لوحة الإدارة</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-dark px-2">اسم المستخدم أو البريد الإلكتروني</label>
            <div className="relative">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl px-12 py-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                placeholder="admin@leszest.com"
                required
              />
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-dark px-2">كلمة المرور</label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl px-12 py-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                placeholder="••••••••"
                required
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
              <span className="text-sm text-gray-500 group-hover:text-dark transition-colors">تذكرني</span>
            </label>
            <button type="button" className="text-sm text-primary font-bold hover:underline">نسيت كلمة المرور؟</button>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-3 group"
          >
             <span>تسجيل الدخول</span>
             <LogIn size={20} className="transition-transform group-hover:translate-x-1" />
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <p className="text-xs text-gray-400 mb-6">
             © Leszest Cafe 2024. جميع الحقوق محفوظة.
             <br />
             <span className="mt-2 block">سياسة الخصوصية  •  الدعم الفني</span>
          </p>
          <a href="#/" className="inline-flex items-center gap-2 text-primary font-bold hover:underline text-sm group">
            <Store size={18} />
            <span>العودة للمتجر الرئيسي</span>
          </a>
        </div>
      </div>
      
      <p className="mt-8 text-[10px] text-gray-400 uppercase tracking-widest font-mono">API: POST /api/v1/auth/login</p>
    </div>
  );
};

export default Login;
