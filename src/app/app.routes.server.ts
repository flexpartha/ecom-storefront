import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Homepage
  {
    path: 'home',
    renderMode: RenderMode.Server
  },

  // Public product pages
  {
    path: 'products',
    renderMode: RenderMode.Client
  },
  {
    path: 'products/:id',
    renderMode: RenderMode.Client
  },

  // Public category pages
  {
    path: 'category/:slug',
    renderMode: RenderMode.Client
  },

  // Shopping pages
  {
    path: 'cart',
    renderMode: RenderMode.Client
  },
  {
    path: 'wishlist',
    renderMode: RenderMode.Client
  },

  // Checkout and authentication
  {
    path: 'checkout',
    renderMode: RenderMode.Client
  },
  {
    path: 'login',
    renderMode: RenderMode.Client
  },
  {
    path: 'signup',
    renderMode: RenderMode.Client
  },

  // Order pages
  {
    path: 'track-order',
    renderMode: RenderMode.Client
  },
  {
    path: 'orders/:orderNumber/confirmed',
    renderMode: RenderMode.Client
  },
  {
    path: 'account/orders',
    renderMode: RenderMode.Client
  },
  {
    path: 'account/profile',
    renderMode: RenderMode.Client
  },

  // Admin pages
  {
    path: 'admin',
    renderMode: RenderMode.Client
  },
  {
    path: 'admin/products',
    renderMode: RenderMode.Client
  },
  {
    path: 'admin/products/new',
    renderMode: RenderMode.Client
  },
  {
    path: 'admin/products/:id/edit',
    renderMode: RenderMode.Client
  },

  // Default
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];

