import { WishlistState } from '../../models';

export interface WishlistRootState {
  wishlist: WishlistState;
}

export const selectWishlistState = (state: WishlistRootState): WishlistState =>
  state.wishlist;

export const selectWishlistItems = (state: WishlistRootState): WishlistState['items'] =>
  state.wishlist.items;

export const selectIsInWishlist = (productId: number) =>
  (state: WishlistRootState): boolean =>
    state.wishlist.items.some((item) => item.id === productId);
