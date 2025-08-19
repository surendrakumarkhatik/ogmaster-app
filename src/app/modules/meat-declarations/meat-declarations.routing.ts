import { Route } from "@angular/router";
import { MeatDeclarationsDetailsComponent } from "./details/meat-declarations-details.component";
import { MeatDeclarationsListComponent } from "./list/meat-declarations-list.component";
import { MeatDeclarationsComponent } from "./meat-declarations.component";

export const MeatDeclarationsRoute: Route[] = [
  {
    path: '',
    component: MeatDeclarationsComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: MeatDeclarationsListComponent
      },
      {
        path: 'create',
        component: MeatDeclarationsDetailsComponent
      },
      {
        path: 'edit/:id',
        component: MeatDeclarationsDetailsComponent
      },
    ]
  }
];
