import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';

import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { PlayerformDetailsComponent,  } from './details/playerform-details.component';
import { PlayerformListComponent, } from './list/playerform-list.component';
import { PlayerformRoute,  } from './playerform.routing';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { NgSelectModule } from '@ng-select/ng-select';
import { PlayerformComponent } from './playerform.component';

@NgModule({
  declarations: [
    PlayerformComponent,
    PlayerformDetailsComponent,
    PlayerformListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(PlayerformRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgxfUploaderModule,
    NgSelectModule

  ]
})
export class PlayerformModule { }
