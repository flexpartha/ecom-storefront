import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { Loader } from './shared/components/loader/loader';
import { loadCart } from './store/cart.actions';
import { loadWishlist } from './store/wishlist/wishlist.actions';
import * as AuthActions from './store/auth/auth.actions';
import { UserResponse } from './models';
import { environment } from '../environments/environment';

const WAKE_UP_TIMEOUT = 2 * 60 * 1000; // 2 minutes

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, Loader],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private store = inject(Store);
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);

  appReady = signal(false);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.wakeUpBackend();

      // Restore cart and wishlist from localStorage
      this.store.dispatch(loadCart());
      this.store.dispatch(loadWishlist());

      // Restore auth session
      const token = localStorage.getItem('ecom_access_token');
      const userRaw = localStorage.getItem('ecom_user_profile');
      const user: UserResponse | null = userRaw ? JSON.parse(userRaw) : null;
      this.store.dispatch(AuthActions.loadPersistedAuth({ token, user }));
    } else {
      this.appReady.set(true);
    }
  }

  private wakeUpBackend() {
    const ready = () => this.appReady.set(true);

    // Hard fallback: unlock the app after 2 minutes no matter what
    const fallback = setTimeout(ready, WAKE_UP_TIMEOUT);

    // Ping the backend — any response (even an error) means the server is awake
    this.http
      .get(`${environment.baseUrl}/api/v1/products`, { responseType: 'json' })
      .subscribe({
        next: () => { clearTimeout(fallback); ready(); },
        error: () => { clearTimeout(fallback); ready(); },
      });
  }
}
