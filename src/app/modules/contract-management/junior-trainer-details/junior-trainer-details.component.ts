import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { ToastService, Toaster } from 'src/app/shared/toast.service';
import { EventsService } from '../../events/events.service';
import { TeamsService } from '../../teams/teams.service';
import { Team } from '../../teams/teams.types';
import { saveAs } from 'file-saver';
import { Juniorentrainer } from '../junior-trainer.types';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { BaseDataService } from '../../base-data/base-data.service';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-junior-trainer-details',
  templateUrl: './junior-trainer-details.component.html',
  styleUrls: ['./junior-trainer-details.component.scss'],
  providers:[TeamsService,EventsService,MitgliederService,Toaster]

})
export class JuniorTrainerDetailsComponent implements OnInit {

  constructor(
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _formBuilder: FormBuilder,
    private _teamService: TeamsService,
    private _router: Router,
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _baseDataService: BaseDataService,
    private _adapter: DateAdapter<Date>,


  ) { }
  usersList = [];
  isEdit:Boolean = false;
  teamsList:Team[];
  emailSent: boolean = false;
  contractLinkOpen: boolean = false;
  emailSentDate: string;
  contractLinkOpenDate: string;
  contractValidTillDate: string;
  peopleTypeahead = new EventEmitter<string>();
  juniorTrainingForm:FormGroup;
  juniorTraining:Juniorentrainer={
    _id:'',
  }


  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.getTeams();
    this.getUsers()
    this.isEdit = false;
    this.juniorTrainingForm=this._formBuilder.group({
      role                     : [""],
      user                     : this.createUser(),
      season                   : [""],
      startDate                : [""],
      endDate                  : [""],
      team                     : [""],
      chargeType               : [""],
      flatRateCharges          : [""],
      wageShare                : [""],
      expenseShare             : [""],
      payout                   : [""],
    })

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.isEdit = true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }

  }

  onGetData(id) {
    this._userService.getContractById(id)
        .subscribe(data => {
            // this.isLoading = false;
            this.juniorTraining = data;
            // console.log('juniortraining==>',this.juniorTraining);
            this.juniorTrainingForm.patchValue(this.juniorTraining);
            if (!this.juniorTraining) {
                this.juniorTraining = {};
            }

            if (this.juniorTraining.chargeType === 'Lohn') {
                this.juniorTraining.expenseShare = Number(this.juniorTraining.expenseShare).toFixed(2);
                this.juniorTraining.wageShare = Number(this.juniorTraining.wageShare).toFixed(2);
            } else {
                this.juniorTraining.flatRateCharges = Number(this.juniorTraining.flatRateCharges).toFixed(2);
            }
   
            if (this.juniorTraining && this.juniorTraining.history && this.juniorTraining.history.reminder.isEmailSent) {
                this.emailSentDate = moment(this.juniorTraining.history.reminder.emailSentDate).format('DD.MM.YYYY - HH:mm');
                this.emailSent = true;
            }

            if (this.juniorTraining && this.juniorTraining.history && this.juniorTraining.history.reminder.isContractLinkOpen) {
                this.contractLinkOpenDate = moment(this.juniorTraining.history.reminder.contractLinkOpenDate).format('DD.MM.YYYY - HH:mm');
                this.contractValidTillDate = moment(this.juniorTraining.history.reminder.contractLinkOpenDate).add('3', 'days').format('DD.MM.YYYY - HH:mm');
                this.contractLinkOpen = true;
            }
        });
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

  getTeams(){
    this._teamService.getAllTeams('')
    .subscribe( data => {
      
        this.teamsList = data;
        this.teamsList.sort((a: any, b: any) => {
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
        this._changeDetectorRef.markForCheck();

    });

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

   // For setting prices and dates based on season
   setPricesAndDates(event) {
    if (event.target.value === 'Saison 2024/2025') {

      this.juniorTrainingForm.patchValue({
        startDate: new Date(2024, 6, 1),
        endDate:new Date(2025, 5, 30),
      });
    }  else if (event.target.value === 'Rückrunde 2025') {

      this.juniorTrainingForm.patchValue({
        startDate: new Date(2025, 0, 1),
        endDate:new Date(2025, 5, 30),
      });
    }  else if (event.target.value === 'Saison 2025/2026') {

      this.juniorTrainingForm.patchValue({
        startDate: new Date(2025, 6, 1),
        endDate:new Date(2026, 5, 30),
      });
    }  else if (event.target.value === 'Rückrunde 2026') {

      this.juniorTrainingForm.patchValue({
        startDate: new Date(2026, 0, 1),
        endDate:new Date(2026, 5, 30),
      });
    }  else if (event.target.value === 'Saison 2027/2028') {

      this.juniorTrainingForm.patchValue({
        startDate: new Date(2027, 6, 1),
        endDate:new Date(2028, 5, 30),
      });
    }  else {
      this.juniorTrainingForm.patchValue({
        startDate: new Date(2027, 0, 1),
        endDate:new Date(2028, 5, 30),
      });
    }
    this._changeDetectorRef.markForCheck();

  }

  onRoleSelect(event){

    this.juniorTrainingForm.patchValue({
     role:event.target.value,
    });
    this._changeDetectorRef.markForCheck(); 
  }

  onTeamSelect(event){

    this.juniorTrainingForm.patchValue({
     team:event.target.value,
    });
    this._changeDetectorRef.markForCheck(); 
  }



  selectUser(item){
    // console.log('item==>',item)
    this.juniorTrainingForm.get('user').patchValue({
      _id: item._id,
      fname: item.fname,
      name: item.name,
      mobile: item.mobile,
      email: item.email,
    
    });
    this._changeDetectorRef.markForCheck(); 

  }

  sendMemberContractFormEmail() {
    if (window.confirm('Email senden ?')) {
        this._userService.sendContractFormEmail(this.juniorTraining).subscribe(
            response => {
                this._toasterService.onSuccess('Email sent', 'Erfolgreich', 'Erfolgreich');
                this.juniorTraining = response;
                this.emailSentDate = moment(this.juniorTraining.history.reminder.emailSentDate).format('DD.MM.YYYY - hh:mm');
                this.emailSent = true;
                this.contractLinkOpen = false;
            },
            error => {
                this._toasterService.onError(error, 'Error','Error');
            }
        );
    }
  }

  generateMemberContract() {
    this._userService.generateMemberContractPdf(this.juniorTraining._id).subscribe((buffer) => {
        saveAs(buffer, `Befristeter Arbeitsvertrag ${this.juniorTraining.user._id.fname} ${this.juniorTraining.user._id.name} ${this.juniorTraining.season}.pdf`);
    },
        error => {
            this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','Error');
        });
  }
  onReactiveFormSubmit(isDeleteAction) {
    if(this.juniorTrainingForm.invalid){
      Object.keys(this.juniorTrainingForm.controls)
      .forEach( control => {
          if (this.juniorTrainingForm.controls[control].invalid) {
            console.log('control invalid in junior training ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.juniorTrainingForm.value
    let fn = this._userService.createContract(finalobj);
    if (this.juniorTraining && this.juniorTraining._id) {
        fn = this._userService.updateContract(finalobj, this.juniorTraining._id);
    }
    if (isDeleteAction) {
        fn = this._userService.deleteContract(this.juniorTraining._id);
    }
    fn.subscribe(
      response => {     
        // console.log('response==>',response);  
        if(response.success){
          this._router.navigate(['/contractmanagement/juniorentrainer']);
        }     
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte','Fehlerhafte');
      }
    );

  }

}
