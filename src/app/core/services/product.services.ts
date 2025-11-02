import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProductInterface } from 'src/app/shared/product.interface';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class productService {
    cartArray: IProductInterface[] = [];
    cartCount: number = 0;
    constructor(private http:HttpClient){}
    getAllProduct():Observable<IProductInterface>
    {
        return this.http.get<IProductInterface>('http://localhost:8000/api/Product/getall')
    }
    getProductByStatus(status:string):Observable<IProductInterface>
    {
        return this.http.get<IProductInterface>(`http://localhost:8000/api/Product/productsByStatus/${status}`);
    }
    getProductById(id: string): Observable<IProductInterface[]> {
        return this.http.get<IProductInterface[]>(`http://localhost:8000/api/Product/getbyid/` + id);
      }
      editProductData(id: string, body: IProductInterface): Observable<IProductInterface> {

        return this.http.put<IProductInterface>(`http://localhost:8000/api/Product/update/` + id, body);
    }
    markProductStatus(id: string, status: boolean): Observable<any> {
        return this.http.put(`http://localhost:8000/api/Product/markStatus/${id}`, { status });
      }
      
    
  
    }


              