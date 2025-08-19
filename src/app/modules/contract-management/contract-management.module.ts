import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JuniorTrainerListComponent } from './junior-trainer-list/junior-trainer-list.component';
import { JuniorTrainerDetailsComponent } from './junior-trainer-details/junior-trainer-details.component';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';
import {TrainersRoutes} from'./contract-management-routing.module';



@NgModule({
  declarations: [
    JuniorTrainerListComponent,
    JuniorTrainerDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TrainersRoutes),
    LayoutModule,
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
export class ContractManagementModule { }
