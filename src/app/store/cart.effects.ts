import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap, withLatestFrom } from 'rxjs/operators';
import * as CartActions from './cart.actions';
import { selectCartItems } from './cart.selectors';

const CART_STORAGE_KEY = 'ecommerce_cart';

@Injectable()
export class CartEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);

  loadCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.loadCart),
      map(() => {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          try {
            return CartActions.loadCartSuccess({ items: JSON.parse(savedCart) });
          } catch {
            return CartActions.loadCartSuccess({ items: [] });
          }
        }
        return CartActions.loadCartSuccess({ items: [] });
      })
    )
  );

  saveCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCart, CartActions.updateCartItemQuantity, CartActions.removeFromCart, CartActions.clearCart),
      withLatestFrom(this.store.select(selectCartItems)),
      tap(([, items]) => localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items)))
    ),
    { dispatch: false }
  );
}
