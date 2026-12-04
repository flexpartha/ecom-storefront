import { createFeature, createReducer, on } from '@ngrx/store';
import { AuthState, UserResponse } from '../../models';
import * as AuthActions from './auth.actions';

const initialState: AuthState = {
  token: null,
  tokenType: null,
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null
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
      token: response.token,
      tokenType: response.tokenType,
      user: { id: 0, firstName: response.firstName, lastName: response.lastName, username: '', createdAt: '', updatedAt: '' } as UserResponse
    })),
    on(AuthActions.loginFailure, (state, { error }) => ({ ...state, isLoading: false, error })),
    on(AuthActions.signup, (state) => ({ ...state, isLoading: true, error: null })),
    on(AuthActions.signupSuccess, (state) => ({ ...state, isLoading: false })),
    on(AuthActions.signupFailure, (state, { error }) => ({ ...state, isLoading: false, error })),
    on(AuthActions.logout, () => initialState),
    on(AuthActions.loadPersistedAuth, (state, { token, user }) => ({
      ...state, token, tokenType: 'Bearer', user, isAuthenticated: !!token
    }))
  )
});
