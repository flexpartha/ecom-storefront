import { createFeature, createReducer, on } from '@ngrx/store';
import { AuthState, UserResponse } from '../../models';
import * as AuthActions from './auth.actions';

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  sessionChecked: false,
  error: null,
  loggingOut: false
};

export const authFeature = createFeature({
  name: 'auth',
  reducer: createReducer(
    initialState,

    on(AuthActions.login, (state) => ({ ...state, isLoading: true, error: null })),
    on(AuthActions.loginSuccess, (state, { response }) => ({
      ...state,
      isLoading: false,
      isAuthenticated: true,
      sessionChecked: true,
      user: {
        id: 0,
        firstName: response.firstName,
        lastName: response.lastName,
        username: '',
        role: response.role,
        createdAt: '',
        updatedAt: ''
      } as UserResponse
    })),
    on(AuthActions.loginFailure, (state, { error }) => ({
      ...state, isLoading: false, error, user: null,loggingOut: false,
    })),

    on(AuthActions.signup, (state) => ({ ...state, isLoading: true, error: null })),
    on(AuthActions.signupSuccess, (state) => ({ ...state, isLoading: false })),
    on(AuthActions.signupFailure, (state, { error }) => ({ ...state, isLoading: false, error })),

    on(AuthActions.restoreSession, (state) => ({ ...state, isLoading: true })),
    on(AuthActions.restoreSessionSuccess, (state, { user }) => ({
      ...state, isLoading: false, isAuthenticated: true, sessionChecked: true, user
    })),
    on(AuthActions.restoreSessionFailure, (state) => ({
      ...state, isLoading: false, isAuthenticated: false, sessionChecked: true, user: null
    })),

    on(AuthActions.logout, (state) => ({ ...state, isLoading: true, loggingOut: true })),
    on(AuthActions.logoutSuccess, () => ({ ...initialState, sessionChecked: true, loggingOut: false, }))
  )
});
