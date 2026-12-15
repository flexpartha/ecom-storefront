import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideHttpClient,
  withInterceptors,
  withFetch,
  withXsrfConfiguration
} from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { credentialsInterceptor } from './interceptors/auth.interceptor';
import { ssrCookieInterceptor } from './interceptors/ssr-cookie.interceptor';

import { authFeature } from './store/auth/auth.reducer';
import { AuthEffects } from './store/auth/auth.effects';
import { cartFeature } from './store/cart.state';
import { CartEffects } from './store/cart.effects';
import { categoryFeature } from './store/categories/category.reducer';
import { CategoryEffects } from './store/categories/category.effects';
import { orderFeature } from './store/orders/order.reducer';
import { OrderEffects } from './store/orders/order.effects';
import { productFeature } from './store/products/product.reducer';
import { ProductEffects } from './store/products/product.effects';
import { wishlistFeature } from './store/wishlist/wishlist.reducer';
import { WishlistEffects } from './store/wishlist/wishlist.effects';
import { provideClientHydration } from '@angular/platform-browser';
import { environment } from '../environments/environment.prod';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(
      withFetch(),
      withInterceptors([ssrCookieInterceptor, credentialsInterceptor]),
      // withXsrfConfiguration({
      //   cookieName: 'XSRF-TOKEN',
      //   headerName: 'X-XSRF-TOKEN'
      // })
    ),
    provideStore({
      [authFeature.name]: authFeature.reducer,
      [cartFeature.name]: cartFeature.reducer,
      [categoryFeature.name]: categoryFeature.reducer,
      [orderFeature.name]: orderFeature.reducer,
      [productFeature.name]: productFeature.reducer,
      [wishlistFeature.name]: wishlistFeature.reducer,
    }),
    provideEffects(
      AuthEffects,
      CartEffects,
      CategoryEffects,
      OrderEffects,
      ProductEffects,
      WishlistEffects
    ),
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production })
  ]
};
