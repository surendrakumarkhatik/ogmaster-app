import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import {  Archiv2023Route,   } from './invitations.routing';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';

import { Archiv2023Component } from './invitations.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { Archiv2023ListComponent } from "./archiv2023/list/invitations-list.component";
import { Archiv2023DetailsComponent } from "./archiv2023/details/invitations-details.component";
import { NgxPaginationModule } from 'ngx-pagination';
import { TrainingslagerDetails } from './trainingslager/details/trainingslager-details.component';
import { TrainingslagerList } from './trainingslager/list/trainingslager-list.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import {MatTooltipModule} from '@angular/material/tooltip';
@NgModule({
  declarations: [
    Archiv2023Component,
    Archiv2023DetailsComponent,
    Archiv2023ListComponent,
    TrainingslagerDetails,
    TrainingslagerList
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],

  imports: [
    CommonModule,
    RouterModule.forChild(Archiv2023Route),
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
export class Archiv2023Module { }
