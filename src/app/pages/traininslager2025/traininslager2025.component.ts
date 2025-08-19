import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxfUploaderService } from 'ngxf-uploader';
import { EventsService } from 'src/app/modules/events/events.service';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { InvitesService } from 'src/app/modules/trainingslagerform/invite.service';
import { ToastService } from 'src/app/shared/toast.service';

@Component({
  selector: 'app-traininslager2025',
  templateUrl: './traininslager2025.component.html',
  styleUrls: ['./traininslager2025.component.scss'],
  providers: [TeamsService, InvitesService, ToastService, EventsService]
})
export class Traininslager2025Component implements OnInit {
  event = 'trainingslager2025';
  notFoundError: boolean;
  masterdata = <any>{
    instructions: [{ content: "", label: "" },]
  };
  loading: boolean;
  loading2: boolean;
  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance': '', 'isEatPork': '', 'paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': ''
  };
  page2 = {
    'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance': '', 'isEatPork': '', 'paid': '', 'registered': 'R', 'event': '', 'teamName': '', 'eventName': ''
  };
  registered = 0;
  invitationsList = [];
  invitationsList2 = [];
  eventsList = [];
  selectionLists = [];
  temp = [];
  teamList = [];
  teams2 = [];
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
    this.page.event = this.event;
    this._eventsService.getInvitationsForTrainers(this.page)
      .subscribe(data => {
        this.invitationsList2 = data.data;
        this._changeDetectorRef.markForCheck();
        this.page.registered = 'R';
        this.getPage(1);

      });
    this.getTeams()
  }
  

  getPage(pageNumber: number) {
    this.page.event = this.event;
    this.loading = true;
    this.page.page = pageNumber;
    this.page.limit = 0;
    this._eventsService.getInvitationsForTrainers(this.page)
      .subscribe(data => {
        // console.log('invitations==>',data)

        this.registered = 0;
        this.page = data.page;

        this.invitationsList = data.data;
        for (let invite of this.invitationsList) {
          if (invite.filled) {
            this.registered += 1;
          }
        }
        // console.log('invitationList==>',this.invitationsList);
        this.resolveTeams();

        this.loading = false;
        this.temp = [...data.data];
        this.selectionLists = [];
        this._changeDetectorRef.markForCheck();
      });

  }
  getPage2(pageNumber: number) {
    this.page.page = pageNumber;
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


  teamFilter(event) {
    // filter our data
    this.page.teamName = encodeURIComponent(event.target.value); // To handle A+ team
    this.getPage(1);
    this._changeDetectorRef.markForCheck();
  }

  onInputChange(invitation, data: string) {
    invitation.remark = data;
    let message = "Invitation edited successfully"
    let fn = this._eventsService.updateInvitationForTrainers(invitation, invitation._id);
    fn.subscribe(
      (response) => {
        this._toasterService.onSuccess(message, "Erfolgreich", 'Success');
      }
    );
  }

  filterStatus(event, type) {
    this.page[type] = event.target.value;
    this.getPage(1);

  }


  getTeams() {
    this._teamService.getAllTeams({ filter: 'junioren' })
      .subscribe(data => {
        this.teamList = data;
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




}
