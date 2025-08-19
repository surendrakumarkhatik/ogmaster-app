import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Team } from '../../teams/teams.types';
import { DateAdapter } from '@angular/material/core';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { TeamsService } from '../../teams/teams.service';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseDataService } from '../../base-data/base-data.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import moment from 'moment';
import { SponsersService } from '../../sponsers/sponsers.service';
import { Sponsor } from '../../sponsers/sponsers.types';

@Component({
  selector: 'app-teams-edit',
  templateUrl: './teams-edit.component.html',
  styleUrls: ['./teams-edit.component.scss'],
  providers:[TeamsService]
})
export class TeamsEditComponent implements OnInit {

  teamsForm : FormGroup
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
  isEdit: boolean=false;
  sponsoresList:Sponsor[]=[]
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
  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }

    this.teamsForm = this._formBuilder.group({
      name                               : ["",[Validators.required]],
      tenusponsor                        : [""],
      tenuehersteller                    : [""],
      token                              : [""],
      exactTeamName                      : [""],
      shirtSoll                          : [""],
      hosenSoll                          : [""],
      sockenSoll                         : [""],
      trainingBallSoll                   : [""],
      colorOverCoatSoll                  : [""],
      matchBallSoll                      : [""],
      mitteilung                         : [""],
      submitDate                         : [""],
      link                               : [""],


    });

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.isEdit=true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }
    this.getSponsors();

  }

  getSponsors(){
    this._sponsersService.getSponsors({leibchen:true}).subscribe(data=>{
      this.sponsoresList=data.data;
    })
  }
    
  onGetData(id) {
    this._teamService.getTeamById(id)
      .subscribe( data => {
        this.isEdit=true;
        this.team = data;
        this.teamsForm.patchValue(this.team)
        if(!this.team.link){
          let link ='https://ogmaster.ch/page/logistik/inventarliste_mannschaften/'+this.team.token;
          this.teamsForm.patchValue({
            link: link,
          }) 
        }
    
        this._changeDetectorRef.markForCheck();

      });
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
    // console.log('value==>',this.teamsForm.value)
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
          
        this._router.navigate(['/logistik/inventarliste_mannschaften/overview']);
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


}
