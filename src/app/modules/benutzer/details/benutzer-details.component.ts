import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { BenutzerService } from '../benutzer.service';
import { Benutzer } from '../benutzer.types';

@Component({
  selector: 'app-benutzer-details',
  templateUrl: './benutzer-details.component.html',
  styleUrls: ['./benutzer-details.component.scss']
})
export class BenutzerDetailsComponent implements OnInit {

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _benutzerService:BenutzerService,
    private _arouter: ActivatedRoute,
    private _router: Router,
    private _adapter: DateAdapter<Date>,
  ) { }
  benutzerForm : FormGroup
  benutzer:Benutzer={
    _id:'',
    roles:[]
  }
  isEdit = false; // Whether;

  ngOnInit(): void {

    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.benutzerForm = this._formBuilder.group({
      remarks                         : [""],
      firstname                       : [""],
      lastname                        : [""],
      gender                          : [""],
      birthday                        : [""],
      nationality                     : [""],
      mobile                          : [""],
      email                           : [""],
      exactTeamName                   : [""],
      role                            : [""],
      roles                           : [""],
    });

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }
  }

  onGetData(id) {
    this._benutzerService.getBenuzterById(id)
    .subscribe(data=>{
      this.isEdit=true;
      this.benutzer = data;
      // console.log('data:', data);
      this.benutzerForm.patchValue(this.benutzer)
    })
  }



  onReactiveFormSubmit(isDeleteAction) {
    if(this.benutzerForm.invalid){
      Object.keys(this.benutzerForm.controls)
      .forEach( control => {
          if (this.benutzerForm.controls[control].invalid) {
            console.log('control invalid in benuzter ==>', control);
          }
      }) 
      
      return
    }
    let finalobj=this.benutzerForm.value
    // console.log('final obj:', finalobj);
    
    let fn = this._benutzerService.createBenuzter(finalobj);
 

    if (this.benutzer && this.benutzer._id) {
      fn = this._benutzerService.updateBenuzter(finalobj,this.benutzer._id);
    }

    if (isDeleteAction) {
      fn = this._benutzerService.deleteBenuzter(this.benutzer._id);
    }
    fn.subscribe(
      response => {
        this._router.navigate(['/benutzer']);
        this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
      }
    );
  }




  onDelete() {
    if (window.confirm('Wirklich löschen?')) {
      this.onReactiveFormSubmit(true);
    }
  }


  checkrole(value){
    let index= this.benutzer.roles.find(r=>r==value);
    if(index){
      return true;
    } else {
      return false;
    }
  }

  changeCheckbox(event,value){
    // let index= this.benutzer.roles.findIndex(r=>r==value);

    if (event.target.checked) {
      this.benutzer.roles.push(value);
    } else{
      let index = this.benutzer.roles.indexOf(value);
      if (index > -1) {
          this.benutzer.roles.splice(index, 1);
      }
    }
  }



 

}
