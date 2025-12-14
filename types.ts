export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'running' | 'lifestyle' | 'basketball' | 'skate';
  description: string;
  sizes: number[];
  imageUrl: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  cartId: string;
  selectedSize: number;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  wishlist: string[]; // Product IDs
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  search: string;
}
