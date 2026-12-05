import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { loadCart } from './store/cart.actions';
import { loadWishlist } from './store/wishlist/wishlist.actions';
import * as AuthActions from './store/auth/auth.actions';
import { UserResponse } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private store = inject(Store);
  private platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Restore cart and wishlist from localStorage
      this.store.dispatch(loadCart());
      this.store.dispatch(loadWishlist());

      // Restore auth session
      const token = localStorage.getItem('ecom_access_token');
      const userRaw = localStorage.getItem('ecom_user_profile');
      const user: UserResponse | null = userRaw ? JSON.parse(userRaw) : null;
      this.store.dispatch(AuthActions.loadPersistedAuth({ token, user }));
    }
  }
}
