/**
 * Mirrors com.ecom.api.dto.CategoryRequest
 */
export interface CategoryRequest {
  name: string;        // Required, max 100 chars, unique
  slug: string;        // Required, max 100 chars, unique
  description?: string | null;
}

/**
 * Mirrors com.ecom.api.dto.CategoryResponse
 */
export interface CategoryResponse {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;   // ISO-8601 string, e.g. "2026-11-21T09:00:00"
  updatedAt: string;   // ISO-8601 string
}