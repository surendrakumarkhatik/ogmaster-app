import { Route } from "@angular/router";


import {  TeamoverviewformListComponent, } from "./list/teamoverviewform-list.component";
import {  TeamoverviewformDetailsComponent,  } from "./details/teamoverviewform-details.component";
import {  TeamoverviewformComponent } from "./teamoverviewform.component";

export const TeamoverviewformRoute: Route[] = [
  {
    path: '',
    component: TeamoverviewformComponent,
    children: [
   
        {
          path: '',
          pathMatch: 'full',
          component: TeamoverviewformListComponent
        },
        {
          path: 'form',
          component: TeamoverviewformDetailsComponent
        },
    
  
      // {
      //   path: 'form',
      //   component: TrainingslagerformDetailsComponent
      // },
      // {
      //   path: 'events/trainingslager2024/:team/:token',
      //   component: TrainingslagerformListComponent,
      //   data: {
      //     title: 'Trainingslager 2024'
      //   }
      // },
    ]
  }
];
