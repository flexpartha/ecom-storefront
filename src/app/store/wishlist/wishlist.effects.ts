import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { tap, withLatestFrom, map } from 'rxjs/operators';
import * as WishlistActions from './wishlist.actions';
import { wishlistFeature } from './wishlist.reducer';

const KEY = 'ecom_wishlist';

@Injectable()
export class WishlistEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WishlistActions.loadWishlist),
      map(() => {
        try {
          const saved = localStorage.getItem(KEY);
          return WishlistActions.loadWishlistSuccess({ items: saved ? JSON.parse(saved) : [] });
        } catch {
          return WishlistActions.loadWishlistSuccess({ items: [] });
        }
      })
    )
  );

  save$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WishlistActions.addToWishlist, WishlistActions.removeFromWishlist, WishlistActions.clearWishlist),
      withLatestFrom(this.store.select(wishlistFeature.selectWishlistState)),
      tap(([, state]) => localStorage.setItem(KEY, JSON.stringify(state.items)))
    ),
    { dispatch: false }
  );
}
