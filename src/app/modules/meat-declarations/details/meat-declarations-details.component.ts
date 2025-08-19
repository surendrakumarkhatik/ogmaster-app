import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { MeatDeclarationsService } from '../meat-declarations.service';

@Component({
  selector: 'app-meat-declarations-details',
  templateUrl: './meat-declarations-details.component.html',
  styleUrls: ['./meat-declarations-details.component.scss'],
  providers:[MeatDeclarationsService]
})
export class MeatDeclarationsDetailsComponent implements OnInit {

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _router: Router,
    private sUtils: UtilsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _meatDeclarationsService: MeatDeclarationsService,

  ) { }
  meatDeclarationForm:FormGroup;

  ngOnInit(): void {
    this.meatDeclarationForm = this._formBuilder.group({
      typeOfMeat                        : [""],
      country                           : [""],
    
   
    });
  }

  onReactiveFormSubmit(isDeleteAction) {
    if(this.meatDeclarationForm.invalid){
      Object.keys(this.meatDeclarationForm.controls)
      .forEach( control => {
          if (this.meatDeclarationForm.controls[control].invalid) {
            console.log('control invalid in tagesmenu ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.meatDeclarationForm.value
    let fn=this._meatDeclarationsService.createMeatDeclarations(finalobj)

    fn.subscribe(
      response => {
        this._router.navigate(['/fleischdeklaration']);
        this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
      }
    );
  }

}
