import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectProducts, selectProductsLoading } from '../../../store/products/product.selectors';
//import { selectCategories } from '../../../store/categories/category.selectors';
import * as ProductActions from '../../../store/products/product.actions';
import { loadCategories } from '../../../store/categories/category.actions';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-admin-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, Loader],
  template: `
    <div>
      <div class="page-header">
        <h1>Products</h1>
        <a routerLink="/admin/products/new" class="btn-add">+ Add Product</a>
      </div>
      <!-- @if (loading$ | async) {
        <div class="loading">Loading...</div>
      } -->
        @if ((loading$ | async) ===  null) {
        <app-loader [starting]="loadingProd()"  [message]="message()" />
       }
      @if (!((loading$ | async) === null)) {
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (p of products$ | async; track p) {
              <tr>
                <td>{{ p.name }}</td>
                <td class="sku">{{ p.sku }}</td>
                <td>{{ p.categoryName }}</td>
                <td>{{ p.price | currency }}</td>
                <td>{{ p.stockQuantity }}</td>
                <td>
                  <span class="badge" [class.active]="p.active" [class.inactive]="!p.active">{{
                    p.active ? 'Active' : 'Inactive'
                  }}</span>
                </td>
                <td class="actions">
                  <a [routerLink]="['/admin/products', p.id, 'edit']" class="btn-edit">Edit</a>
                  <button class="btn-delete" (click)="delete(p.id)" [disabled]="deleting === p.id">
                    {{ deleting === p.id ? '...' : 'Delete' }}
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: [
    `
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
      }
      h1 {
        font-size: 28px;
        font-weight: 700;
        color: #0f172a;
      }
      .btn-add {
        background: #059669;
        color: #fff;
        padding: 10px 20px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 700;
      }
      .loading {
        text-align: center;
        padding: 40px;
        color: #64748b;
      }
      .table {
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
      }
      td {
        padding: 12px 16px;
        font-size: 14px;
        border-top: 1px solid #f1f5f9;
      }
      .sku {
        font-family: monospace;
        font-size: 12px;
        color: #94a3b8;
      }
      .badge {
        padding: 3px 10px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 700;
      }
      .active {
        background: #d1fae5;
        color: #065f46;
      }
      .inactive {
        background: #fee2e2;
        color: #991b1b;
      }
      .actions {
        display: flex;
        gap: 8px;
      }
      .btn-edit {
        color: #059669;
        text-decoration: none;
        font-size: 13px;
        font-weight: 600;
        padding: 4px 10px;
        border: 1px solid #059669;
        border-radius: 6px;
      }
      .btn-delete {
        background: none;
        border: 1px solid #ef4444;
        color: #ef4444;
        padding: 4px 10px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 13px;
      }
      .btn-delete:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class AdminProductListComponent implements OnInit {
  private store = inject(Store);
  products$ = this.store.select(selectProducts);
  loading$ = this.store.select(selectProductsLoading);
  deleting: number | null = null;
  loadingProd = signal('products loading...');
  message = signal('Fetching products from database');
  ngOnInit() {
    this.store.dispatch(ProductActions.loadProducts({}));
    this.store.dispatch(loadCategories());
  }

  delete(id: number) {
    if (!confirm('Delete this product?')) return;
    this.deleting = id;
    this.store.dispatch(ProductActions.deleteProduct({ id }));
    setTimeout(() => (this.deleting = null), 2000);
  }
}
