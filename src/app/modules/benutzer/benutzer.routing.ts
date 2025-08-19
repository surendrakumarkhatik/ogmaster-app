import { Route } from "@angular/router";
import { BenutzerComponent } from "./benutzer.component";
import { BenutzerDetailsComponent } from "./details/benutzer-details.component";
import { BenutzerListComponent } from "./list/benutzer-list.component";

export const BenutzerRoute: Route[] = [
  {
    path: '',
    component: BenutzerComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: BenutzerListComponent
      },
      {
        path: 'create',
        component: BenutzerDetailsComponent
      },
      {
        path: 'edit/:id',
        component: BenutzerDetailsComponent
      },
    ]
  }
];
