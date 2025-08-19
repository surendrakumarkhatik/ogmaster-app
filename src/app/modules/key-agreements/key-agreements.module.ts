import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KeyAgreementsListComponent } from './list/key-agreements-list.component';
import { KeyAgreementsDetailsComponent } from './details/key-agreements-details.component';
import { KeyAgreementsComponent } from './key-agreements.component';
import { KeyAgreementRoute } from './key-agreements.routing';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';



@NgModule({
  declarations: [
    KeyAgreementsListComponent,
    KeyAgreementsDetailsComponent,
    KeyAgreementsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(KeyAgreementRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxPaginationModule,
    NgxfUploaderModule,
    MatTableModule,
    MatPaginatorModule,
  ]
})
export class KeyAgreementsModule { }
