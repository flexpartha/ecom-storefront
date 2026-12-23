import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentResponse, UpdatePaymentStatusRequest } from '../models';
import { PaymentStatus } from '../models/enums.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly ServerUrl = environment.baseUrl + '/api/v1/payments';
  //private readonly baseUrl = '/api/v1/payments';

  private http = inject(HttpClient);
  
  getPaymentByOrderId(orderId: number): Observable<PaymentResponse> {
    return this.http.get<PaymentResponse>(`${this.ServerUrl}/order/${orderId}`);
  }

  updatePaymentStatus(orderId: number, paymentStatus: PaymentStatus): Observable<PaymentResponse> {
    const payload: UpdatePaymentStatusRequest = { paymentStatus };
    return this.http.put<PaymentResponse>(`${this.ServerUrl}/order/${orderId}/status`, payload);
  }
}