import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectWishlistItems } from '../../store/wishlist/wishlist.selectors';
import * as WishlistActions from '../../store/wishlist/wishlist.actions';
import { addToCart } from '../../store/cart.actions';
import { ProductResponse } from '../../models';
import { getProductImageUrl } from '../../shared/utils/product-image';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss']
})
export class WishlistComponent {
  private store = inject(Store);
  items$ = this.store.select(selectWishlistItems);

  getImageUrl(product: ProductResponse) {
    return getProductImageUrl(product, 300);
  }

  moveToCart(p: ProductResponse) {
    this.store.dispatch(addToCart({ product: p, quantity: 1 }));
    this.store.dispatch(WishlistActions.removeFromWishlist({ productId: p.id }));
  }

  remove(productId: number) {
    this.store.dispatch(WishlistActions.removeFromWishlist({ productId }));
  }
}
