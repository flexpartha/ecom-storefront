import { createFeature, createReducer, on } from '@ngrx/store';
import { WishlistState } from '../models';
import * as WishlistActions from './wishlist/wishlist.actions';

export const initialWishlistState: WishlistState = {
  items: []
};

export const wishlistFeature = createFeature({
  name: 'wishlist',
  reducer: createReducer(
    initialWishlistState,
    on(WishlistActions.loadWishlistSuccess, (state, { items }) => ({
      ...state,
      items
    })),
    on(WishlistActions.addToWishlist, (state, { product }) => {
      if (state.items.some(item => item.id === product.id)) {
        return state;
      }
      return { ...state, items: [...state.items, product] };
    }),
    on(WishlistActions.removeFromWishlist, (state, { productId }) => ({
      ...state,
      items: state.items.filter(item => item.id !== productId)
    })),
    on(WishlistActions.clearWishlist, (state) => ({
      ...state,
      items: []
    }))
  )
});