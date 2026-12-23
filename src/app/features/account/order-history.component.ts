import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectOrders, selectOrdersLoading } from '../../store/orders/order.selectors';
import { selectCurrentUser, selectSessionChecked } from '../../store/auth/auth.selectors';
import * as OrderActions from '../../store/orders/order.actions';
import { OrderStatus } from '../../models/enums.model';
import { combineLatest, filter, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  template: `
    <div class="container">
      <h1>My Orders</h1>
      @if (loading$ | async) {
        <div class="loading">Loading orders...</div>
      }
      @if (!((loading$ | async) === null)) {
        @if ((orders$ | async)?.length) {
          @for (order of orders$ | async; track order) {
            <div class="order-card">
              <div class="order-header">
                <div>
                  <h3>{{ order.orderNumber }}</h3>
                  <p>
                    {{ order.createdAt | date: 'mediumDate' }} · {{ order.items.length }} item(s)
                  </p>
                </div>
                <div class="header-right">
                  <span class="status-pill" [class]="getStatusClass(order.status)">{{
                    order.status
                  }}</span>
                  <strong>{{ order.totalAmount | currency }}</strong>
                </div>
              </div>
              <div class="items-preview">
                @for (item of order.items.slice(0, 3); track item) {
                  <span class="item-chip">{{ item.productName }} ×{{ item.quantity }}</span>
                }
                @if (order.items.length > 3) {
                  <span class="item-chip more">+{{ order.items.length - 3 }} more</span>
                }
              </div>
              <div class="order-footer">
                <span class="ship-to">📦 {{ order.shippingAddress }}</span>
                @if (canCancel(order.status)) {
                  <button
                    class="btn-cancel"
                    (click)="cancelOrder(order.id)"
                    [disabled]="cancelling === order.id"
                  >
                    {{ cancelling === order.id ? 'Cancelling...' : 'Cancel Order' }}
                  </button>
                }
              </div>
            </div>
          }
        } @else {
          <div class="empty-state">
            <p>You haven't placed any orders yet.</p>
            <a routerLink="/products" class="btn-shop">Explore Products</a>
          </div>
        }
      }
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 800px;
        margin: 0 auto;
        padding: 32px 24px;
      }
      h1 {
        font-size: 32px;
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 32px;
      }
      .loading {
        text-align: center;
        padding: 60px;
        color: #64748b;
      }
      .order-card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 16px;
      }
      .order-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
        flex-wrap: wrap;
        gap: 8px;
      }
      .order-header h3 {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
      }
      .order-header p {
        font-size: 13px;
        color: #64748b;
        margin-top: 2px;
      }
      .header-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
      }
      .status-pill {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 700;
      }
      .pending {
        background: #fef3c7;
        color: #92400e;
      }
      .confirmed {
        background: #dbeafe;
        color: #1e40af;
      }
      .processing {
        background: #ede9fe;
        color: #5b21b6;
      }
      .shipped {
        background: #e0e7ff;
        color: #3730a3;
      }
      .delivered {
        background: #d1fae5;
        color: #065f46;
      }
      .cancelled {
        background: #fee2e2;
        color: #991b1b;
      }
      .items-preview {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .item-chip {
        background: #f1f5f9;
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 12px;
        color: #334155;
      }
      .item-chip.more {
        background: #e2e8f0;
        color: #64748b;
      }
      .order-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ship-to {
        font-size: 13px;
        color: #64748b;
      }
      .btn-cancel {
        background: none;
        border: 1px solid #ef4444;
        color: #ef4444;
        padding: 6px 14px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 600;
      }
      .btn-cancel:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .empty-state {
        text-align: center;
        padding: 60px;
        color: #64748b;
      }
      .empty-state p {
        margin-bottom: 16px;
      }
      .btn-shop {
        background: #059669;
        color: #fff;
        padding: 12px 24px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 700;
      }
      @media (max-width: 480px) {
        .container { padding: 16px; }
        h1 { font-size: 24px; }
        .header-right { flex-direction: row; align-items: center; }
      }
    `,
  ],
})
export class OrderHistoryComponent implements OnInit {
  private store = inject(Store);
  private destroyRef = inject(DestroyRef);

  orders$ = this.store.select(selectOrders);
  loading$ = this.store.select(selectOrdersLoading);
  cancelling: number | null = null;

  ngOnInit() {
    combineLatest([
      this.store.select(selectSessionChecked),
      this.store.select(selectCurrentUser)
    ]).pipe(
      filter(([sessionChecked, user]) => sessionChecked && !!user),
      take(1),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(([, user]) => {
      if (!user) return;
      if (user.role === 'ROLE_ADMIN') {
        this.store.dispatch(OrderActions.loadAllOrders({}));
        return;
      }
      if (user.customerId) {
        this.store.dispatch(OrderActions.loadCustomerOrders({ customerId: user.customerId }));
      }
    });
  }

  canCancel(status: OrderStatus): boolean {
    return [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING].includes(status);
  }

  cancelOrder(id: number) {
    this.cancelling = id;
    this.store.dispatch(OrderActions.cancelOrder({ id }));
    setTimeout(() => (this.cancelling = null), 2000);
  }

  getStatusClass(status: OrderStatus): string {
    return 'status-pill ' + status.toLowerCase();
  }
}
