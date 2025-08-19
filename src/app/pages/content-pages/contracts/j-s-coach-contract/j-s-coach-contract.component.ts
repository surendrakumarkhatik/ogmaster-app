import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import SignaturePad from 'signature_pad';
import { Juniorentrainer } from 'src/app/modules/contract-management/junior-trainer.types';
import { MitgliederService } from 'src/app/modules/mitglieder/mitglieder.service';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-j-s-coach-contract',
  templateUrl: './j-s-coach-contract.component.html',
  styleUrls: ['./j-s-coach-contract.component.scss'],
  providers: [MitgliederService]

})
export class JSCoachContractComponent implements OnInit {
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

  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: ElementRef<HTMLCanvasElement>;
  signImage: any;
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

  onGetData(token: string) {
    this._mitgliederService.getContracted(token)
      .subscribe(data => {
        this.contract = data;
        this.flatRateCharges = this.contract.flatRateCharges.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");
      }, error => {
        this.contract = null;
      })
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


  signatureUpload() {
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
