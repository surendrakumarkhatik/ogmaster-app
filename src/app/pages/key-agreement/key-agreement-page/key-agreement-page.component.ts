import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { Router, ActivatedRoute } from '@angular/router';
import { KeyAgreementService } from 'src/app/modules/key-agreements/key-agreements.service';
import { KeyAgreement } from 'src/app/modules/key-agreements/key-agreements.types';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { ToastService } from 'src/app/shared/toast.service';
import { NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import SignaturePad from 'signature_pad';


@Component({
  selector: 'app-key-agreement-page',
  templateUrl: './key-agreement-page.component.html',
  styleUrls: ['./key-agreement-page.component.scss'],
  providers: [TeamsService,]
})
export class KeyAgreementPageComponent implements OnInit {
  keyAgreementForm: FormGroup;
  keyAgreement: KeyAgreement;
  keyAgreementtStatus: string;
  today: number = Date.now();
  progress = 0;
  fileURL: string;
  tempFile: File;
  isUploading = false;
  formSubmitted = false;
  signPad: any;
  isSignaturePad:boolean=true;
  formSubmitted2 = false;

  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: ElementRef<HTMLCanvasElement>;
  signImage: any;

  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt', 'type': 'junioren' };

  constructor(
    private _adapter: DateAdapter<Date>,
    private _changeDetectorRef: ChangeDetectorRef,
    private _teamService: TeamsService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private Upload: NgxfUploaderService,
    private _keyAgreementService: KeyAgreementService,

  ) { }

  ngOnInit(): void {


    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    if (this._arouter.snapshot.paramMap.get('token')) {
      const token = this._arouter.snapshot.paramMap.get('token')

      this.getKeyAgreement(token)
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.signPad = new SignaturePad(this.signaturePadElement.nativeElement);
    }, 2000);

    this._changeDetectorRef.markForCheck();
  }

  async drawComplete() {
    // will be notified of szimek/signature_pad's onEnd event
    this.fileURL = this.signPad.toDataURL();
    const base64Response = await fetch(this.fileURL);
    const blob = await base64Response.blob();
    this.signImage = this.blobToFile(blob, 'playerSignature.png');
    // this.signatureUpload()

  }

  getKeyAgreement(token: string) {
    this._keyAgreementService.getKeyAgreementRef(token).subscribe(keyAgreement => {
      this.keyAgreement = keyAgreement;
      this.keyAgreementtStatus = this.keyAgreement.status;
      this.isSignaturePad=!this.keyAgreement.isSigned;
      console.log('status==>',this.keyAgreementtStatus)

    })

  }



  onClickButton(response: string) {
    this.keyAgreementtStatus = response;
  }

  upload(type: String) {
    if (this.fileURL && type === 'pic') {
      this.isUploading = true;
      const id = this.keyAgreement._id
      this.Upload.upload({
        url: this._keyAgreementService.getSignaturePictureUrl() + id, // picture upload API
        fields: { // Option
          id: id
        },
        filesKey: 'signatureImage', // Option
        files: this.signImage,
        process: true
      }).subscribe(
        (event: UploadEvent) => {
          this.progress = event.percent;
          if (event.status === UploadStatus.Completed) {
            this.formSubmitted = true;
            this.keyAgreementtStatus='Successful'
            // this.keyAgreement.isSigned=true;
            this.isSignaturePad=this.keyAgreement.isSigned;

            this._toasterService.onSuccess('Schlüsselvereinbarung wurde erfolgreich unterschrieben.', 'Erfolgreich', 'Erfolgreich');
            this.fileURL = '';
            setTimeout(() => {
              window.location.href = 'https://fcog.ch/'
            }, 3000);
          }
        },
        (err) => {
          console.log(err);
          this._toasterService.onError('Die Signatur kann nicht hochgeladen werden', 'Error', 'Error');
        },
        () => {
          this.isUploading = false;
          console.log('complete');
        });
    }
  }

  /*Clean whole the signature*/
  clearSignPad() {
    this.signPad.clear();
  }
  /*Undo last step from the signature*/
  undoSign() {
    const data = this.signPad.toData();
    if (data) {
      data.pop(); // remove the last step
      this.signPad.fromData(data);
    }
  }

  blobToFile(theBlob: Blob, fileName: string) {
    return new File([theBlob], fileName, { lastModified: new Date().getTime(), type: theBlob.type });
  }


  onReactiveFormSubmit() {
    this.upload('pic');
  }

}
