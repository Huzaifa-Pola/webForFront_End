
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = environment.apiUrl + '/api/order';

  constructor(private http: HttpClient) {}

  // Create a new order
  createOrder(orderData: any): Observable<any> {
    return this.http.post(`http://localhost:8000/api/order/create`, orderData);
  }
  getOrdersByCustomer(customerId: string): Observable<any> {
    return this.http.get(`http://localhost:8000/api/order/getbyCustomer/${customerId}`);
  }
  getOrdersByStatus(status: string): Observable<any> {
    return this.http.get(`http://localhost:8000/api/order/status/${status}`);
  }
  getOrdersByStatusAndCus(status: string,customerId:string): Observable<any> {
    return this.http.get(`http://localhost:8000/api/order/statusAndCus/${customerId}`);
  }
  markOrderStatus(orderId: string, status: string): Observable<any> {
    return this.http.put(`http://localhost:8000/api/order/mark-status/${orderId}`, { status });
  }
   getAllOrders(): Observable<any> {
    
          return this.http.get<any>(`http://localhost:8000/api/order/getAll`);
      }
}