import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

const BACKEND_ORIGIN = new URL(environment.baseUrl).origin;

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {

  let requestUrl: URL;

  try {
    requestUrl = new URL(req.url, BACKEND_ORIGIN);
  } catch {
    return next(req);
  }

  if (requestUrl.origin !== BACKEND_ORIGIN) {
    return next(req);
  }

  let cloned = req.clone({
    withCredentials: true
  });

  const stateMutating = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);

  if (stateMutating && typeof document !== 'undefined') {
    const xsrfToken = getCookie('XSRF-TOKEN');

    if (xsrfToken) {
      cloned = cloned.clone({
        setHeaders: {
          'X-XSRF-TOKEN': xsrfToken
        }
      });
    }
  }

  return next(cloned);
};

function getCookie(name: string): string | null {
  const match = document.cookie.match(
    new RegExp('(?:^|; )' + name + '=([^;]*)')
  );

  return match ? decodeURIComponent(match[1]) : null;
}