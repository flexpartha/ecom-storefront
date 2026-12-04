import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import { AuthService } from '../../services';
import * as AuthActions from './auth.actions';
import { UserResponse } from '../../models';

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
          map((response) => AuthActions.loginSuccess({ response })),
          catchError((err) => of(AuthActions.loginFailure({ error: err.error?.message || 'Login failed' })))
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(({ response }) => {
        localStorage.setItem('ecom_access_token', response.token);
        const user: UserResponse = { id: 0, firstName: response.firstName, lastName: response.lastName, username: '', createdAt: '', updatedAt: '' };
        localStorage.setItem('ecom_user_profile', JSON.stringify(user));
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
          catchError((err) => of(AuthActions.signupFailure({ error: err.error?.message || 'Signup failed' })))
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

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        localStorage.removeItem('ecom_access_token');
        localStorage.removeItem('ecom_user_profile');
        this.router.navigate(['/login']);
      })
    ),
    { dispatch: false }
  );
}
