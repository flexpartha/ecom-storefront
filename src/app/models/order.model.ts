import { OrderStatus, PaymentMethod } from './enums.model';
import { PaymentResponse } from './payment.model';

/**
 * Mirrors com.ecom.api.dto.OrderItemRequest
 */
export interface OrderItemRequest {
  productId: number;   // Required
  quantity: number;    // Required, min 1
}

/**
 * Mirrors com.ecom.api.dto.CreateOrderRequest
 */
export interface CreateOrderRequest {
  customerId: number;               // Required
  items: OrderItemRequest[];        // Required, min 1 item
  shippingAddress: string;          // Required, text
  notes?: string | null;            // Optional
  paymentMethod: PaymentMethod;     // Required
}

/**
 * Mirrors com.ecom.api.dto.OrderItemResponse
 */
export interface OrderItemResponse {
  id: number;
  productId: number;
  productName: string;
  productSku: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

/**
 * Mirrors com.ecom.api.dto.OrderResponse
 */
export interface OrderResponse {
  id: number;
  orderNumber: string;              // e.g. "ORD-3F8E1A2B"
  customerId: number;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  notes: string | null;
  items: OrderItemResponse[];
  payment: PaymentResponse | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Mirrors com.ecom.api.dto.UpdateOrderStatusRequest
 */
export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}