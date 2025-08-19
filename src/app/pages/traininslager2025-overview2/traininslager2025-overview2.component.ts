import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxfUploaderService } from 'ngxf-uploader';
import { EventsService } from 'src/app/modules/events/events.service';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { InvitesService } from 'src/app/modules/trainingslagerform/invite.service';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-traininslager2025-overview2',
  templateUrl: './traininslager2025-overview2.component.html',
  styleUrls: ['./traininslager2025-overview2.component.scss'],
  providers: [TeamsService, InvitesService, ToastService, EventsService]

  
})
export class Traininslager2025Overview2Component implements OnInit {
  event = 'trainingslager2025';
  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance': '', 'isEatPork': '', 'paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': ''
  };
  registered = 0;
  invitationsList = [];
  invitationsList2 = [];
  teamList = [];
  teams2 = [];
  teamsMasterdata=[]
  loading: boolean;
  masterdata;
  constructor(
    private _teamService: TeamsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _inviteService: InvitesService,
    private _eventsService: EventsService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private Upload: NgxfUploaderService,
    private _changeDetectorRef: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.page.registered = 'R';
    this.page.event = this.event;
    this._eventsService.getInvitationsForTrainers(this.page)
      .subscribe(data => {
        this.invitationsList2 = data.data;
        this._changeDetectorRef.markForCheck();
        this.page.registered = 'R';
        this.getPage(1);

      });
    this.getTeams();
    this.getMasterdata();

  }

  getTeams() {
    this._teamService.getAllTeams({ filter: 'junioren' })
      .subscribe(data => {
        this.teamList = data;
        this.teamList.sort((a: any, b: any) => {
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
  }

  getPage(pageNumber: number) {
    this.page.event = this.event;
    this.loading = true;
    this.page.page = pageNumber;
    this.page.limit = 0;
    this._eventsService.getInvitationsForTrainers(this.page)
      .subscribe(data => {

        this.registered = 0;
        this.page = data.page;

        this.invitationsList = data.data;
        // console.log('invitation list==>',this.invitationsList)s
        
        this.resolveTeams();

        this.loading = false;
     
        this._changeDetectorRef.markForCheck();
      });

  }

  resolveTeams() {
    // console.log('invitationsList2==>',this.invitationsList2)

    for (let invit of this.invitationsList2) {
      if (invit.team && !this.teams2.some(str => str.includes(invit.team))) {
        this.teams2.push(invit.team);
      }
    }


    let arr = this.removeDuplicates(this.teams2);
    this.teams2 = arr;
    this.teams2.sort();

    this._changeDetectorRef.markForCheck();


  }
  removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
  }

  checkRegisteredPlayers(exactTeamName){
    const matchedTeams = this.invitationsList2.filter(item => item.team === exactTeamName);
    return matchedTeams.length;
  }


  getMasterdata() {
    this._eventsService.getMasterdataPublic({'event':this.event})
        .subscribe(data => {
            this.masterdata = data?.data[0];
            // console.log('data==>',this.masterdata.teams)
            this.teamsMasterdata=this.masterdata.teams;
            this.teamsMasterdata.sort((a: any, b: any) => {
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

          
          
        },
        error => {
        }
    );
  }


}
