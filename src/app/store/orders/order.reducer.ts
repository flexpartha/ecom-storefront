import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { OrderResponse } from '../../models';
import { PaymentStatus } from '../../models/enums.model';
import * as OrderActions from './order.actions';

export interface OrderState extends EntityState<OrderResponse> {
  activeOrder: OrderResponse | null;
  trackedOrder: OrderResponse | null;
  loading: boolean;
  submitting: boolean;
  error: string | null;
}

const adapter: EntityAdapter<OrderResponse> = createEntityAdapter<OrderResponse>({
  sortComparer: (a, b) => b.id - a.id
});

const initialState: OrderState = adapter.getInitialState({
  activeOrder: null,
  trackedOrder: null,
  loading: false,
  submitting: false,
  error: null
});

const updatePaymentStatus = (
  order: OrderResponse | null,
  orderId: number,
  paymentStatus: PaymentStatus
): OrderResponse | null => {
  if (!order || order.id !== orderId || !order.payment) return order;
  return {
    ...order,
    payment: { ...order.payment, paymentStatus }
  };
};

export const orderFeature = createFeature({
  name: 'orders',
  reducer: createReducer(
    initialState,
    on(OrderActions.createOrder, (state) => ({ ...state, submitting: true, error: null })),
    on(OrderActions.createOrderSuccess, (state, { order }) =>
      adapter.addOne(order, { ...state, activeOrder: order, submitting: false })
    ),
    on(OrderActions.createOrderFailure, (state, { error }) => ({ ...state, submitting: false, error })),
    on(OrderActions.loadCustomerOrders, (state) => ({ ...state, loading: true })),
    on(OrderActions.loadCustomerOrdersSuccess, (state, { orders }) =>
      adapter.setAll(orders, { ...state, loading: false })
    ),
    on(OrderActions.loadCustomerOrdersFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(OrderActions.loadAllOrdersSuccess, (state, { orders }) => adapter.setAll(orders, { ...state, loading: false })),
    on(OrderActions.loadOrderByNumber, (state) => ({ ...state, trackedOrder: null, error: null })),
    on(OrderActions.loadOrderByNumberSuccess, (state, { order }) => ({ ...state, trackedOrder: order })),
    on(OrderActions.loadOrderByNumberFailure, (state, { error }) => ({ ...state, trackedOrder: null, error })),
    on(OrderActions.paymentStatusUpdated, (state, { orderId, paymentStatus }) => ({
      ...state,
      activeOrder: updatePaymentStatus(state.activeOrder, orderId, paymentStatus),
      trackedOrder: updatePaymentStatus(state.trackedOrder, orderId, paymentStatus)
    })),
    on(OrderActions.updateOrderStatusSuccess, (state, { order }) =>
      adapter.upsertOne(order, { ...state, activeOrder: state.activeOrder?.id === order.id ? order : state.activeOrder })
    ),
    on(OrderActions.cancelOrderSuccess, (state, { order }) => adapter.upsertOne(order, state))
  )
});

export const { selectAll: selectAllOrders } = adapter.getSelectors();
