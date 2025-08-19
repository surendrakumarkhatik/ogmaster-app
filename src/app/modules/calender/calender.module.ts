import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalenderComponent, CalenderEventDialog } from './calender.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalenderRoute } from './calender.routing';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { MatDialogModule } from '@angular/material/dialog';


@NgModule({
  declarations: [
    CalenderComponent,
    CalenderEventDialog
  ],
  imports: [
    CommonModule,
    FullCalendarModule,
    RouterModule.forChild(CalenderRoute),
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
    MatDialogModule,
    


  ]
})
export class CalenderModule { }
