import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import moment from 'moment';
import { SponsersService } from '../sponsers.service';
import { Sponsor } from '../sponsers.types';

@Component({
  selector: 'app-sponsers-details',
  templateUrl: './sponsers-details.component.html',
  styleUrls: ['./sponsers-details.component.scss']
})
export class SponsersDetailsComponent implements OnInit {
  sponserForm:FormGroup;
  sponser:Sponsor={
    _id:'',
  };

  isEdit:boolean = false;

  constructor(
    private _adapter: DateAdapter<Date>,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _arouter: ActivatedRoute,
    private _router:Router,
    private _sponsersService:SponsersService,
  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }

    this.sponserForm = this._formBuilder.group({
      sponserName               :[""],
      leibchen                  :[false],
      banden                    :[false],
      branch                    :[""],


    })

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }
  }


  onGetData(id) {
    this._sponsersService.getSponsorById(id)
    .subscribe(data=>{
      this.isEdit=true;
      this.sponser = data;
      this.sponserForm.patchValue(this.sponser)
    })
  }
  onReactiveFormSubmit(isDeleteAction) {
    if(this.sponserForm.invalid){
      Object.keys(this.sponserForm.controls)
      .forEach( control => {
          if (this.sponserForm.controls[control].invalid) {
            console.log('control invalid in junior training ==>', control);
          }
      }) 
      
      return
    }
    let finalobj = this.sponserForm.value;
    let fn = this._sponsersService.createSponsor(finalobj);
    if (this.sponser && this.sponser._id) {
      fn = this._sponsersService.updateSponsor(finalobj, this.sponser._id);
    }
    if (isDeleteAction) {
      fn = this._sponsersService.deleteSponsor(this.sponser._id);
    }

    fn.subscribe(
      response => {     
        // console.log('response==>',response);  
          this._router.navigate(['/partner']);
         
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte','Fehlerhafte');
      }
    );

  }

  private formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('DD.MM.YYYY') : dateStr;
  }

}
