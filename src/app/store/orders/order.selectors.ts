import { createSelector } from '@ngrx/store';
import { orderFeature } from './order.reducer';
import { selectAllOrders } from './order.reducer';

export const selectOrderState = orderFeature.selectOrdersState;
export const selectOrders = createSelector(selectOrderState, selectAllOrders);
export const selectActiveOrder = orderFeature.selectActiveOrder;
export const selectTrackedOrder = orderFeature.selectTrackedOrder;
export const selectOrdersLoading = orderFeature.selectLoading;
export const selectOrderSubmitting = orderFeature.selectSubmitting;
export const selectOrderError = orderFeature.selectError;
