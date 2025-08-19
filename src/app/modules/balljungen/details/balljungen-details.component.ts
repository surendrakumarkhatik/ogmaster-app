import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { BaseDataService } from '../../base-data/base-data.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { DateAdapter } from '@angular/material/core';
import { BalljungenService } from '../balljungen.service';
import { Balljungen } from '../balljungen.types';
import * as moment from 'moment';
import { TeamsService } from '../../teams/teams.service';
import { Team } from '../../teams/teams.types';


@Component({
  selector: 'app-balljungen-details',
  templateUrl: './balljungen-details.component.html',
  styleUrls: ['./balljungen-details.component.scss'],
  providers: [TeamsService]

})
export class BalljungenDetailsComponent implements OnInit {

  balljungenForm:FormGroup;
  usersList = [];
  peopleTypeahead = new EventEmitter<string>();
  teamTypeahead = new EventEmitter<string>();

  balljungen:Balljungen={
    _id:'',
    ballboys2:[null]
  };
  isEdit:boolean = false;
  ballboys2: FormArray;
  trainersLoading: boolean;
  teams:Team[] = [];

  constructor(
    private _adapter: DateAdapter<Date>,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _userService: MitgliederService,
    private _balljungenService: BalljungenService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _router: Router,
    private _teamService: TeamsService,

  ) { }


  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.balljungenForm = this._formBuilder.group({
      ballboys                  : [null],
      ballboys2                 : this._formBuilder.array([ this.createBallboys() ]),
      team                      : [""],
      gegner                    : [""],
      date                      : [""],
    });

    this.getUsers()
    if (this._arouter.snapshot.paramMap.get('id')) {
      this.isEdit=true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }
    this.getTeams()
  }


  onGetData(id) {
    this._balljungenService.getBalljungenById(id)
      .subscribe( data => {
        this.isEdit=true;
       this.balljungen=data;
        if(!this.balljungen.ballboys2){
          this.balljungen.ballboys2=[{
            firstname:"",
            lastname:"",
          }]
        }
        this.balljungenForm.patchValue(this.balljungen)
        this._changeDetectorRef.markForCheck();

        this.ballboys2= this._formBuilder.array([]);
        // console.log('key details==>',this.ballboys2)
        for(let key of this.balljungen.ballboys2){
         
          const formGroup = this._formBuilder.group(key);

          // console.log('key==>',key)
          this.ballboys2.push(formGroup);
          this.balljungenForm.setControl("ballboys2", this.ballboys2);
        }

        this.balljungenForm.setControl('ballboys2',this.ballboys2);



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
    
      this.teamTypeahead.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._teamService.getAllTeams({ filter: 'junioren', filter2: term }))
      ).subscribe(data => {
  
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
      }, (err) => {
        console.log(err);
        this.teams = [];
        this._changeDetectorRef.markForCheck();
      });
    
  }




  onReactiveFormSubmit(isDeleteAction) {
    if(this.balljungenForm.invalid){
      Object.keys(this.balljungenForm.controls)
      .forEach( control => {
          if (this.balljungenForm.controls[control].invalid) {
            console.log('control invalid in junior training ==>', control);
          }
      }) 
      
      return
    }
    let finalobj = this.balljungenForm.value;
    // console.log('final obj==>',finalobj)
    let fn = this._balljungenService.createBalljungen(finalobj);
    if (this.balljungen && this.balljungen._id) {
      fn = this._balljungenService.updateBalljungen(finalobj, this.balljungen._id);
    }
    if (isDeleteAction) {
      fn = this._balljungenService.deleteBalljungen(this.balljungen._id);
    }

    fn.subscribe(
      response => {     
        // console.log('response==>',response);  
          this._router.navigate(['/balljungen']);
         
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte','Fehlerhafte');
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
  
  onDateChange(event,field){
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.balljungenForm.value[field].valid) {
      const formattedDate = this.formatDate(dateValue);
      let patchvalue= {}
      patchvalue[field] = formattedDate;
        
      this.balljungenForm.patchValue(patchvalue)
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      let patchvalue= {}
      patchvalue[field] = date;
      this.balljungenForm.patchValue(patchvalue)
    }
    
  }


     /**
     * Creates a new form group for Ballboys
     */
     createBallboys(): FormGroup {
      return this._formBuilder.group({
        lastname: "",
        firstname: "",

      });
    }

    addBallboys() {
        this.ballboys2 = this.balljungenForm.get("ballboys2") as FormArray;
        this.ballboys2.push(this.createBallboys());
    }

    removeBallboys(sheduleIndex: number) {
        this.ballboys2 = this.balljungenForm.get("ballboys2") as FormArray;
        this.ballboys2.removeAt(sheduleIndex);
    }


}
