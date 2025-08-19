import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TeamsService } from '../../teams/teams.service';
import SignaturePad from 'signature_pad';
import { ActivatedRoute, Router } from '@angular/router';
import { InvitesService } from '../invite.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import * as moment from 'moment';
import { EventsService } from '../../events/events.service';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-playerform-list',
  templateUrl: './playerform-list.component.html',
  styleUrls: ['./playerform-list.component.scss'],
  providers:[TeamsService,InvitesService,ToastService,EventsService]
})
export class PlayerformListComponent implements OnInit  {

  date: Date;
  invitation = <any>{};
  masterdata = <any>{
    instructions:[{content:"",label:""},]
  };
  loading: boolean;
  loading2: boolean;
  notFoundError: boolean;
  token: string;
  confirmed: Boolean;
  teamName: string;
  invitationForm : FormGroup
  signPad: any;
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: any;
  signImage: any;
  signUrl: any;
  fileURL;
  CHF=750;
  CHF2=425;
  isUploading = false;
  // file 1
  progress = 0;
  onInput(event) {
  }

  
  teamsCategories = [];
  invitationsList = [];
  registeredList = [];
  page = {
    'page': 1, 'limit': 10,'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance':'','isEatPork':'','paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': ''
  };
  birthDayIfInvalid;
  constructor(
    private _teamService: TeamsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _inviteService: InvitesService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private Upload: NgxfUploaderService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _eventsService: EventsService, 
    private _adapter: DateAdapter<Date>,

  ) { }

  ngOnInit(): void {
    
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    // this.getMasterdata(this._arouter.snapshot.paramMap.get('team'))

    this.invitationForm = this._formBuilder.group({
      parentTerms                                 : [false],
      parentFname                                 : [""],
      parentGender                                : [""],
      parentLastname                              : [""],
      parentRegistrationDeadline                  : [""],
      parentIsEatPork                             : ["Ja"],
      parentMobile                                : [""],
      parentMobile2                               : [""],
      parentEmail                                 : [""],
      parentBirthday                              : ["",[Validators.required]],
      parentNotes                                 : [""],
      parentChargeType                            : ["Complete Payment"],
      // insurance                                  : ["Nein"],
      parentCancellationInsurance                 : ["Nein"],
      parentSelectedInvitation                    : [""]

    })

    this._teamService.getAllTeams({ 'filter': 'junioren', 'key': 'trialTrainingSequence', 'sort': 1 }).subscribe(response=>{
      this.teamsCategories=response;
      // console.log('teamsCategories==>',this.teamsCategories);
      
      
    })
    this.getMasterdata();

  

  }



  getInvitation(token: string, team: string) {
    this._inviteService.getInvitation(token, team)
        .subscribe(data => {
            this.loading = false;
            this.invitation = data;
            this.invitationForm.patchValue(this.invitation)
            this._changeDetectorRef.markForCheck()
        },
        error => {
            this.loading = false;
            this.notFoundError = true;
        }
    );
}


getPage() {
  this.page.event = 'trainingslager2024';
  this.loading = true;
  this.page.limit=0;
  this.registeredList=[];
  this._eventsService.getInvitationsForTrainers(this.page)
      .subscribe(data => {
          this.page = data.page;
          
          this.invitationsList = data.data;
         
          for(let invite of this.invitationsList){
            if(invite.filled){
              this.registeredList.push(invite)
            }
          }
          this.invitationForm.patchValue({
            selectedInvitation:'',
          })
          
          this.loading = false;
          this._changeDetectorRef.markForCheck();
      });

}

getMasterdata() {
    this._inviteService.getInvitationMasterdata('trainingslager2024', 'Ba')
        .subscribe(data => {
            this.loading2 = false;
            this.masterdata = data;
            // console.log('masterdata==>',this.masterdata);
            
        },
        error => {
            this.loading2 = false;
            this.notFoundError = true;
        }
    );
}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


  
  ngAfterViewInit() {
    this.signPad = new SignaturePad(this.signaturePadElement.nativeElement);
  }
  /*It's work in devices*/
  startSignPadDrawing(event: Event) {
  
  }
  /*It's work in devices*/
  movedFinger(event: Event) {
    
  }
  /*Undo last step from the signature*/
  undoSign() {
    const data = this.signPad.toData();
    if (data) {
      data.pop(); // remove the last step
      this.signPad.fromData(data);
    }
  }
  /*Clean whole the signature*/
  clearSignPad() {
    this.signPad.clear();
  }
  /*Here you can save the signature as a Image*/
  saveSignPad() {
    const base64ImageData = this.signPad.toDataURL();
   
    //Here you can save your signature image using your API call.
  }

  checkInsurance(){  
    if(this.invitationForm.value.parentCancellationInsurance=='Ja'){
      this.CHF=800;
      this.CHF2=450;
    }else {
      this.CHF=750;
      this.CHF2=425;
    }
  }

  async drawComplete() {
    // will be notified of szimek/signature_pad's onEnd event
    this.fileURL = this.signPad.toDataURL();
    const base64Response = await fetch(this.fileURL);
      const blob = await base64Response.blob();
      this.signImage = this.blobToFile(blob, 'playerSignature.png');
    this.signatureUpload()
  
  }

  blobToFile(theBlob: Blob, fileName: string) {
    return new File([theBlob], fileName, { lastModified: new Date().getTime(), type: theBlob.type });
  }
  signatureUpload(){
    this.upload();
  }
  upload() {
    // if (this.signImage) {
     
      
      this.isUploading = true;
      const id = (this.invitation._id || 'newsignature');
      this.Upload.upload({
        url: this._inviteService.getInvitationSignatureParentUrl() + id, // picture upload API
        filesKey: 'invitationPicture', // Option
        files: this.signImage,
        process: true
        
        
      }).subscribe(
        (event: UploadEvent) => {                    
          this.progress = event.percent;
          console.log('event==>',event);
          
          if (event.status === UploadStatus.Completed) {
            if (event.data && event.data.id) {
              this.invitation = event.data;
            } else {
              this.invitation.signatureParentImageURL = event.data.signatureParentImageURL;
              this.invitation.signatureParentImageDest = event.data.signatureParentImageDest;
            }
            // this._toasterService.onSuccess('Signature uploaded', 'Success','Success');
            //this.fileURL = '';
          }
        },
        (err) => {
         // console.log(err);
          //this.toastr.onError('Signature cannot be uploaded', 'Error');
        },
        () => {
          this.isUploading = false;
          console.log('complete');
        });
    // }
  }
  
  onSubmit() {   
    if(!this.invitationForm.value.parentBirthday){
      this.birthDayIfInvalid=this.getDOB(this.birthDayIfInvalid);
      this.invitationForm.patchValue({
        parentBirthday:this.birthDayIfInvalid
      })
    }    
    let finalobj=this.invitationForm.value;
    finalobj._id=this.invitation._id;
    if(this.invitationForm.invalid){
      if(!this.invitationForm.value.parentBirthday){
        this._toasterService.onError(`Bitte wählen Sie das richtige Geburtsdatumsformat oder wählen Sie aus dem Kalender.`, 'Error','Error');
      }
      return
    }
   
  
    
    
        
    this._inviteService.updateInvitationFamily(finalobj, this.teamName).subscribe(
        response => {
          
          this._toasterService.onSuccess('Vielen Dank für die Anmeldung. Wir melden uns in Kürze per Email.','Succcess','success')
            this.confirmed = true;
            setTimeout(() => {
                window.location.href = 'https://fcog.ch/'
            }, 3000);
        },
        error => {
          console.log('error==>',error);
          
          let date;
          if(error.error.date){
            date=moment(error.error.date).format('DD.MM.YYYY / HH.mm')
            // console.log('date==>',date);
      
          }
          
            this._toasterService.onError(`Du hast Dich bereits am ${date} für das Trainingslager 2024 registriert.`, 'Error','Error');
        }
    );
  }


  selectTeam(event){
    this.page.teamName=event.target.value;
    this.teamName=event.target.value;
    this.getPage()
  }

  selectInvitation(event){
    let id=event.target.value;
    this.invitation=this.registeredList.find(invitation=>invitation._id==id);
    
  }

  getBirthday(event){
    this.birthDayIfInvalid=event.target.value;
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
}
