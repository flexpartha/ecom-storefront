import { PaymentMethod, PaymentStatus } from './enums.model';

/**
 * Mirrors com.ecom.api.dto.PaymentResponse
 */
export interface PaymentResponse {
  id: number;
  orderId: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  amount: number;
  createdAt: string;
}

/**
 * Mirrors com.ecom.api.dto.UpdatePaymentStatusRequest
 */
export interface UpdatePaymentStatusRequest {
  paymentStatus: PaymentStatus;
}