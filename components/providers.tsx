'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { SearchOverlay } from '@/components/search/search-overlay';
import { AIAssistant } from '@/components/ai/ai-assistant';
import { FloatingButtons } from '@/components/layout/floating-buttons';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { BackToTop } from '@/components/layout/back-to-top';
import { usePathname } from 'next/navigation';
import { apiDelete, apiGet, apiPatch, apiPost } from '@/lib/api';
import { hydrateCustomerData, hydrateRemoteData, hydrateStoreInfo } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  slug?: string;
  name: string;
  price: number;
  image: string;
}

function hasAccessToken(): boolean {
  return typeof window !== 'undefined' && Boolean(window.localStorage.getItem('sjnr_access_token'));
}

function normalizeCart(remoteCart: any): CartItem[] {
  return (remoteCart?.items ?? []).map((item: any) => ({
    id: item.id,
    productId: item.productId,
    slug: item.slug,
    name: item.name,
    price: Number(item.price),
    image: item.image ?? '',
    quantity: item.quantity,
    variant: item.variant,
  }));
}

function normalizeWishlist(remoteWishlist: any[]): WishlistItem[] {
  return (remoteWishlist ?? []).map((item: any) => ({
    id: item.id,
    productId: item.productId,
    name: item.name,
    price: Number(item.price),
    image: item.image ?? '',
  }));
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: Omit<WishlistItem, 'id'>) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (id: string) => void;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within Providers');
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [, setRemoteVersion] = useState(0);
  const pathname = usePathname();
  const isAuth = pathname === '/login' || pathname === '/register';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isAuth) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isAuth]);

  useEffect(() => {
    setMounted(true);
    try {
      const savedCart = localStorage.getItem('sjnr_cart');
      const savedWishlist = localStorage.getItem('sjnr_wishlist');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {}
    void apiGet<any>('/home')
      .then((home) => {
        hydrateRemoteData(home);
        setRemoteVersion((version) => version + 1);
      })
      .catch(() => undefined);
    void apiGet<any>('/store/info')
      .then((info) => { hydrateStoreInfo(info); setRemoteVersion((version) => version + 1); })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('sjnr_access_token');
    if (token) {
      void Promise.all([
        apiGet<any[]>('/orders').catch(() => []),
        apiGet<any[]>('/coupons').catch(() => []),
        apiGet<any[]>('/notifications').catch(() => []),
        apiGet<any[]>('/wishlist').catch(() => []),
        apiGet<any>('/cart').catch(() => ({ items: [] })),
      ]).then(([orders, coupons, notifications, remoteWishlist, remoteCart]) => {
        hydrateCustomerData({ orders, coupons, notifications });
        setWishlist(normalizeWishlist(remoteWishlist));
        setCart(normalizeCart(remoteCart));
        setRemoteVersion((version) => version + 1);
      });
    } else {
      hydrateCustomerData({ orders: [], notifications: [] });
      setWishlist([]);
    }
  }, [pathname]);

  useEffect(() => {
    if (mounted) localStorage.setItem('sjnr_cart', JSON.stringify(cart));
  }, [cart, mounted]);

  useEffect(() => {
    if (mounted) localStorage.setItem('sjnr_wishlist', JSON.stringify(wishlist));
  }, [wishlist, mounted]);

  const addToCart = useCallback(async (item: Omit<CartItem, 'id'>) => {
    if (hasAccessToken()) {
      try {
        const remoteCart = await apiPost('/cart/items', { productId: item.productId, quantity: item.quantity, variant: item.variant });
        setCart(normalizeCart(remoteCart));
        setIsCartOpen(true);
        toast({ title: 'Added to cart', description: item.name });
      } catch (error) {
        toast({ title: 'Could not add to cart', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
      }
      return;
    }

    setCart((prev) => {
      const existing = prev.find((c) => c.productId === item.productId && c.variant === item.variant);
      if (existing) {
        return prev.map((c) =>
          c === existing ? { ...c, quantity: c.quantity + item.quantity } : c
        );
      }
      return [...prev, { ...item, id: `${item.productId}-${Date.now()}` }];
    });
    setIsCartOpen(true);
    toast({ title: 'Added to cart', description: item.name });
  }, [toast]);

  const removeFromCart = useCallback(async (id: string) => {
    if (hasAccessToken()) {
      try {
        const remoteCart = await apiDelete(`/cart/items/${encodeURIComponent(id)}`);
        setCart(normalizeCart(remoteCart));
        toast({ title: 'Removed from cart' });
      } catch (error) {
        toast({ title: 'Could not remove item', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
      }
      return;
    }
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, [toast]);

  const updateQuantity = useCallback(async (id: string, qty: number) => {
    if (qty < 1) return;
    if (hasAccessToken()) {
      try {
        const remoteCart = await apiPatch(`/cart/items/${encodeURIComponent(id)}`, { quantity: qty });
        setCart(normalizeCart(remoteCart));
      } catch (error) {
        toast({ title: 'Could not update quantity', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
      }
      return;
    }
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, quantity: qty } : c)));
  }, [toast]);

  const clearCart = useCallback(async () => {
    if (hasAccessToken()) {
      try {
        const remoteCart = await apiDelete('/cart');
        setCart(normalizeCart(remoteCart));
      } catch (error) {
        toast({ title: 'Could not clear cart', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
      }
      return;
    }
    setCart([]);
  }, [toast]);

  const toggleWishlist = useCallback(async (item: Omit<WishlistItem, 'id'>) => {
    const wasInWishlist = wishlist.some((wishlistItem) => wishlistItem.productId === item.productId);

    if (hasAccessToken()) {
      try {
        const remoteWishlist = await apiPost<WishlistItem[]>(`/wishlist/items/${encodeURIComponent(item.productId)}`, {});
        setWishlist(normalizeWishlist(remoteWishlist));
        toast({ title: wasInWishlist ? 'Removed from wishlist' : 'Added to wishlist', description: item.name });
      } catch (error) {
        toast({ title: 'Could not update wishlist', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
      }
      return;
    }

    // Guests can still use a local wishlist; authenticated users are persisted by the API above.
    setWishlist((prev) => {
      const existing = prev.find((wishlistItem) => wishlistItem.productId === item.productId);
      if (existing) return prev.filter((wishlistItem) => wishlistItem !== existing);
      return [...prev, { ...item, id: `${item.productId}-${Date.now()}` }];
    });
    toast({ title: wasInWishlist ? 'Removed from wishlist' : 'Added to wishlist', description: item.name });
  }, [toast, wishlist]);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.some((w) => w.productId === productId),
    [wishlist]
  );

  const removeFromWishlist = useCallback(async (id: string) => {
    if (hasAccessToken()) {
      const item = wishlist.find((wishlistItem) => wishlistItem.id === id);
      if (item) await toggleWishlist(item);
      return;
    }
    setWishlist((prev) => prev.filter((w) => w.id !== id));
  }, [toggleWishlist, wishlist]);

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  // Hide navbar/footer on admin pages — only apply after mount to avoid hydration mismatch
  const isAdmin = mounted && pathname?.startsWith('/admin');
  const isDashboard = mounted && pathname?.startsWith('/dashboard');
  const showChrome = !isAdmin && !isDashboard && !isAuth;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isSearchOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        cartTotal,
        cartCount,
      }}
    >
      {(showChrome || isAuth) && <Navbar hideContact={isAuth} />}
      <main className={showChrome ? 'pt-16' : ''}>{children}</main>
      {showChrome && <Footer />}
      <CartDrawer />
      <SearchOverlay />
      {showChrome && <AIAssistant />}
      {showChrome && <FloatingButtons />}
      {showChrome && <ScrollProgress />}
      {showChrome && <BackToTop />}
      <Toaster />
    </StoreContext.Provider>
  );
}
