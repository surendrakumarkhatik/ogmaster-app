import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MeatDeclarations } from '../meat-declarations.tyoes';
import { MeatDeclarationsService } from '../meat-declarations.service';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-meat-declarations-list',
  templateUrl: './meat-declarations-list.component.html',
  styleUrls: ['./meat-declarations-list.component.scss'],
  providers:[MeatDeclarationsService]
})
export class MeatDeclarationsListComponent implements OnInit {

  constructor(
    private _meatDeclarationsService: MeatDeclarationsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toasterService: ToastService,
  ) { }
  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  meatDeclarationsDataSource: MatTableDataSource<any> = new MatTableDataSource();

  meatDeclarationsListTableColumns:string[] = [
    "MeatDeclarationsID",
    "typeOfMeat",
    "country",
    "action",
  ];
  meatDeclarationsList:MeatDeclarations[]=[]
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };

  ngOnInit(): void {
    this.getPage(1)
  }

  
  getPage(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._meatDeclarationsService.getMeatDeclarationss(this.page)
      .subscribe(data => {
        this.meatDeclarationsList = data;
        this.meatDeclarationsDataSource.data = data;
      });

  }

  ngAfterViewInit() {
    this.meatDeclarationsDataSource.paginator = this._paginator;
    this.meatDeclarationsDataSource.sort = this._sort;
    this.meatDeclarationsDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.meatDeclarationsDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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

  
  onDelete(id) {
    if (window.confirm('Wirklich löschen? ')) {
      this._meatDeclarationsService.deleteMeatDeclarations(id)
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

  editData(meatDeclarations: MeatDeclarations) {
    this._meatDeclarationsService.updateMeatDeclarations(meatDeclarations, meatDeclarations._id).subscribe(res => {
      meatDeclarations.isEdit = !meatDeclarations.isEdit;
      this._toasterService.onSuccess('Erfolgreich','Erfolgreich', 'Erfolgreich');

    },
    error => {
      this._toasterService.onError('Fehlerhafte','Fehlerhafte', 'Fehlerhafte');
    })
  }

}
