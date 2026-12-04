/**
 * Mirrors com.ecom.api.dto.LoginRequest
 * POST /api/v1/login or POST /api/v1/auth/login
 */
export interface LoginRequest {
  username: string;    // Required, not blank
  password: string;    // Required, not blank
}

/**
 * Mirrors com.ecom.api.dto.SignupRequest
 * POST /api/v1/signup or POST /api/v1/auth/signup
 */
export interface SignupRequest {
  firstName: string;   // Required, max 100 chars
  lastName: string;    // Required, max 100 chars
  username: string;    // Required, max 100 chars, unique
  password: string;    // Required, min 6 chars
}

/**
 * Mirrors com.ecom.api.dto.AuthResponse
 * Returned by POST /api/v1/login
 */
export interface AuthResponse {
  token: string;           // JWT access token
  tokenType: string;       // "Bearer"
  firstName: string;
  lastName: string;
}

/**
 * Mirrors com.ecom.api.dto.SignupResponse
 * Returned by POST /api/v1/signup
 */
export interface SignupResponse {
  status: number;          // HTTP status code (e.g., 200)
  message: string;         // "Registration successful"
}

/**
 * Mirrors com.ecom.api.entity.User
 * Used for user profile display (if profile endpoint added)
 */
export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Client-side Auth State for NgRx
 */
export interface AuthState {
  token: string | null;
  tokenType: string | null;
  user: UserResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}