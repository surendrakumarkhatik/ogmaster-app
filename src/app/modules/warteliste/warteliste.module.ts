import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import { WartelisteComponent } from './warteliste-list/warteliste.component';
import { WartelisteRoute } from './warteliste.routing';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { WartelisteDetailsComponent } from './warteliste-details/warteliste-details.component';

@NgModule({
  declarations: [
    WartelisteComponent,
    WartelisteDetailsComponent,

  ],
  imports: [
    CommonModule,
    RouterModule.forChild(WartelisteRoute),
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
    NgxfUploaderModule,

  ]
})
export class WartelisteModule { }
