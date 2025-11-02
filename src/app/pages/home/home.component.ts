import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { categoryService } from 'src/app/core/services/category.services';
import { OrderService } from 'src/app/core/services/order.service';
import { ICategoryInterface } from 'src/app/shared/categoryInterFace';
import {
  Order,
  OrderDetail,
  ProductSummary,
} from 'src/app/shared/orderInterface';
import { IProductInterface } from 'src/app/shared/product.interface';
// import { ICategoryInterface } from 'src/app/shared/categoryInterFace';

@Component({
  selector: 'home',
  templateUrl: 'home.component.html',
  styleUrls: ['home.component.scss'],
})
export class HomeComponent {
  constructor(
    private categoryService: categoryService,
    private route: Router,
    private ordSer: OrderService
  ) {}
  // catData:ICategoryInterface[] = [];
  defaultImage: string = '../../../../assets/images/default-product-image.png';
  categoryData: ICategoryInterface[] = [];
  orders: Order[] = [];
  idManual: number = 0;

  ngOnInit(): void {
    this.loadCategory();
    this.getDataOrder();
    // this.getDataForFeatured()
  }
  getDataOrder() {
    this.ordSer.getOrdersByStatus('Completed').subscribe((data) => {
      this.orders = data;
      console.log(this.orders);
      this.orders.forEach((order) => {
        order.orderDetails.forEach((product) => {
          const existProduct = this.newProductArray.find(
            (p) => p.product.name === product.product.name
          );
          // console.log(existProduct)
          if (existProduct) {
            existProduct.qty += product.qty;
          } else {
            this.newProductArray.push(product);
          }
          this.newProductArray.sort((a, b) => b.qty - a.qty);
          this.newProductArray.splice(4);
        });
      });
    });
    console.log(this.newProductArray);
  }
  newProductArray: any[] = [];
  topSellingProducts: { name: string; totalQty: number }[] = [];
  loadCategory() {
    this.categoryService.getAllCategory().subscribe((data: any) => {
      this.categoryData = data;
    });
  }

  goToFilterProducts(cateId: ICategoryInterface) {
    this.route.navigate(['/Product'], { queryParams: { id: cateId._id } });
  }
  // getDataForFeatured() {
  //     this.ordSer.getAllOrders().subscribe((data) => {
  //         this.orders = data;
  //         console.log("Orders Fetched:", this.orders);

  //         // Check if orders exist
  //         if (!this.orders || this.orders.length === 0) {
  //             console.log("No orders found!");
  //             return;
  //         }

  //         const mergedProducts = this.orders.reduce((acc: OrderDetail[], order) => {
  //             if (!order.orderDetails || order.orderDetails.length === 0) return acc;

  //             order.orderDetails.forEach(detail => {
  //                 console.log("Checking product:", detail.product);

  //                 let existingProduct = acc.find(item => item.product.name === detail.product.name);

  //                 if (existingProduct) {
  //                     console.log("Product exists, increasing qty:", existingProduct);
  //                     existingProduct.product.qty += detail.product.qty ?? 0;
  //                 } else {
  //                     console.log("New product added:", detail.product);
  //                     acc.push({
  //                         id: detail.id,
  //                         product: {
  //                             name: detail.product.name,
  //                             qty: detail.product.qty ?? 0,
  //                             price: detail.product.price ?? 0,
  //                             description: detail.product.description ?? "No description available"
  //                         }
  //                     });
  //                 }
  //             });

  //             return acc;
  //         }, [] as OrderDetail[]);

  //         console.log("Final Merged Products:", mergedProducts);
  //     });
  // }
  sortedData: ProductSummary[] = [];
  // getDataForFeatured() {
  //     this.ordSer.getAllOrders().subscribe((data) => {
  //         this.orders = data;
  //         console.log("Orders Fetched:", this.orders);

  //         // Check if orders exist
  //         if (!this.orders || this.orders.length === 0) {
  //             console.log("No orders found!");
  //             return;
  //         }

  //         const mergedProducts = this.orders.reduce((acc: OrderDetail[], order) => {
  //             if (!order.orderDetails || order.orderDetails.length === 0) return acc;

  //             order.orderDetails.forEach(detail => {
  //                 console.log("Checking product:", detail.product);

  //                 let existingProduct = acc.find(item => item.product.name === detail.product.name);

  //                 if (existingProduct) {
  //                     console.log("Product exists, increasing qty:", existingProduct);
  //                     existingProduct.qty += detail.qty ?? 0; // ✅ Fix for NaN issue
  //                 } else {
  //                         console.log("New product added:", detail.product);
  //                     acc.push({
  //                         id: this.idManual ?? "unknown-id",
  //                         qty: detail.qty ?? 0,  // ✅ Fix for NaN issue // ✅ Fix for undefined id
  //                         product: {
  //                             name: detail.product.name,

  //                             price: detail.product.price ?? 0,
  //                             description: detail.product.description ?? "No description available"
  //                         }
  //                     });
  //                     this.idManual++;
  //                 }

  //                 const sorted=  acc.sort((a,b)=> b.qty - a.qty)
  //                 acc.slice(0,4)
  //               console.log(" Merged Products:", sorted);

  //             });

  //             return acc;
  //         }, [] as OrderDetail[]);

  //         console.log("Final Merged Products:", mergedProducts);
  //     });
  // }
}
