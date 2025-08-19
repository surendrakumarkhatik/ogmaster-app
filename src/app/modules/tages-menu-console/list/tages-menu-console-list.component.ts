import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TagesMenuConsoleService } from '../tages-menu-console.service';
import { NgForm, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { TagesMenu } from '../../tages-menu/tages-menu.types';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-tages-menu-console-list',
  templateUrl: './tages-menu-console-list.component.html',
  styleUrls: ['./tages-menu-console-list.component.scss'],
  providers: [TagesMenuConsoleService]
})
export class TagesMenuConsoleListComponent implements OnInit {

  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  tagesMenuDataSource: MatTableDataSource<any> = new MatTableDataSource();
  tagesMenuListTableColumns: string[] = [
    "index",
    "itemName",
    "additionalInfo",
    "price",
    "action",

  ];
  tagesMenuList: TagesMenu[] = []
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };

  constructor(
    private _tagesMenuConsoleService: TagesMenuConsoleService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toasterService: ToastService,

  ) { }

  ngOnInit(): void {
    this.getPage(1)
  }

  ngAfterViewInit() {
    this.tagesMenuDataSource.paginator = this._paginator;
    this.tagesMenuDataSource.sort = this._sort;
    this.tagesMenuDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.tagesMenuDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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

  ngOnDestroy(): void { }


  getPage(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._tagesMenuConsoleService.getTagesmenus(this.page)
      .subscribe(data => {
        this.tagesMenuList = data;
        this.tagesMenuDataSource.data = data;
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
      this._tagesMenuConsoleService.deleteTagesMenu(id)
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

  editData(tagesMenu: TagesMenu) {
    this._tagesMenuConsoleService.updateTagesMenu(tagesMenu, tagesMenu._id).subscribe(res => {
      tagesMenu.isEdit = !tagesMenu.isEdit;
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

  changeCheckbox(event,tagesMenu:TagesMenu,value){
    if (event.target.checked) {
      tagesMenu.additionalInfo=value;
    }else{
      tagesMenu.additionalInfo=''
    }

  }

  fixNumber(value) {
    if (typeof (value) == 'string') {
     value= parseFloat(value);

    }
    return value.toFixed(2);
  }



}
