import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
import { selectCartTotalQuantity } from '../../../store/cart.selectors';
import { selectIsAuthenticated, selectCurrentUser, selectIsAdmin, selectAuthLoading, SelectAuthLoggingOut } from '../../../store/auth/auth.selectors';
import { selectWishlistItems } from '../../../store/wishlist/wishlist.selectors';
import * as AuthActions from '../../../store/auth/auth.actions';
import { MiniCartComponent } from '../mini-cart/mini-cart.component';
import { Loader } from '../loader/loader';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MiniCartComponent, Loader],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  private store = inject(Store);

  loading$ = this.store.select(SelectAuthLoggingOut);
  isAdmin$ = this.store.select(selectIsAdmin);
  cartCount$ = this.store.select(selectCartTotalQuantity);
  isAuthenticated$ = this.store.select(selectIsAuthenticated);
  currentUser$ = this.store.select(selectCurrentUser);
  wishlistCount$ = this.store.select(selectWishlistItems).pipe(map(items => items.length));
  cartOpen = signal(false);
  mobileMenuOpen = signal(false);

  logoutmsg = signal('Logging you out');
  message = signal('You will be logged out in a moment.');

  toggleCart() { this.cartOpen.update(v => !v); }
  toggleMobileMenu() { this.mobileMenuOpen.update(v => !v); }

  logout() { this.store.dispatch(AuthActions.logout()); 
    //this.loading$ = this.store.select(selectAuthLoading);
    this.mobileMenuOpen.set(false); 
  }
}
