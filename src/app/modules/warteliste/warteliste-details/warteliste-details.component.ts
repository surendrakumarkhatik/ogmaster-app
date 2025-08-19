import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { WartelisteService } from '../warteliste.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { DateAdapter } from '@angular/material/core';
import * as moment from 'moment';

@Component({
  selector: 'app-warteliste-details',
  templateUrl: './warteliste-details.component.html',
  styleUrls: ['./warteliste-details.component.scss']
})
export class WartelisteDetailsComponent implements OnInit {
  isEdit:Boolean = false;
  waitingListForm:FormGroup;
  waitingMember = <any>{};
  isLoading: boolean;

  constructor(
    private _formBuilder: FormBuilder,
    private _waitinglistService: WartelisteService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _router: Router,
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _adapter: DateAdapter<Date>,


  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.waitingListForm=this._formBuilder.group({
      gender                         : [""],
      birthday                       : [Validators.pattern(/^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(\d{4})$/)],
      fname                          : [""],
      name                           : [""],
      street                         : [""],
      postcode                       : [""],
      city                           : [""],
      email                          : [""],
      mobile                         : [""],
      association                    : [""],
      height                         : [""],
      weight                         : [""],
      position                       : [""],
      strongFoot                     : [""],
      current_club                   : [""],
      current_team                   : [""],
      switchReason                   : [""],
      nameCoach                      : [""],
      phoneCoach                     : [""],
      emailCoach                     : [""],
      nameManager                    : [""],
      phoneManager                   : [""],
      emailManager                   : [""],
      remarks                        : [""],
     
    
    });

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }else{
      this.isLoading = false;
    }

  }

  
  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  onGetData(id) {
    this._waitinglistService.getWaitingMemberById(id)
    .subscribe(data=>{
      // console.log('data==>',data)
      this.isEdit=true;
      this.waitingMember = data;
      this.waitingListForm.patchValue(this.waitingMember)
    })
  }


  onReactiveFormSubmit(isDeleteAction) {
    if(this.waitingListForm.invalid){
      Object.keys(this.waitingListForm.controls)
      .forEach( control => {
          if (this.waitingListForm.controls[control].invalid) {
            console.log('control invalid in warteliste training ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.waitingListForm.value
    let fn = this._waitinglistService.createWaitingMember(finalobj);
    if (this.waitingMember && this.waitingMember._id) {
        fn = this._waitinglistService.updateWaitingMember(finalobj, this.waitingMember._id);
    }
    if (isDeleteAction) {
        fn = this._waitinglistService.deleteWaitingMember(this.waitingMember._id);
    }
    fn.subscribe(
      response => {            
        this._router.navigate(['/warteliste']);
        this._toasterService.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','Error');
      }
    );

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
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.waitingListForm.value.birthday.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.waitingListForm.value.birthday.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      this.waitingListForm.patchValue({
        birthday: date,
      })
    }
    
  }

}
