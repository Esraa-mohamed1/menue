
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AdminLayout, PublicLayout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Login from './pages/Login';
import Settings from './pages/Settings';
import StoreFront from './pages/StoreFront';
import Cart from './pages/Cart';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Storefront Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<StoreFront />} />
            <Route path="/cart" element={<Cart />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<div className="p-10 text-center text-gray-400 font-bold">جاري العمل على صفحة الطلبات...</div>} />
            <Route path="categories" element={<div className="p-10 text-center text-gray-400 font-bold">جاري العمل على صفحة التصنيفات...</div>} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;
