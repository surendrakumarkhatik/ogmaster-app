import { Component, OnInit,AfterViewInit ,TemplateRef, ViewChild ,ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { Team } from 'src/app/modules/teams/teams.types';
import { InventerlisteMannschaftenService } from './inventerliste-mannschaften.service';
import { ToastService } from 'src/app/shared/toast.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import SignaturePad from 'signature_pad';
@Component({
  selector: 'app-inventerliste-mannschaften',
  templateUrl: './inventerliste-mannschaften.component.html',
  styleUrls: ['./inventerliste-mannschaften.component.scss'],
  providers:[TeamsService,]
})
export class InventerlisteMannschaftenComponent implements OnInit {
  inventorForm:FormGroup;
  teamsList:Team[];
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt','type':'junioren' };


  signaturePadOptions: Object = { // passed through to szimek/signature_pad constructor
    'minWidth': 1,
    'canvasWidth': 500,
    'canvasHeight': 150
  };
  signPad: any;
  progress = 0;
  fileURL: string;
  isUploading = false;
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: ElementRef<HTMLCanvasElement>;
  signImage:any;
  formSubmitted = false;
  shirts:FormArray;
  overCoat:FormArray;
  hosen:FormArray;
  today: number = Date.now();

  constructor(
    private _adapter: DateAdapter<Date>,
    private _changeDetectorRef: ChangeDetectorRef,
    private _teamService: TeamsService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private Upload: NgxfUploaderService,
    private _inventerlisteMannschaftenService: InventerlisteMannschaftenService,

  ) { }

  ngOnInit(): void {

    this.inventorForm=this._formBuilder.group({
      team                      :[""],
      tenuehersteller           :[""],
      tenusponsor               :[""],
      shirtSoll                 :[""],
      shirtIst                  :[""],
      hosenSoll                 :[""],
      hosenIst                  :[""],
      sockenSoll                :[""],
      sockenIst                 :[""],
      trainingBallSoll          :[""],
      trainingBallIst           :[""],
      // drinkingBottleSoll        :[""],
      // drinkingBottleIst         :[""],
      colorOverCoatSoll         :[""],
      colorOverCoatIst          :[""],
      matchBallSoll             :[""],
      matchBallIst              :[""],
      miscellaneous             :[""],
      shirts                    :this._formBuilder.array([ this.createShirts() ]),
      // shirtNoSize               :[""],
      hosenSize                 :[""],
      socken                    :[""],
      stulpen                   :[""],
      trainingBall              :[""],
      miscellaneous2            :[""],
      matchBall                 :[""],
      remark                    :[""],
      vorname                   :[""],
      signatureImageURL         :[""],
      signatureImageDest        :[""],
      submitDate                :[new Date()],
      overCoat                  :this._formBuilder.array([ this.createOverCoat() ]),
      hosen                     :this._formBuilder.array([ this.createHosen() ]),
 
      
    })
    
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    if (this._arouter.snapshot.paramMap.get('token')) {
      this.getTeams(this._arouter.snapshot.paramMap.get('token'));
    }
    this.shirts = this.inventorForm.get("shirts") as FormArray;
    this.overCoat = this.inventorForm.get("overCoat") as FormArray;
    this.hosen = this.inventorForm.get("hosen") as FormArray;

  }

  ngAfterViewInit() {
    setTimeout(() => {
     this.signPad = new SignaturePad(this.signaturePadElement.nativeElement);
    }, 2000);
 
     this._changeDetectorRef.markForCheck();
   }


  getTeams(token){

    this._teamService.getTeamForTrainers({token:token}).subscribe(team=>{
      // console.log('team==>',team);
      this.inventorForm.patchValue(team)
      this.inventorForm.patchValue({
        team:team.name,
        vorname:team.verantwortlicher,
      })

    })

  }




  onReactiveFormSubmit(isDeleteAction){

    if(this.inventorForm.invalid){
      Object.keys(this.inventorForm.controls)
      .forEach( control => {
          if (this.inventorForm.controls[control].invalid) {
            console.log('control invalid in inventorForm ==>', control);
          }
      }) 
      
      return
    }

    let finalobj=this.inventorForm.value;
    console.log('finalobj =', finalobj)
    let fn=this._inventerlisteMannschaftenService.createInventerListe(finalobj)

    fn.subscribe(
      response => {
        setTimeout(() => {
          window.location.href = 'https://fcog.ch/'
        }, 3000);
        this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');
      },
      error => {
        this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
      }
    );
  }


  onNumberChange(value,type,min,max){
    let data={};
    // console.log('value==>',value,type,min,max);
    if(value && value>max){
      data[type]=max;
      this.inventorForm.patchValue(data)
    } else if(value && value<min) {
      data[type]=min;
      this.inventorForm.patchValue(data)
    }

  }

  onNumberChange2(value,type,arrayName,index,min,max){
    let data={};
    // console.log('value==>',value,type,arrayName,index,min,max);
    if(value && value>max){
      data[type]=max;
    } else if(value && value<min) {
      data[type]=min; 
    } else{
      data[type]=value
    }
    if(arrayName=='shirts'){
      this.shirts.at(index).patchValue(data)
    }else if(arrayName=='overCoat'){
        this.overCoat.at(index).patchValue(data)
    } else if(arrayName=='hosen'){
      this.hosen.at(index).patchValue(data)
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

  upload(type: String) {
    if (this.fileURL && type === 'pic') {
      this.isUploading = true;
      this.Upload.upload({
        url: this._inventerlisteMannschaftenService.getInventerListSignaturePictureUrl(), // picture upload API
        fields: { // Option
          // id: id
        },
        filesKey: 'inventerSignaturePicture', // Option
        files: this.signImage,
        process: true
      }).subscribe(
        (event: UploadEvent) => {
          this.progress = event.percent;
          // console.log('event==>',event.data)
          if (event.status === UploadStatus.Completed) {
            this.formSubmitted = true;
            this.inventorForm.patchValue(event.data)
            this.onReactiveFormSubmit(false)
            this._toasterService.onSuccess('Vertrag wurde erfolgreich unterschrieben.', 'Erfolgreich', 'Erfolgreich');
            this.fileURL = '';
            // setTimeout(() => {
            //   window.location.href = 'https://fcog.ch/'
            // }, 3000);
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


  blobToFile(theBlob: Blob, fileName: string) {
    return new File([theBlob], fileName, { lastModified: new Date().getTime(), type: theBlob.type });
  }


   /**
     * Creates a new form group for Shirts
     */
   createShirts(): FormGroup {
    return this._formBuilder.group({
        shirtNoSize     : [""],
        shirtNo         : [""],
       
      });
    }

    

  addShirts() {
      this.shirts = this.inventorForm.get("shirts") as FormArray;
      this.shirts.push(this.createShirts());
  }

  removeShirts(sheduleIndex: number) {
      this.shirts = this.inventorForm.get("shirts") as FormArray;
      this.shirts.removeAt(sheduleIndex);
  }

   /**
     * Creates a new form group for Shirts
     */
   createHosen(): FormGroup {
    return this._formBuilder.group({
        hosenSize       : [""],
        hosenNo         : [""],
       
      });
    }

    

  addHosen() {
      this.hosen = this.inventorForm.get("hosen") as FormArray;
      this.hosen.push(this.createHosen());
  }

  removeHosen(sheduleIndex: number) {
      this.hosen = this.inventorForm.get("hosen") as FormArray;
      this.hosen.removeAt(sheduleIndex);
  }
   /**
     * Creates a new form group for Shirts
     */
   createOverCoat(): FormGroup {
    return this._formBuilder.group({
      overCoatColour            :[""],
      overCoatSize              :[""],
      overCoatNumber            :[""],
      });
    }

    

  addOverCoat() {
      this.overCoat = this.inventorForm.get("overCoat") as FormArray;
      this.overCoat.push(this.createOverCoat());
  }

  removeOverCoat(sheduleIndex: number) {
      this.overCoat = this.inventorForm.get("overCoat") as FormArray;
      this.overCoat.removeAt(sheduleIndex);
  }

}
