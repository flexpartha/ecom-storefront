import { createAction, props } from '@ngrx/store';
import { ProductResponse } from '../models';

export const loadCart = createAction('[Cart] Load Cart');
export const loadCartSuccess = createAction('[Cart] Load Cart Success', props<{ items: { product: ProductResponse; quantity: number; subtotal: number }[] }>());

export const addToCart = createAction('[Cart] Add To Cart', props<{ product: ProductResponse; quantity: number }>());
export const updateCartItemQuantity = createAction('[Cart] Update Cart Item Quantity', props<{ productId: number; quantity: number }>());
export const removeFromCart = createAction('[Cart] Remove From Cart', props<{ productId: number }>());
export const clearCart = createAction('[Cart] Clear Cart');