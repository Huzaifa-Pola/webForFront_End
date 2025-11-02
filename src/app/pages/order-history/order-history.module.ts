// Angular Imports
import { NgModule } from '@angular/core';

// This Module's Components
import { OrderHistoryComponent } from './order-history.component';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CardModule } from 'primeng/card';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TableModule,
        ButtonModule,
        OverlayPanelModule,
        CardModule ,
        ConfirmDialogModule
    ],
    declarations: [
        OrderHistoryComponent,
    ],
    exports: [
        OrderHistoryComponent,
    ]
})
export class OrderHistoryModule {

}
