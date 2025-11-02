import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { productService } from 'src/app/core/services/product.services';
import { IProductInterface } from 'src/app/shared/product.interface';

@Component({
  moduleId: module.id,
  selector: 'pro-details',
  templateUrl: 'pro-details.component.html',
  styleUrls: ['pro-details.component.scss'],
})
export class ProDetailsComponent {
  constructor(
    private prodSer: productService,
    private activeRoute: ActivatedRoute
  ) {}
  dataProduct: IProductInterface[] = [];
  getIdByActiveRoute: string = '';
  ngOnInit(): void {
    this.activeRoute.queryParams.subscribe((param: any) => {
      if (param.id) {
        this.getIdByActiveRoute = String(param['id']);
            this.getById(this.getIdByActiveRoute)
      }
    });

   
  }
  getById(id:string){
    this.prodSer
    .getProductById(id)
    .subscribe((data: any) => {
        this.dataProduct = [data];
    });
  }
  cartArray:IProductInterface[]=[]
  cartCount:number = 0;
  CartDataOverLay(item: any) {
    const findItem = this.cartArray.find((x: any) => x._id === item._id);
    if (findItem) {
      item['qty'] += 1;
    } else {
      item['qty'] = 1;
      this.cartArray.push(item);
    }
    this.cartCount = this.cartArray.reduce(
      (count) => count + this.cartArray.length,
      0
    );
    localStorage.setItem('DataCart', JSON.stringify(this.cartArray));
    return this.cartArray;
  }
}
