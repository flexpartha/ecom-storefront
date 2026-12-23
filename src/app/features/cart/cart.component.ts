import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotalAmount, selectCartIsEmpty } from '../../store/cart.selectors';
import { updateCartItemQuantity, removeFromCart, clearCart } from '../../store/cart.actions';
import { ProductResponse } from '../../models';
import { getProductImageUrl } from '../../shared/utils/product-image';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  private store = inject(Store);

  items$ = this.store.select(selectCartItems);
  total$ = this.store.select(selectCartTotalAmount);
  empty$ = this.store.select(selectCartIsEmpty);
  private currentTotal = 0;

  constructor() {
    this.total$.subscribe(t => this.currentTotal = t);
  }

  getTotal() {
    const tax = this.currentTotal * 0.08;
    const shipping = this.currentTotal >= 50 ? 0 : 5.99;
    return this.currentTotal + tax + shipping;
  }

  getImageUrl(product: ProductResponse) {
    return getProductImageUrl(product, 100);
  }

  updateQty(productId: number, quantity: number) {
    this.store.dispatch(updateCartItemQuantity({ productId, quantity }));
  }

  remove(productId: number) {
    this.store.dispatch(removeFromCart({ productId }));
  }

  clearAll() {
    this.store.dispatch(clearCart());
  }
}
