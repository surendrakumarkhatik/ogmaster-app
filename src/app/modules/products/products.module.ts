import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsDetailsComponent } from './details/products-details.component';
import { ProductsListComponent } from './list/products-list.component';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';

import { ProductsComponent } from './products.component';
import { ProductsRoute } from './products.routing';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    ProductsListComponent,
    ProductsDetailsComponent,
    ProductsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(ProductsRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxMaterialTimepickerModule,
    NgxPaginationModule,
    MatTableModule,
    MatPaginatorModule,
    MatSlideToggleModule,
    NgxfUploaderModule,
  ]
})
export class ProductsModule { }
