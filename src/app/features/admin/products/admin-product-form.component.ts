import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCategories } from '../../../store/categories/category.selectors';
import { selectProductEntitiesMap } from '../../../store/products/product.selectors';
import * as ProductActions from '../../../store/products/product.actions';
import { loadCategories } from '../../../store/categories/category.actions';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="form-page">
      <div class="page-header">
        <h1>{{ isEdit ? 'Edit Product' : 'New Product' }}</h1>
        <a routerLink="/admin/products" class="btn-back">← Back</a>
      </div>
      <div class="form-card">
        @if (saved) {
          <div class="success-msg">Product saved successfully!</div>
        }
        @if (error) {
          <div class="error-msg">{{ error }}</div>
        }
        <form [formGroup]="form" (ngSubmit)="save()">
          <div class="row">
            <div class="field">
              <label for="name">Name *</label>
              <input formControlName="name" type="text" id="name" />
              @if (form.get('name')?.touched && form.get('name')?.invalid) {
                <span class="err">Required, max 200 chars</span>
              }
            </div>
            <div class="field">
              <label for="sku">SKU *</label>
              <input formControlName="sku" type="text" id="sku" />
              @if (form.get('sku')?.touched && form.get('sku')?.invalid) {
                <span class="err">Required</span>
              }
            </div>
          </div>
          <div class="field">
            <label for="description">Description</label>
            <textarea formControlName="description" id="description" rows="3"></textarea>
          </div>
          <div class="row">
            <div class="field">
              <label for="price">Price *</label>
              <input formControlName="price" type="number" step="0.01" min="0.01" id="price" />
              @if (form.get('price')?.touched && form.get('price')?.invalid) {
                <span class="err">Must be > 0</span>
              }
            </div>
            <div class="field">
              <label for="stockQuantity">Stock Quantity *</label>
              <input formControlName="stockQuantity" type="number" min="0" id="stockQuantity" />
              @if (form.get('stockQuantity')?.touched && form.get('stockQuantity')?.invalid) {
                <span class="err">Min 0</span>
              }
            </div>
          </div>
          <div class="row">
            <div class="field">
              <label for="categoryId">Category *</label>
              <select formControlName="categoryId" id="categoryId">
                <option value="">Select category</option>
                @for (c of categories$ | async; track c) {
                  <option [value]="c.id">{{ c.name }}</option>
                }
              </select>
              @if (form.get('categoryId')?.touched && form.get('categoryId')?.invalid) {
                <span class="err">Required</span>
              }
            </div>
            <div class="field">
              <label for="active">Status</label>
              <select formControlName="active" id="active">
                <option [value]="true">Active</option>
                <option [value]="false">Inactive</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <a routerLink="/admin/products" class="btn-cancel">Cancel</a>
            <button type="submit" class="btn-save" [disabled]="saving">
              {{ saving ? 'Saving...' : 'Save Product' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
      .form-page {
        max-width: 800px;
      }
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
      .btn-back {
        color: #64748b;
        text-decoration: none;
        font-size: 14px;
      }
      .form-card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 32px;
      }
      .success-msg {
        background: #d1fae5;
        color: #065f46;
        padding: 10px 14px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .error-msg {
        background: #fee2e2;
        color: #991b1b;
        padding: 10px 14px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }
      .field {
        margin-bottom: 16px;
      }
      label {
        display: block;
        font-size: 14px;
        font-weight: 600;
        color: #334155;
        margin-bottom: 6px;
      }
      input,
      textarea,
      select {
        width: 100%;
        padding: 10px 14px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-size: 15px;
        box-sizing: border-box;
      }
      input:focus,
      textarea:focus,
      select:focus {
        outline: none;
        border-color: #059669;
      }
      .err {
        color: #ef4444;
        font-size: 12px;
        margin-top: 4px;
        display: block;
      }
      .form-actions {
        display: flex;
        gap: 12px;
        justify-content: flex-end;
        margin-top: 8px;
      }
      .btn-cancel {
        padding: 10px 24px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        text-decoration: none;
        color: #334155;
      }
      .btn-save {
        background: #059669;
        color: #fff;
        border: none;
        padding: 10px 24px;
        border-radius: 8px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn-save:disabled {
        background: #94a3b8;
        cursor: not-allowed;
      }
    `,
  ],
})
export class AdminProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories$ = this.store.select(selectCategories);
  isEdit = false;
  productId: number | null = null;
  saving = false;
  saved = false;
  error = '';

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
    sku: ['', Validators.required],
    description: [''],
    price: [null as number | null, [Validators.required, Validators.min(0.01)]],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    categoryId: ['', Validators.required],
    active: [true],
  });

  ngOnInit() {
    this.store.dispatch(loadCategories());
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.productId = +id;
      this.store.dispatch(ProductActions.loadProductById({ id: +id }));
      this.store.select(selectProductEntitiesMap).subscribe((entities) => {
        const p = entities[+id];
        if (p)
          this.form.patchValue({
            name: p.name,
            sku: p.sku,
            description: p.description || '',
            price: p.price,
            stockQuantity: p.stockQuantity,
            categoryId: p.categoryId as unknown as string,
            active: p.active,
          });
      });
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = '';
    const v = this.form.value;
    const request = {
      name: v.name!,
      sku: v.sku!,
      description: v.description || null,
      price: +v.price!,
      stockQuantity: +v.stockQuantity!,
      categoryId: +v.categoryId!,
      active: v.active ?? true,
    };

    if (this.isEdit && this.productId) {
      this.store.dispatch(ProductActions.updateProduct({ id: this.productId, request }));
    } else {
      this.store.dispatch(ProductActions.createProduct({ request }));
    }

    // Listen for success/failure
    setTimeout(() => {
      this.saving = false;
      this.saved = true;
      setTimeout(() => this.router.navigate(['/admin/products']), 1500);
    }, 1000);
  }
}
