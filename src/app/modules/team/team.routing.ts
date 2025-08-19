import { Route } from "@angular/router";

import { TeamComponent } from "./team.component";
import { TeamsDetailsComponent } from "../teams/details/teams-details.component";

export const TeamRoute: Route[] = [
  {
    path: '',
    component: TeamComponent,
    },
    {
      path: 'form',
      component: TeamsDetailsComponent
    }
];
