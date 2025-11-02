import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// import { IProductInterface } from 'src/app/shared/product.interface';
import { Observable } from 'rxjs';
import { ISaveInterface } from 'src/app/shared/save.interface';

@Injectable({
    providedIn: 'root'
})
export class saveService {
    
    constructor(private http: HttpClient) { }
    getAllFavourites(): Observable<ISaveInterface> {
        return this.http.get<ISaveInterface>('http://localhost:8000/api/favorites/getAll')
    }
    getSaveByStatus(status: string): Observable<ISaveInterface> {
        return this.http.get<ISaveInterface>(`http://localhost:8000/api/favorites/favoriteByStatus/${status}`);
    }
    deleteFavorites(id: string): Observable<ISaveInterface> {
        return this.http.delete<ISaveInterface>(`http://localhost:8000/api/favorites/delete/${id}`);
    }
    getSaveById(id: string): Observable<ISaveInterface[]> {
        return this.http.get<ISaveInterface[]>(`http://localhost:8000/api/favorites/getByid/` + id);
    }
   
    creatFavorites(body: any): Observable<any> {
        return this.http.post(`http://localhost:8000/api/favorites/create/`, body);
      }


}


