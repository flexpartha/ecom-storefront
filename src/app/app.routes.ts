import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home.component').then((module) => module.HomeComponent)
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/productList/product-list.component').then(
        (module) => module.ProductListComponent
      )
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/productdetails/product-detail.component').then(
        (module) => module.ProductDetailComponent
      )
  },
  {
    path: 'category/:slug',
    loadComponent: () =>
      import('./features/products/category/category-products.component').then(
        (module) => module.CategoryProductsComponent
      )
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then((module) => module.CartComponent)
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/checkout.component').then(
        (module) => module.CheckoutComponent
      )
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then(
        (module) => module.WishlistComponent
      )
  },
  {
    path: 'track-order',
    loadComponent: () =>
      import('./features/track-order/track-order.component').then(
        (module) => module.TrackOrderComponent
      )
  },
  {
    path: 'account/orders',
    loadComponent: () =>
      import('./features/account/order-history.component').then(
        (module) => module.OrderHistoryComponent
      )
  },
  {
    path: 'account/profile',
    loadComponent: () =>
      import('./features/account/profile.component').then(
        (module) => module.ProfileComponent
      )
  },
  {
    path: 'orders/:orderNumber/confirmation',
    loadComponent: () =>
      import('./features/orders/order-confirmation.component').then(
        (module) => module.OrderConfirmationComponent
      )
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((module) => module.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/auth/signup/signup.component').then((module) => module.SignupComponent)
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./features/admin/dashboard/admin-dashboard.component').then(
        (module) => module.AdminDashboardComponent
      )
  },
  {
    path: 'admin/products',
    loadComponent: () =>
      import('./features/admin/products/admin-product-list.component').then(
        (module) => module.AdminProductListComponent
      )
  },
  {
    path: 'admin/products/new',
    loadComponent: () =>
      import('./features/admin/products/admin-product-form.component').then(
        (module) => module.AdminProductFormComponent
      )
  },
  {
    path: 'admin/products/:id/edit',
    loadComponent: () =>
      import('./features/admin/products/admin-product-form.component').then(
        (module) => module.AdminProductFormComponent
      )
  },
  { path: '**', redirectTo: '' }
];
