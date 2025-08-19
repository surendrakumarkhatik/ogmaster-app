import { Route } from "@angular/router";
import { SponsersComponent } from "./sponsers.component";
import { SponsersListComponent } from "./list/sponsers-list.component";
import { SponsersDetailsComponent } from "./details/sponsers-details.component";

export const SponsersRoute: Route[] = [
  {
    path: '',
    component: SponsersComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: SponsersListComponent
      },
      {
        path: 'create',
        component: SponsersDetailsComponent
      },
      {
        path: 'edit/:id',
        component: SponsersDetailsComponent
      },
    ]
  }
];
