
import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart as CartIcon } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, showToast } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const handleCheckout = () => {
    showToast('تم إرسال طلبك بنجاح! شكراً لك.', 'success');
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <CartIcon size={40} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-dark mb-2">سلة التسوق فارغة</h2>
        <p className="text-gray-500 mb-8">يبدو أنك لم تضف أي شيء بعد مشروبك القادم ينتظرك!</p>
        <a href="#/" className="bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          تصفح القائمة
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-dark mb-10">سلة التسوق</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50 flex items-center gap-6">
              <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover" />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-dark text-lg">{item.name}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                <p className="text-sm text-gray-400 mb-4">{item.category}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 bg-gray-50 rounded-full px-4 py-1.5">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="text-primary hover:bg-white rounded-full p-1 transition-all"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-bold text-dark w-6 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="text-primary hover:bg-white rounded-full p-1 transition-all"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="font-bold text-dark">SAR {(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}

          <button 
            onClick={clearCart}
            className="text-red-500 font-bold text-sm hover:underline"
          >
            مسح جميع العناصر
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50">
            <h3 className="text-xl font-bold text-dark mb-6">ملخص الطلب</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>المجموع الفرعي</span>
                <span className="font-medium text-dark">SAR {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>ضريبة القيمة المضافة (15%)</span>
                <span className="font-medium text-dark">SAR {tax.toFixed(2)}</span>
              </div>
              <div className="h-px bg-gray-50 my-4"></div>
              <div className="flex justify-between text-xl font-bold text-dark">
                <span>الإجمالي</span>
                <span className="text-primary">SAR {total.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 group"
            >
              <span>تأكيد الطلب والدفع</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-[2rem] border border-dashed border-gray-200">
            <p className="text-xs text-gray-400 leading-relaxed text-center">
              بمجرد تأكيد الطلب، سيبدأ فريقنا في تحضير مشروباتك الطازجة بكل حب. يمكنك متابعة حالة الطلب من خلال لوحة التحكم الخاصة بك.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
