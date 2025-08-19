import { Route } from "@angular/router";


import { PlayerformListComponent, } from "./list/playerform-list.component";
import { PlayerformDetailsComponent,  } from "./details/playerform-details.component";
import { PlayerformComponent } from "./playerform.component";

export const PlayerformRoute: Route[] = [
  {
    path: 'tl2024jutfdsasp',
    component: PlayerformComponent,
    children: [
   
        {
          path: '',
          pathMatch: 'full',
          component: PlayerformListComponent
        },
        {
          path: 'form',
          component: PlayerformDetailsComponent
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
