import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import { ProbetrainingComponent } from './probetraining.component';
import { ProbetrainingRoute } from './probetraining.routing';
import { ProbetrainingDetailsComponent } from './details/probetraining-details.component';
import { ProbetrainingListComponent } from './list/probetraining-list.component';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    ProbetrainingComponent,
    ProbetrainingDetailsComponent,
    ProbetrainingListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(ProbetrainingRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule

  ]
})
export class ProbetrainingModule { }
