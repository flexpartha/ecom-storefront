import { createFeature, createReducer, on } from '@ngrx/store';
import { CartState, CartItem } from '../models';
import * as CartActions from './cart.actions';

export const initialCartState: CartState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
  lastUpdated: 0
};

function recalculateTotals(items: CartItem[]): { totalQuantity: number; totalAmount: number } {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);
  return { totalQuantity, totalAmount };
}

export const cartFeature = createFeature({
  name: 'cart',
  reducer: createReducer(
    initialCartState,
    on(CartActions.loadCartSuccess, (state, { items }) => {
      const { totalQuantity, totalAmount } = recalculateTotals(items);
      return { ...state, items, totalQuantity, totalAmount, lastUpdated: Date.now() };
    }),
    on(CartActions.addToCart, (state, { product, quantity }) => {
      const existingIndex = state.items.findIndex(item => item.product.id === product.id);
      let newItems: CartItem[];

      if (existingIndex >= 0) {
        newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
          subtotal: newItems[existingIndex].product.price * (newItems[existingIndex].quantity + quantity)
        };
      } else {
        newItems = [...state.items, { product, quantity, subtotal: product.price * quantity }];
      }

      const { totalQuantity, totalAmount } = recalculateTotals(newItems);
      return { ...state, items: newItems, totalQuantity, totalAmount, lastUpdated: Date.now() };
    }),
    on(CartActions.updateCartItemQuantity, (state, { productId, quantity }) => {
      if (quantity <= 0) {
        const newItems = state.items.filter(item => item.product.id !== productId);
        const { totalQuantity, totalAmount } = recalculateTotals(newItems);
        return { ...state, items: newItems, totalQuantity, totalAmount, lastUpdated: Date.now() };
      }
      const newItems = state.items.map(item =>
        item.product.id === productId
          ? { ...item, quantity, subtotal: item.product.price * quantity }
          : item
      );
      const { totalQuantity, totalAmount } = recalculateTotals(newItems);
      return { ...state, items: newItems, totalQuantity, totalAmount, lastUpdated: Date.now() };
    }),
    on(CartActions.removeFromCart, (state, { productId }) => {
      const newItems = state.items.filter(item => item.product.id !== productId);
      const { totalQuantity, totalAmount } = recalculateTotals(newItems);
      return { ...state, items: newItems, totalQuantity, totalAmount, lastUpdated: Date.now() };
    }),
    on(CartActions.clearCart, (state) => ({
      ...state,
      items: [],
      totalQuantity: 0,
      totalAmount: 0,
      lastUpdated: Date.now()
    }))
  )
});