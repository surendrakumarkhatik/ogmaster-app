import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { BaseDataService } from '../base-data.service';
import { NgForm, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { BaseData } from '../base-data.types';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-base-data-list',
  templateUrl: './base-data-list.component.html',
  styleUrls: ['./base-data-list.component.scss']
})
export class BaseDataListComponent implements OnInit {

  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;

  baseDataDataSource: MatTableDataSource<any> = new MatTableDataSource();
  baseDataTableColumns: string[] = [
    'fname',
    'name',
    'street',
    'postcode',
    'city',
    'mobile',
    'email',
    'birthday',
    'diploma',
    'currentDiploma',
    "action",

  ];
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };
  baseDataList: BaseData[] = [];

  constructor(
    private _toasterService: ToastService,
    private _arouter: ActivatedRoute,
    private _router: Router,
    private _baseDataService: BaseDataService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }

  ngOnInit(): void {
    this.getBaseData();

  }

  getBaseData() {
    this.page.limit = 0;
    this._baseDataService.getBasedatas(this.page)
      .subscribe(data => {
        this.baseDataList = data;
        this.baseDataDataSource.data = this.baseDataList;
      });
  }

  
  ngAfterViewInit() {
    this.baseDataDataSource.paginator = this._paginator;
    this.baseDataDataSource.sort = this._sort;
    this.baseDataDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.baseDataDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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


  filter(event, type) {
    this.page[type] = event.target.value;
    this.getBaseData();
  }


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
      this._baseDataService.deleteBasedata(item)
        .subscribe(
          response => {
            this.getBaseData();
            this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');

          },
          error => {
            this._toasterService.onError('Fehlerhafte', 'Fehlerhafte','Fehlerhafte');
          });
    }
  }

  calculate_age(dob) {
    if (dob) {
        dob = new Date(dob);
        const diff_ms = Date.now() - dob.getTime();
        const age_dt = new Date(diff_ms);
        return Math.abs(age_dt.getUTCFullYear() - 1970);
    } else {
        return false;
    }
}

  generatePdf(basedata){

    this._baseDataService.generateBaseDataPdf(basedata._id).subscribe((buffer)=>{
      saveAs(buffer, `Befristeter Arbeitsvertrag ${basedata.fname} ${basedata.name}.pdf`);

    })
  }

}
