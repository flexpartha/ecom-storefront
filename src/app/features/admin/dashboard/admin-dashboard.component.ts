import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectOrders, selectOrdersLoading } from '../../../store/orders/order.selectors';
import { selectProducts, selectProductsLoading } from '../../../store/products/product.selectors';
import { selectCategories, selectCategoriesLoading } from '../../../store/categories/category.selectors';
import * as OrderActions from '../../../store/orders/order.actions';
import { loadProducts } from '../../../store/products/product.actions';
import { loadCategories } from '../../../store/categories/category.actions';
import { OrderStatus } from '../../../models/enums.model';
import { Loader } from '../../../shared/components/loader/loader';
import { combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, Loader],
  template: `
  @if (loading$ | async) {
     <app-loader [starting]="adminLoading()"  [message]="message()" />
   }

    <div class="dashboard">
      <h1>Admin Dashboard</h1>
      <div class="metrics">
        <div class="metric-card">
          <span class="metric-icon">💰</span>
          <div>
            <p class="metric-label">Total Revenue</p>
            <p class="metric-value">{{ totalRevenue | currency }}</p>
          </div>
        </div>
        <div class="metric-card">
          <span class="metric-icon">📦</span>
          <div>
            <p class="metric-label">Active Orders</p>
            <p class="metric-value">{{ activeOrders }}</p>
          </div>
        </div>
        <div class="metric-card">
          <span class="metric-icon">🏷️</span>
          <div>
            <p class="metric-label">Total Products</p>
            <p class="metric-value">{{ totalProducts }}</p>
          </div>
        </div>
        <div class="metric-card">
          <span class="metric-icon">📂</span>
          <div>
            <p class="metric-label">Categories</p>
            <p class="metric-value">{{ totalCategories }}</p>
          </div>
        </div>
      </div>

      <div class="quick-links">
        <a routerLink="/admin/products" class="quick-link">🏷️ Manage Products</a>
        <a routerLink="/admin/categories" class="quick-link">📂 Manage Categories</a>
        <a routerLink="/admin/orders" class="quick-link">📦 Fulfill Orders</a>
        <a routerLink="/admin/customers" class="quick-link">👥 View Customers</a>
      </div>

      <h2>Recent Orders</h2>
      <table class="orders-table">
        <thead>
          <tr>
            <th>Order #</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (order of (orders$ | async)?.slice(0, 10); track order) {
            <tr>
              <td>{{ order.orderNumber }}</td>
              <td>{{ order.customerName }}</td>
              <td>
                <span class="status-pill" [class]="order.status.toLowerCase()">{{
                  order.status
                }}</span>
              </td>
              <td>{{ order.totalAmount | currency }}</td>
              <td><a [routerLink]="['/admin/orders']" class="link">Manage</a></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 0;
      }
      h1 {
        font-size: 28px;
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 24px;
      }
      h2 {
        font-size: 20px;
        font-weight: 700;
        margin: 32px 0 16px;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
        margin-bottom: 32px;
      }
      .metric-card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .metric-icon {
        font-size: 32px;
      }
      .metric-label {
        font-size: 13px;
        color: #64748b;
        margin-bottom: 4px;
      }
      .metric-value {
        font-size: 24px;
        font-weight: 700;
        color: #0f172a;
      }
      .quick-links {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 32px;
      }
      .quick-link {
        background: #0f172a;
        color: #fff;
        padding: 10px 20px;
        border-radius: 8px;
        text-decoration: none;
        font-size: 14px;
        font-weight: 600;
      }
      .orders-table {
        width: 100%;
        border-collapse: collapse;
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
      }
      th {
        background: #f8fafc;
        padding: 12px 16px;
        text-align: left;
        font-size: 13px;
        font-weight: 700;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      td {
        padding: 12px 16px;
        font-size: 14px;
        border-top: 1px solid #f1f5f9;
      }
      .status-pill {
        padding: 3px 10px;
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
      .link {
        color: #059669;
        text-decoration: none;
        font-weight: 600;
        font-size: 13px;
      }
    `,
  ],
})
export class AdminDashboardComponent implements OnInit {
  private store = inject(Store);

  orders$ = this.store.select(selectOrders);
  totalRevenue = 0;
  activeOrders = 0;
  totalProducts = 0;
  totalCategories = 0;
  adminLoading = signal('admin details loading');
  message = signal('Fetching admin details from database');
  loading$ = combineLatest([
    this.store.select(selectOrdersLoading),
    this.store.select(selectProductsLoading),
    this.store.select(selectCategoriesLoading),
  ]).pipe(map(([ordersLoading, productsLoading, categoriesLoading]: [boolean, boolean, boolean]) =>
    ordersLoading || productsLoading || categoriesLoading
  ));

  ngOnInit() {
    this.store.dispatch(OrderActions.loadAllOrders({}));
    this.store.dispatch(loadProducts({}));
    this.store.dispatch(loadCategories());

    this.orders$.subscribe((orders) => {
      this.totalRevenue = orders
        .filter((o) =>
          [OrderStatus.DELIVERED, OrderStatus.CONFIRMED, OrderStatus.PROCESSING].includes(o.status),
        )
        .reduce((s, o) => s + o.totalAmount, 0);
      this.activeOrders = orders.filter((o) =>
        [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING].includes(o.status),
      ).length;
    });
    this.store.select(selectProducts).subscribe((p) => (this.totalProducts = p.length));
    this.store.select(selectCategories).subscribe((c) => (this.totalCategories = c.length));
  }
}
