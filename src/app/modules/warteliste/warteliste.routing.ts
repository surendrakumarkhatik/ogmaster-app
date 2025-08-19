import { Route } from "@angular/router";

import { WartelisteComponent } from "./warteliste-list/warteliste.component";
import { WartelisteDetailsComponent } from "./warteliste-details/warteliste-details.component";

export const WartelisteRoute: Route[] = [
  {
    path: '',
    component: WartelisteComponent,
  },
  {
    path: 'create',
    component: WartelisteDetailsComponent,
  },
  {
    path: 'edit/:id',
    component: WartelisteDetailsComponent,
  },
];
