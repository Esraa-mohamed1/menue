
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Star, Clock, ShoppingBag, Flame } from 'lucide-react';

const StoreFront: React.FC = () => {
  const { products, categories, addToCart } = useApp();
  const [activeCategory, setActiveCategory] = useState('الكل');

  const filtered = activeCategory === 'الكل' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pb-20 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[500px] rounded-[3rem] overflow-hidden bg-dark">
            <img 
              src="https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&q=80&w=2000" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              alt="Cafe Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"></div>
            <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
              <span className="bg-primary/20 backdrop-blur-md text-primary-light px-6 py-2 rounded-full text-sm font-bold border border-primary/20 mb-6">
                طازج ومنعش 100%
              </span>
              <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                قائمة العصائر <br /> والمشروبات
              </h1>
              <p className="text-lg text-gray-300 max-w-2xl mb-10 leading-relaxed font-medium">
                استمتع بأفضل المشروبات الطازجة، الكوكتيلات المميزة، والأراجيل الفاخرة في أجواء راقية ومريحة.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all active:scale-95">
                  اطلب الآن
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-4 rounded-2xl font-bold text-lg border border-white/20 transition-all">
                  تصفح العروض
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="sticky top-[80px] z-30 bg-[#fdfcf9]/80 backdrop-blur-md py-6 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => setActiveCategory('الكل')}
            className={`px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
              activeCategory === 'الكل' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
            }`}
          >
            الكل
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeCategory === cat.name ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-primary rounded-full"></div>
            <h2 className="text-3xl font-bold text-dark">المشروبات الأكثر طلباً</h2>
          </div>
          <button className="text-primary font-bold hover:underline flex items-center gap-2 group">
            <span>عرض الكل</span>
            <span className="transition-transform group-hover:-translate-x-1">←</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(product => (
            <div key={product.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold text-dark border border-white">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span>4.8</span>
                  </div>
                  {product.isPopular && (
                    <div className="bg-dark/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[10px] font-bold text-white border border-white/20">
                      <Flame size={12} className="text-orange-500" />
                      <span>الأكثر مبيعاً</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-1">{product.name}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{product.description}</p>
                  </div>
                  <p className="text-primary font-bold text-lg whitespace-nowrap">SAR {product.price.toFixed(2)}</p>
                </div>
                
                <div className="flex items-center justify-between mt-8">
                  <div className="flex items-center gap-6 text-[10px] text-gray-400 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-primary" />
                      <span>15 دقيقة</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                      <span>75 سعرة</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-sm shadow-primary/5"
                  >
                    <Plus size={16} />
                    <span>إضافة</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-xs px-4 z-50 animate-in slide-in-from-bottom-10">
        <a href="#/cart" className="w-full bg-dark text-white rounded-[2rem] p-2 flex items-center justify-between shadow-2xl shadow-dark/30 border border-white/10 group active:scale-95 transition-all">
          <div className="bg-primary p-4 rounded-full shadow-lg">
            <ShoppingBag size={20} className="text-white" />
          </div>
          <div className="flex-1 text-center">
            <p className="text-[10px] text-gray-400 font-medium mb-0.5">إجمالي الطلب</p>
            <p className="text-sm font-bold">SAR 0.00</p>
          </div>
          <div className="bg-white/10 px-5 py-3 rounded-full font-bold text-xs hover:bg-primary transition-colors">
            إتمام الطلب
          </div>
        </a>
      </div>
    </div>
  );
};

export default StoreFront;
