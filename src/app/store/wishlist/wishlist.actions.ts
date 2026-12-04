import { createAction, props } from '@ngrx/store';
import { ProductResponse } from '../../models';

export const loadWishlist = createAction('[Wishlist] Load');
export const loadWishlistSuccess = createAction('[Wishlist] Load Success', props<{ items: ProductResponse[] }>());
export const addToWishlist = createAction('[Wishlist] Add', props<{ product: ProductResponse }>());
export const removeFromWishlist = createAction('[Wishlist] Remove', props<{ productId: number }>());
export const clearWishlist = createAction('[Wishlist] Clear');
