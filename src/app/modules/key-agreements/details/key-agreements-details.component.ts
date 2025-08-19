import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import * as moment from 'moment';
import { KeyAgreement } from '../key-agreements.types';
import { BaseDataService } from '../../base-data/base-data.service';
import { ToastService } from 'src/app/shared/toast.service';
import { ActivatedRoute, Router } from '@angular/router';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { KeyAgreementService } from '../key-agreements.service';

@Component({
  selector: 'app-key-agreements-details',
  templateUrl: './key-agreements-details.component.html',
  styleUrls: ['./key-agreements-details.component.scss']
})
export class KeyAgreementsDetailsComponent implements OnInit {

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _baseDataService: BaseDataService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _keyAgreementService:KeyAgreementService,
    private _router: Router,


  ) { }

  keyAgreement:KeyAgreement={
    street: "",
    postcode: "",
    city: "",
    email: "",
    mobile: "",
    type: "",
    trainer: {},
  }
  keyAgreementForm: FormGroup;
  keyDetails: FormArray;
  selectedDays: number[] = [];
  usersList = [];
  isEdit:Boolean = false;
  peopleTypeahead = new EventEmitter<string>();
  ngOnInit(): void {

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }else{
    }
    this.getUsers()
      // Create the selected product form
      this.keyAgreementForm = this._formBuilder.group({
        trainer                  : [null],
        status2                  : [""],
        street                   : [""],
        postcode                 : [""],
        city                     : [""],
        mobile                   : [""],
        email                    : [""],
        keyDetails               : this._formBuilder.array([ this.createSchedule() ]),


      });
    }

    onGetData(id) {
      this._keyAgreementService.getKeyAgreementById(id)
      .subscribe(data=>{
        this.isEdit=true;
        this.keyAgreement = data;
        // console.log('data==>',data)
        if(!this.keyAgreement.status2){
          this.keyAgreement.status2='Active'
        }
        this.keyAgreementForm.patchValue(this.keyAgreement);

        this.keyDetails= this._formBuilder.array([]);
        // console.log('key details==>',this.keyDetails)
        for(let key of this.keyAgreement.keyDetails){
          if(!key.issueDate){
            key.issueDate=null;
          }
          if(!key.returnDate){
            key.returnDate=null;
          }
          const formGroup = this._formBuilder.group(key);

          // console.log('key==>',key)
          this.keyDetails.push(formGroup);
          this.keyAgreementForm.setControl("keyDetails", this.keyDetails);
        }

        this.keyAgreementForm.setControl('keyDetails',this.keyDetails);


      })
    }

    getUsers() {    
      this.peopleTypeahead.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._baseDataService.getBaseDataByTerm(term))
        ).subscribe(x => {     
        this.usersList = x;
        }, (err) => {
          console.log(err);
          this.usersList = [];
          this._changeDetectorRef.markForCheck();
      });
    }

    selectUser(item){
      // console.log('item==>',item)
      this.keyAgreementForm.patchValue({
        street                   : item.street,
        postcode                 : item.postcode,
        city                     : item.city,
        mobile                   : item.mobile,
        email                    : item.email,
      })
      this.keyAgreementForm.get('trainer').patchValue({
        _id: item._id,
        fname: item.fname,
        name: item.name,
        mobile: item.mobile,
        email: item.email,
      
      });
      this._changeDetectorRef.markForCheck(); 
      // console.log('value==>',this.keyAgreementForm.value)
  
    }

    createUser(): FormGroup {
      return this._formBuilder.group({
        _id                       : [""],
        fname                     : [""],
        name                      : [""],
        mobile                    : [""],
        email                     : [""],
  
      })
    }
  
    /**
     * Creates a new form group for schedule
     */
    createSchedule(): FormGroup {
      return this._formBuilder.group({
        number: null,
        remark: "",
        keyNo: "",
        issueDate: "",
        returnDate: "",

      });
    }

    addSchedule() {
        this.keyDetails = this.keyAgreementForm.get("keyDetails") as FormArray;
        this.keyDetails.push(this.createSchedule());
    }

    removeSchedule(sheduleIndex: number) {
        this.keyDetails = this.keyAgreementForm.get("keyDetails") as FormArray;
        this.keyDetails.removeAt(sheduleIndex);
        this.selectedDays.splice(sheduleIndex, 1);
    }


    
  onReactiveFormSubmit(isDeleteAction): void {

    // Return if the form is invalid

    if (this.keyAgreementForm.invalid) {


        Object.keys(this.keyAgreementForm.controls)
        .forEach( control => {
            if (this.keyAgreementForm.controls[control].invalid) {
                 console.log('control invalid==>', control);
            }
           
        })            
        return;
    }
    
    const finalObj = this.keyAgreementForm.value;
    // console.log('finALOBJ==>', finalObj);
    
    let fn = this._keyAgreementService.createKeyAgreement(finalObj);

    if (this.keyAgreement && this.keyAgreement._id) {
        fn = this._keyAgreementService.updateKeyAgreement(this.keyAgreement._id, finalObj);
    }

    fn.subscribe(
        (response) => {
          this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
            

            this._router.navigate(["/key-agreements"]);

        }
    );

  }

  getDOB(dob){
    if (dob && dob.charAt(2)=='.') {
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
  

  onDateChange(event,field,sheduleIndex: number){
    this.keyDetails = this.keyAgreementForm.get("keyDetails") as FormArray;
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.keyAgreementForm.value[field].valid) {
      const formattedDate = this.formatDate(dateValue);
      let patchvalue= {}
      patchvalue[field] = formattedDate;
      this.keyDetails.at(sheduleIndex).patchValue(patchvalue)
        
      // this.keyAgreementForm.patchValue(patchvalue)
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      let patchvalue= {}
      patchvalue[field] = date;
      this.keyDetails.at(sheduleIndex).patchValue(patchvalue)
      // this.keyAgreementForm.patchValue(patchvalue)
    }
    
  }

}
