import { createAction, props } from '@ngrx/store';
import { LoginRequest, SignupRequest, AuthResponse, SignupResponse, UserResponse } from '../../models';

export const login = createAction('[Auth] Login', props<{ request: LoginRequest }>());
export const loginSuccess = createAction('[Auth] Login Success', props<{ response: AuthResponse }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

export const signup = createAction('[Auth] Signup', props<{ request: SignupRequest }>());
export const signupSuccess = createAction('[Auth] Signup Success', props<{ response: SignupResponse }>());
export const signupFailure = createAction('[Auth] Signup Failure', props<{ error: string }>());

/** Triggered on app init — calls /api/auth/me to restore session from cookie */
export const restoreSession = createAction('[Auth] Restore Session');
export const restoreSessionSuccess = createAction('[Auth] Restore Session Success', props<{ user: UserResponse }>());
export const restoreSessionFailure = createAction('[Auth] Restore Session Failure');

export const logout = createAction('[Auth] Logout');
export const logoutSuccess = createAction('[Auth] Logout Success');
