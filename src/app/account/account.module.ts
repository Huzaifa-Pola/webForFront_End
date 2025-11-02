// Angular Imports
import { NgModule } from '@angular/core';

// This Module's Components
import { AccountComponent } from './account.component';
import { DashboardUserComponent } from './dashboard-user/dashboard-user.component';
import { RouterModule, Routes } from '@angular/router';
import { OrderHistoryComponent } from '../pages/order-history/order-history.component';
import { DetailsCustomerComponent } from './details-customer/details-customer.component';
import { favoriteComponent } from './favorites/favorite.component';
import { CommonModule } from '@angular/common';
// import { AppRoutingModule } from '../app-routing.module';
const routes:Routes=[
    {
        path: '',
        component: AccountComponent,
        children:[
            {
                path:'dashboard',
                component:DashboardUserComponent
            },{
                path:'orderHistory',
                component:OrderHistoryComponent
            },{
                path:'Details',
                component:DetailsCustomerComponent
            },{
                path:'Favorites',
                component:favoriteComponent
            }
        ]
    }
]
@NgModule({
    imports: [
        RouterModule.forChild(routes),
        CommonModule
    ],
    declarations: [
        AccountComponent,
        DashboardUserComponent,
        DetailsCustomerComponent,
        favoriteComponent
    ],
    exports: [
        AccountComponent,
    ]
})
export class AccountModule {

}
