import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';

import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { TrainingslagerformComponent } from './trainingslagerform.component';
import { TrainingslagerformDetailsComponent } from './details/trainingslagerform-details.component';
import { TrainingslagerformListComponent } from './list/trainingslagerform-list.component';
import { TrainingslagerformRoute } from './trainingslagerform.routing';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [
    TrainingslagerformComponent,
    TrainingslagerformDetailsComponent,
    TrainingslagerformListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TrainingslagerformRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgxfUploaderModule,
    NgSelectModule

  ]
})
export class TrainingslagerformModule { }
