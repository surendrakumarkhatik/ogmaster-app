import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { UserBasicService, UsersBasicData } from 'src/app/core/services/user-basic.service';
import {
  FileError,
  NgxfUploaderService,
  UploadEvent,
  UploadStatus
} from "ngxf-uploader";
import { WartelisteService } from '../warteliste.service';
import { MatTableDataSource } from '@angular/material/table';
import { NgForm, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ToastService } from 'src/app/shared/toast.service';
import { TeamsService } from '../../teams/teams.service';
import { Team } from '../../teams/teams.types';
@Component({
  selector: 'app-warteliste',
  templateUrl: './warteliste.component.html',
  styleUrls: ['../warteliste.component.scss'],
  providers: [TeamsService, ToastService]

})
export class WartelisteComponent implements OnInit {
  @ViewChild('f') floatingLabelForm: NgForm;
  @ViewChild('vform') validationForm: FormGroup;
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  currentUser: { user: any, role: string };
  isUploading = false;
  progress = 0;
  csvFile: File;
  constructor(
    private _userBasicService: UserBasicService,
    private Upload: NgxfUploaderService,
    private _waitinglistService: WartelisteService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toasterService: ToastService,
    private _teamsService: TeamsService,


  ) { }
  page = { 'page': 1, 'size': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'sort': -1, 'key': 'createdAt', 'limit': 10, 'limit2': 10, };
  waitingMembersList = [];
  teams: Team[] = [];
  waitingListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  waitingListTableColumns: string[] = [
    "UserWaitingID",
    "createdAt",
    "fname",
    "lastname",
    "birthday",
    "postcode",
    "categoryAppliedFor",
    "team",
    "position",
    "association",
    "current_club",
    "type",
    "status",
    "remarks",

    "action",

  ];
  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData();
    // console.log(this.currentUser);
    this.getWaitingMembers()
    this.getAllTeams()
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
  ngAfterViewInit() {
    this.waitingListDataSource.paginator = this._paginator;
    this.waitingListDataSource.sort = this._sort;
    this.waitingListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.waitingListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
    this._changeDetectorRef.markForCheck();
  }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  /**
    * Handles file errors
    *
    * @param msg
    */
  alertError(msg: FileError) {
    switch (msg) {
      case FileError.NumError:
        alert("Number Error");
        break;
      case FileError.SizeError:
        alert("Size Error");
        break;
      case FileError.TypeError:
        alert("Type Error");
        break;
    }
  }

  async getFile(file: File | FileError | any) {
    if (!(file instanceof File)) {
      this.alertError(file);
      return;
    }
    this.csvFile = file;
    // console.log('csvfile==>',this.csvFile);

    this.upload("csv")
  }

  upload(type: String) {
    if (type === "csv") {
      this.isUploading = true;
      this.Upload.upload({
        url: this._waitinglistService.importWarteListData(),// File upload API
        filesKey: "csvFile", // Option
        files: this.csvFile,
        process: true
      }).subscribe(
        (event: UploadEvent) => {
          this.progress = event.percent;
          if (event.status === UploadStatus.Completed) {
            // this.toastr.onSuccess("Data imported successfully.", "Erfolgreich");
            // this.getPage(1)
            this.cancel()
            alert('warteliste import done')
          }
        },
        (err) => {
          console.log(err);
        },
        () => {
          this.isUploading = false;
        }
      );
    }

  }

  //  Cancel File Upload
  cancel() {
    this.csvFile = null;
  }

  /**
* Populate the table with new data based on the page number
* @param page The page to select
*/
  getWaitingMembers() {
    this.page.page = 0;
    this._waitinglistService.getWaitingMembers(this.page)
      .subscribe(data => {
        this.waitingListDataSource.data = data.data;
        this.waitingMembersList = data.data;
      });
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

  compareFn(team1, team2) {
    return team1 && team2 ? team1._id === team2._id : team1 === team2;
  }

  saveItem(item) {
    if (window.confirm('Update daten')) {
        this._waitinglistService.updateWaitingMember(item,item._id)
            .subscribe(response => {
              this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich')
              item.isEdit = false;
                this.getWaitingMembers();
            },
                error => {
                  this._toasterService.onError(`Fehlerhaft`, 'Fehlerhaft', 'Fehlerhaft');
                  item.isEdit = false;
                }
            )
    }
}


  calculate_age(dob) {
    if (dob) {
      dob = new Date(dob);
      const diff_ms = Date.now() - dob.getTime();
      const age_dt = new Date(diff_ms);
      return Math.abs(age_dt.getUTCFullYear() - 1970);
    } else {
      return
    }
  }

  updateFilter(event) {
    // filter our data
    this.page.filter = event.target.value;
    this.getWaitingMembers();
  }

  getAllTeams() {
    this._teamsService.getAllTeams({ filter: 'junioren' })
      .subscribe(data => {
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
      })
  }

  filterStatus(event) {
    this.page.status = event.target.value;
    this.getWaitingMembers();
  }



  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      this._waitinglistService.deleteWaitingMember(item)
        .subscribe(
          response => {
            this.getWaitingMembers();
            this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich')

          },
          error => {
            this._toasterService.onError(`Fehlerhaft`, 'Fehlerhaft', 'Fehlerhaft');

            // this.toastr.onError('', 'Fehlerhaft');
          });
    }
  }

}
