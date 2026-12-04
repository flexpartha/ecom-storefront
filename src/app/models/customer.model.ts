/**
 * Mirrors com.ecom.api.dto.CustomerRequest
 */
export interface CustomerRequest {
  firstName: string;   // Required, max 100 chars
  lastName: string;    // Required, max 100 chars
  email: string;       // Required, valid email, max 255 chars, unique
  phone?: string | null; // Max 20 chars
  address?: string | null;
}

/**
 * Mirrors com.ecom.api.dto.CustomerResponse
 */
export interface CustomerResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  address: string | null;
  createdAt: string;
}