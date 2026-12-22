export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
}


export type UserRole = 'ROLE_USER' | 'ROLE_ADMIN';

/** Backend now returns only user info — JWT is in HttpOnly cookie */
export interface AuthResponse {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  customerId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface SignupResponse {
  status: number;
  message: string;
}

export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  role: UserRole;
  customerId: number | null;
  createdAt: string;
  updatedAt: string;
}

/** No token fields — authentication is managed via HttpOnly cookie */
export interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  sessionChecked: boolean;
  error: string | null;
  loggingOut: boolean;
}
