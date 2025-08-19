import { Route } from "@angular/router";
import { OrdersDetailsComponent } from "./details/orders-details.component";
import { OrdersListComponent } from "./list/orders-list.component";
import { OrdersComponent } from "./orders.component";

export const OrdersRoute: Route[] = [
  {
    path: '',
    component: OrdersComponent,
   children: [
        {
          path: '',
          pathMatch: 'full',
          component: OrdersListComponent
        },
        {
          path: 'create',
          component: OrdersDetailsComponent
        },
        {
          path: 'edit/:id',
          component: OrdersDetailsComponent
        },
      ]
  }
];
