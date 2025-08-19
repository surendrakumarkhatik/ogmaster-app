import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Address } from 'ngx-google-places-autocomplete/objects/address';
import SignaturePad from 'signature_pad';
import { UserBasicService, UsersBasicData } from 'src/app/core/services/user-basic.service';
import { germanList } from 'src/app/shared/germanlist';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {


  @Input()
  mode
  @Input()
  names
  @Input()
  url
  @Input()
  method
  @Input()
  multiple
  @Input()
  disabled
  @Input()
  accept
  @Input()
  maxFileSize
  @Input()
  auto = true
  @Input()
  withCredentials
  @Input()
  invalidFileSizeMessageSummary
  @Input()
  invalidFileSizeMessageDetail
  @Input()
  invalidFileTypeMessageSummary
  @Input()
  invalidFileTypeMessageDetail
  @Input()
  previewWidth
  @Input()
  chooseLabel = 'Choose'
  @Input()
  uploadLabel = 'Upload'
  @Input()
  cancelLabel = 'Cance'
  @Input()
  customUpload
  @Input()
  showUploadButton
  @Input()
  showCancelButton
  @Input()
  dataUriPrefix
  @Input()
  deleteButtonLabel
  @Input()
  deleteButtonIcon = 'close'
  @Input()
  showUploadInfo

  /**
   * file 1
   */


  @ViewChild('fileUpload')
  fileUpload: ElementRef
  inputFileName: string
  @Input()
  files: File[] = []



  /**
   * file 2
   */

  @ViewChild('fileUpload2')
  fileUpload2: ElementRef
  inputFileName2: string
  @Input()
  files2: File[] = []

   /**
   * file 3
   */

   @ViewChild('fileUpload3')
   fileUpload3: ElementRef
   inputFileName3: string
   @Input()
   files3: File[] = []
  /**
   * file end 
   */



  signPad: any;
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: any;
  signImage: any;

  ngAfterViewInit() {
    this.signPad = new SignaturePad(this.signaturePadElement.nativeElement);
  }
  /*It's work in devices*/
  startSignPadDrawing(event: Event) {
    console.log(event);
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
    this.signImage = base64ImageData;
    //Here you can save your signature image using your API call.
  }

  // file 1
  onClick(event) {
    if (this.fileUpload)
      this.fileUpload.nativeElement.click()
  }
  onInput(event) {
  }
  onFileSelected(event) {
    let files = event.dataTransfer ? event.dataTransfer.files : event.target.files;
    console.log('event::::::', event)
    for (let i = 0; i < files.length; i++) {
      let file = files[i];

      //if(!this.isFileSelected(file)){
      if (this.validate(file)) {
        //      if(this.isImage(file)) {
        file.objectURL = this.sanitizer.bypassSecurityTrustUrl((window.URL.createObjectURL(files[i])));
        //      }
        if (!this.isMultiple()) {
          this.files = []
        }
        this.files.push(files[i]);
        //  }
      }
      //}
    }
  }

  removeFile(event: any, file: any) {
    let ix
    if (this.files && -1 !== (ix = this.files.indexOf(file))) {
      this.files.splice(ix, 1)
      this.clearInputElement()
    }
  }

  validate(file: File) {
    for (const f of this.files) {
      if (f.name === file.name
        && f.lastModified === file.lastModified
        && f.size === f.size
        && f.type === f.type
      ) {
        return false
      }
    }
    return true
  }

  clearInputElement() {
    this.fileUpload.nativeElement.value = ''
  }


  isMultiple(): boolean {
    return this.multiple
  }

  // file 2
  onClick2(event) {
    if (this.fileUpload2)
      this.fileUpload2.nativeElement.click()
  }
  onInput2(event) {
  }

  onFileSelected2(event) {
    let files = event.dataTransfer ? event.dataTransfer.files : event.target.files;
    console.log('event::::::', event)
    for (let i = 0; i < files.length; i++) {
      let file = files[i];

      //if(!this.isFileSelected(file)){
      if (this.validate2(file)) {
        //      if(this.isImage(file)) {
        file.objectURL = this.sanitizer.bypassSecurityTrustUrl((window.URL.createObjectURL(files[i])));
        //      }
        if (!this.isMultiple2()) {
          this.files2 = []
        }
        this.files2.push(files[i]);
        //  }
      }
      //}
    }
  }

  removeFile2(event: any, file: any) {
    let ix
    if (this.files2 && -1 !== (ix = this.files2.indexOf(file))) {
      this.files2.splice(ix, 1)
      this.clearInputElement2()
    }
  }

  validate2(file: File) {
    for (const f of this.files2) {
      if (f.name === file.name
        && f.lastModified === file.lastModified
        && f.size === f.size
        && f.type === f.type
      ) {
        return false
      }
    }
    return true
  }

  clearInputElement2() {
    this.fileUpload2.nativeElement.value = ''
  }


  isMultiple2(): boolean {
    return this.multiple
  }

  // file 3
  onClick3(event) {
    if (this.fileUpload3)
      this.fileUpload3.nativeElement.click()
  }
  onInput3(event) {
  }

  onFileSelected3(event) {
    let files = event.dataTransfer ? event.dataTransfer.files : event.target.files;
    console.log('event::::::', event)
    for (let i = 0; i < files.length; i++) {
      let file = files[i];

      //if(!this.isFileSelected(file)){
      if (this.validate3(file)) {
        //      if(this.isImage(file)) {
        file.objectURL = this.sanitizer.bypassSecurityTrustUrl((window.URL.createObjectURL(files[i])));
        //      }
        if (!this.isMultiple3()) {
          this.files3 = []
        }
        this.files3.push(files[i]);
        //  }
      }
      //}
    }
  }

  removeFile3(event: any, file: any) {
    let ix
    if (this.files3 && -1 !== (ix = this.files3.indexOf(file))) {
      this.files3.splice(ix, 1)
      this.clearInputElement3()
    }
  }

  validate3(file: File) {
    for (const f of this.files3) {
      if (f.name === file.name
        && f.lastModified === file.lastModified
        && f.size === f.size
        && f.type === f.type
      ) {
        return false
      }
    }
    return true
  }

  clearInputElement3() {
    this.fileUpload3.nativeElement.value = ''
  }


  isMultiple3(): boolean {
    return this.multiple
  }
  // file end


  probeTrainingForm: FormGroup
  showForm: boolean = false;
  selectedRedio: any = '';

  currentUser: { admin: any, role: string };



  options: any = {
    componentRestrictions: {
      country: ['CH'], // Specify the desired country code
    },
    fields: ["address_components", "geometry"],
    bounds: undefined, // You can specify bounds if needed
    strictBounds: false, // Whether to strictly enforce bounds
    origin: null, // You can specify the origin if needed
  };
  goolePostcode: any;
  gooleCity: any;

  countries = [];

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private sanitizer: DomSanitizer,
    private _adapter: DateAdapter<Date>,
  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.currentYear = new Date().getFullYear();
    this.countries = germanList.countriesAndCodes;
    this.probeTrainingForm = this._formBuilder.group({
      address: ["", [Validators.required,]],
      postcode: ["", [Validators.required,]],
      city: ["", [Validators.required]]
    });
  }



  currentYear: number;



  ngOnDestroy(): void { }

  handleAddressChange(address: Address) {
    [this.goolePostcode, this.gooleCity] = this.sUtils.autocompleteAddressByGoogle(address);

    this.probeTrainingForm.patchValue({
      postcode: this.goolePostcode,
      city: this.gooleCity
    });
    console.log("goolePostcode :=>", this.goolePostcode);
    console.log("gooleCity :=>", this.gooleCity);

  }
}
