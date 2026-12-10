import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap, switchMap } from 'rxjs/operators';
import { OrderService } from '../../services';
import * as OrderActions from './order.actions';
import * as CartActions from '../cart.actions';

@Injectable()
export class OrderEffects {
  private actions$ = inject(Actions);
  private orderService = inject(OrderService);
  private router = inject(Router);

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.createOrder),
      mergeMap(({ request }) =>
        this.orderService.createOrder(request).pipe(
          switchMap((order) => [OrderActions.createOrderSuccess({ order }), CartActions.clearCart()]),
          catchError((err) => of(OrderActions.createOrderFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  createSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.createOrderSuccess),
      tap(({ order }) => this.router.navigate(['/orders', order.orderNumber, 'confirmed']))
    ),
    { dispatch: false }
  );

  loadCustomer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadCustomerOrders),
      mergeMap(({ customerId }) =>
        this.orderService.getAllOrders(customerId).pipe(
          map((orders) => OrderActions.loadCustomerOrdersSuccess({ orders })),
          catchError((err) => of(OrderActions.loadCustomerOrdersFailure({ error: err.message })))
        )
      )
    )
  );

  loadAll$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadAllOrders),
      mergeMap(({ status }) =>
        this.orderService.getAllOrders(undefined, status).pipe(
          map((orders) => OrderActions.loadAllOrdersSuccess({ orders })),
          catchError((err) => of(OrderActions.loadCustomerOrdersFailure({ error: err.message })))
        )
      )
    )
  );

  loadByNumber$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadOrderByNumber),
      mergeMap(({ orderNumber }) =>
        this.orderService.getOrderByOrderNumber(orderNumber).pipe(
          map((order) => OrderActions.loadOrderByNumberSuccess({ order })),
          catchError((err) =>
            of(OrderActions.loadOrderByNumberFailure({
              error: err.error?.message || err.message,
              orderNumber
            }))
          )
        )
      )
    )
  );

  updateStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.updateOrderStatus),
      mergeMap(({ id, status }) =>
        this.orderService.updateOrderStatus(id, status).pipe(
          map((order) => OrderActions.updateOrderStatusSuccess({ order })),
          catchError((err) => of(OrderActions.updateOrderStatusFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  cancel$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.cancelOrder),
      mergeMap(({ id }) =>
        this.orderService.cancelOrder(id).pipe(
          map((order) => OrderActions.cancelOrderSuccess({ order })),
          catchError((err) => of(OrderActions.cancelOrderFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );
}
