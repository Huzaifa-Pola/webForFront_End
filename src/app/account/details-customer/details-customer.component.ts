import { Component } from '@angular/core';

@Component({
    // moduleId: module.id,
    selector: 'details-customer',
    templateUrl: 'details-customer.component.html',
    styleUrls: ['details-customer.component.scss']
})
export class DetailsCustomerComponent {
    data:any = {};
    ngOnInit(){
        this.getData();
    }
    getData(){
        const storageData = JSON.parse(
            localStorage.getItem('LoginCustomer') || '{}'
          );
        this.data=storageData
        console.log(this.data)
    }
}
