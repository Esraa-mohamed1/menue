
import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Users, ShoppingBag, Clock, Plus, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const { products, orders } = useApp();

  const stats = [
    { label: 'الإيرادات اليوم', value: 'SAR 2,450', change: '+12.5%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'إجمالي الطلبات اليوم', value: '48 طلب', change: '+5.2%', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'طلبات معلقة', value: '3 طلبات', status: 'انتبه', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'الصنف الأكثر مبيعاً', value: 'شيشة تفاحتين فاخر', status: 'الأعلى', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const chartData = [
    { name: 'السبت', value: 400 },
    { name: 'الأحد', value: 300 },
    { name: 'الاثنين', value: 600 },
    { name: 'الثلاثاء', value: 800 },
    { name: 'الأربعاء', value: 500 },
    { name: 'الخميس', value: 900 },
    { name: 'الجمعة', value: 1100 },
  ];

  const popularItems = products.filter(p => p.isPopular).slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-dark">لوحة القيادة</h2>
        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform font-bold">
          <Plus size={20} />
          إضافة عنصر جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-50">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                <stat.icon size={24} />
              </div>
              {stat.change && (
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs font-bold">
                   <ArrowUpRight size={14} />
                  {stat.change}
                </div>
              )}
              {stat.status && (
                <div className={`px-2 py-1 rounded-full text-[10px] font-bold ${stat.status === 'الأعلى' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
                  {stat.status}
                </div>
              )}
            </div>
            <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-dark">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-dark">أحدث الطلبات</h3>
            <button className="text-primary text-sm font-bold hover:underline">عرض الكل</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-gray-400 text-sm border-b border-gray-50">
                  <th className="pb-4 font-medium">رقم الطلب</th>
                  <th className="pb-4 font-medium">العميل</th>
                  <th className="pb-4 font-medium">السعر</th>
                  <th className="pb-4 font-medium">الحالة</th>
                  <th className="pb-4 font-medium">الوقت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-dark">#{order.id}</td>
                    <td className="py-4">{order.customerName}</td>
                    <td className="py-4 font-bold">SAR {order.total.toFixed(2)}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'new' ? 'bg-blue-50 text-blue-600' :
                        order.status === 'preparing' ? 'bg-orange-50 text-orange-600' :
                        'bg-green-50 text-green-600'
                      }`}>
                        {order.status === 'new' ? 'جديد' : order.status === 'preparing' ? 'قيد التحضير' : 'مكتمل'}
                      </span>
                    </td>
                    <td className="py-4 text-gray-400 text-xs">منذ 5 د</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50">
            <h3 className="text-lg font-bold text-dark mb-6">الأصناف الرائجة</h3>
            <div className="space-y-6">
              {popularItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 group cursor-pointer">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-110 transition-transform" />
                  <div className="flex-1">
                    <h4 className="font-bold text-dark text-sm">{item.name}</h4>
                    <p className="text-[10px] text-gray-400">145 طلب هذا الأسبوع</p>
                  </div>
                  <p className="font-bold text-primary text-sm">SAR {item.price}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 border border-primary/20 text-primary rounded-2xl font-bold text-sm hover:bg-primary/5 transition-all">
              عرض تقرير المبيعات
            </button>
          </div>

          <div className="bg-primary/5 p-8 rounded-[2.5rem] relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-dark mb-2">إضافة عنصر جديد</h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">أضف مشروب جديد أو نكهة شيشة جديدة إلى القائمة الخاصة بك بسهولة.</p>
              <button className="bg-white px-6 py-2.5 rounded-xl text-primary font-bold text-sm shadow-sm hover:scale-105 transition-transform flex items-center gap-2">
                <Plus size={16} />
                إضافة الآن
              </button>
            </div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
