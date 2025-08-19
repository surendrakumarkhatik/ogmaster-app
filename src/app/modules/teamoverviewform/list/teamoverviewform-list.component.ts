import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TeamsService } from '../../teams/teams.service';
import SignaturePad from 'signature_pad';
import { ActivatedRoute, Router } from '@angular/router';
import { InvitesService } from '../invite.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { FileError, NgxfUploaderService, UploadEvent, UploadStatus } from 'ngxf-uploader';
import * as moment from 'moment';
import { EventsService } from '../../events/events.service';

@Component({
  selector: 'app-teamoverviewform-list',
  templateUrl: './teamoverviewform-list.component.html',
  styleUrls: ['./teamoverviewform-list.component.scss'],
  providers:[TeamsService,InvitesService,ToastService,EventsService]
})
export class TeamoverviewformListComponent implements OnInit  {

  date: Date;
  invitation = <any>{};
  masterdata = <any>{
    instructions:[{content:"",label:""},]
  };
  loading: boolean;
  loading2: boolean;
  notFoundError: boolean;
  token: string;
  confirmed: Boolean;
  teamName: string;
  invitationForm : FormGroup
  signPad: any;
  @ViewChild('signPadCanvas', { static: false }) signaturePadElement: any;
  signImage: any;
  signUrl: any;
  fileURL;
  CHF=850;
  CHF2=425;
  isUploading = false;
  // file 1
  progress = 0;
  teams = [];
 invitationsList = [];
 registered=0;
  page = {
    'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': '',
    'chargeType':'','cancellationInsurance':''
  };
  selectionLists = [];
  temp=[]

  
  teamsCategories = [];
  constructor(
    private _teamService: TeamsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _inviteService: InvitesService,
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private Upload: NgxfUploaderService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _eventsService: EventsService, 


  ) { }

  ngOnInit(): void {
    // this.getMasterdata(this._arouter.snapshot.paramMap.get('team'))

    this.invitationForm = this._formBuilder.group({
    
    })
    this._teamService.getAllTeams({  })
    .subscribe(data => {
        this.teams = data;
        this.getPage(1)
    });

  }

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


  
  ngAfterViewInit() {
  }

  getPage(pageNumber: number) {
    this.page.event ='trainingslager2024' ;
    this.loading = true;
    this.page.page = pageNumber;
    this.page.limit=0;
    this._eventsService.getInvitationsForTrainers(this.page)
        .subscribe(data => {
          this.registered=0;
            this.page = data.page;
            this.invitationsList = data.data;

            for(let invite of this.invitationsList){
              if(invite.filled){
                this.registered +=1;
              }
            }
            this.loading = false;
            this.page.limit=10;
            this.temp = [...data.data];
            this.selectionLists = [];
            this._changeDetectorRef.markForCheck();
        });

 }
 checkRegistered(teamName: string){
  let count=0;
  for(let invite of this.invitationsList){

    if(invite.team==teamName && invite.filled){

      count +=1;
    }
  }
  return count;

 }
  
}
