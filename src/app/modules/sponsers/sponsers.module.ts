import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SponsersComponent } from './sponsers.component';
import { SponsersListComponent } from './list/sponsers-list.component';
import { SponsersDetailsComponent } from './details/sponsers-details.component';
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
import { SponsersRoute } from './sponsers.routing';



@NgModule({
  declarations: [
    SponsersComponent,
    SponsersListComponent,
    SponsersDetailsComponent
  ],
  imports: [
    RouterModule.forChild(SponsersRoute),
    LayoutModule,
    FormsModule,
    GooglePlaceModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxPaginationModule,
    NgxfUploaderModule,
    MatTableModule,
    MatPaginatorModule,
  ]
})
export class SponsersModule { }
