import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { TagesMenuConsoleService } from '../tages-menu-console.service';

@Component({
  selector: 'app-tages-menu-console-details',
  templateUrl: './tages-menu-console-details.component.html',
  styleUrls: ['./tages-menu-console-details.component.scss'],
  providers:[TagesMenuConsoleService]
})
export class TagesMenuConsoleDetailsComponent implements OnInit {

  constructor(
    private _arouter: ActivatedRoute,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _router: Router,
    private sUtils: UtilsService,
    private _tagesMenuConsoleService: TagesMenuConsoleService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }
  tagesMenuForm:FormGroup;
  ngOnInit(): void {

    this.tagesMenuForm = this._formBuilder.group({
      price                              : [""],
      itemName                           : [""],
      additionalInfo                     : [""],
    
   
    });
  }


  onReactiveFormSubmit(isDeleteAction) {
    if(this.tagesMenuForm.invalid){
      Object.keys(this.tagesMenuForm.controls)
      .forEach( control => {
          if (this.tagesMenuForm.controls[control].invalid) {
            console.log('control invalid in tagesmenu ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.tagesMenuForm.value
    let fn=this._tagesMenuConsoleService.createTagesMenu(finalobj)

    fn.subscribe(
      response => {
        this._router.navigate(['/tagesmenu_konsole']);
        this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
      }
    );
  }

  checkAdditionalInfo(value){
    if (this.tagesMenuForm.value.additionalInfo==value) {
      return true;
    } else{
      return false;
    }
  }

  changeCheckbox(event,value){
    if (event.target.checked){
      this.tagesMenuForm.patchValue({
        additionalInfo:value
      })
    }else{
      this.tagesMenuForm.patchValue({
        additionalInfo:''
      })
    }
  }

}
