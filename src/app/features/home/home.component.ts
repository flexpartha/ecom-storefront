import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadCategories } from '../../store/categories/category.actions';
import { loadProducts } from '../../store/products/product.actions';
import { selectCategories } from '../../store/categories/category.selectors';
import { selectFilteredProducts, selectProductsLoading } from '../../store/products/product.selectors';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private store = inject(Store);
  //private platformId = inject(PLATFORM_ID);

  categories$ = this.store.select(selectCategories);
  products$ = this.store.select(selectFilteredProducts);
  loading$ = this.store.select(selectProductsLoading);

  trustItems = signal( [
    { icon: '🚚', title: 'Fast Delivery', desc: 'Free shipping on orders over $50' },
    { icon: '🔒', title: 'Secure Payments', desc: '100% secure payment processing' },
    { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free returns' },
    { icon: '💬', title: '24/7 Support', desc: 'Round-the-clock customer service' }
  ]);

  ngOnInit() {
    // if (!isPlatformBrowser(this.platformId)) return;
    this.store.dispatch(loadCategories());
    this.store.dispatch(loadProducts({ active: true }));
  }
}
