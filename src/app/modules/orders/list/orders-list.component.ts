import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ToastService } from 'src/app/shared/toast.service';
import { ProductsService } from '../orders.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Product } from '../../products/products.types';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrls: ['./orders-list.component.scss']
})
export class OrdersListComponent implements OnInit {
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  ordersList: Product[] = [];
  ordersListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  ordersListTableColumns: string[] = [
    "createdAt",
    "orderId",
    "fname",
    "name",
    "email",
    "type",
    "paidStatus",
    "total",
    "remark",
    "status",
    "isShippingHandlingCharge",
    "paid",
    "initialsPrint",
    "action",
  ];
  page = {
    page: 1,
    limit: 10,
    filter: "",
    status: "",
    client: "",
    customer: "",
    sort: -1,
    key: "createdAt",
  };
  constructor(
    private _productService: ProductsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster: ToastService,
  ) { }


  ngOnInit(): void {

    this.getOrders();
  }
  getOrders() {

    this._productService.getOrders(this.page).subscribe(res => {
      console.log('res orders==>', res)
      this.ordersList = res.data;
      this.ordersListDataSource.data = this.ordersList;
    })
  }


  ngAfterViewInit() {
    setTimeout(() => {
      this.ordersListDataSource.paginator = this._paginator;
      this.ordersListDataSource.paginator.pageSizeOptions = [10, 20, 50];
      this.ordersListDataSource.sort = this._sort;
      this.ordersListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.ordersListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
      // To handle sorting of objects
      this.ordersListDataSource.sortingDataAccessor = (item, property) => {
        switch (property) {
          default: return item[property];
        }
      }
    }, 0);


    this._changeDetectorRef.markForCheck();
  }

  paginatorRangeLabel = (page: number, pageSize: number, length: number) => {
    if (length == 0 || pageSize == 0) { return `0 von ${length}`; }

    length = Math.max(length, 0);

    const startIndex = page * pageSize;

    // If the start index exceeds the list length, do not try and fix the end index to the end.
    const endIndex = startIndex < length ?
      Math.min(startIndex + pageSize, length) :
      startIndex + pageSize;

    return `${startIndex + 1} - ${endIndex} von ${length}`;
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  /**
   * Track by function for ngFor loops
   *
   * @param index
   * @param item
   */
  trackByFn(index: number, item: any): any {
    return item._id || index;
  }

  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      this._productService.deleteOrder(item)
        .subscribe(
          response => {
            this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");

            this.getOrders();
          },
          error => {
            this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');

          });
    }
  }

  getPaymentStatusAndClass(item) {
    if (item.paid) {
      return {
        class: 'badge-success',
        status: 'Bezahlt'
      }
    }
    else if (item.partiallyPaid) {
      return {
        class: 'custom-badge-warning',
        status: 'Teilbezahlt'
      }
    }
    else {
      return {
        class: 'badge-danger',
        status: 'Offen'
      }
    }
    this._changeDetectorRef.markForCheck();
  }

  toggleStatusEdit(order: any): void {
    order.isChangeStatus = !order.isChangeStatus;
  }


  updateStatus(item) {
    if (item._id) {
      this._productService.updateOrder(item, 'list')
        .subscribe(
          response => {
            this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
          },
          error => {
            this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
          }
        );
    }
  }

  generateReceipt(order) {
    this._productService.generateReceipt(order._id).subscribe((res) => {
      saveAs(res, `Lieferschein-Rechnung#${order.orderId ? order.orderId : order.orderID}.pdf`);
    },
      error => {
        this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte', 'Fehlerhafte');
      });
  }

  generateInitalsReceipt(order) {
    this._productService.generateInitalsReceipt(order._id).subscribe((res) => {
      saveAs(res, `Lieferschein-Rechnung#${order.orderId ? order.orderId : order.orderID}.pdf`);
    },
      error => {
        this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
      });
  }

  sendPickupEmail(item) {
    if (window.confirm('Email senden ?')) {
      item.type = 'pickup';
      this._productService.sendPickupEmail(item).subscribe(
        response => {
          this.getOrders()
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this.getOrders()
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }

  sendReceiptEmail(item) {
    if (window.confirm('Email senden ?')) {
      item.type = 'receipt';
      this._productService.sendReceiptEmail(item).subscribe(
        response => {
          this.getOrders()
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this.getOrders()
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }

  sendRuckstandEmail(item) {
    if (window.confirm('Email senden ?')) {
      item.type = 'ruckstand';
      this._productService.sendRuckstandEmail(item).subscribe(
        response => {
          this.getOrders()
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this.getOrders()
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }

  sendErinnerungAboholungEmail(item) {
    if (window.confirm('Email senden ?')) {
      item.type = 'erinnerungAboholung';
      this._productService.sendErinnerungAboholungEmail(item).subscribe(
        response => {
          this.getOrders()
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this.getOrders()
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }

  sendDieWareWurdeVersendetEmail(item) {
    if (window.confirm('Email senden ?')) {
      item.type = 'diewarewurde';
      this._productService.sendDieWareWurdeVersendetEmail(item).subscribe(
        response => {
          this.getOrders()
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this.getOrders()
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }
}
