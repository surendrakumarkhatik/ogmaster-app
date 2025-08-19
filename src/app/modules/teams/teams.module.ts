import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { TeamsComponent } from './teams.component';
import { TeamsDetailsComponent } from './details/teams-details.component';
import { TeamsListComponent } from './list/teams-list.component';
import { TeamsRoute } from './teams.routing';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';

import {NgxPaginationModule} from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import {MatSlideToggleModule} from '@angular/material/slide-toggle'
@NgModule({
  declarations: [
    TeamsComponent,
    TeamsDetailsComponent,
    TeamsListComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    RouterModule.forChild(TeamsRoute),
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
  ]

})
export class TeamsModule { }
