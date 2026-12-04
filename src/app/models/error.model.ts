/**
 * Mirrors com.ecom.api.dto.ErrorResponse
 */
export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  errors?: Record<string, string>; // Present on 400 Bad Request validation failures
}