import { Route } from "@angular/router";
import { SnacksComponent } from "./snacks.component";
import { SnacksListComponent } from "./snacks-list/snacks-list.component";
import { SnacksDetailsComponent } from "./snacks-details/snacks-details.component";
export const  SnacksRoute: Route[] = [
    {
        path: '',
        component: SnacksComponent,
        children: [
            {
              path: '',
              pathMatch: 'full',
              component: SnacksListComponent
            },
            {
              path: 'create',
              component: SnacksDetailsComponent
            },
           
          ]
       
    }
]