import { Route } from "@angular/router";
import { Archiv2023Component } from "./invitations.component";
import { Archiv2023ListComponent } from "./archiv2023/list/invitations-list.component";
import { Archiv2023DetailsComponent } from "./archiv2023/details/invitations-details.component";
import { TrainingslagerList } from "./trainingslager/list/trainingslager-list.component";
import { TrainingslagerDetails } from "./trainingslager/details/trainingslager-details.component";

export const Archiv2023Route: Route[] = [
  {
    path: 'invitations',
    component: Archiv2023Component,
    children: [
      {
        path: ':event',
        pathMatch: 'full',
        component: Archiv2023ListComponent
      },
      {
        path: ':event/create',
        component: Archiv2023DetailsComponent
      },
      {
        path: ':event/edit/:id',
        component: Archiv2023DetailsComponent
      }
    ]
  },
  {
    path: 'masterdata',
    component: Archiv2023Component,
    children: [
      {
        path:'trainingslager',
        pathMatch: 'full',
        component:TrainingslagerList
      },
      {
        path: 'trainingslager/create',
        component: TrainingslagerDetails,
        data: {
          title: 'Create trainingslager masterdata'
        }
      },
      {
        path: 'trainingslager/edit/:id',
        component: TrainingslagerDetails,
        data: {
          title: 'Edit trainingslager masterdata'
        }
      },
    ],
  },
  {
    path:'tl',
    component:Archiv2023Component,
    children:[
      {
        path: ':yearTl/players',
        pathMatch: 'full',
        component: Archiv2023ListComponent
      },
      {
        path: ':yearTl/players/edit/:id',
        pathMatch: 'full',
        component: Archiv2023DetailsComponent
      },
    ]
  }
];
