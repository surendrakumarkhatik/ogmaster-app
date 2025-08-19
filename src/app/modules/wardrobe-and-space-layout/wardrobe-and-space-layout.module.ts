import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WardrobeAndSpaceLayoutComponent } from './wardrobe-and-space-layout.component';
import { WardrobeAndSpaceLayoutRoute } from './wardrobe-and-space-layout.routing';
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
    WardrobeAndSpaceLayoutComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(WardrobeAndSpaceLayoutRoute),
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
export class WardrobeAndSpaceLayoutModule { }
