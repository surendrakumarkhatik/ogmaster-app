import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators, NgForm, FormArray  } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { Address } from "ngx-google-places-autocomplete/objects/address";
import { MitgliederService } from '../../mitglieder/mitglieder.service';
//import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs/operators';
import { TeamsService } from '../teams.service';
import { Team } from '../teams.types';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { DateAdapter } from '@angular/material/core';
import {  MatSlideToggleChange } from '@angular/material/slide-toggle';
import { BaseDataService } from '../../base-data/base-data.service';
import { SponsersService } from '../../sponsers/sponsers.service';
import { Sponsor } from '../../sponsers/sponsers.types';
@Component({
  selector: 'app-teams-details',
  templateUrl: './teams-details.component.html',
  styleUrls: ['./teams-details.component.scss'],
  providers: [TeamsService,]
})
export class TeamsDetailsComponent implements OnInit,AfterViewInit {
  //model: NgbDateStruct | undefined;
  @ViewChild('probeTainingNgForm') probeTainingNgForm: NgForm;

  teamsForm : FormGroup
  showForm: boolean = false;
  selectedRedio: any = '';
  loading: boolean;

  options :any= {
    componentRestrictions: {
      country: ['CH'], // Specify the desired country code
    },
    fields: ["address_components","geometry"],
    bounds: undefined, // You can specify bounds if needed
    strictBounds: false, // Whether to strictly enforce bounds
    origin: null, // You can specify the origin if needed
  };
  goolePostcode : any;
  gooleCity : any;
  trainings:FormArray;
  peopleTypeahead = new EventEmitter<string>();
  cotrainersTypeahead = new EventEmitter<string>();
  cotrainersTypeahead2 = new EventEmitter<string>();
  trainersTypeahead = new EventEmitter<string>();
  trainers4Typeahead = new EventEmitter<string>();
  temp = [];
  usersList = [];
  trainersList = [];
  cotrainersList = [];
  cotrainersList2 = [];
  trainer4List = [];
  usersLoading: boolean;
  trainersLoading: boolean;
  trainers4Loading: boolean;
  cotrainersLoading: boolean;
  cotrainersLoading2: boolean;
  isEdit: boolean=false;

  team:Team= {
    '_id': '',
    'name': '',
    'type': '',
    'trainingPlan':'',
    'exactTeamName':'',
    'players2': [],
    'trainer2': null,
    'cotrainer2': null,
    'cotrainer2_2': null,
  };
  sponsoresList:Sponsor[]=[]
  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _teamService: TeamsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _adapter: DateAdapter<Date>,
    private _baseDataService: BaseDataService,
    private _sponsersService: SponsersService,


  ) { }

  ngOnInit(): void {

 
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.teamsForm = this._formBuilder.group({
      name                      : ["",[Validators.required]],
      address                   : ["", ],
      postcode                  : ["", ],
      city                      : ["",],
      eligibleBirthYearForPlayer: ["",[Validators.required]],
      type                      : ["",[Validators.required]],
      acceptMorePlayers         : ["",[Validators.required]],
      fixedShirtNumber          : ["",[Validators.required]],
      trainingPlan              : [""],
      performanceClass          : [""],
      shownweb                  : [false],
      trainings                 : this._formBuilder.array([ this.createSchedule() ]),
      order                     : [""],
      wname                     : [""],
      division                  : [""],
      trialTrainingSequence     : [""],
      gameMode                  : [""],
      additionalInfo            : [""],
      description               : [""],
      teamPhotoLink             : [""],
      verantwortlicher          : [""],
      requirements              : [""],
      information               : [""],
      trainer2                  : [null],
      cotrainer2                : [null],
      cotrainer2_2              : [null],
      players2                  : [null],
      trainer4                  : [null],
      exactTeamName             : [""],
      fVRZdesignation           : [""],
      token                     : [""],
      lastTrainingBSH           : [""],
      firstTrainingASH          : [""],
      parentEvening             : [false],
      parentEveningDate         : [""],
      firstTrainingNewTeam      : [""],
      tenusponsor               : [""],
      tenuehersteller           : [""],
      consultationWithTrainer   : [false],
      absenceLink               : [""],

    });


    if (this._arouter.snapshot.paramMap.get('id')) {
      this.loading = true;
      this.isEdit=true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }

    this.getUsers();
    this.getSponsors();
    
  }

  onToggleChange(event: MatSlideToggleChange) {
    // console.log('event==>',event.checked)
  }

  getSponsors(){
    this._sponsersService.getSponsors({leibchen:true}).subscribe(data=>{
      this.sponsoresList=data.data;
    })
  }


  
  onGetData(id) {
    this._teamService.getTeamById(id)
      .subscribe( data => {
        this.loading = false;
        this.isEdit=true;
        this.team = data;
        // console.log('team==>',this.team)
        if(this.team?.players2?.length){
        this.usersList = this.team.players2;
        }
        if(this.team?.trainer2?._id){
        this.trainersList =[this.team.trainer2];
        }
        if(this.team?.cotrainer2?._id){
        this.cotrainersList =[this.team.cotrainer2];
        }
        if(this.team?.cotrainer2_2?._id){
          this.cotrainersList2 =[this.team.cotrainer2_2];
        }
        if(this.team?.trainer4?._id){
          this.trainer4List =[this.team.trainer4];
        }
        this.teamsForm.patchValue(this.team)

        this.trainings = this._formBuilder.array([]);
        for (const training of this.team.trainings) {
       
          if(!training.from){
            training.from =""
          }
       
          if(!training.fromHours){
            training.fromHours =""
          }
       
          if(!training.fromMinutes){
            training.fromMinutes =""
          }
       
          if(!training.toHours){
            training.toHours =""
          }
          if(!training.toMinutes){
            training.toMinutes =""
          }

          if(!training.to){
            training.to =""
          }
          if(!training.wardrobe){
            training.wardrobe =""
          }
          if(!training.space){
            training.space =""
          }
          
            const formGroup = this._formBuilder.group(training);
            this.trainings.push(formGroup);
            this.teamsForm.setControl("trainings", this.trainings);
            this._changeDetectorRef.markForCheck();

        }
        // this.teamsForm.patchValue(this.team);
        this.teamsForm.setControl("trainings", this.trainings);
    
        this._changeDetectorRef.markForCheck();

      });
  }
  

  ngAfterViewInit() { }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  getUsers() {
    console.log('called')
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
    // this._userService.getMemberByTerm('','TRAINER').subscribe(response=>{
    //   console.log('respons userlist==>',response);
    //   this.usersList=response.data
    // })
      this.trainersTypeahead.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._baseDataService.getBaseDataByTerm(term))
        ).subscribe(x => {
          // console.log('x==>',x)
       
        this.trainersList = x;
        }, (err) => {
          console.log(err);
          this.trainersList = [];
          this._changeDetectorRef.markForCheck();
      });
      this.trainers4Typeahead.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._baseDataService.getBaseDataByTerm(term))
        ).subscribe(x => {
          // console.log('x==>',x)
       
        this.trainer4List = x;
        }, (err) => {
          console.log(err);
          this.trainersList = [];
          this._changeDetectorRef.markForCheck();
      });
      this.cotrainersTypeahead.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._baseDataService.getBaseDataByTerm(term))
        ).subscribe(x => {
       
        this.cotrainersList = x;
        }, (err) => {
          console.log(err);
          this.cotrainersList = [];
          this._changeDetectorRef.markForCheck();
      });

      this.cotrainersTypeahead2.pipe(
        distinctUntilChanged(),
        debounceTime(300),
        switchMap(term => this._baseDataService.getBaseDataByTerm(term))
        ).subscribe(x => {
       
        this.cotrainersList2 = x;
        }, (err) => {
          console.log(err);
          this.cotrainersList2 = [];
          this._changeDetectorRef.markForCheck();
      });
  }
  onchange(event :any){    
    this.selectedRedio = event.target.value
     if(this.selectedRedio =='Ja'){
       this.showForm = true;
     }else{
       this.showForm = false;
     }
   }

  handleAddressChange(address: Address) {
    [ this.goolePostcode, this.gooleCity] = this.sUtils.autocompleteAddressByGoogle(address);

    this.teamsForm.patchValue({
      postcode: this.goolePostcode,
      city: this.gooleCity
  });
  // console.log("goolePostcode :=>",this.goolePostcode);
  // console.log("gooleCity :=>",this.gooleCity);
  }

   /**
     * Creates a new form group for schedule
     */
   createSchedule(): FormGroup {
      return this._formBuilder.group({
          day: [""],
          fromHours: [""],
          fromMinutes: [""],
          from: [""],
          toHours: [""],
          toMinutes: [""],
          to: [""],
          wardrobe: [""],
          space: [""]
      });
    }

    

  addSchedule() {
      this.trainings = this.teamsForm.get("trainings") as FormArray;
      this.trainings.push(this.createSchedule());
  }

  removeSchedule(sheduleIndex: number) {
      this.trainings = this.teamsForm.get("trainings") as FormArray;
      this.trainings.removeAt(sheduleIndex);
  }

  calculate_age(dob) {
    if (dob) {
        dob =  new Date(dob);
        const diff_ms = Date.now() - dob.getTime();
        const age_dt = new Date(diff_ms);
        return Math.abs(age_dt.getUTCFullYear() - 1970);
    }else {
      return false;
    } 
  }

  onInputChange(value,index,type,min,max){
    // console.log('vaue==>',value)
    if(value && value>max){
      if(type=='fromHours' ){
        this.trainings.at(index).patchValue({
          fromHours:max,
        })
      } else if(type=='toHours' ){
        this.trainings.at(index).patchValue({
          toHours:max,
        })
      } else if (type=='fromMinutes'){
        this.trainings.at(index).patchValue({
          fromMinutes:max,
        })
      } else if (type=='toMinutes'){
        this.trainings.at(index).patchValue({
          toMinutes:max,
        })
      }
      // console.log('value hour==>',this.trainings.at(index).value)    
    } else if(value && value<min) {
      if(type=='fromHours' ){
        this.trainings.at(index).patchValue({
          fromHours:min,
        })
      } else if(type=='toHours' ){
        this.trainings.at(index).patchValue({
          toHours:min,
        })
      } else if (type=='fromMinutes'){
        this.trainings.at(index).patchValue({
          fromMinutes:min,
        })
      } else if (type=='toMinutes'){
        this.trainings.at(index).patchValue({
          toMinutes:min,
        })
      }
    } else {
      if(type=='fromHours' ){
        this.trainings.at(index).patchValue({
          fromHours:value,
        })
      } else if(type=='toHours' ){
        this.trainings.at(index).patchValue({
          toHours:value,
        })
      } else if (type=='fromMinutes'){
        this.trainings.at(index).patchValue({
          fromMinutes:value,
        })
      } else if (type=='toMinutes'){
        this.trainings.at(index).patchValue({
          toMinutes:value,
        })
      } 
    }

  }

  setBirthday(dob) {
    if (dob) {
        dob =  moment(dob).format('DD.MM.YYYY')
        return dob;
    }else {
      return '';
    } 
  }


  AfterViewInit(){
    
  }


  onDelete(item) {    
    if (window.confirm('Wirklich löschen? ')) {
        this._teamService.deleteTeam(item)
        .subscribe(
        response => {
          this._router.navigate(['/teams']);
            // this.toastr.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich');
        },
        error => {
            // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
        });
    }
  }

  onReactiveFormSubmit(isDeleteAction): void {

    if (this.teamsForm.invalid) {
      Object.keys(this.teamsForm.controls)
            .forEach( control => {
                if (this.teamsForm.controls[control].invalid) {
                  console.log('control invalid in teams ==>', control);
                }
            })    
           return
        
    }
    let finalobj = this.teamsForm.value     
    let fn = this._teamService.createTeam(finalobj);

      if (this.team && this.team._id) {
        fn = this._teamService.updateTeam(finalobj,this.team._id);
      }

      if (isDeleteAction) {
        fn = this._teamService.deleteTeam(this.team._id);
      }

      fn.subscribe(
        response => {
          // console.log('responce create team ==>',response);
          
        this._router.navigate(['/teams']);
        },
        error => {
          console.log('error==>',error);
          
          // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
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
     if (this.teamsForm.value[field].valid) {
      const formattedDate = this.formatDate(dateValue);
      let patchvalue= {}
      patchvalue[field] = formattedDate;
        
      this.teamsForm.patchValue(patchvalue)
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      let patchvalue= {}
      patchvalue[field] = date;
      this.teamsForm.patchValue(patchvalue)
    }
    
  }


  selectTrainer(event){
    // console.log('event==>',event);
    this.teamsForm.patchValue({
      verantwortlicher:`${event.fname} ${event.name}`
    })
  }


}
