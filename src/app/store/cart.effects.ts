import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, switchMap, take, tap } from 'rxjs/operators';
import * as CartActions from './cart.actions';
import { cartFeature } from './cart.state';

const CART_STORAGE_KEY = 'ecommerce_cart';

@Injectable()
export class CartEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private platformId = inject(PLATFORM_ID);

  loadCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.loadCart),
      map(() => {
        if (!isPlatformBrowser(this.platformId)) {
          return CartActions.loadCartSuccess({ items: [] });
        }
        try {
          const saved = localStorage.getItem(CART_STORAGE_KEY);
          return CartActions.loadCartSuccess({ items: saved ? JSON.parse(saved) : [] });
        } catch {
          return CartActions.loadCartSuccess({ items: [] });
        }
      })
    )
  );

  // switchMap ensures we read the store AFTER the reducer has processed the action
  saveCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        CartActions.addToCart,
        CartActions.updateCartItemQuantity,
        CartActions.removeFromCart,
        CartActions.clearCart
      ),
      switchMap(() =>
        this.store.select(cartFeature.selectCartState).pipe(
          take(1),
          tap((cartState) => {
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState.items));
            }
          })
        )
      )
    ),
    { dispatch: false }
  );
}
