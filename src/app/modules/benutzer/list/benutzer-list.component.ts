import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { NgxfUploaderService } from 'ngxf-uploader';
import { AuthService } from 'src/app/core/auth/auth.service';
import { UserBasicService } from 'src/app/core/services/user-basic.service';
import { ToastService } from 'src/app/shared/toast.service';
import { MitgliederService } from '../../mitglieder/mitglieder.service';
import { BenutzerService } from '../benutzer.service';

@Component({
  selector: 'app-benutzer-list',
  templateUrl: './benutzer-list.component.html',
  styleUrls: ['./benutzer-list.component.scss']
})
export class BenutzerListComponent implements OnInit {
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;

  page = {
    'page': 1, 'limit': '', 'limit2': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'role': '', 'sort': -1,
    'key': 'createdAt', 'category': '', 'type': '', 'nr': '', 'isDeleted': 'false', 'search': '',
  };
  order: number;
  userListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  userListTableColumns: string[] = [
    "benutzerID",
    "name",
    "fname",
    "mobile",
    "email",
    "role",
    "birthday",
    "action",
  ];
  currentUser: { user: any, role: string };


  constructor(
    private _changeDetectorRef: ChangeDetectorRef,
    private Upload: NgxfUploaderService,
    private _authService: AuthService,
    private _userBasicService: UserBasicService,
    private _benutzerService: BenutzerService,
    private _toaster: ToastService
  ) {
    this.page.page = 1;
    this.order = -1;
  }
  usersList = [];


  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData();
    this.getPage(1);

  }

  ngAfterViewInit() {
    this.userListDataSource.paginator = this._paginator;
    this.userListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.userListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;

    this.userListDataSource.sort = this._sort;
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


  getDOB(dob) {
    if (dob.charAt(2) == '.') {
      let year: string = dob.substr(6, 4);
      let month: string = dob.substr(3, 2);
      let day: string = dob.slice(0, 2);
      dob = `${year}-${month}-${day}`;
    }
    return dob;
  }


  updateCategory(event) {
    this.page.category = event.target.value;
    this.getPage(1);
  }

  updateFilter(event, type) {
    // filter our data
    this.page.filter = event.target.value;
    this.getPage(1);
  }

  updateNrFilter(event) {
    // filter our data
    this.page.nr = event.target.value;
    this.getPage(1);
  }

  updateRole(event) {
    // filter our data
    this.page.role = event.target.value;
    this.getPage(1);
  }

  updateSort(value) {
    this.page.key = value;
    this.page.sort = this.order * -1;
    this.order = this.order * -1;
    this.getPage(1);
  }  /**
  * Track by function for ngFor loops
  *
  * @param index
  * @param item
  */
  trackByFn(index: number, item: any): any {
    return item._id || index;
  }


  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  getPage(page: number) {

    this._benutzerService.getBenuzters(this.page)
      .subscribe(data => {
        // console.log('user list==>',data)
        for (let user of data) {
          if (user.birthday) {
            let dob = this.getDOB(user.birthday)
            user.birthday = dob;
          }

        }
        this.usersList = data;
        this.userListDataSource.data = this.usersList;

      });
  }

  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      this._benutzerService.deleteBenuzter(item)
        .subscribe(
          response => {
            this.getPage(1);
          },
          error => {
          });
    }
  }






}
