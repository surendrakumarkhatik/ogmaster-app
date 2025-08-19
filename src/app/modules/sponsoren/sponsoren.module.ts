import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SponsorenComponent } from './sponsoren.component';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { RouterModule } from '@angular/router';
import { SposorenRoute } from './sponsoren.routing';



@NgModule({
  declarations: [
    SponsorenComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(SposorenRoute),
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
export class SponsorenModule { }
