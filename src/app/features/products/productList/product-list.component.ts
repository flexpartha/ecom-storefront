import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { loadProducts } from '../../../store/products/product.actions';
import { loadCategories } from '../../../store/categories/category.actions';
import { selectFilteredProducts, selectProductsLoading } from '../../../store/products/product.selectors';
import { selectCategories } from '../../../store/categories/category.selectors';
import * as ProductActions from '../../../store/products/product.actions';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  private store = inject(Store);
  //private platformId = inject(PLATFORM_ID);

  products$ = this.store.select(selectFilteredProducts);
  categories$ = this.store.select(selectCategories);
  loading$ = this.store.select(selectProductsLoading);
  searchCtrl = new FormControl('');
  selectedCategory: number | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;

  ngOnInit() {
    // if (!isPlatformBrowser(this.platformId)) return;
    this.store.dispatch(loadProducts({ active: true }));
    this.store.dispatch(loadCategories());
    this.searchCtrl.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(q =>
      this.store.dispatch(ProductActions.setSearchQuery({ query: q || '' }))
    );
  }

  setCategory(id: number | null) {
    this.selectedCategory = id;
    this.store.dispatch(ProductActions.setCategoryFilter({ categoryId: id }));
  }

  setPrice(event: Event, type: 'min' | 'max') {
    const val = +(event.target as HTMLInputElement).value || null;
    if (type === 'min') this.minPrice = val;
    else this.maxPrice = val;
    this.store.dispatch(ProductActions.setPriceFilter({ min: this.minPrice, max: this.maxPrice }));
  }

  setSort(event: Event) {
    this.store.dispatch(ProductActions.setSortBy({ sortBy: (event.target as HTMLSelectElement).value }));
  }

  resetFilters() {
    this.selectedCategory = null;
    this.minPrice = null;
    this.maxPrice = null;
    this.searchCtrl.setValue('');
    this.store.dispatch(ProductActions.setCategoryFilter({ categoryId: null }));
    this.store.dispatch(ProductActions.setSearchQuery({ query: '' }));
    this.store.dispatch(ProductActions.setPriceFilter({ min: null, max: null }));
  }
}
