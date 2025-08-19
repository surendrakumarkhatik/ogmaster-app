import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { EventsService } from '../../events/events.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { ToastService } from 'src/app/shared/toast.service';
import { DataextractService } from '../../dataextract/dataextract.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import * as moment from 'moment';
import { Juniorentrainer } from '../junior-trainer.types';
import { TeamsService } from '../../teams/teams.service';
import { Team } from '../../teams/teams.types';

@Component({
  selector: 'app-junior-trainer-list',
  templateUrl: './junior-trainer-list.component.html',
  styleUrls: ['./junior-trainer-list.component.scss'],
  providers: [EventsService, MitgliederService, DataextractService,TeamsService]
})
export class JuniorTrainerListComponent implements OnInit {
  currentUser: { user: any, role: string };
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;

  page = {
    'page': 1, 'limit': '', 'limit2': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'role': '', 'sort': -1,
    'key': 'createdAt', 'category': '', 'type': '', 'nr': '', 'isDeleted': 'false', 'search': '','season':'Saison 2024/2025'
  };
  temp = [];
  usersList = [];
  rolesList = [];
  contractList:Juniorentrainer[];
  contractValidTillDate: string;
  loading: boolean;
  teamsList:Team[];
  juniorTrainerListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  juniorTrainerListTableColumns: string[] = [
    "contractID",
    "createdAt",
    "vorname",
    "nachname",
    "email",
    "season",
    "team",
    "role",
    "vertrag",
    "isContractLinkOpen",
    "contractSignatureImageURL",
    "action",
  ];
  constructor(
    private _toaster: ToastService,
    private _teamService: TeamsService,
    private _mitgliederService: MitgliederService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }

  ngOnInit(): void {
    this.getPage(1);
    this.getTeams();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.juniorTrainerListDataSource.paginator = this._paginator;
    this.juniorTrainerListDataSource.paginator.pageSizeOptions = [10, 20, 50 , 60];
    this.juniorTrainerListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.juniorTrainerListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;

    this.juniorTrainerListDataSource.sort = this._sort;
    }, 1000);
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
    this.loading = true;
    this.page.page = page;
    this._mitgliederService.getContracts(this.page).subscribe((data: any) => {
      this.page = data.page;
      // console.log('data==>', data.data);

      this.contractList = data.data;
      this.juniorTrainerListDataSource.data = this.contractList;
      this.loading = false;
      this.temp = [...data.data];

    });
  }


  getTeams(){
    this._teamService.getAllTeams({type:'junioren'})
    .subscribe( data => {
      
        this.teamsList = data;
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
        this._changeDetectorRef.markForCheck();

    });

  }
  onDelete(item: string) {
    if (window.confirm('Wirklich löschen? ')) {
      this._mitgliederService.deleteContract(item)
        .subscribe(
          response => {
            this.getPage(1);
            this._toaster.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich', 'Success');
          },
          error => {
            this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error', 'Error');
          });
    }
  }

  updateFilter(event) {
    // filter our data
    this.page.filter = event.target.value;
    this.getPage(1);
  }

  filterStatus(event) {
    this.page.status = event.target.value;
    this.getPage(1);
  }

  updateNrFilter(event) {
    // filter our data
    this.page.nr = event.target.value;
    this.getPage(1);
  }

  updateSeason(event) {
    // filter our data
    this.page.season = event.target.value;
    this.getPage(1);
   
  }
  changeFilter(event,type) {
    // filter our data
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


   // To calculate contract valid date of each contract 
   formatDate(date) {
    let year = date.substring(0, 4);
    if (year == '2023' || year == '2024') {
      return moment(date).format('DD.MM.YYYY - HH:mm');
    } else {
      return moment(date).add('3', 'days').format('DD.MM.YYYY - HH:mm');
    }
  }

  
  sendMemberContractFormEmail(contract) {
    if (window.confirm('Vertrag senden ?')) {
      this._mitgliederService.sendContractFormEmail(contract).subscribe(
        response => {
          this._toaster.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');
          this.getPage(this.page.page);         
        },
        error => {
          this._toaster.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
        }
      );
    }
  }


}
