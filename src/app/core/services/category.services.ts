import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// import { IProductInterface } from 'src/app/shared/product.interface';
import { Observable } from 'rxjs';
import { ICategoryInterface } from 'src/app/shared/categoryInterFace';

@Injectable({
    providedIn: 'root'
})
export class categoryService {
    // cartArray: IProductInterface[] = [];
    // cartCount: number = 0;
    constructor(private http:HttpClient){}
    getAllCategory():Observable<ICategoryInterface>
    {
        return this.http.get<ICategoryInterface>('http://localhost:8000/api/Category/getall')
    }    
  
    }


              