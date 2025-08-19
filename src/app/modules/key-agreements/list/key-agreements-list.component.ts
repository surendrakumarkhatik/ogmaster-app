import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { KeyAgreementService } from '../key-agreements.service';
import { KeyAgreement } from '../key-agreements.types';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-key-agreements-list',
  templateUrl: './key-agreements-list.component.html',
  styleUrls: ['./key-agreements-list.component.scss']
})
export class KeyAgreementsListComponent implements OnInit {

  constructor(
    private _keyAgreementService: KeyAgreementService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster: ToastService,

  ) { }
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  keyAgreementList: KeyAgreement[] = [];
  keyAgreementListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  keyAgreementListTableColumns: string[] = [
    "fname",
    "name",
    "street",
    "postcode",
    "city",
    "number",
    "keyNo",
    "signatureImageURL",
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

    this._keyAgreementService.getKeyAgreements(this.page).subscribe(res => {
      // console.log('res==>', res)
      this.keyAgreementList = res.data;
      this.keyAgreementListDataSource.data = this.keyAgreementList;
    })
  }


  ngAfterViewInit() {
    setTimeout(() => {
      this.keyAgreementListDataSource.paginator = this._paginator;
      this.keyAgreementListDataSource.paginator.pageSizeOptions = [10, 20, 50];
      this.keyAgreementListDataSource.sort = this._sort;
      this.keyAgreementListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.keyAgreementListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
      // To handle sorting of objects
      this.keyAgreementListDataSource.sortingDataAccessor = (item, property) => {
        switch (property) {
          case 'customer': return item.customer.displayName;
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
      this._keyAgreementService.deleteKeyAgreement(item)
        .subscribe(
          response => {
            this.getKeyAgreements();
          },
          error => {
          });
    }
  }


  sendKeyAgreementEmail(keyAgreement) {
    if (window.confirm('Schlüsselvereinbarungen senden ?')) {
      this._keyAgreementService.sendKeyAgreementEmail(keyAgreement).subscribe(
        response => {
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');
          // this.getPage(this.page.page);         
        },
        error => {
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }


}
