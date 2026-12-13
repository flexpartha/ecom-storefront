import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID, REQUEST } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { environment } from '../../environments/environment';

const BACKEND_ORIGIN = new URL(environment.baseUrl).origin;

export const ssrCookieInterceptor: HttpInterceptorFn = (req, next) => {

  const platformId = inject(PLATFORM_ID);

  // Only execute during SSR
  if (!isPlatformServer(platformId)) {
    return next(req);
  }

  // Resolve request URL
  let requestUrl: URL;

  try {
    requestUrl = new URL(req.url, environment.baseUrl);
  } catch {
    return next(req);
  }

  // Forward cookies only to the trusted backend
  if (requestUrl.origin !== BACKEND_ORIGIN) {
    return next(req);
  }

  const incomingRequest = inject(REQUEST, { optional: true });

  if (!incomingRequest) {
    return next(req);
  }

  const cookieHeader = incomingRequest.headers.get('cookie');

  if (!cookieHeader) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {
        Cookie: cookieHeader
      },
      withCredentials: true
    })
  );
};