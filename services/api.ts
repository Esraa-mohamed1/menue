
import { Product, Order, Category, StoreSettings } from '../types';

const STORAGE_KEYS = {
  PRODUCTS: 'leszest_products',
  ORDERS: 'leszest_orders',
  CATEGORIES: 'leszest_categories',
  SETTINGS: 'leszest_settings',
};

const defaultProducts: Product[] = [
  { id: '1', name: 'سبانيش لاتيه', description: 'قهوة اسبريسو مع حليب مكثف محلى', price: 22.00, category: 'القهوة', subCategory: 'لاتيه', image: 'https://picsum.photos/400/300?random=1', stock: 50, status: 'active', isPopular: true },
  { id: '2', name: 'تشيز كيك فراولة', description: 'تشيز كيك غني بصوص الفراولة الطازج', price: 28.00, category: 'الحلويات', subCategory: 'تشيز كيك', image: 'https://picsum.photos/400/300?random=2', stock: 12, status: 'active', isPopular: true },
  { id: '3', name: 'إسبريسو دبل', description: 'جرعة مضاعفة من القهوة الغنية', price: 14.00, category: 'القهوة', subCategory: 'إسبريسو', image: 'https://picsum.photos/400/300?random=3', stock: 100, status: 'active' },
  { id: '4', name: 'موهيتو توت', description: 'مزيج منعش من التوت والليمون والنعناع', price: 24.00, category: 'المشروبات الباردة', subCategory: 'موهيتو', image: 'https://picsum.photos/400/300?random=4', stock: 30, status: 'active', isPopular: true },
  { id: '5', name: 'مانجا طازج', description: 'عصير مانجا طبيعي 100%', price: 15.00, category: 'العصائر', subCategory: 'عصائر طازجة', image: 'https://picsum.photos/400/300?random=5', stock: 20, status: 'active' },
  { id: '6', name: 'أفوكادو بالعسل', description: 'سموذي أفوكادو غني مع العسل والمكسرات', price: 22.00, category: 'العصائر', subCategory: 'سموذي', image: 'https://picsum.photos/400/300?random=6', stock: 15, status: 'active' },
];

const defaultCategories: Category[] = [
  { id: '1', name: 'القهوة', icon: '☕', count: 12 },
  { id: '2', name: 'الحلويات', icon: '🍰', count: 8 },
  { id: '3', name: 'المشروبات الباردة', icon: '🥤', count: 5 },
  { id: '4', name: 'العصائر', icon: '🍹', count: 10 },
];

const defaultOrders: Order[] = [
  { id: '1025', customerName: 'فهد عبدالله', customerEmail: 'fahad@example.com', date: '2023-10-12 08:45 PM', total: 125.00, status: 'new', items: [] },
  { id: '1024', customerName: 'أحمد محمد', customerEmail: 'ahmed@example.com', date: '2023-10-12 08:30 PM', total: 45.00, status: 'preparing', items: [] },
  { id: '1023', customerName: 'سارة علي', customerEmail: 'sara@example.com', date: '2023-10-12 08:15 PM', total: 72.50, status: 'completed', items: [] },
  { id: '1022', customerName: 'طاولة 4', customerEmail: 'dinein@store.com', date: '2023-10-12 07:50 PM', total: 120.00, status: 'completed', items: [] },
];

const defaultSettings: StoreSettings = {
  name: 'ركن العصائر والأراجيل',
  logo: 'https://picsum.photos/200/200?random=logo',
  primaryColor: '#cfa760',
  secondaryColor: '#f0ede6',
  currency: 'SAR'
};

const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const saveToStorage = <T,>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// API Functions
export const api = {
  // Products
  getProducts: async (): Promise<Product[]> => {
    return getFromStorage(STORAGE_KEYS.PRODUCTS, defaultProducts);
  },
  saveProduct: async (product: Product): Promise<Product> => {
    const products = await api.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index > -1) {
      products[index] = product;
    } else {
      products.push({ ...product, id: Date.now().toString() });
    }
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
    return product;
  },
  deleteProduct: async (id: string): Promise<void> => {
    const products = await api.getProducts();
    const filtered = products.filter(p => p.id !== id);
    saveToStorage(STORAGE_KEYS.PRODUCTS, filtered);
  },

  // Categories
  getCategories: async (): Promise<Category[]> => {
    return getFromStorage(STORAGE_KEYS.CATEGORIES, defaultCategories);
  },

  // Orders
  getOrders: async (): Promise<Order[]> => {
    return getFromStorage(STORAGE_KEYS.ORDERS, defaultOrders);
  },
  createOrder: async (order: Omit<Order, 'id'>): Promise<Order> => {
    const orders = await api.getOrders();
    const newOrder = { ...order, id: (Math.floor(Math.random() * 9000) + 1000).toString() };
    orders.unshift(newOrder);
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    return newOrder;
  },

  // Settings
  getSettings: async (): Promise<StoreSettings> => {
    return getFromStorage(STORAGE_KEYS.SETTINGS, defaultSettings);
  },
  updateSettings: async (settings: StoreSettings): Promise<StoreSettings> => {
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  },
};
