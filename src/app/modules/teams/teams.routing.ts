import { Route } from "@angular/router";
import {  TeamsListComponent } from "./list/teams-list.component";
import {  TeamsDetailsComponent } from "./details/teams-details.component";
import { TeamsComponent } from "./teams.component";

export const TeamsRoute: Route[] = [
  {
    path: '',
    component: TeamsComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: TeamsListComponent
      },
      {
        path: 'form',
        component: TeamsDetailsComponent
      },
      {
        path: 'edit/:id',
        component: TeamsDetailsComponent
      }
    ]
  }
];
