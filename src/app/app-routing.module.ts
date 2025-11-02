import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { ProductComponent } from './pages/product/product.component';
import { AboutComponent } from './pages/about/about.component';
import { OrderHistoryComponent } from './pages/order-history/order-history.component';
import { ServiceComponent } from './pages/service/service.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ProDetailsComponent } from './pages/pro-details/pro-details.component';
import { AccountComponent } from './account/account.component';

const routes: Routes = [
  {
    path:'Home',
    component:HomeComponent
  },
  {
    path:'Product',
    component:ProductComponent
  },
  {
    path:'About',
    component:AboutComponent
  },
  {
    path:'Account',
    loadChildren:()=>import('./account/account.module').then((x)=> x.AccountModule)
  },
  {
    path:'History',
    component:OrderHistoryComponent
  },
  {
    path:'Service',
    component:ServiceComponent
  },
  {
    path:'Contact',
    component:ContactComponent
  },
  {
    path:'DetailProduct',
    component:ProDetailsComponent
  },
  {
    path:'**',
    component:HomeComponent
  },
  {
    path:'',
    redirectTo:'/Home',
    pathMatch:'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
