import { Route } from "@angular/router";
import { CalenderComponent } from "./calender.component";

export const CalenderRoute: Route[] = [


  {
    path: '',
    pathMatch: 'full',
    component: CalenderComponent
  },


];
