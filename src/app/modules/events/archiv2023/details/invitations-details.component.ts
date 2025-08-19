import { ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators, NgForm  } from '@angular/forms';
import { ToastService, Toaster } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { Address } from "ngx-google-places-autocomplete/objects/address";
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { EventsService } from '../../events.service';
import { MitgliederService } from 'src/app/modules/mitglieder/mitglieder.service';
//import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { Invitation } from '../../invitations.types';
import { SnotifyService } from 'ng-snotify';
import { DateAdapter } from '@angular/material/core';
import moment from 'moment';


@Component({
  selector: 'app-invitations-details',
  templateUrl: './invitations-details.component.html',
  styleUrls: ['./invitations-details.component.scss'],
  providers:[TeamsService,EventsService,MitgliederService,Toaster]
})
export class Archiv2023DetailsComponent implements OnInit {
  trainersTypeahead = new EventEmitter<string>();
  trainersLoading: boolean;
  //model: NgbDateStruct | undefined;
  @ViewChild('probeTainingNgForm') probeTainingNgForm: NgForm;
  @ViewChild('f') floatingLabelForm: NgForm;
  // @ViewChild('vform') validationForm: FormGroup;
  peopleTypeahead = new EventEmitter<string>();
  usersList = [];

  showForm: boolean = false;
  selectedRedio: any = '';


  options :any= {
    componentRestrictions: {
      country: ['CH'], // Specify the desired country code
    },
    fields: ["address_components","geometry"],
    bounds: undefined, // You can specify bounds if needed
    strictBounds: false, // Whether to strictly  enforce bounds
    origin: null, // You can specify the origin if needed
  };
  trainersList = [];
  goolePostcode : any;
  gooleCity : any;
  birthDayIfInvalid;


  probeTrainingForm: FormGroup;
  invitation:Invitation={}
  inviteplayer = <any>{};
  eventItem=<any>{};
  masterdata: any = null;
  arrivalDay: string;
  isEdit: boolean = true;
  loading: boolean;
  invitationsList = [];
  eventsList = [];
  teams = [];
  selectedTeams = [];
  temp = [];
  selectionLists = [];

  event;
  yearTl

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _teamsService: TeamsService,
    private _eventsService: EventsService, 
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _arouter: ActivatedRoute,
    private _router:Router,
    private _toaster:Toaster,
    private _adapter: DateAdapter<Date>,

  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.probeTrainingForm = this._formBuilder.group({
      paid                                        : [""],
      // inviteplayer                               : [""],
      testEmail                                   : [""],
      lastname                                    : [""],
      fname                                       : [""],
      email                                       : [""],
      emailParent1                                : [""],
      emailParent2                                : [""],
      birthday                                    : [""],
      gender                                      : ["Männlich"],
      mobile                                      : [""],
      mobile2                                     : [""],
      mobileFather                                : [""],
      mobileMother                                : [""],
      team                                        : [""],
      notes                                       : [""],
      cancellationInsurance                       : ["Nein"],
      isPlayerLoggedOut                           : [false],
      chargeType                                  : [""],
      remark                                      : [""],
      roomNo                                      : [""],
      user                                        : [""],

      parentTerms                                 : [false],
      parentFname                                 : [""],
      parentGender                                : [""],
      parentLastname                              : [""],
      parentRegistrationDeadline                  : [""],
      parentIsEatPork                             : ["Ja"],
      parentMobile                                : [""],
      parentMobile2                               : [""],
      parentEmail                                 : [""],
      parentBirthday                              : [""],
      parentNotes                                 : [""],
      parentChargeType                            : ["Complete Payment"],
      parentCancellationInsurance                 : ["Nein"],
      parentSelectedInvitation                    : [""],
      statusTLCamisole                            : [""]
    
    });
    this._teamsService.getAllTeams({ filter: 'junioren' })
    .subscribe(data => {
      this.teams = data;
    });
    

    this.getUsers()

    this.isEdit = false;
    
    this._arouter.params.subscribe(param => {
      if (param['event']) {
        this.event = param['event']; 
        
               

        if (this.event === 'cordialcup2023') {
          this.isEdit = false;
          this.invitationsList = [];
          this.eventsList = [];
          var unique = [];
        
        }


      }
      this.yearTl = param['yearTl'];
      if (param['id']) {
        this.isEdit = true;

        if (this.event === 'menus') {
          this.onGetDataEvent(param['id']);
        }else if(this.yearTl){

          this.onGetData2(param['id']);  
        } else {
          this.onGetData(param['id']);
        }
      }
    });
  }

  

  ngAfterViewInit() { }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  selectUser(item){

    // console.log('item==>',item);
    this.probeTrainingForm.patchValue({
      fname:item.fname,
      lastname:item.name,
      email:item.email,
      birthday:item.birthday,
      gender:item.gender,
      mobile:item.mobile,

    })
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

  onGetDataEvent(id) {
    this._eventsService.getEventListById(id)
      .subscribe(data => {
        this.eventItem = data;
      });
  }

  formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'YYYY-MM-DD', true);
    return date.isValid() ? date.format('YYYY-MM-DD') : dateStr;
  }
  
  onGetData(id) {
    this._eventsService.getInvitationById(id)
      .subscribe(data => {        
        this.invitation = data;   
        if(this.invitation.birthday){
          this.invitation.birthday=moment(this.invitation.birthday).format('YYYY-MM-DD')
        }    
        this.probeTrainingForm.patchValue(this.invitation);
       
      });
  }
  onGetData2(id) {
    this._eventsService.getAccompanyingPersoById(id)
      .subscribe(data => {                
        this.invitation = data;        
    
        this.probeTrainingForm.patchValue(this.invitation)
      });
  }


  onReactiveFormSubmit(isDeleteAction) {
    // if(this.probeTrainingForm.invalid){
    //   Object.keys(this.probeTrainingForm.controls)
    //   .forEach( control => {
    //       if (this.probeTrainingForm.controls[control].invalid) {
    //         console.log('control invalid in teams ==>', control);
    //       }
    //   }) 
    //   return
    // }
    if(!this.probeTrainingForm.value.parentBirthday){
      this.birthDayIfInvalid=this.getDOB(this.birthDayIfInvalid);
      this.probeTrainingForm.patchValue({
        parentBirthday:this.birthDayIfInvalid
      })
    } 
    if(!this.probeTrainingForm.value.birthday){
      this.birthDayIfInvalid=this.getDOB(this.birthDayIfInvalid);
      this.probeTrainingForm.patchValue({
        birthday:this.birthDayIfInvalid
      })
    } 
    let finalObj = this.probeTrainingForm.value;
    finalObj.event=this.event;
    finalObj.mailConfirmation=this.invitation.mailConfirmation;
    finalObj.mailPartialPayment=this.invitation.mailPartialPayment;
    
    let fn = this._eventsService.createInvitation(finalObj);
    if (this.invitation && this.invitation._id && this.isEdit) {
      fn = this._eventsService.updateInvitation(finalObj,this.invitation._id);
      if(this.yearTl){        
        fn=this._eventsService.updateAccompanyingPerson(finalObj,this.invitation._id);
      }
    }

    if (isDeleteAction) {
      fn = this._eventsService.deleteInvitation(this.invitation._id);
    }

    fn.subscribe(
      response => {
        this.goBack();
        // this._router.navigate(['/events/invitations/', this.event]);
        this._toasterService.showToast('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich', 'success');
      },
      error => {
        this._toasterService.showToast('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error', 'Error');
      }
    );
  }
 


  goBack(){
    if(this.yearTl){
      this._router.navigate([`events/tl/${this.yearTl}/players`]);

    }else{
    this._router.navigate(['/events/invitations/', this.event]);
    }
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

  selectInvitation(event, emailType: string) {
    if (emailType === 'confirmation') this.invitation.mailConfirmation = event.target.checked;
    else if (emailType === 'partialPayment') this.invitation.mailPartialPayment = event.target.checked;

    if (this.invitation.mailConfirmation || this.invitation.mailPartialPayment) {
      this.onReactiveFormSubmit(false);
    }
  }


}
