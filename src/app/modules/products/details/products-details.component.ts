import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { ProductsService } from '../../orders/orders.service';
import { Product } from '../products.types';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';


@Component({
  selector: 'app-products-details',
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.scss']
})
export class ProductsDetailsComponent implements OnInit {
  productForm: FormGroup;
  clubTypeahead = new EventEmitter<string>();
  variations: FormArray;
  isEdit: boolean = false;
  product: Product = {
    name: "",
    code: "",
    initialen: false,
    initialenPrice: 0,
    description: "",
    additionalInfo: "",
  }
  progress = 0;
  isUploading = false;
  fileURL;
  tempFile;
  loading: boolean;
  productImageURL: string = '';
  productImageURLType: string = '';
  productImageDest: string = '';
  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _adapter: DateAdapter<Date>,
    private _productService: ProductsService,
    private Upload: NgxfUploaderService,

  ) { }

  ngOnInit(): void {

    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    } else {
    }

    this.productForm = this._formBuilder.group({
      name: ["", [Validators.required]],
      code: [""],
      club: [""],
      category: [""],
      initialen: [false],
      initialenPrice: [""],
      description: [""],
      additionalInfo: [""],
      variations: this._formBuilder.array([this.createVariations()]),

    });
  }



  onGetData(id) {
    this._productService.getProductById(id)
      .subscribe(data => {
        this.isEdit = true;
        this.product = data;
        console.log('product==>', this.product);
        this.productImageURL = this.product.productImageURL;


        this.productForm.patchValue(this.product);

        this.variations = this._formBuilder.array([]);
        for (let variation of this.product.variations) {
          const formGroup = this._formBuilder.group(variation);
          this.variations.push(formGroup);
        }
        this.productForm.setControl("variations", this.variations);
        this._changeDetectorRef.markForCheck();

      })
  }





  /**
   * Creates a new form group for schedule
   */
  createVariations(): FormGroup {
    return this._formBuilder.group({
      size: [""],
      price: [""],
      costs: [""],
    });
  }

  addVariations() {
    this.variations = this.productForm.get("variations") as FormArray;
    this.variations.push(this.createVariations());
  }

  removeVariations(variationsIndex: number) {
    this.variations = this.productForm.get("variations") as FormArray;
    this.variations.removeAt(variationsIndex);
  }

  
  cancel() {
    this.fileURL = '';
    this.tempFile = null;
  }
  
    async getFile(file: File | FileError |any, uploadFor: string) {
        if (!(file instanceof File)) {
            
            this.alertError(file);
            return;
        }
            this.tempFile = file;
            this.productImageURLType = file.name.split('.').pop();

            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);

            fileReader.onload = (e) => {
                this.fileURL = fileReader.result;
                // console.log('imageURL==>', this.fileURL);

                this._changeDetectorRef.markForCheck();
            }
        
      }

   /**
     * Handles file errors
     *
     * @param msg
     */
    alertError(msg: FileError) {
        switch (msg) {
            case FileError.NumError:
                alert("Number Error");
                break;
            case FileError.SizeError:
                alert("Size Error");
                break;
            case FileError.TypeError:
                alert("Type Error");
                break;
        }
    }


  upload() {
    if (this.fileURL) {
      this.isUploading = true;
      const id = (this.product._id || 'newproduct');
      this.Upload.upload({
        url: this._productService.getProductPictureUrl() + id, // picture upload API
        fields: { // Option
          id: id
        },
        filesKey: 'productPicture', // Option
        files: this.tempFile,
        process: true
      }).subscribe(
        (event: UploadEvent) => {
          this.progress = event.percent;
          if (event.status === UploadStatus.Completed) {
            console.log('event==>', event);
            
            if (event.data && event.data.id) {
              this.product = event.data;
            } else {
              this.product.productImageURL = event.data.productImageURL;
              this.product.productImageDest = event.data.productImageDest;
            }
            this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');
            this.fileURL = '';
          }
        },
        (err) => {
          console.log(err);
          this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error', 'Error');
        },
        () => {
          this.isUploading = false;
          console.log('complete');
        });
    }
  }




  onReactiveFormSubmit(): void {
    // Return if the form is invalid
    if (this.productForm.invalid) {
      Object.keys(this.productForm.controls)
        .forEach(control => {
          if (this.productForm.controls[control].invalid) {
            console.log('control invalid==>', control);
          }

        })
      return;
    }
    const finalObj = this.productForm.value;
    // console.log('finALOBJ==>', finalObj);

    let fn = this._productService.createProduct(finalObj);

    if (this.product && this.product._id) {
      fn = this._productService.updateProduct(this.product._id, finalObj);
    }

    fn.subscribe(
      (response) => {
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');


        this._router.navigate(["/products"]);

      }
    );

  }

}
