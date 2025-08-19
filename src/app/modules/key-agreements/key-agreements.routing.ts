import { Route } from "@angular/router";
import { KeyAgreementsComponent } from "./key-agreements.component";
import { KeyAgreementsListComponent } from "./list/key-agreements-list.component";
import { KeyAgreementsDetailsComponent } from "./details/key-agreements-details.component";

export const KeyAgreementRoute: Route[] = [
  {
    path: '',
    component: KeyAgreementsComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: KeyAgreementsListComponent
      },
      {
        path: 'create',
        component: KeyAgreementsDetailsComponent
      },
      {
        path: 'edit/:id',
        component: KeyAgreementsDetailsComponent

      },
    ]
  }
];
