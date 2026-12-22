import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadCategories } from '../../../store/categories/category.actions';
import { loadProducts } from '../../../store/products/product.actions';
import { setCategoryFilter } from '../../../store/products/product.actions';
import { selectFilteredProducts, selectProductsLoading } from '../../../store/products/product.selectors';
import { selectCategories } from '../../../store/categories/category.selectors';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { CategoryService } from '../../../services';
import { CategoryResponse } from '../../../models';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './category-products.component.html',
  styleUrls: ['./category-products.component.scss']
})
export class CategoryProductsComponent implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private categoryService = inject(CategoryService);
  //private platformId = inject(PLATFORM_ID);

  products$ = this.store.select(selectFilteredProducts);
  loading$ = this.store.select(selectProductsLoading);
  category = signal<CategoryResponse | null>(null);

  ngOnInit() {
    //if (!isPlatformBrowser(this.platformId)) return;
    const slug = this.route.snapshot.paramMap.get('slug')!;
    this.categoryService.getCategoryBySlug(slug).subscribe(cat => {
      this.category.set(cat);
      this.store.dispatch(loadProducts({ categoryId: cat.id, active: true }));
      this.store.dispatch(setCategoryFilter({ categoryId: cat.id }));
    });
  }
}
