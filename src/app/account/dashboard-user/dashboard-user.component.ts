import { Component } from '@angular/core';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  // moduleId: module.id,
  selector: 'dashboard-user',
  templateUrl: 'dashboard-user.component.html',
  styleUrls: ['dashboard-user.component.scss'],
})
export class DashboardUserComponent {
  totalOrder: any = [];
  completedOrders: any = [];
  completedOrder: number = 0;
  constructor(private orderSer: OrderService) {}
  sales: any = '';
  ngOnInit() {
    this.totalOrders();
  }
  amount: number = 0;
  avg: number = 0;
  amountZArray: any = [];
  totalOrders() {
    const customerId = JSON.parse(
      localStorage.getItem('LoginCustomer') || '{}'
    );

    const customer = customerId.customer?.customer._id;
    this.orderSer.getOrdersByCustomer(customer).subscribe((data: any) => {
      this.totalOrder = data;
      this.totalOrder.forEach((element: any) => {
        const filter = element.status === 'Completed';
        if (filter) {
          this.completedOrders.push(element);
          console.log(this.amountZArray);
          this.completedOrders.forEach((completedOrderObj: any) => {
            completedOrderObj.orderDetails.forEach((element: any) => {
              console.log('Previous Amount', this.amount);
              console.log(element.amount, '*', element.qty);

              console.log('New Amount', element.amount * element.qty);
              this.amount += element.amount * element.qty;
              console.log('Total', this.amount);
              this.avg = this.amount / this.completedOrders.length;
              this.avg = Math.round(this.avg);
              console.log(this.amount / this.completedOrders.length);
            });
          });
        }
      });
    });
  }

}
