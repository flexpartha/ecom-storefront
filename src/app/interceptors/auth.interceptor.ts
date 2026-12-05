import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('ecom_access_token');
  const isAuthEndpoint = req.url.includes('/api/v1/login') || req.url.includes('/api/v1/signup');

  if (token && !isAuthEndpoint) {
    return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  }
  return next(req);
};
