export type ProductCategory = "Electronics" | "Clothing" | "Home";

export interface ProductVariantGroup {
  name: string;
  options: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  image: string;
  gallery?: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  featured?: boolean;
  variants?: ProductVariantGroup[];
  highlights?: string[];
  specs?: ProductSpec[];
}

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  variant?: string;
}

export interface ShippingDetails {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode: string | null;
  customer: ShippingDetails;
}
