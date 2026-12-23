import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotalAmount } from '../../../store/cart.selectors';
import { updateCartItemQuantity, removeFromCart } from '../../../store/cart.actions';
import { ProductResponse } from '../../../models';
import { getProductImageUrl } from '../../utils/product-image';

@Component({
  selector: 'app-mini-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './mini-cart.component.html',
  styleUrls: ['./mini-cart.component.scss']
})
export class MiniCartComponent {

 private store: Store = inject(Store);

  @Input() isOpen = false;
  @Output() closeRequested = new EventEmitter<void>();

  items$ = this.store.select(selectCartItems);
  total$ = this.store.select(selectCartTotalAmount);

  getImageUrl(product: ProductResponse) {
    return getProductImageUrl(product, 80);
  }

  updateQty(productId: number, quantity: number) {
    this.store.dispatch(updateCartItemQuantity({ productId, quantity }));
  }

  remove(productId: number) {
    this.store.dispatch(removeFromCart({ productId }));
  }
}
