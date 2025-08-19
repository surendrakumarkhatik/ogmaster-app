import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainingsabwesenheitenComponent } from '../trainingsabwesenheiten/trainingsabwesenheiten.component';
import { TrainingsabwesenheitenRoute } from './trainingsabwesenheiten.routing';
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



@NgModule({
  declarations: [
    TrainingsabwesenheitenComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TrainingsabwesenheitenRoute),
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
export class TrainingsabwesenheitenModule { }
