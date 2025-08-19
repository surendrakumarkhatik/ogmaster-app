import { Routes } from '@angular/router';
import { PauschalspesenContractComponent } from './content-pages/contracts/pauschalspesen-contract/pauschalspesen-contract.component';
import { JSCoachContractComponent } from './content-pages/contracts/j-s-coach-contract/j-s-coach-contract.component';
import { KaderInvitesComponent } from './kader-invites/kader-invites.component';
import { RueckmeldungenComponent } from './rueckmeldungen/rueckmeldungen.component';
import { InventerlisteMannschaftenComponent } from './logistics/inventerliste-mannschaften/inventerliste-mannschaften.component';
import { TrainingsabwesenheitenPageComponent } from './teams/trainingsabwesenheiten/trainingsabwesenheiten.component';
import { KeyAgreementPageComponent } from './key-agreement/key-agreement-page/key-agreement-page.component';
import { ResVeoComponent } from './res-veo/res-veo/res-veo.component';
import { LayoutComponent } from '../core/layout/layout.component';
import { Traininslager2025Component } from './traininslager2025/traininslager2025.component';
import { Traininslager2025Overview2Component } from './traininslager2025-overview2/traininslager2025-overview2.component';


export const PagesRoutes: Routes = [
    {
        path: '',
        children: [
            {

                path: 'contract/pauschalspesen/:token',
                component: PauschalspesenContractComponent,
                data: {
                    title: 'Pauschalspesen Contract'
                }
            },
            {

                path: 'contract/lohn/:token',
                component: PauschalspesenContractComponent,
                data: {
                    title: 'Lohn Contract'
                }
            },

            {
                path: 'contract/j&s-coach/:token',
                component: JSCoachContractComponent,
                data: {
                    title: 'J&SCoach Contract'
                }
            },
            {

                path: 'kader/invites/:token',
                component: KaderInvitesComponent,
                data: {
                    title: 'Pauschalspesen Contract'
                }
            },
            {

                path: 'hidki765kli1',
                component: RueckmeldungenComponent,
                data: {
                    title: 'Pauschalspesen Contract'
                }
            },
            {

                path: 'logistik/inventarliste_mannschaften',
                component: InventerlisteMannschaftenComponent,
                data: {
                    title: 'Logistic form'
                }
            },
            {

                path: 'logistik/inventarliste_mannschaften/:token',
                component: InventerlisteMannschaftenComponent,
                data: {
                    title: 'Logistic form'
                }
            },
            {

                path: 'team/:absenceToken',
                component: TrainingsabwesenheitenPageComponent,
                data: {
                    title: 'Logistic form'
                }
            },
            {

                path: 'key-agreement/:token',
                component: KeyAgreementPageComponent,
                data: {
                    title: 'Schlüsselvereinbarungen'
                }
            },
            {

                path: 'trainingslager2025/overview',
                component: Traininslager2025Component,
                data: {
                    title: 'Trainingslager2025 Overview'
                }
            },
            {

                path: 'trainingslager2025/overview2',
                component: Traininslager2025Overview2Component,
                data: {
                    title: 'Trainingslager2025 Overview2'
                }
            },
            {

                path: 'asdfwerbye23a',
                // path: 'res_veo',
                component: LayoutComponent,
                children:[{
                    path:'',
                    component:ResVeoComponent,
                }],
                data: {
                    title: 'Res. Veo'
                }
            },
        ]
    }
]