import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { KaderBildung } from '../kaderbildung.types';
import { KaderbildungService } from '../kaderbildung.service';
import moment from 'moment';
import { TeamsService } from '../../teams/teams.service';

@Component({
  selector: 'app-kaderbildung-details',
  templateUrl: './kaderbildung-details.component.html',
  styleUrls: ['./kaderbildung-details.component.scss'],
  providers:[TeamsService]
})
export class KaderbildungDetailsComponent implements OnInit {
  kaderForm:FormGroup;
  usersList = [];
  isEdit: boolean = false;
  birthDayIfInvalid;
  kaderbildung:KaderBildung={
    _id:'',
  };
  teams = [];
  peopleTypeahead = new EventEmitter<string>();

  constructor(
    private _adapter: DateAdapter<Date>,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _arouter: ActivatedRoute,
    private _router:Router,
    private _teamsService: TeamsService,

    private _kaderbildungService:KaderbildungService,

  ) { }

  ngOnInit(): void {

    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.kaderForm = this._formBuilder.group({
      testEmail                                   : [""],
      name                                        : [""],
      fname                                       : [""],
      email                                       : [""],
      birthday                                    : [""],
      gender                                      : ["Männlich"],
      mobile                                      : [""],
      team                                        : [""],
      user                                        : [null],
      teamNeu                                     : [""],
      returnMessage                               : [""]
    
    });
    this.getUsers()
    this.getTeams()

    

    this.isEdit = false;
    if (this._arouter.snapshot.paramMap.get('id')) {
      this.isEdit=true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }
    
  }

  onGetData(id) {
    this._kaderbildungService.getKaderBildungById(id)
      .subscribe( data => {
        // console.log('data==>',data)
        this.isEdit=true;
       this.kaderbildung=data;
        
        this.kaderForm.patchValue(this.kaderbildung)
        this._changeDetectorRef.markForCheck();

      });
  }


  getUsers() {    
    this.peopleTypeahead.pipe(
      distinctUntilChanged(),
      debounceTime(300),
      switchMap(term => this._userService.getMemberByTerm(term, ''))
      ).subscribe(x => {
     
      this.usersList = x.data;
      }, (err) => {
        console.log(err);
        this.usersList = [];
        this._changeDetectorRef.markForCheck();
    });
  }

  getTeams(){
    this._teamsService.getAllTeams({ filter: 'junioren' })
    .subscribe(data => {
      this.teams = data;
      this.teams.sort((a: any, b: any) => {
        const isATeamNumber = typeof a.name === 'number';
        const isBTeamNumber = typeof b.name === 'number';

        // If both teams are numbers, compare them numerically
        if (isATeamNumber && isBTeamNumber) {
          return a.name as number - b.name as number;
        }

        // If one of them is a number, put it at the end
        if (isATeamNumber && !isBTeamNumber) return 1;
        if (!isATeamNumber && isBTeamNumber) return -1

        // If both are strings, sort them lexicographically
        return (a.name as string).localeCompare(b.name as string);
      });

    });
  }

  selectUser(item){
    // console.log('item==>',item.birthday);
    this.kaderForm.patchValue({
      name                     : item.fname,
      fname                    : item.name,
      gender                   : item.gender,
      mobile                   : item.mobile,
      email                    : item.email,
      birthday                 : item.birthday,
    })
    this.kaderForm.get('user').patchValue({
      name                     : item.fname,
      fname                    : item.name,
      gender                   : item.gender,
      mobile                   : item.mobile,
      email                    : item.email,
      birthday                 : item.birthday,  
    });
    // console.log('kader==>',this.kaderForm.value);

    this._changeDetectorRef.markForCheck(); 
  }

  getBirthday(event){
    this.birthDayIfInvalid=event.target.value;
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

  onReactiveFormSubmit(isDeleteAction) {
    if(this.kaderForm.invalid){
      Object.keys(this.kaderForm.controls)
      .forEach( control => {
          if (this.kaderForm.controls[control].invalid) {
            console.log('control invalid in junior training ==>', control);
          }
      }) 
      
      return
    }
    let finalobj = this.kaderForm.value;
    let fn = this._kaderbildungService.createKaderBildung(finalobj);
    if (this.kaderbildung && this.kaderbildung._id) {
      fn = this._kaderbildungService.updateKaderBildung(finalobj, this.kaderbildung._id);
    }
    if (isDeleteAction) {
      fn = this._kaderbildungService.deleteKaderBildung(this.kaderbildung._id);
    }

    fn.subscribe(
      response => {     
        // console.log('response==>',response);  
          this._router.navigate(['/kaderbildung']);
         
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte','Fehlerhafte');
      }
    );

  }

  goBack(){
   
    this._router.navigate(['/kaderbildung']);
    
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
     if (this.kaderForm.value.birthday.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.kaderForm.value.birthday.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      this.kaderForm.patchValue({
        birthday: date,
      })
    }
    
  }


}
