import { Component, OnInit, ViewChild } from '@angular/core';
import { ToastService } from 'src/app/shared/toast.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SponsersService } from '../sponsers.service';
import { Sponsor } from '../sponsers.types';
@Component({
  selector: 'app-sponsers-list',
  templateUrl: './sponsers-list.component.html',
  styleUrls: ['./sponsers-list.component.scss']
})
export class SponsersListComponent implements OnInit {

  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  page = {
    'page': 1, 'sponsorID':'','limit': '', 'limit2': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'role': '', 'sort': -1,
    'key': 'createdAt', 'isDeleted': 'false', 'search': '',
  };
  sponsorListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  sponsorListTableColumns: string[] = [
    "sponsorID",
    "sponserName",
    "branch",
    "leibchen",
    "banden",
    "action",
  ];

  sponsorList: Sponsor[] = []
  constructor(
    private _toaster: ToastService,
    private _sponsersService: SponsersService,

  ) { }

  ngOnInit(): void {

    this.getPage(1)

  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.sponsorListDataSource.paginator = this._paginator;
      this.sponsorListDataSource.paginator.pageSizeOptions = [10, 20, 50];
      this.sponsorListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.sponsorListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;

      this.sponsorListDataSource.sort = this._sort;
    }, 500);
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


  /**
  * Populate the table with new data based on the page number
  * @param page The page to select
  */
  getPage(page: number) {
    this.page.page = page;
    this.page.limit = '';
    this._sponsersService.getSponsors(this.page)
      .subscribe(data => {
        this.page = data;

        this.sponsorList = data.data;
        this.sponsorListDataSource.data = this.sponsorList;

      });
  }


  updateFilter(event,type){
    this.page[type] = event.target.value;
    this.getPage(1);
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
      this._sponsersService.deleteSponsor(item)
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

}
