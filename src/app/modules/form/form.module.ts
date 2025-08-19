import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { LayoutModule } from 'src/app/core/layout/layout.module';
import { FormComponent } from './form.component';
import { FormRoute } from './form.routing';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    FormComponent,

  ],
  imports: [
    CommonModule,
    RouterModule.forChild(FormRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,

  ]
})
export class FormModule { }
