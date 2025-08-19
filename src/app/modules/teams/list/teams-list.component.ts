import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, FormGroup } from '@angular/forms';
import { TeamsService } from '../teams.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Team } from '../teams.types';

@Component({
  selector: 'app-teams-list',
  templateUrl: './teams-list.component.html',
  styleUrls: ['./teams-list.component.scss'],
  providers: [TeamsService]
})
export class TeamsListComponent implements OnInit {

  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  teamListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  teamListTableColumns: string[] = [
    "index",
    "name",
    "wname",
    "players2",
    "acceptMorePlayers",
    "eligibleBirthYearForPlayer",
    "action",

  ];
  regularForm: FormGroup;
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt', 'type': 'junioren' };
  temp = [];
  teamsList: Team[];
  loading: boolean;
  order: number;
  constructor(
    private _teamService: TeamsService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }

  ngOnInit(): void {

    this.getTeams(1)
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

  updateFilter(event) {
    // filter our data
    this.page.filter = event.target.value;
    this.getTeams(1);
  }

  updateFilter2(event, type) {
    this.page[type] = event.target.value;
    this.getTeams(1);
  }

  updateSort(value) {
    this.page.key = value;
    this.page.sort = this.order * -1;
    this.order = this.order * -1;
    this.getTeams(1);
  }

  getTeams(page: number) {
    this.loading = true;
    this.page.page = page;
    this.page.limit = 0;
    this._teamService.getTeams(this.page)
      .subscribe(data => {

        this.page = data.page;
        this.page.limit = 10;
        this.teamsList = data.data;
        for (let team of this.teamsList) {
          if (!team.players2) {
            team.players2 = []
          }
        }
        // console.log('teamlist==>',this.teamsList);
        // this.teamsList.sort((a, b) => a.name.localeCompare(b.name));
        this.teamsList.sort((a: any, b: any) => {
          const isATeamNumber = typeof a.name === 'number';
          const isBTeamNumber = typeof b.name === 'number';

          // If both teams are numbers, compare them numerically
          if (isATeamNumber && isBTeamNumber) {
            return a.name as number - b.name as number;
          }

          // If one of them is a number, put it at the end
          if (isATeamNumber && !isBTeamNumber) return 1;
          if (!isATeamNumber && isBTeamNumber) return -1

          // If both are strings, sort them lexicographically
          return (a.name as string).localeCompare(b.name as string);
        });
                // console.log('teamlist==>',this.teamsList);


        this.loading = false;
        this.temp = [...data.data];
        this.teamListDataSource.data = this.teamsList;
      });


  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.teamListDataSource.paginator = this._paginator;
      this.teamListDataSource.sort = this._sort;
      this.teamListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.teamListDataSource.paginator.pageSizeOptions = [10, 20, 50];
      this.teamListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
    }, 500);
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

}
