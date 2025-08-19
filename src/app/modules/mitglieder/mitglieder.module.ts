import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutModule } from 'src/app/core/layout/layout.module';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDateRangePicker, MatDatepicker, MatDatepickerModule, matDatepickerAnimations } from '@angular/material/datepicker';
import { MitgliederComponent,  } from './mitglieder.component';
import { MitgliederDetailsComponent,  } from './details/mitglieder-details.component';
import { MitgliederListComponent,  } from './list/mitglieder-list.component';
import { MitgliederRoute,  } from './mitglieder.routing';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';

@NgModule({
  declarations: [
    MitgliederComponent,
    MitgliederDetailsComponent,
    MitgliederListComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  imports: [
    CommonModule,
    RouterModule.forChild(MitgliederRoute),
    LayoutModule,
    GooglePlaceModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    NgSelectModule,
    NgxPaginationModule,
    NgxfUploaderModule,
    MatTableModule,
    MatPaginatorModule,

  ]
})
export class MitgliederModule { }
