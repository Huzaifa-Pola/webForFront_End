import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs'; 
import { environment } from 'src/environments/environment';
// import { IRoleDataResponseInterface } from 'src/app/shared/interface/roleInterface';
import { ICustomerInterFace } from 'src/app/shared/customer.interface';
@Injectable({
    providedIn: 'root'
})
export class AuthService {

    // baseUrl = environment.apiUrl + '/api/Auth/'
    constructor(private http: HttpClient) { }

 

    login(body: {email:string , password: string}): Observable<ICustomerInterFace> {
        return this.http.post<ICustomerInterFace>('http://localhost:8000/api/Auth/loginCustomer', body);
    } 
}   