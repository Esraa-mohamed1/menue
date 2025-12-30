
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Save, Upload, RotateCcw, Palette } from 'lucide-react';

const Settings: React.FC = () => {
  const { settings, showToast } = useApp();
  const [formData, setFormData] = useState(settings || {
    name: '',
    logo: '',
    primaryColor: '#cfa760',
    secondaryColor: '#f0ede6',
    currency: 'SAR'
  });

  const handleSave = () => {
    showToast('تم حفظ الإعدادات بنجاح');
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-dark">الإعدادات العامة</h2>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
        <div className="p-10">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-bold text-dark">إدارة الشعار</h3>
              <p className="text-sm text-gray-400 mt-1">تحديث شعار الموقع والأيقونة المفضلة</p>
            </div>
            <span className="bg-blue-50 text-blue-500 text-[10px] px-3 py-1 rounded-full font-mono font-bold">POST: /api/settings/logo</span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex flex-col items-center gap-4">
              <p className="text-sm font-bold text-dark">الشعار الحالي</p>
              <div className="w-48 h-48 bg-gray-50 rounded-full border-4 border-white shadow-xl flex items-center justify-center p-8 overflow-hidden">
                <img src={formData.logo} alt="Current Logo" className="w-full h-full object-contain" />
              </div>
              <p className="text-[10px] text-gray-400 font-medium">آخر تحديث: منذ يومين</p>
            </div>

            <div className="flex-1 w-full">
              <p className="text-sm font-bold text-dark mb-4 text-center md:text-right">رفع شعار جديد</p>
              <div className="border-2 border-dashed border-gray-100 rounded-[2rem] p-12 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-primary/5 hover:border-primary/20 transition-all group cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={24} />
                </div>
                <p className="font-bold text-dark text-sm mb-1">اضغط للرفع أو اسحب الملف هنا</p>
                <p className="text-[10px] text-gray-400">بحد أقصى 2MB (PNG, JPG, SVG)</p>
              </div>
              <button 
                onClick={handleSave}
                className="mt-6 flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
              >
                <Save size={18} />
                حفظ الشعار
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
        <div className="p-10">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-bold text-dark flex items-center gap-2">
                <span>ألوان الهوية</span>
                <Palette size={20} className="text-primary" />
              </h3>
              <p className="text-sm text-gray-400 mt-1">تخصيص ألوان لوحة التحكم والتطبيق</p>
            </div>
            <span className="bg-green-50 text-green-500 text-[10px] px-3 py-1 rounded-full font-mono font-bold">PUT: /api/settings/colors</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'اللون الأساسي', value: formData.primaryColor, key: 'primaryColor' },
              { label: 'اللون الثانوي', value: formData.secondaryColor, key: 'secondaryColor' },
              { label: 'لون التمييز (Accent)', value: '#5c5043', key: 'accentColor' },
              { label: 'خلفية داكنة', value: '#1a1612', key: 'darkColor' },
            ].map((color, i) => (
              <div key={i} className="space-y-4">
                <p className="text-sm font-bold text-dark px-2">{color.label}</p>
                <div 
                  className="h-24 rounded-3xl shadow-inner border border-white"
                  style={{ backgroundColor: color.value }}
                ></div>
                <div className="relative">
                  <input 
                    type="text" 
                    value={color.value}
                    readOnly
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs font-mono font-bold text-gray-500 text-center"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-primary transition-colors">
                    <RotateCcw size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-gray-50 pt-10">
             <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
            >
              <Save size={18} />
              حفظ الألوان
            </button>
            <button className="flex items-center gap-2 text-gray-500 hover:text-dark font-bold text-sm transition-all group">
              <RotateCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
              إعادة استخراج من الشعار
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
