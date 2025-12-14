import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  addToCart: (product: Product, size: number) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  login: (email: string, name: string) => void;
  logout: () => void;
  placeOrder: () => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  toggleWishlist: (productId: string) => void;
  isAdmin: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial state from localStorage or defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('walkin_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('walkin_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('walkin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('walkin_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist effects
  useEffect(() => localStorage.setItem('walkin_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('walkin_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => {
    if (user) localStorage.setItem('walkin_user', JSON.stringify(user));
    else localStorage.removeItem('walkin_user');
  }, [user]);
  useEffect(() => localStorage.setItem('walkin_orders', JSON.stringify(orders)), [orders]);

  const addToCart = (product: Product, size: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => item.cartId === existing.cartId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1, cartId: `${product.id}-${size}-${Date.now()}` }];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateCartQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const login = (email: string, name: string) => {
    // Simple mock login logic
    const isAdmin = email.toLowerCase().includes('admin');
    setUser({
      id: Date.now().toString(),
      email,
      name,
      isAdmin,
      wishlist: []
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('walkin_user');
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'processing'
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const toggleWishlist = (productId: string) => {
    if (!user) return;
    const exists = user.wishlist.includes(productId);
    const newWishlist = exists 
      ? user.wishlist.filter(id => id !== productId)
      : [...user.wishlist, productId];
    
    setUser({ ...user, wishlist: newWishlist });
  };

  return (
    <StoreContext.Provider value={{
      products, cart, user, orders,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      login, logout, placeOrder, addProduct, deleteProduct, toggleWishlist,
      isAdmin: user?.isAdmin || false
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
