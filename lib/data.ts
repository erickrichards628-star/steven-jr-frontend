import { BlogPost, Category, Customer, FAQ, Notification, Order, Product, Promotion, Review, Service, Staff, Supplier } from './types';

// Storefront and account data are populated by Providers from the API.
export let products: Product[] = [];
export let allCategories: Category[] = [];
export let reviews: Review[] = [];
export let customers: Customer[] = [];
export let orders: Order[] = [];
export let blogPosts: BlogPost[] = [];
export let allFAQs: FAQ[] = [];
export let allStaff: Staff[] = [];
export let allPromotions: Promotion[] = [];
export let allSuppliers: Supplier[] = [];
export let allNotifications: Notification[] = [];
export let testimonials: any[] = [];
export let stats: any[] = [];
export let brandsList: any[] = [];
export let projects: any[] = [];
export let services: Service[] = [];
export let team: any[] = [];
export let achievements: any[] = [];
export let coreValues: any[] = [];
export let storeInfo: { storeName?: string; contactEmail?: string; contactPhone?: string; contactAddress?: string; contactHours?: string; whatsapp?: string } = {};
export let aiResponses: Record<string, string> = {};
export let aiSuggestions: string[] = [];

export function hydrateRemoteData(home: any): void {
  products = (home.products ?? []) as Product[];
  allCategories = (home.categories ?? []).map((category: any) => ({ ...category, productCount: category.productCount ?? 0, subcategories: category.subcategories ?? [] })) as Category[];
  blogPosts = (home.blogPosts ?? []).map((post: any) => ({ ...post, date: post.date ?? post.createdAt, author: post.author ?? post.authorName, authorAvatar: post.authorAvatar, tags: post.tags ?? [] })) as BlogPost[];
  allFAQs = (home.faqs ?? []) as FAQ[];
  allPromotions = (home.coupons ?? []).map((coupon: any) => ({ ...coupon, discount: Number(coupon.discount), image: coupon.image ?? '' })) as Promotion[];
  services = (home.services ?? []).map((service: any) => ({ ...service, features: (service.features ?? []).map((feature: any) => typeof feature === 'string' ? feature : feature.value) })) as Service[];
  projects = (home.projects ?? []).map((project: any) => ({ ...project, image: project.image ?? project.images?.[0]?.url }));
  testimonials = home.testimonials ?? [];
  stats = home.stats ?? [];
  team = home.team ?? [];
  achievements = home.achievements ?? [];
  coreValues = home.coreValues ?? [];
  brandsList = Array.from(new Set(products.map((product) => product.brand))).filter(Boolean).map((name) => ({ name, logo: name[0] }));
}

export function hydrateCustomerData(data: { orders?: any[]; coupons?: any[]; notifications?: any[] }): void {
  if (data.orders) {
    orders = data.orders.map((order: any) => ({
      ...order,
      date: order.date ?? order.createdAt,
      status: String(order.status ?? '').charAt(0) + String(order.status ?? '').slice(1).toLowerCase(),
      items: (order.items ?? []).map((item: any) => ({ ...item, image: item.image ?? '' })),
    })) as Order[];
  }
  if (data.coupons) allPromotions = data.coupons.map((coupon: any) => ({ ...coupon, discount: Number(coupon.discount), image: coupon.image ?? '' })) as Promotion[];
  if (data.notifications) {
    allNotifications = data.notifications.map((notification: any) => ({
      ...notification,
      type: String(notification.type ?? '').toLowerCase(),
      date: notification.date ?? notification.createdAt,
    })) as Notification[];
  }
}

export function hydrateStoreInfo(data: typeof storeInfo): void {
  storeInfo = data;
}
