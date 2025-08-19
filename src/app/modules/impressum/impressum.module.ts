import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ImpressumComponent } from './impressum.component';
import { ImpressumRouting } from './impressum.routing';

@NgModule({
  declarations: [ImpressumComponent],
  
  imports: [
    CommonModule,
    RouterModule.forChild(ImpressumRouting)
    
    ]
    
})
export class ImpressumModule { }
