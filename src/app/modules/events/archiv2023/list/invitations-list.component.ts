import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormGroup, NgForm } from '@angular/forms';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { EventsService } from '../../events.service';
import { ActivatedRoute } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DataextractService } from 'src/app/modules/dataextract/dataextract.service';
import { saveAs } from 'file-saver';
import { UserBasicService } from 'src/app/core/services/user-basic.service';


@Component({
  selector: 'app-invitations-list',
  templateUrl: './invitations-list.component.html',
  styleUrls: ['./invitations-list.component.scss'],
  providers:[TeamsService,EventsService,DataextractService]

})
export class Archiv2023ListComponent implements OnInit  {
    @ViewChild('f') floatingLabelForm: NgForm;
    @ViewChild('modalContent') modalContent: TemplateRef<any>;
    @ViewChild('vform') validationForm: FormGroup;
    @ViewChild(MatPaginator) private _paginator: MatPaginator;
    @ViewChild(MatSort) private _sort: MatSort;
    invitationListDataSource: MatTableDataSource<any> = new MatTableDataSource();
    invutationListTableColumns: string[] = [
        "index",
        "invitationID",
        "createdAt",
        "parentGender",
        "fname",
        "lastname",
        "team",
        "user",
        "birthday",
        "notes",
        "email",
        "isPlayerLoggedOut",
        "type",
        "paid",
        "statusTLCamisole",
        "clothSize",
        "chargeType",
        "cancellationInsurance",
        "isEatPork",
        "roomNo",
        "isSelected",
        "action",
    ];
    teams = [];
    teams2 = [];
    selectedTeams = [];
    importedSelectedTeams = [];
    selectedPlayersIDs = [];
    regularForm: FormGroup;
    page = {
        'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
        'key': 'createdAt', 'paid': '', 'registered': '', 'event': '', 'teamName': '', 'eventName': '',
        'chargeType':'','cancellationInsurance':'','parentsFilled':'', 'clothSize':'', 'exactTeamName':'',
    };
    page2 = {
        'page': 1, 'limit': -1, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
        'key': 'createdAt', 'paid': '', 'registered': '', 'event': 'trainingslager2023', 'teamName': '', 'eventName': ''
    };
    page3 = {
        'pageNumber': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
        'key': 'createdAt', 'event': 'trainingslager2024', 'eventCategory':'','team': ''
    };
    temp = [];
    modalData = <any>{};
    closeResult: string;
    invitationsList = [];
    eventsList = [];
    selectionLists = [];
    loading: boolean;
    order: number;
    event;
    yearTl;
    masterdataList = [];
    currentUser: { user: any, role: string };
    Anmeldung:string='';
    isSelected: boolean=false;
  constructor(
    private _teamsService: TeamsService,
    private _eventsService: EventsService, 
    private _arouter: ActivatedRoute,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toaster:ToastService,
    private _dataExtract:DataextractService,
    private _userBasicService: UserBasicService,

    // private modalService: NgbModal
  ) { }

  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData(); 
    // this.currentUser.role='manager';
    if(this.currentUser.role=='manager'){
        this.Anmeldung='R'
        this.page.registered=this.Anmeldung;
    }

    this._arouter.params.subscribe(param => {        
      this.event = param['event'];
      this.yearTl = param['yearTl'];
      this.invitationsList = [];
      this.eventsList = [];
      if(this.event ==='menus'){
          this.getPageEvents(1);
          this.getPage(1);
          this._changeDetectorRef.markForCheck();
      }else if(this.event ==='cordialcup2023'){
        this.event='cordialcup2023';
        this.invitationsList = [];
        this.eventsList = [];

        this._teamsService.getAllTeams({ filter: 'junioren' })
              .subscribe(data => {
                  this.teams = data;
                 
              });

          var unique =[];
          this.page.event='cordialcup2023';
          this._eventsService.getInvitations(this.page)
              .subscribe(data => {
                  this.invitationsList = data.data;
                  for(let eventItem of this.invitationsList){
                      unique.push(eventItem.team);
                  }
                  this.selectedTeams = unique.filter(this.onlyUnique);
            });
            this.getPage(1);

        }else if(this.yearTl==2024){
            this.page.parentsFilled='true';
            this.event='trainingslager2024'
            this.page3.event=this.event;
            this._eventsService.getMasterdata(this.page3)
            .subscribe(data => {
                this.page = data.page;
                this.masterdataList = data.data;
                this.loading = false;
                this.temp = [...data.data];
            });

            this.invitationsList = [];
            this.eventsList = [];
            this.getPage(1);

            this._teamsService.getAllTeams({})
            .subscribe(data => {
                this.teams = data;
                
            });

            var unique =[];
            this._eventsService.getInvitations(this.page2)
              .subscribe(data => {
                  this.invitationsList = data.data;
                  
                  
                    for(let eventItem of this.invitationsList){
                      unique.push(eventItem.team);
                    }
                  this.selectedTeams = unique.filter(this.onlyUnique);
                    
                });

              
            
        }else {
        this.page3.event=this.event;
     
            this._eventsService.getMasterdata(this.page3)
            .subscribe(data => {
                // console.log('data==>',data)
                this.page = data.page;
                this.masterdataList = data.data;
                for(let masterdata of this.masterdataList){
                    for(let masterteam of masterdata.teams){
                //         this.selectedPlayersIDs=[...this.selectedPlayersIDs ,...masterteam._id.players2]
                // console.log('team==>',masterteam._id.exactTeamName);
                this.importedSelectedTeams.push(masterteam._id.exactTeamName)
                    }

                }
                this.loading = false;
                this.temp = [...data.data];
               
                // console.log('importedSelectedTeams==>',this.importedSelectedTeams)
            });

        
        this.invitationsList = [];
        this.eventsList = [];
          this.getPage(1);
          this._teamsService.getAllTeams({})
              .subscribe(data => {
                  this.teams = data;
                //   console.log('teams==>',this.teams);
                //   this.resolveTeams();
              });

          var unique =[];
          this._eventsService.getInvitations(this.page2)
            .subscribe(data => {
                this.invitationsList = data.data;
                
                
                for(let eventItem of this.invitationsList){
                    unique.push(eventItem.team);
                }
                this.selectedTeams = unique.filter(this.onlyUnique);
                  
            });
            }

        });
        
    }

  ngAfterViewInit() {
    this.invitationListDataSource.paginator = this._paginator;
    // this.invitationListDataSource.paginator.pageSizeOptions =[10, 20,50] ;
    this.invitationListDataSource.sort = this._sort;
    this.invitationListDataSource.paginator._intl.itemsPerPageLabel = "Elemente pro Seite";
    this.invitationListDataSource.paginator._intl.getRangeLabel = this.paginatorRangeLabel;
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

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  onlyUnique(value, index, self) {
    return self.indexOf(value) === index;
    this._changeDetectorRef.markForCheck();
  }
    getPage(pageNumber: number) {
        this.page.event = this.event;
        this.loading = true;
        this.page.page = pageNumber;
        this.page.limit=0;
        let inv
        if(this.yearTl){
           inv=  this._eventsService.getAccompanyingPerson(this.page)
          
        }else{
           inv= this._eventsService.getInvitations(this.page);

        }
        inv.subscribe(data => {
            this.page = data.page;
            this.invitationsList = data.data;
            this.invitationListDataSource.data=this.invitationsList;
            // console.log('invitation list page==>',this.invitationsList);
            this.resolveTeams();


            this.loading = false;
            this.page.limit=10;
            this.temp = [...data.data];
            this.selectionLists = [];
            this._changeDetectorRef.markForCheck();
        });
       

    }

    getPage2(pageNumber: number){
        this.page.page = pageNumber;
    }

    getPageEvents(pageNumber: number) {
        this.page.event = this.event;
        this.loading = true;
        this.page.page = pageNumber;
        this._eventsService.getEventsList(this.page)
            .subscribe(data => {
                this.page = data.page;
                this.eventsList = data.data;
                this.loading = false;
                this.temp = [...data.data];
            });
            this._changeDetectorRef.markForCheck();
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

    selectInvitation(item, event) {
        if (event.target.checked) {
            this.selectionLists.push(item._id);
        }
        if (!event.target.checked) {
            const filtered = this.selectionLists.filter(function (val) {
                return val !== item._id;
            });
            this.selectionLists = filtered;
        }
        this._changeDetectorRef.markForCheck();
    }

    updateSort(value) {
        this.page.key = value;
        this.page.sort = this.order * -1;
        this.order = this.order * -1;
        this.getPage(1);
    }

    filterStatus(event, type) {
        this.page[type] = event.target.value;
        this.getPage(1);
    }

    teamFilter(event) {
        // filter our data
        this.page.teamName = encodeURIComponent(event.target.value); // To handle A+ team
        this.getPage(1);
        this._changeDetectorRef.markForCheck();
    }

    updateData(item) {
        if (window.confirm('Update Daten?')) {
            this._eventsService.updateInvitation(item,item._id)
                .subscribe(response => {
                    this._toaster.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich','success');
                    this.getPage(this.page.page);
                },
                error => {
                    this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','error');
                })

        }
        this._changeDetectorRef.markForCheck();
    }
  
  // open(item) {
  //   this.modalData = item;
  //   this.modalService.open(this.modalContent, { size: 'lg', backdrop: 'static' }).result.then((result) => {
  //       this.closeResult = `Closed with: ${result}`;
  //   }, (reason) => {
  //   });
  //   this._changeDetectorRef.markForCheck();
  // }

    getAllEventsData() {
        this.page.event = this.event;
        this._dataExtract.getAllEventsData(this.page)
            .subscribe((res) => {
                saveAs(res, `report-${this.page.event}.xlsx`);
            },
                error => {
                    this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','Error');
                });
                this._changeDetectorRef.markForCheck();
    }

  
  calculate_age(dob) {
    if (dob) {
        dob = new Date(dob);
        const diff_ms = Date.now() - dob.getTime();
        const age_dt = new Date(diff_ms);
        return Math.abs(age_dt.getUTCFullYear() - 1970);
    }else{
      return false;
    }
    this._changeDetectorRef.markForCheck();
    }

  isEmailMissing(invitation) {

    if(this.yearTl){
        if(!invitation.parentEmail){
            return {
                'text': 'Nein',
                'class': 'text-success'
            }
        }else{
            return {
                'text': 'Nein',
                'class': 'text-success'
            }
        }
       
    }else{
        if (!invitation.email && !invitation.emailParent1 && !invitation.emailParent2) {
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
   
    this._changeDetectorRef.markForCheck();
   }

    onDelete(item) {
      if (window.confirm('Wirklich löschen? ')) {
        let delObj;
        if(this.yearTl){

            delObj=this._eventsService.deleteAccompanyingPerson(item);
        }else{

            delObj=this._eventsService.deleteInvitation(item);
        }
          
             delObj .subscribe(
                  response => {
                      this.getPage(1);
                      this._toaster.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich',"Succss");
                  },
                  error => {
                      this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','Error');
                  });
      }
      this._changeDetectorRef.markForCheck();
    }

    
    importInvites() {
        if (window.confirm('Datenimport starten? ')) {
            this._eventsService.importInvites({exactTeamName:this.importedSelectedTeams }, this.event)
                .subscribe(
                    response => {
                        this.getPage(1);
                        this._toaster.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich','success');
                    },
                    error => {
                        this._toaster.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error','Error');
                    });
                }
    }

    
    sendEmail(type) {
        if (this.selectionLists.length === 0) {
            this._toaster.onError('List empty', 'Error','error');
            return ;
        }else{
            this._eventsService.sendEmail({ list: this.selectionLists }, type, this.event).subscribe(
                response => {
                    this._toaster.onSuccess('Email erfolgreich versendet', 'Erfolgreich','success');
                    this.selectionLists = [];
                    // var selectAllFilterInput = <HTMLInputElement> document.getElementById("selectAllFilter");
                    // selectAllFilterInput.value = '';
    
                    for (const invitation of this.invitationsList) {
                        invitation.isSelected = false;
                    }
                    this.getPage(this.page.page);
                },
                error => {
                    this._toaster.onError('Cannot send emails', 'Error','error');
                }
            );
            this._changeDetectorRef.markForCheck();
        }

       
    }

    getDOB(dob){
        if (dob.charAt(2)=='.') {
        let year:string = dob.substr(6,4);
        let month:string = dob.substr(3,2);
        let day:string = dob.slice(0,2);
        dob=`${year}-${month}-${day}`;
        }
        return dob;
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


    editItem(item) {
        item.isEdit = true;
    }

    updateInvoiceItem(invitation) {        
        let  message = "Invitation edited successfully"
        let fn=this._eventsService.updateInvitation(invitation,invitation._id)
        fn.subscribe(
            (response) => {
                this._toaster.onSuccess(message, "Erfolgreich",'Success');
                invitation.isEdit = false;
            }
        );
    }

    resolveTeams() {

        for (let invit of this.invitationsList) {
          if (invit.team && !this.teams2.some(str => str.includes(invit.team))) {
            this.teams2.push(invit.team);
          }
        }
    
  
        let arr = this.removeDuplicates(this.teams2);
        this.teams2 = arr;

        this._changeDetectorRef.markForCheck();
    
    }

      
    removeDuplicates(arr) {
        return arr.filter((item, index) => arr.indexOf(item) === index);
    }

    selectAll(){
        this.isSelected=!this.isSelected;
        for(let item of this.invitationsList){
            item.isSelected=this.isSelected;
            if (this.isSelected) {
                this.selectionLists.push(item._id);
            }
        }
        if(!this.isSelected){
            this.selectionLists=[];
        }
        this.invitationListDataSource.data=this.invitationsList;
            // console.log('selectionlist==>',this.selectionLists);
        }
    
    deleteSelected(){
        if (this.selectionLists.length === 0) {
            this._toaster.onError('List empty', 'Error','error');
            return ;
        }else{
            if (window.confirm('Wirklich löschen? ')) {
                this._eventsService.multipleDelete({ list: this.selectionLists }).subscribe(
                    response => {
                        this._toaster.onSuccess('Erfolgreich', 'Erfolgreich','Erfolgreich');
                        this.selectionLists = [];
        
                        for (const invitation of this.invitationsList) {
                            invitation.isSelected = false;
                        }
                        this.getPage(this.page.page);
                    },
                    error => {
                        this._toaster.onError('Cannot Delete Invitations', 'Error','error');
                    }
                );
            }
        }
    }

}
