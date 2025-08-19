import { Route } from "@angular/router";
import {  MitgliederListComponent,  } from "./list/mitglieder-list.component";
import {  MitgliederDetailsComponent,  } from "./details/mitglieder-details.component";
import { MitgliederComponent,  } from "./mitglieder.component";

export const MitgliederRoute: Route[] = [
  {
    path: '',
    component: MitgliederComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: MitgliederListComponent
      },
      {
        path: 'create',
        component: MitgliederDetailsComponent
      },
      {
        path: 'edit/:id',
        component: MitgliederDetailsComponent
      },
    ]
  }
];
