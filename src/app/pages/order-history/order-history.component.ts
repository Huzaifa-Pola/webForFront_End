import { Component } from '@angular/core';
import { error } from 'console';
import { ConfirmationService, MessageService } from 'primeng/api';
import { OverlayPanel } from 'primeng/overlaypanel';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
    
    selector: 'order-history',
    templateUrl: 'order-history.component.html',
    styleUrls: ['order-history.component.scss']
})
export class OrderHistoryComponent {
    constructor(private orderService:OrderService,private messageService:MessageService,private confirmationService:ConfirmationService){}
    orders:any[]=[];
    selectedOrder:any = null;
    ngOnInit(){
        debugger;
        this.getDataOfCustomer()
     
    }
    calculateTotalAmount(orderDetails: any[]): number {
        return orderDetails.reduce((total, detail) => total + (detail.amount * detail.qty), 0);
    }
    getDataOfCustomer(){
        debugger;
        const customerId = JSON.parse(localStorage.getItem('LoginCustomer') || '{}');
        // const customerId = localStorage.getItem('LoginCustomer');
        const customer = customerId.customer?.customer._id; 
        if(customer){
            this.orderService.getOrdersByCustomer(customer).subscribe(
                (response)=>{
                    this.orders = response;
                },(error)=>{
                    console.log('Error Fetching',error);
                    
                }
            )
        }
    }
   

    confirmCancelOrder(order: any) {
        debugger
        this.confirmationService.confirm({
            message: 'Are you sure you want to cancel this order?',
            header: 'Cancel Order Confirmation',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.cancelOrder(order);
            },
            reject: () => {
            }
        });
    }

    cancelOrder(order: any) {
        if (order.status === 'Pending') {
            this.orderService.markOrderStatus(order.id, 'Cancelled').subscribe(
                (response) => {
                  
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Your order has been cancelled successfully!'
                    });
                    this.getDataOfCustomer();
                },
                (error) => {
                    // Error response handling
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'There was an issue canceling the order.'
                    });
                }
            );
        }
    }
    viewOrderDetails(event: Event, order: any, op: OverlayPanel) {
        debugger
        this.selectedOrder = order;
        op.toggle(event);
    }
    // calculateTotalAmount(orderDetails: any[]): number {
    //     return orderDetails.reduce((total, detail) => total + (detail.amount * detail.qty), 0);
    // }
     
    getStatusClass(status:string){
        return {
            'pending': 'bg-warning badge ',
            'completed': 'bg-success badge',
            'cancelled': 'bg-danger badge'
        }[status.toLowerCase()] || 'status-badge';
    }
}
