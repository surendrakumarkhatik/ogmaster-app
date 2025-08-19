import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';

import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { TeamoverviewformDetailsComponent,  } from './details/teamoverviewform-details.component';
import {  TeamoverviewformListComponent, } from './list/teamoverviewform-list.component';
import { TeamoverviewformRoute,  } from './teamoverviewform.routing';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { NgSelectModule } from '@ng-select/ng-select';
import {  TeamoverviewformComponent } from './teamoverviewform.component';

@NgModule({
  declarations: [
    TeamoverviewformComponent,
    TeamoverviewformDetailsComponent,
    TeamoverviewformListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TeamoverviewformRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgxfUploaderModule,
    NgSelectModule

  ]
})
export class TeamoverviewformModule { }
