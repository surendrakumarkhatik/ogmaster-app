import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import {  TrainingoverviewComponent,  } from './trainingoverview.component';
import { TrainingoverviewRoute,  } from './trainingoverview.routing';
import {  TrainingoverviewDetailsComponent,  } from './details/trainingoverview-details.component';
import {  TrainingoverviewListComponent,  } from './list/trainingoverview-list.component';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [
    TrainingoverviewComponent,
    TrainingoverviewDetailsComponent,
    TrainingoverviewListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild( TrainingoverviewRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxPaginationModule,

  ]
})
export class  TrainingoverviewModule { }
