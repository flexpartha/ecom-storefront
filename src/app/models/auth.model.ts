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

/** Backend now returns only user info — JWT is in HttpOnly cookie */
export interface AuthResponse {
  firstName: string;
  lastName: string;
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
}
