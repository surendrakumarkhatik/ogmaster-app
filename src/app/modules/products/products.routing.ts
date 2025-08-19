import { Route } from "@angular/router";
import { ProductsComponent } from "./products.component";
import { ProductsListComponent } from "./list/products-list.component";
import { ProductsDetailsComponent } from "./details/products-details.component";

export const ProductsRoute: Route[] = [
  {
    path: '',
    component: ProductsComponent,
   children: [
        {
          path: '',
          pathMatch: 'full',
          component: ProductsListComponent
        },
        {
          path: 'create',
          component: ProductsDetailsComponent
        },
        {
          path: 'edit/:id',
          component: ProductsDetailsComponent
        },
      ]
  }
];
