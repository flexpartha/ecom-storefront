/**
 * Mirrors com.ecom.api.dto.ProductRequest
 */
export interface ProductRequest {
  name: string;              // Required, max 200 chars
  description?: string | null;
  price: number;             // Required, must be > 0.00
  sku: string;               // Required, max 100 chars, unique
  stockQuantity: number;     // Required, min 0
  active?: boolean;          // Optional, defaults to true
  categoryId: number;        // Required, foreign key to Category
}

/**
 * Mirrors com.ecom.api.dto.ProductResponse
 */
export interface ProductResponse {
  id: number;
  name: string;
  description: string | null;
  price: number;             // BigDecimal serialized as numeric float
  sku: string;
  stockQuantity: number;
  active: boolean;
  categoryId: number;
  categoryName: string;
  createdAt: string;
  updatedAt: string;
}