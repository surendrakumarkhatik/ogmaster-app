import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DatenschtuzComponent } from './datenschtuz.component';
import { DatenschtuzRouting } from './datenschtuz.routing';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [DatenschtuzComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(DatenschtuzRouting)
    
    ]
})
export class DatenschtuzModule { }
