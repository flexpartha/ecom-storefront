import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, switchMap, take } from 'rxjs/operators';
import { of } from 'rxjs';
import { selectIsAuthenticated, selectSessionChecked } from '../../store/auth/auth.selectors'
import * as AuthActions from '../../store/auth/auth.actions';
import { selectIsAdmin } from '../../store/auth/auth.selectors';

export const authGuard: CanActivateFn = (route, state) => {
  const store = inject(Store);
  const router = inject(Router);

  // Wait until the session check (/api/auth/me) has completed
  return store.select(selectSessionChecked).pipe(
    switchMap((checked) => {
      if (!checked) {
        // Trigger session restore if not yet done
        store.dispatch(AuthActions.restoreSession());
        return store.select(selectSessionChecked).pipe(filter(Boolean), take(1));
      }
      return of(true);
    }),
    switchMap(() => store.select(selectIsAuthenticated).pipe(take(1))),
    map((isAuthenticated) => {
      if (isAuthenticated) return true;
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    })
  );
};

export const guestGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectSessionChecked).pipe(
    switchMap((checked) => {
      if (!checked) {
        store.dispatch(AuthActions.restoreSession());
        return store.select(selectSessionChecked).pipe(filter(Boolean), take(1));
      }
      return of(true);
    }),
    switchMap(() => store.select(selectIsAuthenticated).pipe(take(1))),
    map((isAuthenticated) => {
      if (!isAuthenticated) return true;
      router.navigate(['/']);
      return false;
    })
  );
};

export const adminGuard: CanActivateFn = (route, state) => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectSessionChecked).pipe(
    switchMap((checked) => {
      if (!checked) {
        store.dispatch(AuthActions.restoreSession());
        return store.select(selectSessionChecked).pipe(
          filter(Boolean),
          take(1)
        );
      }
      return of(true);
    }),
    switchMap(() => store.select(selectIsAdmin).pipe(take(1))),
    map((isAdmin) => {
      if (isAdmin) return true;

      router.navigate(['/']);
      return false;
    })
  );
};
