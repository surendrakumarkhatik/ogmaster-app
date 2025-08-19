import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { LayoutModule } from 'src/app/core/layout/layout.module';
import { TeamComponent } from './team.component';
import { TeamRoute } from './team.routing';

@NgModule({
  declarations: [
    TeamComponent,

  ],
  imports: [
    CommonModule,
    RouterModule.forChild(TeamRoute),
    LayoutModule,

  ]
})
export class TeamModule { }
