import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { BaseDataService } from '../base-data.service';
import { BaseData } from '../base-data.types';
import { DateAdapter } from '@angular/material/core';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import * as moment from 'moment';
@Component({
  selector: 'app-base-data-details',
  templateUrl: './base-data-details.component.html',
  styleUrls: ['./base-data-details.component.scss']
})
export class BaseDataDetailsComponent implements OnInit {

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _router: Router,
    private _baseDataService:BaseDataService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _adapter: DateAdapter<Date>,

  ) { }
  isEdit:Boolean = false;
  basedata:BaseData;
  baseDataForm:FormGroup;
  birthDayIfInvalid;
  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.baseDataForm= this._formBuilder.group({
      fname                           : [""],
      name                            : [""],
      street                          : [""],
      postcode                        : [""],
      city                            : [""],
      gender                          : [""],
      birthday                        : [Validators.pattern(/^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(\d{4})$/)],
      nationality                     : [""],
      mobile                          : [""],
      email                           : [""],
      ahvNr                           : [""],
      iban                            : [""],
      diploma                         : [""],
      currentDiploma                  : [""],
    })

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.isEdit=true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }


  }

  onGetData(id) {
    this._baseDataService.getBasedataById(id)
      .subscribe( data => {
        this.isEdit=true;
       this.basedata=data;
        
        this.baseDataForm.patchValue(this.basedata)
        this._changeDetectorRef.markForCheck();

      });
  }
  getDOB(dob){
    if (dob.charAt(2)=='.') {
    let year:string = dob.substr(6,4);
    let month:string = dob.substr(3,2);
    let day:string = dob.slice(0,2);
    dob=`${year}-${month}-${day}`;
    return dob;
    }else{
      return null;
    }
   
  }
  private formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('DD.MM.YYYY') : dateStr;
  }
  
  onDateChange(event){
    // console.log('date==>',event)
    this.birthDayIfInvalid=event.target.value;
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.baseDataForm.value.birthday.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.baseDataForm.value.birthday.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(this.birthDayIfInvalid);
      this.baseDataForm.patchValue({
        birthday: date,
      })
    }
    
  }
  


  onReactiveFormSubmit(isDelete){
    if(this.baseDataForm.controls['birthday'].invalid){
      this.birthDayIfInvalid=this.getDOB(this.birthDayIfInvalid);
      // console.log('invalid==>',this.baseDataForm.value)
      this.baseDataForm.patchValue({
        birthday: this.birthDayIfInvalid,
      })

    }
    if(this.baseDataForm.invalid){
      Object.keys(this.baseDataForm.controls)
      .forEach( control => {
          if (this.baseDataForm.controls[control].invalid) {
            console.log('control invalid in basedata ==>', control);
            
          }
      }) 
      
      return
    }

    let finalobj=this.baseDataForm.value;
    let fn = this._baseDataService.createBasedata(finalobj);
    // console.log('finalobj==>',finalobj)

    
    if (this.basedata && this.basedata._id) {
      fn = this._baseDataService.updateBasedata(finalobj,this.basedata._id);
    }

    if (isDelete) {
      fn = this._baseDataService.deleteBasedata(this.basedata._id);
    }
    fn.subscribe(
      response => {
        this._router.navigate(['/vertragsmanagement/stammdaten']);
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte', 'Fehlerhafte','Fehlerhafte');
      }
    );
  }

  onDelete() {
    if (window.confirm('Wirklich löschen?')) {
      this.onReactiveFormSubmit(true);
    }
  }

}
