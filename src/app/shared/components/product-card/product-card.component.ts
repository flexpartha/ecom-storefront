import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { ProductResponse } from '../../../models';
import { addToCart } from '../../../store/cart.actions';
import * as WishlistActions from '../../../store/wishlist/wishlist.actions';
import {
  selectIsInWishlist,
  WishlistRootState,
} from '../../../store/wishlist/wishlist.selectors';
import { getProductImageUrl } from '../../utils/product-image';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {

  private store = inject(Store<WishlistRootState>);

  @Input() product!: ProductResponse;
  isInWishlist = false;

  ngOnInit() {
    this.store.select(selectIsInWishlist(this.product.id)).subscribe(v => this.isInWishlist = v);
  }

  getImageUrl() {
    return getProductImageUrl(this.product);
  }

  getStockClass() {
    if (this.product.stockQuantity === 0) return 'stock-badge out-stock';
    if (this.product.stockQuantity <= 10) return 'stock-badge low-stock';
    return 'stock-badge in-stock';
  }

  getStockLabel() {
    if (this.product.stockQuantity === 0) return 'Out of Stock';
    if (this.product.stockQuantity <= 10) return `Only ${this.product.stockQuantity} left`;
    return 'In Stock';
  }

  addToCart() {
    this.store.dispatch(addToCart({ product: this.product, quantity: 1 }));
  }

  toggleWishlist() {
    if (this.isInWishlist) {
      this.store.dispatch(WishlistActions.removeFromWishlist({ productId: this.product.id }));
    } else {
      this.store.dispatch(WishlistActions.addToWishlist({ product: this.product }));
    }
  }
}
