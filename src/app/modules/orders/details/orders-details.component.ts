import { ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs/operators';
import { ProductsService } from '../orders.service';
import { Order } from '../orders.types';


@Component({
  selector: 'app-orders-details',
  templateUrl: './orders-details.component.html',
  styleUrls: ['./orders-details.component.scss']
})
export class OrdersDetailsComponent implements OnInit {
  peopleTypeahead = new EventEmitter<string>();
  orderForm: FormGroup;
  usersList = [];
  productsList = [];
  isCheckout: Boolean;
  loading: boolean;
  isEdit: boolean = false;
  order: Order = {
    tax: 0,
    subTotal: 0
  }
  cd: any;
  usersLoading: boolean = false;
  today: number = Date.now();
  products: FormArray;
  showCartDropdown=false;

  constructor(
    private _formBuilder: FormBuilder,
    private _toaster: ToastService,
    private _productService: ProductsService,

    private sUtils: UtilsService,
    private _userService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _adapter: DateAdapter<Date>,
  ) { }

  ngOnInit(): void {



    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }

    this.orderForm = this._formBuilder.group({
      memberInfo                  : [null, [Validators.required]],
      productCategory             : ["Junioren Training"],
      isShippingHandlingCharge    : [false],
      noReplacement               : [false],
      member                      : [""],
      remarks                     : [""],
      products                    : this._formBuilder.array([]),
      tax                         : [""],
      subTotal                    : [0],
      total                       : [0],
      club                        : ['']

    });
    if (this._arouter.snapshot.paramMap.get('id')) {
      this.loading = true;
      this.isEdit = true;
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }

    this.getUsers();
    this.getProducts('Junioren Training');
  }




  onGetData(id) {
    this._productService.getOrderById(id)
      .subscribe(data => {
        this.loading = false;
        this.products = this._formBuilder.array([]);
        for (let product of data.products) {
          
        const formGroup = this._formBuilder.group(product);
        this.products.push(formGroup);
        this.orderForm.setControl("products", this.products);
        this._changeDetectorRef.markForCheck();
        }
        this.order = data;
        console.log('get order by id ==>', this.order);
        
        this.orderForm.patchValue(this.order)
        this.isCheckout = true;
        this.calcTotal();
        console.log('order form==>',this.orderForm.value);
        
         this._changeDetectorRef.markForCheck();

      });
  }

  updateFilter(event) {
    // filter our data
    this.getProducts(event.target.value);
  }

calcTotal() {
  let subTotal = 0;
  let totalTax = 0;

  const productsArray = this.orderForm.get('products') as FormArray;

  productsArray.controls.forEach(productGroup => {
    const quantity = productGroup.get('quantity')?.value || 0;
    const variant = productGroup.get('variant')?.value || {};
    const druckkosten = productGroup.get('druckkosten')?.value || 0;

    const price = (variant.price || 0) + (variant.costs || 0);
    const total = (price * quantity) + druckkosten;

    // Update the individual total inside the form
    productGroup.get('total')?.setValue(total);

    // Add to overall subtotal
    subTotal += total;
  });

  // Example: assuming tax is 8%
  totalTax = subTotal * 0.08;

  // Save calculated totals in the form
  this.orderForm.get('subTotal')?.setValue(subTotal);
  this.orderForm.get('tax')?.setValue(totalTax);
  this.orderForm.get('total')?.setValue(subTotal + totalTax);
  console.log('products added==>', this.orderForm.value);
  
  }

get memberInfo() {
  return this.orderForm.get('memberInfo') as FormGroup;
}

  getUsers() {
    console.log('called')
    this.peopleTypeahead.pipe(
      distinctUntilChanged(),
      debounceTime(300),
      switchMap(term => this._userService.getMemberByTerm(term, ''))
    ).subscribe(x => {

      this.usersList = x.data;
      console.log('usersList==>', this.usersList);

    }, (err) => {
      console.log(err);
      this.usersList = [];
      this._changeDetectorRef.markForCheck();
    });

  }

  getProducts(term) {
    this._productService.getProductsByTerm(term, '')
      .subscribe(data => {
        this.productsList = data;
        console.log('productsList==>', this.productsList);

      });
  }

  selectUser(event) {
    if (event && event._id) {
      this.orderForm.get('memberInfo')?.setValue(event);
      this.orderForm.get('member')?.setValue(event._id);
    } else {
      this.orderForm.get('memberInfo')?.setValue(null);
      this.orderForm.get('member')?.setValue('');
    }

  }
  goBack() {
    this._router.navigate(['/orders']);
  }

  /**
   * Creates a new form group for products
   */
  createProduct(): FormGroup {
    return this._formBuilder.group({
      product: this._formBuilder.group({
        code: [''],
        name: [''],
        description: ['']
      }),
      variant: this._formBuilder.group({
        size: [''],
        price: [0]
      }),
      quantity: [1],
      druckkosten: [0],
      print: [''],
      total: [0]
    });
  }

addProduct(product: any) {
  console.log('product to be added==>', product);
  
  if (!product.variant.costs) {
    product.variant.costs = 0;
  }

  const printText = product.print ? product.print.toUpperCase() : '';
  const druckkosten = product.print ? (product.initialenPrice * product.quantity) : 0;
  const total = (product.variant.price + product.variant.costs) * product.quantity;

  const productGroup = this._formBuilder.group({
    variant: [product.variant],
    print: [printText],
    druckkosten: [druckkosten],
    quantity: [product.quantity],
    initialenPrice: [product.initialenPrice],
    total: [total],
    product: [product],
  });

  (this.orderForm.get('products') as FormArray).push(productGroup);

  this.orderForm.get('club')?.setValue(product.club);

  this.calcTotal();
}



  onDelete() {
    if (window.confirm('Wirklich löschen? ')) {
      this._productService.deleteOrder(this.order._id)
        .subscribe(
          response => {
            this._router.navigate(['/orders']);
            this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");

          },
          error => {
            this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');

          });
    }
  }

  onReactiveFormSubmit(): void {
    // Return if the form is invalid
    if (this.orderForm.invalid) {
      Object.keys(this.orderForm.controls)
        .forEach(control => {
          if (this.orderForm.controls[control].invalid) {
            console.log('control invalid==>', control);
          }

        })
      return;
    }
    const finalObj = this.orderForm.value;
    // console.log('finALOBJ==>', finalObj);
    finalObj.member=finalObj.memberInfo;

    let fn = this._productService.createOrder(finalObj);

    if (this.order && this.order._id) {
      fn = this._productService.updateOrder(this.order._id, finalObj);
    }

    fn.subscribe(
      (response) => {
        this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');
        this._router.navigate(["/orders"]);
      }
    );

  }
  // ------------------------------------Product Details ------------------
    toggleCartDropdown(): void {
      this.showCartDropdown = !this.showCartDropdown;
    }

      get productsFormArray(): FormArray {
      return this.orderForm.get('products') as FormArray;
    }

    removeProduct(index: number) {
      this.productsFormArray.removeAt(index);
      this.calcTotal();
    }

    increaseQuantity(group: AbstractControl) {
      const current = group.get('quantity')?.value || 1;
      group.get('quantity')?.setValue(current + 1);
      this.recalculateTotal(group);
    }

    decreaseQuantity(group: AbstractControl) {
      const current = group.get('quantity')?.value || 1;
      if (current > 1) {
        group.get('quantity')?.setValue(current - 1);
        this.recalculateTotal(group);
      }
    }

    recalculateTotal(group: AbstractControl) {
      const qty = group.get('quantity')?.value || 0;
      const price = group.get('variant')?.value?.price || 0;
      const druckkosten = group.get('druckkosten')?.value || 0;
      const total = qty * price + druckkosten;
      group.get('total')?.setValue(total);
      this.calcTotal();
    }

    proceedToCheckout() {
      this.isCheckout = true;
      this.showCartDropdown = false;
      this.calcTotal();
    }


}
