import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { KaderBildung } from '../kaderbildung.types';
import { KaderbildungService } from '../kaderbildung.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ToastService } from 'src/app/shared/toast.service';
import { TeamsService } from '../../teams/teams.service';
import { UserBasicService } from 'src/app/core/services/user-basic.service';
import { DataextractService } from '../../dataextract/dataextract.service';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-kaderbildung-list',
  templateUrl: './kaderbildung-list.component.html',
  styleUrls: ['./kaderbildung-list.component.scss'],
  providers: [TeamsService,DataextractService]
})
export class KaderbildungListComponent implements OnInit {


  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'event': '', 'teamName': '', 'registered': '', 'returnMessage': '',
    'teamNeu': '','playerWithoutTeam':'',

  };
  isSelected: boolean=false;
  constructor(
    private _kaderbildungService: KaderbildungService,
    private _teamsService: TeamsService,
    private _userBasicService: UserBasicService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster: ToastService,
    private _dataExtract:DataextractService,

  ) { }
  @ViewChild(MatPaginator) private _paginator: MatPaginator;
  @ViewChild(MatSort) private _sort: MatSort;
  kedarList: KaderBildung[] = [];
  kedarListDataSource: MatTableDataSource<any> = new MatTableDataSource();
  kedarListTableColumns: string[] = [
    "KaderbildungID",
    "createdAt",
    "fname",
    "name",
    "birthday",
    "team",
    "copyTeam",
    "teamNeu",
    "returnMessage",
    "remark",
    "email",
    "type",
    "isSelected",
    "action",
  ];
  currentUser: { user: any, role: string };
  teams = [];
  teams2 = [];
  teamNeuList = [];
  Anmeldung: string = '';
  selectionLists = [];
  isEdit: Boolean = false;

  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData();
    // this.currentUser.role='manager';
    if (this.currentUser.role == 'manager') {
      // this.Anmeldung='R'
      // this.page.registered=this.Anmeldung;
    }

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

      });

    this._kaderbildungService.getKaderBildungs(this.page).subscribe(res => {
      // console.log('res==>', res)
      this.kedarList = res;
      this.kedarListDataSource.data = res;
      this.resolveTeams();
    })
  }


  getPage() {
    this._kaderbildungService.getKaderBildungs(this.page).subscribe(res => {
      // console.log('res==>', res)
      this.kedarList = res;
      this.kedarListDataSource.data = res;
      // this.resolveTeams();4
    })
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.kedarListDataSource.paginator = this._paginator;
      this.kedarListDataSource.paginator.pageSizeOptions = [10, 20, 30, 50];
      this.kedarListDataSource.sort = this._sort;
      this.kedarListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
      this.kedarListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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


  filterStatus(event, type) {
    this.page[type] = event.target.value;
    this.getPage();
  }

  teamFilter(event) {
    // filter our data
    this.page.teamName = encodeURIComponent(event.target.value); // To handle A+ team
    this.getPage();
    this._changeDetectorRef.markForCheck();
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

  calculate_age(dob) {
    if (dob) {
      dob = new Date(dob);
      const diff_ms = Date.now() - dob.getTime();
      const age_dt = new Date(diff_ms);
      return Math.abs(age_dt.getUTCFullYear() - 1970);
    } else {
      return false;
    }
    this._changeDetectorRef.markForCheck();
  }


  sendEmail(type) {
    if(type=='Kaderbildung'){
      return;
    }
    if (this.selectionLists.length === 0) {
      this._toaster.onError('List empty', 'Error', 'error');
      return;
    } else {
      this._kaderbildungService.sendEmail({ list: this.selectionLists }, type, '').subscribe(
        response => {
          this._toaster.onSuccess('Email erfolgreich versendet', 'Erfolgreich', 'success');
          this.selectionLists = [];


          for (const kader of this.kedarList) {
            kader.isSelected = false;
          }
          this.kedarListDataSource.data = this.kedarList;
          this.getPage();
        },
        error => {
          this._toaster.onError('Cannot send emails', 'Error', 'error');
        }
      );
      this._changeDetectorRef.markForCheck();
    }

  }

  selectkader(item, event) {
    if (event.target.checked) {
      this.selectionLists.push(item._id);
    }
    if (!event.target.checked) {
      const filtered = this.selectionLists.filter(function (val) {
        return val !== item._id;
      });
      this.selectionLists = filtered;
    }
    // console.log('selection list==>', this.selectionLists)
    this._changeDetectorRef.markForCheck();
  }

  isEmailMissing(kaderbildung) {

    if (!kaderbildung.email) {
      return {
        'text': 'Ja',
        'class': 'text-danger'
      }
    } else {
      return {
        'text': 'Nein',
        'class': 'text-success'
      }
    }
  }

  getPaymentStatusAndClass(item) {
    if (item.paid) {
      return {
        class: 'badge-success',
        status: 'Bezahlt'
      }
    }
    else if (item.partiallyPaid) {
      return {
        class: 'custom-badge-warning',
        status: 'Teilbezahlt'
      }
    }
    else {
      return {
        class: 'badge-danger',
        status: 'Offen'
      }
    }
    this._changeDetectorRef.markForCheck();
  }

  copyTeam(kader:KaderBildung){
    kader.teamNeu=kader.team; 
    kader.isEditedInList=true;
    return kader;
  }




  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      let delObj = this._kaderbildungService.deleteKaderBildung(item);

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

  memberImport() {
    this._kaderbildungService.importMember().subscribe(res => {
      // console.log(' res==>',res);
      if (res.success) {
        this.getPage();
      }
    })
  }

  resolveTeams() {
    for (let kedar of this.kedarList) {
      if (kedar.team && !this.teams2.some(str => str.includes(kedar.team))) {
        this.teams2.push(kedar.team);
      }
      if (kedar.teamNeu && !this.teamNeuList.some(str => str.includes(kedar.teamNeu))) {
        this.teamNeuList.push(kedar.teamNeu);
      }
    }
    // console.log('teams 3 ==>',this.teams2)

    for (let te of this.teams) {
      this.teams2.push(te.name);
    }
    // console.log('teams ==>',this.teamNeuList)
    let arr = this.removeDuplicates(this.teams2);
    this.teams2 = arr;
    this.teams2.sort();
    let arr2 = this.removeDuplicates(this.teamNeuList);
    this.teamNeuList = arr2;
    this.teamNeuList.sort();
    this._changeDetectorRef.markForCheck();

  }

  removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
  }



  editItem(item: KaderBildung) {
    item.isEditedInList = true;
  }

  updateKaderItem(kaderBildung) {
  
    let fn = this._kaderbildungService.updateKaderBildung(kaderBildung, kaderBildung._id)
    fn.subscribe(
      (response) => {
      
        // kaderBildung.isEdit = false;
        // this.resolveTeams();
      }
    );
  }


  editTable(isEdit: boolean) {
    this.isEdit = isEdit;
    if (!isEdit) {
      this.kedarListDataSource.data = this.kedarList;
      let kedarList: KaderBildung[] = this.kedarListDataSource.data;

      for (let kedar of kedarList) {
        if (kedar.isEditedInList) {
          this.updateKaderItem(kedar);
        }
      }
      let message = "KaderBildung edited successfully"
      this._toaster.onSuccess(message, "Erfolgreich", 'Success');
    }
  }

  selectAll(){
    this.isSelected=!this.isSelected;
    for(let item of this.kedarList){
        item.isSelected=this.isSelected;
    }
  }

  getAllKaderBuildungData() {
    this._dataExtract.getAllKaderBuildungData(this.page)
        .subscribe((res) => {
            saveAs(res, `Kaderliste.xlsx`);
        },
            error => {
                this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Fehlerhafte','Fehlerhafte');
            });
            this._changeDetectorRef.markForCheck();
  }

}
