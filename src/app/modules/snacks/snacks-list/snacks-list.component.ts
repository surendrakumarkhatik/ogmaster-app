import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { Snacks } from '../snacks.types';
import { NgForm, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ToastService } from 'src/app/shared/toast.service';
import { SnacksService } from '../snacks.service';

@Component({
  selector: 'app-snacks-list',
  templateUrl: './snacks-list.component.html',
  styleUrls: ['./snacks-list.component.scss']
})
export class SnacksListComponent implements OnInit {


  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  snacksDataSource: MatTableDataSource<any> = new MatTableDataSource();
  snacksListTableColumns: string[] = [
    "index",
    "itemName",
    "additionalInfo",
    "price",
    "action",

  ];
  snackList: Snacks[] = []
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };

  constructor(
    private _changeDetectorRef: ChangeDetectorRef,
    private _toasterService: ToastService,
    private _snacksService: SnacksService,
  ) { }

  ngOnInit(): void {
    this.getPage(1)
  }

  ngAfterViewInit() {
    this.snacksDataSource.paginator = this._paginator;
    this.snacksDataSource.sort = this._sort;
    this.snacksDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.snacksDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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

  getPage(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._snacksService.getSnackss(this.page)
      .subscribe(data => {
        this.snackList = data;
        this.snacksDataSource.data = data;
      });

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


  onDelete(id) {
    if (window.confirm('Wirklich löschen? ')) {
      this._snacksService.deleteSnacks(id)
        .subscribe(
          response => {
            this.getPage(1);
            // this.toastr.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich');
          },
          error => {
            // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
          });
    }
  }

  
  editData(snacks: Snacks) {
    this._snacksService.updateSnacks(snacks, snacks._id).subscribe(res => {
      snacks.isEdit = !snacks.isEdit;
      this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');

    },
    error => {
      this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
    })
  }

  checkAdditionalInfo(data,value){
    if(data==value){
      return true;
    } else{
      return false;
    }
  }

  changeCheckbox(event,snacks:Snacks,value){
    if (event.target.checked) {
      snacks.additionalInfo=value;
    }else{
      snacks.additionalInfo=''
    }

  }

  fixNumber(value) {
    if (typeof (value) == 'string') {
     value= parseFloat(value);

    }
    return value.toFixed(2);
  }



}


