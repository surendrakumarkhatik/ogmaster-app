import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogisticComponent } from './logistic.component';
import { TeamsOverviewComponent } from './teams-overview/teams-overview.component';
import { LogisticsRoute } from './logistics.routing';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { TeamsEditComponent } from './teams-edit/teams-edit.component';



@NgModule({
  declarations: [
    LogisticComponent,
    TeamsOverviewComponent,
    TeamsEditComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(LogisticsRoute),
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
export class LogisticsModule { }
