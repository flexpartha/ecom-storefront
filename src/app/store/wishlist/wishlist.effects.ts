import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, switchMap, take, tap } from 'rxjs/operators';
import * as WishlistActions from './wishlist.actions';
import { wishlistFeature } from './wishlist.reducer';

const KEY = 'ecom_wishlist';

@Injectable()
export class WishlistEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private platformId = inject(PLATFORM_ID);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WishlistActions.loadWishlist),
      map(() => {
        if (!isPlatformBrowser(this.platformId)) {
          return WishlistActions.loadWishlistSuccess({ items: [] });
        }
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
      switchMap(() =>
        this.store.select(wishlistFeature.selectWishlistState).pipe(
          take(1),
          tap((state) => {
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem(KEY, JSON.stringify(state.items));
            }
          })
        )
      )
    ),
    { dispatch: false }
  );
}
