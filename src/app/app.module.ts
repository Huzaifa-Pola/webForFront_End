import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MessageModule } from 'primeng/message';
import { TabMenuModule } from 'primeng/tabmenu';
import { AppHeaderComponent } from './layout/main-layout/app-header/app-header.component';
import { ProductModule } from './pages/product/product.module';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { HttpClientModule } from '@angular/common/http';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { CarouselModule } from 'primeng/carousel';
import { BannerComponent } from './layout/banner/banner.component';
import { OrderHistoryComponent } from './pages/order-history/order-history.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { ProDetailsComponent } from './pages/pro-details/pro-details.component';
import { zip } from 'rxjs';

@NgModule({
  declarations: [
    AppComponent,
    AppHeaderComponent,
    MainLayoutComponent,
    BannerComponent,
    OrderHistoryComponent,
    FooterComponent,
    HomeComponent,
    ProDetailsComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MessageModule,
    TabMenuModule,
    ProductModule,
    OverlayPanelModule,
    TableModule,
    ButtonModule,
    ToastModule,
    HttpClientModule,
    DialogModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ConfirmDialogModule,
    CarouselModule,
  ],
  providers: [ConfirmationService],
  bootstrap: [AppComponent],
})
export class AppModule {}
