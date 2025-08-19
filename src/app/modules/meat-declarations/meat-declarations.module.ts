import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MeatDeclarationsComponent } from './meat-declarations.component';
import { MeatDeclarationsListComponent } from './list/meat-declarations-list.component';
import { MeatDeclarationsDetailsComponent } from './details/meat-declarations-details.component';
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
import { MeatDeclarationsRoute } from './meat-declarations.routing';



@NgModule({
  declarations: [
    MeatDeclarationsComponent,
    MeatDeclarationsListComponent,
    MeatDeclarationsDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(MeatDeclarationsRoute),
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
export class MeatDeclarationsModule { }
