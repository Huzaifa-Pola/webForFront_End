import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { productService } from 'src/app/core/services/product.services';
import { saveService } from 'src/app/core/services/save.service';
import { IProductInterface } from 'src/app/shared/product.interface';
import { ISaveInterface } from 'src/app/shared/save.interface';

@Component({

    selector: 'favorite',
    templateUrl: 'favorite.component.html',
    styleUrls: ['favorite.component.scss']
})
export class favoriteComponent {
    constructor(private route: Router, private favorites: saveService, private productService: productService) { }
    favoriteData: any[] = []
    ngOnInit(): void {
        debugger;
        this.getData()

    }
    getData() {
        debugger;

        this.favorites.getAllFavourites().subscribe((res: any) => {
            this.favoriteData = res;
            console.log(res)
        })
    }
    remove(fav: ISaveInterface) {
        const id = fav._id;
        this.favorites.deleteFavorites(id).subscribe(
            (res) => {
                console.log(res)
                this.getData();
            }
        )
        const edited: IProductInterface = {
            _id: fav._id,
            name: fav.name,
            status: fav.status,
            category: fav.category._id,
            description: 'No provided',
            price: fav.price,
            image: fav.image,
            qty: 0,
            add: false
        }
        this.productService.editProductData(fav._id, edited).subscribe(
            (response) => {
                console.log(response);

            })
    }

} 