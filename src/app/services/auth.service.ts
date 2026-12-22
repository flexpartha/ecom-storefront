import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, SignupRequest, AuthResponse, SignupResponse, UserResponse } from '../models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly serverUrl = environment.baseUrl;
  private http = inject(HttpClient);

  /** Cookie-based login — JWT arrives as HttpOnly cookie, body has firstName/lastName only */
  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.serverUrl}/api/v1/login`,
      request,
      { withCredentials: true }
    );
  }

  /** Signup — still uses original endpoint */
  signup(request: SignupRequest): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(
      `${this.serverUrl}/api/v1/signup`,
      request,
      { withCredentials: true }
    );
  }

  /** Validate session & get current user — called on app init and by guards */
  getCurrentUser(): Observable<UserResponse> {
    return this.http.get<UserResponse>(
      `${this.serverUrl}/api/v1/me`,
      { withCredentials: true }
    );
  }

  linkCustomer(customerId: number): Observable<UserResponse> {
  return this.http.put<UserResponse>(
    `${this.serverUrl}/api/v1/me/customer/${customerId}`,
    {},
    { withCredentials: true }
  );
}
  /** Cookie-based logout — backend expires the jwt_token cookie */
  logout(): Observable<void> {
    return this.http.post<void>(
      `${this.serverUrl}/api/v1/logout`,
      {},
      { withCredentials: true }
    );
  }
}
