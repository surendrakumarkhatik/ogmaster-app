import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BalljungenComponent } from './balljungen.component';
import { BalljungenListComponent } from './list/balljungen-list.component';
import { BalljungenDetailsComponent } from './details/balljungen-details.component';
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
import { BalljungenRoute } from './balljungen.routes';
import { MatTooltipModule } from '@angular/material/tooltip';



@NgModule({
  declarations: [
    BalljungenComponent,
    BalljungenListComponent,
    BalljungenDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(BalljungenRoute),
    LayoutModule,
    GooglePlaceModule,
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxPaginationModule,
    MatTableModule,
    MatPaginatorModule,
    MatTooltipModule,
  ]
})
export class BalljungenModule { }
