import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SnacksComponent } from './snacks.component';
import { SnacksListComponent } from './snacks-list/snacks-list.component';
import { SnacksDetailsComponent } from './snacks-details/snacks-details.component';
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
import { SnacksRoute } from './snacks.routing';



@NgModule({
  declarations: [
    SnacksComponent,
    SnacksListComponent,
    SnacksDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(SnacksRoute),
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
export class SnacksModule { }
