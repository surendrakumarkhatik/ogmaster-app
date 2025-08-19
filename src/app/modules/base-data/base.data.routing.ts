import { Route } from "@angular/router";
import { BaseDataComponent } from "./base-data.component";
import { BaseDataListComponent } from "./list/base-data-list.component";
import { BaseDataDetailsComponent } from "./details/base-data-details.component";

export const BaseDataRoute: Route[] = [


  {
    path: 'stammdaten',
    pathMatch: 'full',
    component: BaseDataListComponent
  },
  {
    path: 'stammdaten/create',
    component: BaseDataDetailsComponent
  },
  {
    path: 'stammdaten/edit/:id',
    component: BaseDataDetailsComponent
  },

];
