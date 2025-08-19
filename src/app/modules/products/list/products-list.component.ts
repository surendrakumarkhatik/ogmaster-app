import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Product } from '../products.types';
import { ToastService } from 'src/app/shared/toast.service';
import { ProductsService } from '../../orders/orders.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {

  constructor(
    private _productService: ProductsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster: ToastService,
  ) { }
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  productList: Product[] = [];
  productListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  productListTableColumns: string[] = [
    "name",
    "code",
    "action"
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

  ngOnInit(): void {

    this.getKeyAgreements();
  }
  getKeyAgreements() {

    this._productService.getProducts(this.page).subscribe(res => {
      // console.log('res products==>', res)
      this.productList = res.data;
      this.productListDataSource.data = this.productList;
    })
  }


  ngAfterViewInit() {
    setTimeout(() => {
      this.productListDataSource.paginator = this._paginator;
      this.productListDataSource.paginator.pageSizeOptions = [10, 20, 50];
      this.productListDataSource.sort = this._sort;
      this.productListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.productListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
      // To handle sorting of objects
      this.productListDataSource.sortingDataAccessor = (item, property) => {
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
      this._productService.deleteProduct(item)
        .subscribe(
          response => {
            this.getKeyAgreements();
             this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");

          },
          error => {
             this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');

          });
    }
  }


}
