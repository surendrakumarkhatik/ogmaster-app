import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PauschalspesenContractComponent } from './content-pages/contracts/pauschalspesen-contract/pauschalspesen-contract.component';
import { LayoutModule } from '@angular/cdk/layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxfUploaderModule } from 'ngxf-uploader';
import { FullCalendarModule } from '@fullcalendar/angular';
import { PagesRoutes } from './pages.routes';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { JSCoachContractComponent } from './content-pages/contracts/j-s-coach-contract/j-s-coach-contract.component';
import { KaderInvitesComponent } from './kader-invites/kader-invites.component';
import { RueckmeldungenComponent } from './rueckmeldungen/rueckmeldungen.component';
import { InventerlisteMannschaftenComponent } from './logistics/inventerliste-mannschaften/inventerliste-mannschaften.component';
import { TrainingsabwesenheitenPageComponent } from './teams/trainingsabwesenheiten/trainingsabwesenheiten.component';
import { KeyAgreementPageComponent } from './key-agreement/key-agreement-page/key-agreement-page.component';
import { ResVeoComponent, ResVeoEventDialog } from './res-veo/res-veo/res-veo.component';
import { MatDialogModule } from '@angular/material/dialog';
import { Traininslager2025Component } from './traininslager2025/traininslager2025.component';
import { Traininslager2025Overview2Component } from './traininslager2025-overview2/traininslager2025-overview2.component';



@NgModule({
  declarations: [
    PauschalspesenContractComponent,
    JSCoachContractComponent,
    KaderInvitesComponent,
    RueckmeldungenComponent,
    InventerlisteMannschaftenComponent,
    TrainingsabwesenheitenPageComponent,
    KeyAgreementPageComponent,
    ResVeoComponent,
    ResVeoEventDialog,
    Traininslager2025Component,
    Traininslager2025Overview2Component,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(PagesRoutes),
    FullCalendarModule,
    LayoutModule,
    FormsModule,
    GooglePlaceModule,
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
export class PagesModule { }
