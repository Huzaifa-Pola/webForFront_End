// Angular Imports
import { NgModule } from '@angular/core';

// This Module's Components
import { MainLayoutComponent } from './main-layout.component';
// import { AppHeaderComponent } from './app-header/app-header.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MessageModule } from 'primeng/message';
import { TabMenuModule } from 'primeng/tabmenu';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { HttpClientModule } from '@angular/common/http';
import { AppHeaderComponent } from './app-header/app-header.component';

@NgModule({
  imports: [
    BrowserAnimationsModule,
    MessageModule,
    TabMenuModule,
    OverlayPanelModule,
    TableModule,
    ButtonModule,
    ToastModule,
    HttpClientModule,
  ],
  declarations: [
    MainLayoutComponent,
    AppHeaderComponent,
    // AppHeaderComponent
  ],
  exports: [MainLayoutComponent],
})
export class MainLayoutModule {}
