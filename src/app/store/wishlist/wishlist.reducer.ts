import { createFeature, createReducer, on } from '@ngrx/store';
import { WishlistState } from '../../models';
import * as WishlistActions from './wishlist.actions';

const initialState: WishlistState = { items: [] };

export const wishlistFeature = createFeature({
  name: 'wishlist',
  reducer: createReducer(
    initialState,
    on(WishlistActions.loadWishlistSuccess, (_, { items }) => ({ items })),
    on(WishlistActions.addToWishlist, (state, { product }) =>
      state.items.some((i) => i.id === product.id) ? state : { items: [...state.items, product] }
    ),
    on(WishlistActions.removeFromWishlist, (state, { productId }) => ({
      items: state.items.filter((i) => i.id !== productId)
    })),
    on(WishlistActions.clearWishlist, () => ({ items: [] }))
  )
});
