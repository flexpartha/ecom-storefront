import { inject, Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class GlobalHttpErrorInterceptor implements HttpInterceptor {
  private snackBar = inject(MatSnackBar);

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let displayMessage = 'An unexpected error occurred';

        if (error.error && typeof error.error === 'object') {
          const errBody = error.error;
          if (errBody.errors && Object.keys(errBody.errors).length > 0) {
            // Validation errors: display first field error
            const firstField = Object.keys(errBody.errors)[0];
            displayMessage = `${firstField}: ${errBody.errors[firstField]}`;
          } else if (errBody.message) {
            displayMessage = errBody.message;
          }
        }

        switch (error.status) {
          case 400:
            this.snackBar.open(`Validation Error: ${displayMessage}`, 'Close', { duration: 5000 });
            break;
          case 401:
            this.snackBar.open('Unauthorized. Please log in.', 'Close', { duration: 4000 });
            break;
          case 404:
            this.snackBar.open(`Resource Not Found: ${displayMessage}`, 'Close', { duration: 4000 });
            break;
          case 409:
            this.snackBar.open(`Conflict: ${displayMessage}`, 'Close', { duration: 5000 });
            break;
          case 422:
            this.snackBar.open(`Business Rule Violation: ${displayMessage}`, 'Close', { duration: 6000 });
            break;
          case 500:
            this.snackBar.open('Server Error. Please try again later.', 'Close', { duration: 5000 });
            break;
          default:
            this.snackBar.open(displayMessage, 'Close', { duration: 5000 });
        }

        return throwError(() => error);
      })
    );
  }
}