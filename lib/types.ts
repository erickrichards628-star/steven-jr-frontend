export interface Product {
  id: string;
  name: string;
  slug: string;
  sku?: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  brand: string;
  material: string;
  color: string;
  colors: string[];
  images: string[];
  description: string;
  features: string[];
  dimensions: { width: string; height: string; depth: string };
  weight: string;
  inStock: boolean;
  stockCount: number;
  isFeatured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  tags: string[];
  warranty: string;
  deliveryTime: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  productCount: number;
  subcategories: string[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  joinedDate: string;
  totalOrders: number;
  totalSpent: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Refunded';
  total: number;
  items: { productId: string; name: string; quantity: number; price: number; image: string }[];
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  readTime: number;
  views: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  image: string;
  description: string;
  features: string[];
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  avatar: string;
  joinedDate: string;
  status: 'Active' | 'On Leave' | 'Inactive';
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  validUntil: string;
  image: string;
  active: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  country: string;
  materials: string[];
  rating: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'system' | 'promotion' | 'message';
  date: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
