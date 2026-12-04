import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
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

  order$ = this.store.select(selectTrackedOrder);
  orderNumberCtrl = new FormControl('');
  notFound = false;

  statusSteps = [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED, OrderStatus.DELIVERED];

  search() {
    const num = this.orderNumberCtrl.value?.trim();
    if (!num) return;
    this.notFound = false;
    this.store.dispatch(OrderActions.loadOrderByNumber({ orderNumber: num }));
    this.store.select(selectTrackedOrder).subscribe(o => { if (!o) this.notFound = true; });
  }

  isStepDone(current: OrderStatus, step: OrderStatus): boolean {
    const order = [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED, OrderStatus.DELIVERED];
    return order.indexOf(current) > order.indexOf(step);
  }

  getStatusClass(status: OrderStatus): string {
    return 'status-pill ' + status.toLowerCase();
  }
}
