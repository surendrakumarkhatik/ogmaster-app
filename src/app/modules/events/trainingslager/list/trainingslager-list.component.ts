import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventsService } from '../../events.service';
import { TeamsService } from 'src/app/modules/teams/teams.service';


@Component({
  selector: 'app-trainingslager-list',
  templateUrl: './trainingslager-list.component.html',
  styleUrls: ['./trainingslager-list.component.scss'],
  providers:[TeamsService,EventsService]
})
export class TrainingslagerList implements OnInit  {
  teams = [];
  masterdataList = [];
  eventCategory:string;
  page = {
    'pageNumber': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'event': '', 'eventCategory':'','team': ''
  };
  temp = [];
  loading: boolean;
  event;
  constructor(
    private _teamsService: TeamsService,
    private _eventsService: EventsService, 
    private _arouter: ActivatedRoute,
    private _changeDetectorRef: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {

    this._arouter.params.subscribe(param => {
      this.event ='trainingslager';
      if (this.event === 'trainingslager') {
        this.eventCategory='trainingslager';
        this.getPage(1);
        this._teamsService.getAllTeams({ filter: 'junioren' })
          .subscribe(data => {
            
            this.teams = data;
          });
      } else if (this.event === 'cordialcup') {
        this.temp = [];
        this.loading = false;
        this.teams = [];
        this.eventCategory='cordialcup';
        this.page = {
          'pageNumber': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
          'key': 'createdAt', 'event': '','eventCategory':'', 'team': ''
        };
        this.getPage(1);
        this._teamsService.getAllTeams({ filter: 'junioren' })
          .subscribe(data => {
            this.teams = data;
          });
        this.masterdataList = [];

      }
    });
  }

  ngAfterViewInit() {}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


    /**
  * Populate the table with new data based on the page number
  * @param page The page to select
  */
    getPage(pageNumber: number) {
      this.loading = true;
      this.page.eventCategory = this.eventCategory;
      this.page.pageNumber = pageNumber;
      this._eventsService.getMasterdata(this.page)
        .subscribe(data => {
          this.page = data.page;
          this.masterdataList = data.data;
          this.loading = false;
          this.temp = [...data.data];
        });
    }

    
  formatEventText(event) {

    return `${event[0].toUpperCase()}${event.slice(1, 14)} ${event.slice(14)}`
  }
  formatEventText2(event) {
   let pre=event.substr(0,7);
   let post=event.substr(7,3);
   let year=event.substr(10,4);
   event=`${pre[0].toUpperCase()}${pre.slice(1, 7)} ${post[0].toUpperCase()}${post.slice(1, 3)} ${year}`;
    return event;
  }

  onDelete(item) {
    if (window.confirm('Wirklich löschen? ')) {
      this._eventsService.deleteMasterdata(item)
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

  updateFilter(event) {
    // filter our data
    this.page.filter = event.target.value;
    this.getPage(1);
  }

  eventFilter(event) {
    this.page.event = event.target.value;
  }

  teamFilter(event) {
    // filter our data
    this.page.team = event.target.value;
    this.getPage(1);
  }

}
