import { Routes } from '@angular/router';
import { adminGuard, authGuard, guestGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/productList/product-list.component').then(m => m.ProductListComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/productdetails/product-detail.component').then(m => m.ProductDetailComponent)
  },
  {
    path: 'category/:slug',
    loadComponent: () => import('./features/products/category/category-products.component').then(m => m.CategoryProductsComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./features/wishlist/wishlist.component').then(m => m.WishlistComponent)
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent)
  },
  {
    path: 'track-order',
    loadComponent: () => import('./features/track-order/track-order.component').then(m => m.TrackOrderComponent)
  },
  {
    path: 'orders/:orderNumber/confirmed',
    canActivate: [authGuard],
    loadComponent: () => import('./features/orders/order-confirmation.component').then(m => m.OrderConfirmationComponent)
  },
  {
    path: 'account/orders',
    canActivate: [authGuard],
    loadComponent: () => import('./features/account/order-history.component').then(m => m.OrderHistoryComponent)
  },
  {
    path: 'account/profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/account/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/products',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/products/admin-product-list.component').then(m => m.AdminProductListComponent)
  },
  {
    path: 'admin/products/new',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/products/admin-product-form.component').then(m => m.AdminProductFormComponent)
  },
  {
    path: 'admin/products/:id/edit',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/products/admin-product-form.component').then(m => m.AdminProductFormComponent)
  },
  { path: '**', redirectTo: '' }
];
