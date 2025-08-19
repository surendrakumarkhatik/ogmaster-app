import { Route } from "@angular/router";
import { BalljungenComponent } from "./balljungen.component";
import { BalljungenListComponent } from "./list/balljungen-list.component";
import { BalljungenDetailsComponent } from "./details/balljungen-details.component";

export const BalljungenRoute: Route[] = [
  {
    path: '',
    component: BalljungenComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: BalljungenListComponent
      },
      {
        path: 'create',
        component: BalljungenDetailsComponent
      },
      {
        path: 'edit/:id',
        component: BalljungenDetailsComponent

      },
    ]
  }
];
