import { createAction, props } from '@ngrx/store';
import { OrderResponse, CreateOrderRequest } from '../../models';
import { OrderStatus, PaymentStatus } from '../../models/enums.model';

export const createOrder = createAction('[Orders] Create', props<{ request: CreateOrderRequest }>());
export const createOrderSuccess = createAction('[Orders] Create Success', props<{ order: OrderResponse }>());
export const createOrderFailure = createAction('[Orders] Create Failure', props<{ error: string }>());

export const loadCustomerOrders = createAction('[Orders] Load Customer Orders', props<{ customerId: number }>());
export const loadCustomerOrdersSuccess = createAction('[Orders] Load Customer Orders Success', props<{ orders: OrderResponse[] }>());
export const loadCustomerOrdersFailure = createAction('[Orders] Load Customer Orders Failure', props<{ error: string }>());

export const loadAllOrders = createAction('[Orders] Load All', props<{ status?: OrderStatus }>());
export const loadAllOrdersSuccess = createAction('[Orders] Load All Success', props<{ orders: OrderResponse[] }>());

export const loadOrderByNumber = createAction('[Orders] Load By Number', props<{ orderNumber: string }>());
export const loadOrderByNumberSuccess = createAction('[Orders] Load By Number Success', props<{ order: OrderResponse }>());
export const loadOrderByNumberFailure = createAction('[Orders] Load By Number Failure', props<{ error: string; orderNumber: string }>());

export const paymentStatusUpdated = createAction(
  '[Orders] Payment Status Updated',
  props<{ orderId: number; paymentStatus: PaymentStatus }>()
);

export const updateOrderStatus = createAction('[Orders] Update Status', props<{ id: number; status: OrderStatus }>());
export const updateOrderStatusSuccess = createAction('[Orders] Update Status Success', props<{ order: OrderResponse }>());
export const updateOrderStatusFailure = createAction('[Orders] Update Status Failure', props<{ error: string }>());

export const cancelOrder = createAction('[Orders] Cancel', props<{ id: number }>());
export const cancelOrderSuccess = createAction('[Orders] Cancel Success', props<{ order: OrderResponse }>());
export const cancelOrderFailure = createAction('[Orders] Cancel Failure', props<{ error: string }>());
