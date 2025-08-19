import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TeamsService } from '../../teams/teams.service';
import SignaturePad from 'signature_pad';
import { ActivatedRoute, Router } from '@angular/router';
import { InvitesService } from '../invite.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import * as moment from 'moment';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-trainingslagerform-list',
  templateUrl: './trainingslagerform-list.component.html',
  styleUrls: ['./trainingslagerform-list.component.scss'],
  providers: [TeamsService, InvitesService, ToastService]
})
export class TrainingslagerformListComponent implements OnInit {

  date: Date;
  invitation = <any>{};
  masterdata = <any>{
    instructions: [{ content: "", label: "" },]
  };
  loading: boolean;
  loading2: boolean;
  notFoundError: boolean;
  token: string;
  confirmed: Boolean;
  teamName: string;
  invitationForm: FormGroup
  signPad: any;
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: any;
  signImage: any;
  signUrl: any;
  fileURL;
  CHF = 850;
  CHF2 = 425;
  CHF3 = 450;
  isUploading = false;
  // file 1
  progress = 0;
  title;
  registrationdeadline;
  paymentdeadline;
  paymentstart;
  masterdataName;
  onInput(event) {
  }


  teamsCategories = [];
  constructor(
    private _teamService: TeamsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _inviteService: InvitesService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private Upload: NgxfUploaderService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _adapter: DateAdapter<Date>,


  ) { }

  ngOnInit(): void {

    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    // this.getMasterdata(this._arouter.snapshot.paramMap.get('team'))
    this._arouter.data.subscribe(data => {
      this.title = data['title'];
      if (this.title == 'Trainingslager 2024') {
        this.registrationdeadline = '16.10.2023'
        this.paymentstart = '31.10.2023'
        this.masterdataName='trainingslager2024'
        this.paymentdeadline = '31.11.2023'
      } else if (this.title == 'Trainingslager 2025') {
        this.registrationdeadline = '10.11.2024'
        this.paymentstart = '30.11.2024'
        this.paymentdeadline = '20.12.2024'
        this.masterdataName='trainingslager2025'
      }


    });

    this.invitationForm = this._formBuilder.group({
      terms: [false],
      fname: [""],
      lastname: [""],
      registrationDeadline: [""],
      isEatPork: ["Nein"],
      mobile: [""],
      mobile2: [""],
      team: [""],
      birthday: [""],
      notes: [""],
      chargeType: ["Complete Payment"],
      // insurance                             : ["Nein"],
      cancellationInsurance: ["Nein"],

    })

    this._teamService.getAllTeams({ 'filter': 'junioren', 'key': 'trialTrainingSequence', 'sort': 1 }).subscribe(response => {
      this.teamsCategories = response;

    })
    // this.titleService.setTitle('F.C. Red Star Zürich Trainingslager 2023');
    if (this._arouter.snapshot.paramMap.get('token')) {
      this.loading = true;
      this.loading2 = true;
      this.onGetData(this._arouter.snapshot.paramMap.get('team'), this._arouter.snapshot.paramMap.get('token'));

    }
    this.checkInsurance()
  }

  onGetData(team: string, token: string) {
    this.teamName = team;
    this.getMasterdata(team);
    this.getInvitation(token, team);
  }


  getInvitation(token: string, team: string) {
    this._inviteService.getInvitation(token, team)
      .subscribe(data => {
        this.loading = false;
        this.invitation = data;
        this.invitation.birthday=moment(this.invitation.birthday).format('YYYY-MM-DD')
        // console.log('invitation==>',this.invitation);
        this.invitationForm.patchValue(this.invitation)
        this._changeDetectorRef.markForCheck()
      },
        error => {
          this.loading = false;
          this.notFoundError = true;
        }
      );
  }

  getMasterdata(team: string) {
    this._inviteService.getInvitationMasterdata(this.masterdataName, team)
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

  ngOnDestroy(): void { }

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

  checkInsurance() {
    if (this.title == 'Trainingslager 2024') {
      if (this.invitationForm.value.cancellationInsurance == 'Ja') {
        this.CHF = 900;
        this.CHF2 = 450;

      } else {
        this.CHF = 850;
        this.CHF2 = 425;
      }
      this.CHF3 = 450;
    } else if (this.title == 'Trainingslager 2025') {

      if (this.invitationForm.value.cancellationInsurance == 'Ja') {
        this.CHF = 950;
        this.CHF2 = 475;
        this.CHF3 = 475;
      } else {
        this.CHF = 900;
        this.CHF2 = 450;
        this.CHF3 = 450;
      }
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
  signatureUpload() {
    this.upload();
  }
  upload() {
    // if (this.signImage) {


    this.isUploading = true;
    const id = (this.invitation._id || 'newsignature');
    this.Upload.upload({
      url: this._inviteService.getInvitationSignatureUrl() + id, // picture upload API
      filesKey: 'invitationPicture', // Option
      files: this.signImage,
      process: true


    }).subscribe(
      (event: UploadEvent) => {
        this.progress = event.percent;
        if (event.status === UploadStatus.Completed) {
          if (event.data && event.data.id) {
            this.invitation = event.data;
          } else {
            this.invitation.signatureImageURL = event.data.signatureImageURL;
            this.invitation.signatureImageDest = event.data.signatureImageDest;
          }
          //this.toastr.onSuccess('Signature uploaded', 'Success');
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
    let finalobj = this.invitationForm.value;
    finalobj._id = this.invitation._id;
    // console.log('filled==>',this.invitation.filled);
    let date;
    if (this.invitation.filled) {
      date = moment(this.invitation.filled).format('DD.MM.YYYY / HH.mm')
      // console.log('date==>',date);

    }



    this._inviteService.updateInvitation(finalobj, this.teamName).subscribe(
      response => {
        // console.log('respomse==>',response);

        this._toasterService.onSuccess('Vielen Dank für die Anmeldung. Wir melden uns in Kürze per Email.', 'Succcess', 'success')
        this.confirmed = true;
        setTimeout(() => {
          window.location.href = 'https://fcog.ch/'
        }, 3000);
      },
      error => {

        this._toasterService.onError(`Du hast Dich bereits am ${date} für das Trainingslager 2024 registriert.`, 'Error', 'Error');
      }
    );
  }
}
