import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import { JuniorenComponent,  } from './junioren.component';
import { JuniorenRoute,  } from './junioren.routing';
import { JuniorenDetailsComponent,  } from './details/junioren-details.component';
import { JuniorenListComponent,  } from './list/junioren-list.component';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    JuniorenComponent,
    JuniorenDetailsComponent,
    JuniorenListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(JuniorenRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule

  ]
})
export class JuniorenModule { }
