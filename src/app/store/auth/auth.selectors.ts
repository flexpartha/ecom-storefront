import { createSelector } from '@ngrx/store';
import { authFeature } from './auth.reducer';

export const selectAuthState = authFeature.selectAuthState;
export const selectIsAuthenticated = authFeature.selectIsAuthenticated;
export const selectCurrentUser = authFeature.selectUser;
export const selectAuthLoading = authFeature.selectIsLoading;
export const SelectAuthLoggingOut = authFeature.selectLoggingOut;
export const selectAuthError = authFeature.selectError;
export const selectSessionChecked = authFeature.selectSessionChecked;
export const selectIsAdmin = createSelector(
    selectCurrentUser,
    user => user?.role === 'ROLE_ADMIN'
);

// export const selectLoggingOut = createSelector(
//   selectAuthState,
//   (state) => state.loggingOut
// );
