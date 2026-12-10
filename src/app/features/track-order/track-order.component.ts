import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { filter, take } from 'rxjs';
import * as OrderActions from '../../store/orders/order.actions';
import { selectTrackedOrder } from '../../store/orders/order.selectors';
import { OrderStatus } from '../../models/enums.model';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './track-order.component.html',
  styleUrls: ['./track-order.component.scss']
})
export class TrackOrderComponent {
  private store = inject(Store);
  private actions$ = inject(Actions);
  private destroyRef = inject(DestroyRef);

  order$ = this.store.select(selectTrackedOrder);
  orderNumberCtrl = new FormControl('');
  notFound = signal(false);

  statusSteps = [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED, OrderStatus.DELIVERED];

  search() {
    const num = this.orderNumberCtrl.value?.trim();
    if (!num) return;
    this.notFound.set(false);

    this.actions$.pipe(
      ofType(OrderActions.loadOrderByNumberSuccess, OrderActions.loadOrderByNumberFailure),
      filter(action => {
        const orderNumber = action.type === OrderActions.loadOrderByNumberFailure.type
          ? action.orderNumber
          : action.order.orderNumber;
        return orderNumber.trim().toLowerCase() === num.toLowerCase();
      }),
      take(1),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(action => {
      this.notFound.set(action.type === OrderActions.loadOrderByNumberFailure.type);
    });

    this.store.dispatch(OrderActions.loadOrderByNumber({ orderNumber: num }));
  }

  isStepDone(current: OrderStatus, step: OrderStatus): boolean {
    const order = [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED, OrderStatus.DELIVERED];
    return order.indexOf(current) > order.indexOf(step);
  }

  getStatusClass(status: OrderStatus): string {
    return 'status-pill ' + status.toLowerCase();
  }
}
