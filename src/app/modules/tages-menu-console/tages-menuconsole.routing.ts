import { Route } from "@angular/router";
import { TagesMenuConsoleComponent } from "./tages-menu-console.component";
import { TagesMenuConsoleListComponent } from "./list/tages-menu-console-list.component";
import { TagesMenuConsoleDetailsComponent } from "./details/tages-menu-console-details.component";
export const  TagesMenuConsoleRoute: Route[] = [
    {
        path: '',
        component: TagesMenuConsoleComponent,
        children:[
            {
                path: '',
                pathMatch: 'full',
                component: TagesMenuConsoleListComponent
              },
              {
                path: 'create',
                component: TagesMenuConsoleDetailsComponent
              },
        ]
    }
]