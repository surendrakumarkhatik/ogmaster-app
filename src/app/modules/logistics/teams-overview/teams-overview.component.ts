import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { TeamsService } from '../../teams/teams.service';
import { Team } from '../../teams/teams.types';

@Component({
  selector: 'app-teams-overview',
  templateUrl: './teams-overview.component.html',
  styleUrls: ['./teams-overview.component.scss'],
  providers: [TeamsService]

})
export class TeamsOverviewComponent implements OnInit {

  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  teamListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  teamListTableColumns: string[] = [
    "index",
    "name",
    "action",
  ];
  order: number;
  teamsList: Team[];
  constructor(
    private _teamService: TeamsService,
    private _changeDetectorRef: ChangeDetectorRef,
  ) { }
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 
  'key': 'createdAt' ,'type':'junioren'};

  ngOnInit(): void {
    this.getTeams(1)
  }

  ngAfterViewInit() {
    this.teamListDataSource.paginator = this._paginator;
    this.teamListDataSource.sort = this._sort;
    this.teamListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.teamListDataSource.paginator.pageSizeOptions = [10, 20, 50];
    this.teamListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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


  
  getTeams(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._teamService.getTeams(this.page)
      .subscribe(data => {

        this.page = data.page;
        this.page.limit = 10;
        this.teamsList = data.data;
       
        this.teamListDataSource.data = this.teamsList;
      });
  }

  updateFilter(event) {
    // filter our data
    this.page.filter = event.target.value;
    this.getTeams(1);
  }

  updateFilter2(event,type) {
    this.page[type]=event.target.value;
    this.getTeams(1);
  }

  updateSort(value) {
    this.page.key = value;
    this.page.sort = this.order * -1;
    this.order = this.order * -1;
    this.getTeams(1);
  }


  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      this._teamService.deleteTeam(item)
        .subscribe(
          response => {
            this.getTeams(1);
            // this.toastr.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich');
          },
          error => {
            // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
          });
    }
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


}
