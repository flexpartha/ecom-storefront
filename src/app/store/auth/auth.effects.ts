import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap, switchMap } from 'rxjs/operators';
import { AuthService } from '../../services';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ request }) =>
        this.authService.login(request).pipe(
          switchMap((response) =>
            this.authService.getCurrentUser().pipe(
              map((user) => AuthActions.loginSuccess({ response: user }))
            )
          ),
          catchError((err) => of(AuthActions.loginFailure({
            error: err.error?.message || err.error?.error || 'Login failed'
          })))
        )
      )
    )
  );

  /** After login, navigate to returnUrl or home — no token to store */
  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => {
        const returnUrl = new URLSearchParams(window.location.search).get('returnUrl') || '/';
        this.router.navigateByUrl(returnUrl);
      })
    ),
    { dispatch: false }
  );

  signup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signup),
      mergeMap(({ request }) =>
        this.authService.signup(request).pipe(
          map((response) => AuthActions.signupSuccess({ response })),
          catchError((err) => of(AuthActions.signupFailure({
            error: err.error?.message || 'Signup failed'
          })))
        )
      )
    )
  );

  signupSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signupSuccess),
      tap(() => this.router.navigate(['/login']))
    ),
    { dispatch: false }
  );

  /** Restore session on app init by calling /api/auth/me with the HttpOnly cookie */
  restoreSession$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.restoreSession),
      switchMap(() =>
        this.authService.getCurrentUser().pipe(
          map((user) => AuthActions.restoreSessionSuccess({ user })),
          catchError(() => of(AuthActions.restoreSessionFailure()))
        )
      )
    )
  );

  /** Call backend logout to expire the HttpOnly cookie, then clear state */
  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      switchMap(() =>
        this.authService.logout().pipe(
          map(() => AuthActions.logoutSuccess()),
          catchError(() => of(AuthActions.logoutSuccess())) // always clear state
        )
      )
    )
  );

  logoutSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logoutSuccess),
      tap(() => this.router.navigate(['/login']))
    ),
    { dispatch: false }
  );
}
