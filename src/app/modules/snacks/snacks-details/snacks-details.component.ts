import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { SnacksService } from '../snacks.service';
@Component({
  selector: 'app-snacks-details',
  templateUrl: './snacks-details.component.html',
  styleUrls: ['./snacks-details.component.scss']
})
export class SnacksDetailsComponent implements OnInit {

  snacksForm:FormGroup;

  constructor(
    private _changeDetectorRef: ChangeDetectorRef,
    private _arouter: ActivatedRoute,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _router: Router,
    private sUtils: UtilsService,
    private _snacksService: SnacksService,

  ) { }

  ngOnInit(): void {

    this.snacksForm = this._formBuilder.group({
      price                              : [""],
      itemName                           : [""],
      additionalInfo                     : [""],
    
   
    });
  }


  checkAdditionalInfo(value){
    if (this.snacksForm.value.additionalInfo==value) {
      return true;
    } else{
      return false;
    }
  }

  changeCheckbox(event,value){
    if (event.target.checked){
      this.snacksForm.patchValue({
        additionalInfo:value
      })
    }else{
      this.snacksForm.patchValue({
        additionalInfo:''
      })
    }
  }

  onReactiveFormSubmit(isDeleteAction) {
    if(this.snacksForm.invalid){
      Object.keys(this.snacksForm.controls)
      .forEach( control => {
          if (this.snacksForm.controls[control].invalid) {
            console.log('control invalid in snacks ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.snacksForm.value
    let fn=this._snacksService.createSnacks(finalobj)

    fn.subscribe(
      response => {
        this._router.navigate(['/snacks_konsole']);
        this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
      }
    );
  }

}
