import { Route } from "@angular/router";

import { TrainingslagerformComponent } from "./trainingslagerform.component";
import { TrainingslagerformListComponent } from "./list/trainingslagerform-list.component";
import { TrainingslagerformDetailsComponent } from "./details/trainingslagerform-details.component";

export const TrainingslagerformRoute: Route[] = [
  {
    path: '',
    component: TrainingslagerformComponent,
    children: [
   
      //   {
      //     path: '',
      //     pathMatch: 'full',
      //     component: TrainingslagerformListComponent
      //   },
      //   {
      //     path: 'form',
      //     component: TrainingslagerformDetailsComponent
      //   },
    
  
      // {
      //   path: 'form',
      //   component: TrainingslagerformDetailsComponent
      // },
      {
        path: 'events/trainingslager2024/:team/:token',
        component: TrainingslagerformListComponent,
        data: {
          title: 'Trainingslager 2024'
        }
      },
      {
        path: 'events/trainingslager2025/:team/:token',
        component: TrainingslagerformListComponent,
        data: {
          title: 'Trainingslager 2025'
        }
      },
    ]
  }
];
