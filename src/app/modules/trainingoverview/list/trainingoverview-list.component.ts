import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxfUploaderService } from 'ngxf-uploader';
import { ToastService } from 'src/app/shared/toast.service';
import { TeamsService } from '../../teams/teams.service';
import { InvitesService } from '../../trainingslagerform/invite.service';
import { EventsService } from '../../events/events.service';

@Component({
  selector: 'app-trainingoverview-list',
  templateUrl: './trainingoverview-list.component.html',
  styleUrls: ['./trainingoverview-list.component.scss'],
  providers:[TeamsService,InvitesService,ToastService,EventsService]

})
export class TrainingoverviewListComponent implements OnInit  {

  teamName;
  token;
  event;
  notFoundError: boolean;
  masterdata = <any>{
    instructions:[{content:"",label:""},]
  };
  loading: boolean;
  loading2: boolean;
  page = {
    'page': 1, 'limit': 10,'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance':'','isEatPork':'','paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': ''
  };
  page2 = {
    'page': 1, 'limit': 10,'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'cancellationInsurance':'','isEatPork':'','paid': '', 'registered': 'R', 'event': '', 'teamName': '', 'eventName': ''
  };
  registered=0;
  invitationsList = [];
  eventsList = [];
  selectionLists = [];
  temp = [];
  team;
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
    this.token=this._arouter.snapshot.paramMap.get('token');
    this.teamName=this._arouter.snapshot.paramMap.get('team');
    this.event=this._arouter.snapshot.paramMap.get('event');
   
    this.getMasterdata(this.teamName);
    // console.log('called==>',this.token,this.event,this.teamName)
    
  }

  ngAfterViewInit() {}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


  getMasterdata(team: string) {
    this._inviteService.getInvitationMasterdata(this.event, team)
        .subscribe(data => {
          // console.log('data==>',data)
            this.loading2 = false;
            this.masterdata = data;
            if(this.masterdata!=null){
              this.getTeams();
            }
          
        },
        error => {
            this.loading2 = false;
            this.notFoundError = true;
        }
    );
  }

  getPage(pageNumber: number) {
    this.page.event = this.event;
    this.loading = true;
    this.page.page = pageNumber;
    this.page.limit=0;
    this._eventsService.getInvitationsForTrainers(this.page)
        .subscribe(data => {
          // console.log('invitations==>',data)

          this.registered=0;
            this.page = data.page;
            
            this.invitationsList = data.data;
            for(let invite of this.invitationsList){
              if(invite.filled){
                this.registered +=1;
              }
       

            }
            // console.log('invitationList==>',this.invitationsList);
            
            this.loading = false;
            this.temp = [...data.data];
            this.selectionLists = [];
            this._changeDetectorRef.markForCheck();
        });

  }
  getPage2(pageNumber: number){
    this.page.page = pageNumber;
  }
  
  getTeams(){
    this._teamService.getTeamForTrainers({token:this.token})
              .subscribe(data => {
                
                  this.team = data;
                  if(this.team!==null){
                    this.page.registered='R';
                    if(this.event!=''){
                      this.page.teamName=this.team.exactTeamName;
                    }else{
                      this.page.teamName=this.team.name;
                    }
                    this.getPage(1)
                  }else{
                    this.teamName=null;
                  }
                  
              });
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

  onInputChange(invitation,data:string){
    invitation.remark=data;
    let  message = "Invitation edited successfully"
    let fn = this._eventsService.updateInvitationForTrainers(invitation,invitation._id);
    fn.subscribe(
        (response) => {
            this._toasterService.onSuccess(message, "Erfolgreich",'Success');
        }
    );
  }

  filterStatus(event, type) {
    this.page[type] = event.target.value;
    if(this.team!==null){
      this.getPage(1);
    }
    
  }

}
