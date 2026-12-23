import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductResponse, ProductRequest } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly ServerUrl = environment.baseUrl + '/api/v1/products';
  //private readonly baseUrl = '/api/v1/products';
  private http = inject(HttpClient);

  getAllProducts(categoryId?: number, active?: boolean): Observable<ProductResponse[]> {
    let params = new HttpParams();
    if (categoryId !== undefined && categoryId !== null) {
      params = params.set('categoryId', categoryId.toString());
    }
    if (active !== undefined && active !== null) {
      params = params.set('active', active.toString());
    }
    return this.http.get<ProductResponse[]>(`${this.ServerUrl}`, { params });
  }

  getProductById(id: number): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.ServerUrl}/${id}`);
  }

  getProductBySku(sku: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.ServerUrl}/sku/${encodeURIComponent(sku)}`);
  }

  createProduct(request: ProductRequest): Observable<ProductResponse> {
    return this.http.post<ProductResponse>(this.ServerUrl, request);
  }

  updateProduct(id: number, request: ProductRequest): Observable<ProductResponse> {
    return this.http.put<ProductResponse>(`${this.ServerUrl}/${id}`, request);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.ServerUrl}/${id}`);
  }
}