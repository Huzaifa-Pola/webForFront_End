import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs'; 
import { environment } from 'src/environments/environment';
import { ICustomerInterFace } from 'src/app/shared/customer.interface';
// import { ICustomerInterFace } from 'src/app/shared/interface/SignUpInterface';
@Injectable({
    providedIn: 'root'
})
export class CustomerService {
    // user:ICustomerInterFace[]=[]
    baseUrl = environment.apiUrl + '/api/customer/'
    constructor(private http: HttpClient) { }
    getSignUpData(): Observable<ICustomerInterFace> {
        return this.http.get<ICustomerInterFace>(`http://localhost:8000/api/customer/getall`);
    }
    getSignUpById(id: string): Observable<ICustomerInterFace> {
        return this.http.get<ICustomerInterFace>(`${this.baseUrl}getById/` + id);
    }
    //  findById(id:string):any{
    //         if(this.SignUp && this.SignUp.length){
    //             this.SignUp.find((e:ICustomerInterFace)=>e._id === id)?.role || '#N/A';
    //         }
    //     }


    addSignUpData(body: ICustomerInterFace): Observable<ICustomerInterFace> {
        delete body._id;
        return this.http.post<ICustomerInterFace>(`http://localhost:8000/api/customer/create`, body);
    }


    deleteSignUpById(id: string): Observable<ICustomerInterFace> {
        return this.http.delete<ICustomerInterFace>(`${this.baseUrl}delete/` + id);
    }
}