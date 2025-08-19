import { Route } from "@angular/router";
import { TrainingoverviewComponent,  } from "./trainingoverview.component";
import { TrainingoverviewListComponent,  } from "./list/trainingoverview-list.component";
import { TrainingoverviewDetailsComponent,  } from "./details/trainingoverview-details.component";

export const TrainingoverviewRoute: Route[] = [
  {
    path: '',
    component: TrainingoverviewComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: TrainingoverviewListComponent
      },
      {
        path: ':event/:token/:team',
        pathMatch: 'full',
        component: TrainingoverviewListComponent
      },
      {
        path: 'form',
        component: TrainingoverviewDetailsComponent
      }
    ]
  }
];
