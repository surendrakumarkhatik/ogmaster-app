import { Routes } from '@angular/router';
import { JuniorTrainerListComponent } from './junior-trainer-list/junior-trainer-list.component';
import { JuniorTrainerDetailsComponent } from './junior-trainer-details/junior-trainer-details.component';


export const TrainersRoutes: Routes = [
   
    {
      path: 'juniorentrainer',
      component: JuniorTrainerListComponent,
      data: {
        title: 'Contract Management Juniorentrainer'
      }
    },
    {
      path: 'juniorentrainer/create',
      component: JuniorTrainerDetailsComponent,
      data: {
        title: 'Create Contract Juniorentrainer'
      }
    },
    {
      path: 'juniorentrainer/edit/:id',
      component: JuniorTrainerDetailsComponent,
      data: {
        title: 'Edit Contract Juniorentrainer'
      }
    }
];


