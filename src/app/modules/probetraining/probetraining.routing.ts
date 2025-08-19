import { Route } from "@angular/router";
import { ProbetrainingComponent } from "./probetraining.component";
import { ProbetrainingListComponent } from "./list/probetraining-list.component";
import { ProbetrainingDetailsComponent } from "./details/probetraining-details.component";

export const ProbetrainingRoute: Route[] = [
  {
    path: '',
    component: ProbetrainingComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: ProbetrainingListComponent
      },
      {
        path: 'form',
        component: ProbetrainingDetailsComponent
      }
    ]
  }
];
