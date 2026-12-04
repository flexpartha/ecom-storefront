import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderResponse, CreateOrderRequest, UpdateOrderStatusRequest } from '../models';
import { OrderStatus } from '../models/enums.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly ServerUrl = environment.baseUrl + '/api/v1/orders';
  //private readonly baseUrl = '/api/v1/orders';

  constructor(private http: HttpClient) {}

  createOrder(request: CreateOrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.ServerUrl, request);
  }

  getAllOrders(customerId?: number, status?: OrderStatus): Observable<OrderResponse[]> {
    let params = new HttpParams();
    if (customerId) {
      params = params.set('customerId', customerId.toString());
    }
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<OrderResponse[]>(this.ServerUrl, { params });
  }

  getOrderById(id: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.ServerUrl}/${id}`);
  }

  getOrderByOrderNumber(orderNumber: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.ServerUrl}/number/${encodeURIComponent(orderNumber)}`);
  }

  updateOrderStatus(id: number, status: OrderStatus): Observable<OrderResponse> {
    const payload: UpdateOrderStatusRequest = { status };
    return this.http.put<OrderResponse>(`${this.ServerUrl}/${id}/status`, payload);
  }

  cancelOrder(id: number): Observable<OrderResponse> {
    return this.http.put<OrderResponse>(`${this.ServerUrl}/${id}/cancel`, {});
  }
}