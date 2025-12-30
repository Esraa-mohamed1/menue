
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Search, Edit2, Trash2, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';

const Products: React.FC = () => {
  const { products, categories, showToast, refreshData } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.includes(searchTerm) || p.category.includes(searchTerm)
  );

  const handleDelete = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      // In a real app we'd call api.deleteProduct(id)
      showToast('تم حذف المنتج بنجاح');
      // Refresh local list
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-dark">إدارة المنتجات</h2>
        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform font-bold">
          <Plus size={20} />
          أضف منتج جديد
        </button>
      </div>

      <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-50 flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[300px]">
          <input 
            type="text" 
            placeholder="بحث عن منتج..." 
            className="w-full bg-gray-50/50 border-none rounded-2xl px-12 py-3 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
        <select className="bg-gray-50/50 border-none rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary/20 min-w-[180px]">
          <option>كل التصنيفات</option>
          {categories.map(c => <option key={c.id}>{c.name}</option>)}
        </select>
        <select className="bg-gray-50/50 border-none rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary/20 min-w-[180px]">
          <option>كل الأقسام الفرعية</option>
        </select>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-sm font-medium">
                <th className="p-6">#</th>
                <th className="p-6">صورة</th>
                <th className="p-6">اسم المنتج</th>
                <th className="p-6">التصنيف</th>
                <th className="p-6">القسم الفرعي</th>
                <th className="p-6">السعر</th>
                <th className="p-6">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map((product, idx) => (
                <tr key={product.id} className="hover:bg-gray-50/30 transition-colors group">
                  <td className="p-6 font-bold text-gray-400">{(idx + 1).toString().padStart(2, '0')}</td>
                  <td className="p-6">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="text-gray-300" size={20} />
                      )}
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="font-bold text-dark block">{product.name}</span>
                  </td>
                  <td className="p-6">
                    <span className="bg-gray-100 px-4 py-1.5 rounded-full text-xs font-bold text-gray-600">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-6 text-gray-500 text-sm font-medium">{product.subCategory}</td>
                  <td className="p-6">
                    <span className="text-primary font-bold">SAR {product.price.toFixed(2)}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-gray-50 flex items-center justify-between text-sm text-gray-400">
          <p>عرض 1 إلى {filteredProducts.length} من {products.length} منتج</p>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-lg font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg font-bold">2</button>
            <button className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
