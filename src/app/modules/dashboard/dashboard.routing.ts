import { Route } from "@angular/router";
import { DashboardComponent } from "./dashboard.component";
import { AuthGuard } from "src/app/core/auth/guards/auth.guard";

export const DashboardRoute: Route[] = [
  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    data: {
      role: ['admin','manager','restaurant','finanzen']
    },
    }
];
