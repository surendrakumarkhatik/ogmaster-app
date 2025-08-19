import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { KaderbildungService } from 'src/app/modules/kaderbildung/kaderbildung.service';
import { KaderBildung } from 'src/app/modules/kaderbildung/kaderbildung.types';
import { FeedBackTable } from './rueckmeldungen.types';

@Component({
  selector: 'app-rueckmeldungen',
  templateUrl: './rueckmeldungen.component.html',
  styleUrls: ['./rueckmeldungen.component.scss']
})
export class RueckmeldungenComponent implements OnInit {

  constructor(
    private _kaderbildungService: KaderbildungService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }
  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'event': '', 'teamName': '', 'registered': '', 'returnMessage': '',

  };

  kedarList: KaderBildung[] = [];
  kedarListU: KaderBildung[] = [];
  kedarListV: KaderBildung[] = [];
  teamList = [];
  tableData: FeedBackTable[] = [];

  ngOnInit(): void {
    this.getPage();
  }

  getPage() {
    this._kaderbildungService.getKaderBildungs(this.page).subscribe(res => {
      this.kedarList = res;
      this.resolvedata()
    })
  }

  ngAfterViewInit() {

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


  resolvedata() {

    for (let kedar of this.kedarList) {
      if (kedar.team) {
        let index = this.teamList.find(str => str == kedar.team);
        if (!index) {
          this.teamList.push(kedar.team);
        }
      }
    }
    // console.log('teams==>', this.teamList);

    this.fixTableData();
  }
  fixTableData() {
    for (let team of this.teamList) {
      let b: number = 0, u: number = 0, v: number = 0; let players: KaderBildung[] = [];
      for (let kedar of this.kedarList) {
        if (team == kedar.team) {
          if (kedar.returnMessage == 'Bleibt') {
            b++;
          } else if (kedar.returnMessage == 'Ungewiss') {
            this.kedarListU.push(kedar);
            u++;
          } else if (kedar.returnMessage == 'Verlässt') {
            this.kedarListV.push(kedar);
            v++;
          }
          players.push(kedar)

        }
      }
      let obj: FeedBackTable = {
        teamName: team,
        u: u,
        v: v,
        b: b,
        players: players,
      }
      this.tableData.push(obj);
    }

    this.kedarListV.sort((a, b) => {
      if (a.team < b.team) {
        return -1;
      }
      if (a.team > b.team) {
        return 1;
      }
      return 0;
    });
    this.kedarListU.sort((a, b) => {
      if (a.team < b.team) {
        return -1;
      }
      if (a.team > b.team) {
        return 1;
      }
      return 0;
    });
    // console.log('tabledata==>',this.tableData)
    // console.log('kedarListV==>',sortedVData)
    // console.log('kedarListU==>',this.kedarListU)

  }

}
