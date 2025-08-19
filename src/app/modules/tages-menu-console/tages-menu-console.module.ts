import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagesMenuConsoleComponent } from './tages-menu-console.component';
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
import { TagesMenuConsoleRoute } from './tages-menuconsole.routing';
import { TagesMenuConsoleDetailsComponent } from './details/tages-menu-console-details.component';
import { TagesMenuConsoleListComponent } from './list/tages-menu-console-list.component';



@NgModule({
  declarations: [
    TagesMenuConsoleComponent,
    TagesMenuConsoleListComponent,
    TagesMenuConsoleDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TagesMenuConsoleRoute),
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
export class TagesMenuConsoleModule { }
