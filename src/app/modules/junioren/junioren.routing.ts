import { Route } from "@angular/router";
import { JuniorenComponent,  } from "./junioren.component";
import { JuniorenListComponent,  } from "./list/junioren-list.component";
import { JuniorenDetailsComponent,  } from "./details/junioren-details.component";

export const JuniorenRoute: Route[] = [
  {
    path: '',
    component: JuniorenComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: JuniorenListComponent
      },
      {
        path: 'form',
        component: JuniorenDetailsComponent
      }
    ]
  }
];
