import { Route } from "@angular/router";
import { KaderbildungDetailsComponent } from "./details/kaderbildung-details.component";
import { KaderbildungComponent } from "./kaderbildung.component";
import { KaderbildungListComponent } from "./list/kaderbildung-list.component";

export const KaderRoute: Route[] = [
  {
    path: '',
    component: KaderbildungComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: KaderbildungListComponent
      },
      {
        path: 'create',
        component: KaderbildungDetailsComponent
      },
      {
        path: 'edit/:id',
        component: KaderbildungDetailsComponent
      },
    ]
  }
];
