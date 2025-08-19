import { ChangeDetectorRef, Component, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { BalljungenService } from '../balljungen.service';
import { UserBasicService } from 'src/app/core/services/user-basic.service';
import { ToastService } from 'src/app/shared/toast.service';
import { DataextractService } from '../../dataextract/dataextract.service';
import { TeamsService } from '../../teams/teams.service';
import { Balljungen } from '../balljungen.types';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DateAdapter } from '@angular/material/core';
import moment from 'moment';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { saveAs } from 'file-saver';



@Component({
  selector: 'app-balljungen-list',
  templateUrl: './balljungen-list.component.html',
  styleUrls: ['./balljungen-list.component.scss'],
  providers: [TeamsService, DataextractService]

})
export class BalljungenListComponent implements OnInit {
  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'event': '', 'fname': '',
    'team': '', 'lname': '',

  };
  teams = [];

  constructor(
    private _balljungenService: BalljungenService,
    private _teamsService: TeamsService,
    private _userBasicService: UserBasicService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster: ToastService,
    private _dataExtract: DataextractService,
    private _adapter: DateAdapter<Date>,
    private _userService: MitgliederService,


  ) { }
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  balljungenList: Balljungen[] = [];
  balljungenListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  balljungenListTableColumns: string[] = [
    "BalljungenID",
    "date",
    "gegner",
    "team",
    "isSelected",
    "action",
  ];
  selectionLists = [];
  usersList = [];
  peopleTypeahead = new EventEmitter<string>();
  teamTypeahead = new EventEmitter<string>();

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }


    this._balljungenService.getBalljungens(this.page).subscribe(res => {
      // console.log('res==>', res)
      this.balljungenList = res;
      this.balljungenListDataSource.data = res;
    })
    this.getUsers();
    this.getTeams()
  }

  getUsers() {
    this.peopleTypeahead.pipe(
      distinctUntilChanged(),
      debounceTime(300),
      switchMap(term => this._userService.getMemberByTerm(term, ''))
    ).subscribe(x => {

      this.usersList = x.data;
    }, (err) => {
      console.log(err);
      this.usersList = [];
      this._changeDetectorRef.markForCheck();
    });
  }
  getTeams() {
    this.teamTypeahead.pipe(
      distinctUntilChanged(),
      debounceTime(300),
      switchMap(term => this._teamsService.getAllTeams({ filter: 'junioren', filter2: term }))
    ).subscribe(data => {

      this.teams = data;
      this.teams.sort((a: any, b: any) => {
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
    }, (err) => {
      console.log(err);
      this.teams = [];
      this._changeDetectorRef.markForCheck();
    });
  }


  getPage() {
    this._balljungenService.getBalljungens(this.page).subscribe(res => {
      // console.log('res==>', res)
      this.balljungenList = res;
      this.balljungenListDataSource.data = res;
      // this.resolveTeams();4
    })
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.balljungenListDataSource.paginator = this._paginator;
      this.balljungenListDataSource.paginator.pageSizeOptions = [10, 20, 30, 50];
      this.balljungenListDataSource.sort = this._sort;
      this.balljungenListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.balljungenListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
    }, 2000);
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
      let delObj = this._balljungenService.deleteBalljungen(item);

      delObj.subscribe(
        response => {
          this.getPage();
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', "Erfolgreich");
        },
        error => {
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        });
    }
    this._changeDetectorRef.markForCheck();
  }

  selectBalljungen(item, event) {
    if (event.target.checked) {
      this.selectionLists.push(item._id);
    }
    if (!event.target.checked) {
      const filtered = this.selectionLists.filter(function (val) {
        return val !== item._id;
      });
      this.selectionLists = filtered;
    }
    this._changeDetectorRef.markForCheck();
  }


  editItem(item) {
    item.isEdit = true;
  }

  updateInvoiceItem(balljungen) {
    let message = "Balljungen edited successfully"
    let fn = this._balljungenService.updateBalljungen(balljungen, balljungen._id)
    fn.subscribe(
      (response) => {
        // console.log('response===>',response)
        this._toaster.onSuccess(message, "Erfolgreich", 'Success');
        balljungen.isEdit = false;
        // balljungen.ballboys = response.ballboys;
        this.getPage();
      }
    );
  }


  onDateChange(event, balljungen) {
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    if (balljungen.date instanceof Date) {
      const formattedDate = this.formatDate(dateValue);
      balljungen.date = formattedDate;

    } else {
      // console.error('Invalid date format:', dateValue);
      let date = this.getDOB(dateValue);
      balljungen.date = date;
    }

  }


  getDOB(dob) {
    if (dob && dob.charAt(2) == '.') {
      let year: string = dob.substr(6, 4);
      let month: string = dob.substr(3, 2);
      let day: string = dob.slice(0, 2);
      dob = `${year}-${month}-${day}`;
      return dob;
    } else {
      return null;
    }

  }


  formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('DD.MM.YYYY') : dateStr;
  }

  generatePdf(balljungen) {

    this._balljungenService.generateBalljungenPdf(balljungen._id).subscribe((buffer) => {
      saveAs(buffer, `Balljungen Voucher.pdf`);

    })
  }


}
