import { Route } from "@angular/router";
import { TeamsOverviewComponent } from "./teams-overview/teams-overview.component";
import { LogisticComponent } from "./logistic.component";
import { TeamsEditComponent } from "./teams-edit/teams-edit.component";

export const LogisticsRoute: Route[] = [
  {
    path: '',
    component: LogisticComponent,
    children: [
      {
        path: 'inventarliste_mannschaften/overview',
        component: TeamsOverviewComponent,
      },
      {
        path: 'inventarliste_mannschaften/edit/:id',
        component: TeamsEditComponent,
      },
    ]
  }
];
