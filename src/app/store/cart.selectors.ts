import { createSelector } from '@ngrx/store';
import { cartFeature } from './cart.state';
import { CartState, CartItem } from '../models';

// Get the entire cart state
export const selectCartState = cartFeature.selectCartState;

// Get cart items
export const selectCartItems = createSelector(
  selectCartState,
  (state: CartState) => state.items
);

// Get total quantity
export const selectCartTotalQuantity = createSelector(
  selectCartState,
  (state: CartState) => state.totalQuantity
);

// Get total amount
export const selectCartTotalAmount = createSelector(
  selectCartState,
  (state: CartState) => state.totalAmount
);

// Check if cart is empty
export const selectCartIsEmpty = createSelector(
  selectCartItems,
  (items: CartItem[]) => items.length === 0
);

// Check if product is in cart
export const selectIsProductInCart = (productId: number) => createSelector(
  selectCartItems,
  (items: CartItem[]) => items.some(item => item.product.id === productId)
);

// Get quantity of a specific product in cart
export const selectProductQuantityInCart = (productId: number) => createSelector(
  selectCartItems,
  (items: CartItem[]) => {
    const item = items.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  }
);