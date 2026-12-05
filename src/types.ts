export type ProductCategory = 'Collares' | 'Manillas';

export type CategoryFilter = 'todos' | ProductCategory;

export interface ProductVariant {
  label: string;
  stock: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  materials: string;
  careNote: string;
  image: string;
  selectedVariant: number;
  variants: ProductVariant[];
}

export interface BagItem {
  id: string;
  variantIdx: number;
  sku: string;
  name: string;
  variantLabel: string;
  price: number;
  image: string;
  qty: number;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'contraentrega' | 'transferencia';
  notes: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: BagItem[];
  subtotal: number;
  shipping: number;
  total: number;
}
