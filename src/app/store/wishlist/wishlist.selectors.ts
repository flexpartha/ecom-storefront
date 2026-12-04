export const selectWishlistState = (state: any) => state['wishlist'];
export const selectWishlistItems = (state: any) => state['wishlist'].items;
export const selectIsInWishlist = (productId: number) => (state: any) =>
  state['wishlist'].items.some((i: any) => i.id === productId);
