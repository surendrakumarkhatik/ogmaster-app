import { Component, OnInit,AfterViewInit ,TemplateRef, ViewChild ,ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Juniorentrainer } from 'src/app/modules/contract-management/junior-trainer.types';
import { MitgliederService } from 'src/app/modules/mitglieder/mitglieder.service';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import SignaturePad from 'signature_pad';

@Component({
  selector: 'app-pauschalspesen-contract',
  templateUrl: './pauschalspesen-contract.component.html',
  styleUrls: ['./pauschalspesen-contract.component.scss'],
  providers: [MitgliederService]
})
export class PauschalspesenContractComponent implements OnInit,AfterViewInit {
  signPad: any;

  member = <any>{
    'contract': {
      'flatRateCharges': ''
    }
  };
  regularForm: FormGroup;
  contract: Juniorentrainer;
  salutation: string;
  today: number = Date.now();
  iban: string;
  ahvNr: string;
  flatRateCharges: string;
  progress = 0;
  fileURL: string;
  isUploading = false;
  formSubmitted = false;
  signaturePadOptions: Object = { // passed through to szimek/signature_pad constructor
    'minWidth': 1,
    'canvasWidth': 500,
    'canvasHeight': 150
  };
  
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: ElementRef<HTMLCanvasElement>;
  signImage:any;
  constructor(
    private _toasterService: ToastService,
    private _mitgliederService: MitgliederService,
    private _arouter: ActivatedRoute,
    private _router: Router,
    private Upload: NgxfUploaderService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }

  ngOnInit(): void {
    if (this._arouter.snapshot.paramMap.get('token')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('token'));
    }
    this._changeDetectorRef.markForCheck();
  }

    
  ngAfterViewInit() {
   setTimeout(() => {
    this.signPad = new SignaturePad(this.signaturePadElement.nativeElement);
   }, 2000);

    this._changeDetectorRef.markForCheck();
  }


  onGetData(token: string) {
    this._mitgliederService.getContracted(token)
      .subscribe(data => {
        this.contract = data;

        if (this.contract.user._id.gender === 'Männlich') {
          this.salutation = 'Herr';
        } else {
          this.salutation = 'Frau';
        }


        if (this.contract.user._id.ahvNr) {
          this.ahvNr = this.contract.user._id.ahvNr;
        } else {
          this.ahvNr = 'N.A.';
        }

        // this.flatRateCharges = this.contract.flatRateCharges.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");
      }, error => {
        this.contract = null;
      })
  }


  onReactiveFormSubmit() {
    this.upload('pic');
  }


  upload(type: String) {
    if (this.fileURL && type === 'pic') {
      this.isUploading = true;
      const id = this.contract._id
      this.Upload.upload({
        url: this._mitgliederService.getContractSignaturePictureUrl() + id, // picture upload API
        fields: { // Option
          id: id
        },
        filesKey: 'contractSignaturePicture', // Option
        files: this.signImage,
        process: true
      }).subscribe(
        (event: UploadEvent) => {
          this.progress = event.percent;
          if (event.status === UploadStatus.Completed) {
            this.formSubmitted = true;

            this._toasterService.onSuccess('Vertrag wurde erfolgreich unterschrieben.', 'Erfolgreich', 'Erfolgreich');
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

  async drawComplete() {
    // will be notified of szimek/signature_pad's onEnd event
    this.fileURL = this.signPad.toDataURL();
    // console.log('fileurl==>', this.fileURL);
    const base64Response = await fetch(this.fileURL);
      const blob = await base64Response.blob();
      this.signImage = this.blobToFile(blob, 'playerSignature.png');
    // this.signatureUpload()
  
  }
 
  signatureUpload() {
    this.upload('pic');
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

  fixCharges(price){
    if(price){
      price=price.toFixed(2);
      return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'")
    }else{
      return;
    }

  }

}
