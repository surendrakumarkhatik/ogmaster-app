import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KaderbildungComponent } from '../kaderbildung/kaderbildung.component';
import { KaderbildungListComponent } from './list/kaderbildung-list.component';
import { KaderbildungDetailsComponent } from './details/kaderbildung-details.component';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { RouterModule } from '@angular/router';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { KaderRoute } from './kaderbildung.routing';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';



@NgModule({
  declarations: [
    KaderbildungComponent,
    KaderbildungListComponent,
    KaderbildungDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(KaderRoute),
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
    MatTooltipModule

  ]
})
export class KaderbildungModule { }
