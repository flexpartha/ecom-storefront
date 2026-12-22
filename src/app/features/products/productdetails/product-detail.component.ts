import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadProductById } from '../../../store/products/product.actions';
import { selectCurrentProduct, selectProductsLoading } from '../../../store/products/product.selectors';
import { addToCart } from '../../../store/cart.actions';
import * as WishlistActions from '../../../store/wishlist/wishlist.actions';
import { selectIsInWishlist } from '../../../store/wishlist/wishlist.selectors';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  //private platformId = inject(PLATFORM_ID);

  product$ = this.store.select(selectCurrentProduct);
  loading$ = this.store.select(selectProductsLoading);
  isInWishlist = signal(false);
  qty = signal(1);

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    //if (!isPlatformBrowser(this.platformId)) return;
    this.store.dispatch(loadProductById({ id }));
    this.store.select(selectIsInWishlist(id)).subscribe(v => this.isInWishlist.set(v));
  }

  getStockClass(qty: number) {
    if (qty === 0) return 'stock-indicator out-stock';
    if (qty <= 10) return 'stock-indicator low-stock';
    return 'stock-indicator in-stock';
  }

  getStockLabel(qty: number) {
    if (qty === 0) return 'Out of Stock';
    if (qty <= 10) return `Only ${qty} left in stock`;
    return `In Stock (${qty} available)`;
  }

  addToCart(p: any) {
    this.store.dispatch(addToCart({ product: p, quantity: this.qty() }));
  }

  toggleWishlist(p: any) {
    if (this.isInWishlist()) this.store.dispatch(WishlistActions.removeFromWishlist({ productId: p.id }));
    else this.store.dispatch(WishlistActions.addToWishlist({ product: p }));
  }
}
