import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { AuthGuard } from './core/auth/guards/auth.guard';
import { NoAuthGuard } from './core/auth/guards/noAuth.gurd';

const appRoutes: Routes = [

  // Redirect empty path to '/dashboards/project'
  { path: '', pathMatch : 'full', redirectTo: 'login'},
  // Redirect signed in user to the '/dashboards/project'
    //
    // After the user signs in, the sign in page will redirect the user to the 'signed-in-redirect'
    // path. Below is another redirection for that path to redirect the user to the desired
    // location. This is a small convenience to keep all main routes together here on this file.
  {path: 'signed-in-redirect', pathMatch : 'full', redirectTo: 'dashboard'},

  // Auth routes for guests  
  {
    path: '', 
    canActivate: [NoAuthGuard],   
    children: [      
      {
        path: 'login', loadChildren: () => import('./modules/login-page/login-page.module').then(m => m.LoginPageModule)
      },
 
    ]
  },

  // Admin routes
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','restaurant','finanzen']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/dashboard/dashboard.module').then(m => m.DashboardModule)}
    ]
  },  
  {
    path: 'warteliste',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/warteliste/warteliste.module').then(m => m.WartelisteModule)}
    ]
  }, 
  {
    path: 'benutzer',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/benutzer/benutzer.module').then(m => m.BenutzerModule)}
    ]
  }, 
  {
    path: 'anmeldung',
    // canActivate: [AuthGuard],
    
    
    children: [
      { path: '', loadChildren: () => import('./modules/form/form.module').then(m => m.FormModule)}
    ]
  }, 
  {
    path: 'kaderbildung',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/kaderbildung/kaderbildung.module').then(m => m.KaderbildungModule)}
    ]
  }, 
  {
    path: 'teams',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/teams/teams.module').then(m => m.TeamsModule)}
    ]
  }, 
  // {
  //   path: 'products',
  //   canActivate: [AuthGuard],
  //   component: LayoutComponent,
  //   data: {
  //     role: ['admin','manager']
  //   },
  //   children: [
  //     { path: '', loadChildren: () => import('./modules/products/products.module').then(m => m.ProductsModule)}
  //   ]
  // }, 
  // {
  //   path: 'orders',
  //   canActivate: [AuthGuard],
  //   component: LayoutComponent,
  //   data: {
  //     role: ['admin','manager']
  //   },
  //   children: [
  //     { path: '', loadChildren: () => import('./modules/orders/orders.module').then(m => m.OrdersModule)}
  //   ]
  // }, 
  // {
  //   path: 'junioren',
  //   // canActivate: [AuthGuard],
  //   component: LayoutComponent,
  //   data: {
  //     role: ['admin']
  //   },
  //   children: [
  //     { path: '', loadChildren: () => import('./modules/junioren/junioren.module').then(m => m.JuniorenModule)}
  //   ]
  // },
  {
    path: 'contractmanagement',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','finanzen']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/contract-management/contract-management.module').then(m => m.ContractManagementModule)}
    ]
  }, 
  {
    path: 'vertragsmanagement',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','finanzen']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/base-data/base-data.module').then(m => m.BaseDataModule)}
    ]
  }, 
  {
    path: 'events',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/events/invitations.module').then(m => m.Archiv2023Module)}
    ]
  }, 
  
 
  // Public Page Without Layout Component
  {
    path: 'probetraining',  
    children: [
      { path: '', loadChildren: () => import('./modules/probetraining/probetraining.module').then(m => m.ProbetrainingModule)}
    ]
  }, 
  {
    path: 'invites',  
    children: [
      { path: '', loadChildren: () => import('./modules/trainingslagerform/trainingslagerform.module').then(m => m.TrainingslagerformModule)}
    ]
  }, 
  {
    path: 'trainingoverview',
    // canActivate: [AuthGuard],
    // component: LayoutComponent,
    // data: {
    //   role: ['admin']
    // },
    children: [
      { path: '', loadChildren: () => import('./modules/trainingoverview/trainingoverview.module').then(m => m.TrainingoverviewModule)}
    ]
  },


  {
    path: 'impressum',  
    children: [
      { path: '', loadChildren: () => import('./modules/impressum/impressum.module').then(m => m.ImpressumModule)}
    ]
  }, 
  {
    path: 'kaderliste',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/kaderliste/kaderliste.module').then(m => m.KaderlisteModule)}
    ]
  }, 
  {
    path: 'trainingsplan',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/trainingsplan/trainingsplan.module').then(m => m.TrainingsplanModule)}
    ]
  }, 
  {
    path: 'kalender',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','finanzen']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/calender/calender.module').then(m => m.CalenderModule)}
    ]
  }, 
  {
    path: 'mitglieder',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/mitglieder/mitglieder.module').then(m => m.MitgliederModule)}
    ]
  }, 
  {
    path: 'tagesmenu_konsole',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','restaurant']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/tages-menu-console/tages-menu-console.module').then(m => m.TagesMenuConsoleModule)}
    ]
  }, 
  {
    path: 'fleischdeklaration',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','restaurant']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/meat-declarations/meat-declarations.module').then(m => m.MeatDeclarationsModule)}
    ]
  }, 
  {
    path: 'spielplan_konsole',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/game-shedule-console/game-shedule-console.module').then(m => m.GameSheduleConsoleModule)}
    ]
  }, 
  {
    path: 'snacks_konsole',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','restaurant']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/snacks/snacks.module').then(m => m.SnacksModule)}
    ]
  }, 
  {
    path: 'logistik',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','logistic']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/logistics/logistics.module').then(m => m.LogisticsModule)}
    ]
  }, 
  {
    path: 'key-agreements',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager','finanzen']
    },
    children: [
      { path: '', loadChildren: () => import('./modules/key-agreements/key-agreements.module').then(m => m.KeyAgreementsModule)}
    ]
  }, 
  {
    path: 'spielplan',
  
    children: [
      { path: '', loadChildren: () => import('./modules/game-shedule/game-shedule.module').then(m => m.GameSheduleModule)}
    ]
  }, 
  {
    path: 'datenschtuz',  
    children: [
      { path: '', loadChildren: () => import('./modules/datenschtuz/datenschtuz.module').then(m => m.DatenschtuzModule)}
    ]
  },
  {
    path: 'page',  
    children: [
      { path: '', loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule)}
    ]
  },
  {
    path: 'garderoben_platzeinteilung',  
    children: [
      { path: '', loadChildren: () => import('./modules/wardrobe-and-space-layout/wardrobe-and-space-layout.module').then(m => m.WardrobeAndSpaceLayoutModule)}
    ]
  },
  {
    path: 'tagesmenu',  
    children: [
      { path: '', loadChildren: () => import('./modules/tages-menu/tages-menu.module').then(m => m.TagesMenuModule)}
    ]
  },
  {
    path: 'sponsoren',  
    children: [
      { path: '', loadChildren: () => import('./modules/sponsoren/sponsoren.module').then(m => m.SponsorenModule)}
    ]
  },
  {
    path: 'wetterprognose',  
    children: [
      { path: '', loadChildren: () => import('./modules/wetterprognose/wetterprognose.module').then(m => m.WetterprognoseModule)}
    ]
  },
  {
    path: 'companionform',
    // canActivate: [AuthGuard],
    // component: LayoutComponent,
    // data: {
    //   role: ['admin']
    // },
    children: [
      { path: '', loadChildren: () => import('./modules/playerform/playerform.module').then(m => m.PlayerformModule)}
    ]
  },
  {
    path: 'tl2024ihmsguhxft',
    // canActivate: [AuthGuard],
    // component: LayoutComponent,
    // data: {
    //   role: ['admin']
    // },
    children: [
      { path: '', loadChildren: () => import('./modules/teamoverviewform/teamoverviewform.module').then(m => m.TeamoverviewformModule)}
    ]
  },
  {
    path: 'partner',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager',]
    },
    children: [
      { path: '', loadChildren: () => import('./modules/sponsers/sponsers.module').then(m => m.SponsersModule)}
    ]
  }, 
  {
    path: 'trainingsabwesenheiten',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager',]
    },
    children: [
      { path: '', loadChildren: () => import('./modules/trainingsabwesenheiten/trainingsabwesenheiten.module').then(m => m.TrainingsabwesenheitenModule)}
    ]
  }, 
  {
    path: 'balljungen',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    data: {
      role: ['admin','manager',]
    },
    children: [
      { path: '', loadChildren: () => import('./modules/balljungen/balljungen.module').then(m => m.BalljungenModule)}
    ]
  }, 

  {path: '404-not-found', pathMatch: 'full',loadChildren: () => import('./modules/errors/errors.module').then(m => m.ErrorModule)},
  {path: '**', redirectTo: '404-not-found'}

];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
