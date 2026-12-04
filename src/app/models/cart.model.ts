import { ProductResponse } from './product.model';

export interface CartItem {
  product: ProductResponse;
  quantity: number;
  subtotal: number;
}

export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
  lastUpdated: number;
}