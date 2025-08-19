import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Inject, OnInit, TemplateRef, ViewChild, ViewContainerRef, ViewEncapsulation } from '@angular/core';
import { FullCalendarComponent } from '@fullcalendar/angular';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import rrulePlugin from '@fullcalendar/rrule';
import timeGridPlugin from '@fullcalendar/timegrid';
import dayGridPlugin from '@fullcalendar/daygrid';
import momentPlugin from '@fullcalendar/moment';
import deLocale from '@fullcalendar/core/locales/de';
import { CalendarOptions } from '@fullcalendar/core';
import { CalendarDrawerMode } from './calender.types';
import { Overlay, OverlayRef } from "@angular/cdk/overlay";
import { Calendar as FullCalendar } from '@fullcalendar/core';
// import * as moment from 'moment';
import { MatDrawer } from '@angular/material/sidenav';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseDataService } from '../base-data/base-data.service';
import { ActivatedRoute } from '@angular/router';
import { distinctUntilChanged, debounceTime, switchMap } from 'rxjs';
import { MitgliederService } from '../mitglieder/mitglieder.service';
import { CalendarEventService } from './calender.service';
import { cloneDeep } from "lodash";
import { DateAdapter } from '@angular/material/core';
import moment from 'moment';


@Component({
  selector: 'app-calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.scss'],
  providers:[CalendarEventService]
})
export class CalenderComponent implements OnInit {


  @ViewChild('fullCalendar') private _fullCalendar: FullCalendarComponent;
  @ViewChild('drawer') private _drawer: MatDrawer;
  @ViewChild('eventPanel') private _eventPanel: TemplateRef<any>;

  private _eventPanelOverlayRef: OverlayRef;
  private _fullCalendarApi: FullCalendar;
  calendarVisible = true;
  calendarPlugins = [dayGridPlugin, interactionPlugin, listPlugin, momentPlugin, rrulePlugin, timeGridPlugin];
  calendarOptions: CalendarOptions = {
    plugins: [
      interactionPlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin,
    ],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listDay'
    },
    initialView: 'dayGridMonth',
    height: 'auto', // Ensures the calendar adjusts height according to content
    contentHeight: 600,
    dayMaxEventRows: true,
    weekends: true,
    editable: false,
    selectable: false,
    selectMirror: false,
    views: {
      dayGridMonth: {
        dayHeaderFormat: {
          weekday: 'long'
        }
      },
      listYear: {
        titleFormat: { year: 'numeric' }, // Customize the title format

      },
    },
    locales: [deLocale],
    eventClick: this.onEventClick.bind(this),

  };
  drawerMode: CalendarDrawerMode = 'side';
  drawerOpened: boolean = true;
  constructor(
    public dialog: MatDialog,
    private _calendarEventService:CalendarEventService,
    private _changeDetectorRef: ChangeDetectorRef,

  ) { }
  events=[];
  calenderEvents=[];

  ngOnInit(): void {
    this.getCalenderEvents();
  }

  
  getCalenderEvents(){
    this.calendarOptions.events = [];
    this._calendarEventService.getCalendarEvents({type: 'reservation'}).subscribe(res=>{
      // console.log('response==>',res)
      this.events=res
      this.fixEvents();
    })
  }


  openDialog() {
   const dialogRef = this.dialog.open(CalenderEventDialog,{
      // data:"hello this is dummy data",
      disableClose: true,
      position:{
        top:'25px'
      },

    });
    dialogRef.afterClosed().subscribe(result => {
      this.getCalenderEvents()
    });  
  }

  fixEvents(){
    this.calenderEvents=[];
    for(let event of this.events){
      let tempObj={
        "id":event._id,
        "title":`${event.KalenderSubject} - ${event.trainer.fname} ${event.trainer.name}`,
        "start":event.start,
        "end":event.end,
        "allday":false,
      }
      this.calenderEvents.push(tempObj);
      this.calendarOptions.events=this.calenderEvents;
      
    }
    this._changeDetectorRef.markForCheck();

  }

  onEventClick(calendarEvent): void{
    // console.log('calender event==>',calendarEvent.event)
    
         // Find the event with the clicked event's id
         const event = cloneDeep(this.events.find(item => item._id === calendarEvent.event.id));
        //  console.log('event 2==>',event);

        const dialogRef = this.dialog.open(CalenderEventDialog,{
          data:event,
          disableClose: true,
          position:{
            top:'25px'
          },
    
        });
        dialogRef.afterClosed().subscribe(result => {
          this.getCalenderEvents()
        });      
  }

}


@Component({
  selector: 'calender-event-dialog',
  templateUrl: './calender.event-dialog.html',
  styleUrls: ['./calender.component.scss'],
  providers:[CalendarEventService]
})
export class CalenderEventDialog {


  page = {
    'page': 1, 'limit': '', 'limit2': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'status': '', 'role': '', 'sort': -1,
    'key': 'createdAt', 'category': '', 'type': '', 'nr': '', 'isDeleted': 'false', 'search': '','season':''
  };
  calenderEventForm:FormGroup;
  constructor(
    public dialogRef: MatDialogRef<CalenderEventDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _formBuilder: FormBuilder,
    private _arouter: ActivatedRoute,
    private _baseDataService: BaseDataService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _mitgliederService: MitgliederService,
    private _calendarEventService:CalendarEventService,
    private _adapter: DateAdapter<Date>,
  ) { }



  peopleTypeahead = new EventEmitter<string>();
  usersList = [];

  close(): void {
    this.dialogRef.close();
  }
  isId:boolean = false;

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.getUsers();
    this.calenderEventForm=this._formBuilder.group({
      KalenderSubject           :[""],
      street                    :[""],
      postcode                  :[""],
      city                      :[""],
      mobile                    :[""],
      title                     :[""],
      isEmail                   :[false],
      emailName                 :[""],
      email                     :[""],
      email2                    :[""],
      start                     :[new Date()],
      end                       :[new Date()],
      fromHours                 :["00"],
      fromMinutes               :["00"],
      toHours                   :["00"],
      toMinutes                 :["00"],
      trainer                   : [null,Validators.required],
    })
    // console.log('dialog data==>',this.data)
    if(this.data){
      this.calenderEventForm.patchValue(this.data);
      let start = new Date(this.data.start)
      let end = new Date(this.data.end)
      this.calenderEventForm.patchValue({
        start : start,
        end : end,
      })
      this.isId=true;
    } else{
      this.isId=false
    }
  }

  getUsers() {    
    this.peopleTypeahead.pipe(
    distinctUntilChanged(),
      debounceTime(300),
      switchMap(term => this._baseDataService.getBaseDataByTerm(term))
      ).subscribe(x => {    
        console.log('x==>',x) 
      this.usersList = x;
      }, (err) => {
        console.log(err);
        this.usersList = [];
        this._changeDetectorRef.markForCheck();
    });
  }

  selectUser(item){
    // console.log('item==>',item)
    this.calenderEventForm.patchValue({
      street                   : item.street,
      postcode                 : item.postcode,
      city                     : item.city,
      mobile                   : item.mobile,
      email                    : item.email,
    })
    this.calenderEventForm.get('trainer').patchValue({
      _id                      : item._id,
      fname                    : item.fname,
      name                     : item.name,
      mobile                   : item.mobile,
      email                    : item.email,
    
    });
    this._changeDetectorRef.markForCheck(); 
    // console.log('value==>',this.calenderEventForm.value)

  }

  onInputTimeChange2(value,type,min,max){

     // console.log('vaue==>',value)
     if(value && value>max){
      if(type=='fromHours' ){
        this.calenderEventForm.patchValue({
          fromHours:max,
        })
      } else if(type=='toHours' ){
        this.calenderEventForm.patchValue({
          toHours:max,
        })
      } else if (type=='fromMinutes'){
        this.calenderEventForm.patchValue({
          fromMinutes:max,
        })
      } else if (type=='toMinutes'){
        this.calenderEventForm.patchValue({
          toMinutes:max,
        })
      }
      // console.log('value hour==>',this.calenderEventForm.value)    
    } else if(value && value<min) {
      if(type=='fromHours' ){
        this.calenderEventForm.patchValue({
          fromHours:min,
        })
      } else if(type=='toHours' ){
        this.calenderEventForm.patchValue({
          toHours:min,
        })
      } else if (type=='fromMinutes'){
        this.calenderEventForm.patchValue({
          fromMinutes:min,
        })
      } else if (type=='toMinutes'){
        this.calenderEventForm.patchValue({
          toMinutes:min,
        })
      }
    } else {
      if(type=='fromHours' ){
        this.calenderEventForm.patchValue({
          fromHours:value,
        })
      } else if(type=='toHours' ){
        this.calenderEventForm.patchValue({
          toHours:value,
        })
      } else if (type=='fromMinutes'){
        this.calenderEventForm.patchValue({
          fromMinutes:value,
        })
      } else if (type=='toMinutes'){
        this.calenderEventForm.patchValue({
          toMinutes:value,
        })
      } 
    }
  }

  onReactiveformSubmit(isDeleteAction){
    let finalobj = this.calenderEventForm.value;
    
    // console.log('finalobj==>', finalobj);
    finalobj.start.setHours(finalobj.fromHours);
    // finalobj.start.setHours(finalobj.start.getHours()+germanZone);
    finalobj.start.setMinutes(finalobj.fromMinutes);
    finalobj.end.setHours(finalobj.toHours);
    // finalobj.end.setHours(finalobj.end.getHours()+germanZone);
    finalobj.end.setMinutes(finalobj.toMinutes);
    // console.log('finalobj 2==>', finalobj);
    if (this.calenderEventForm.invalid) {
      Object.keys(this.calenderEventForm.controls)
            .forEach( control => {
                if (this.calenderEventForm.controls[control].invalid) {
                  console.log('control invalid in teams ==>', control);
                }
            })    
           return
        
    }
    let fn= this._calendarEventService.createCalendarEvent(finalobj)
    if(this.isId){
      // console.log('data id==>',this.data._id)
      fn=this._calendarEventService.updateCalendarEvent(this.data?._id,finalobj)
    }
    if(isDeleteAction){
      fn=this._calendarEventService.deleteCalendarEvent(this.data?._id)
    }

    fn.subscribe(response=>{
      // console.log('response==>', response);
    
      this.close();
    })
    
  }


  // onDateChange(event,val){
  //   let date=event.target.value;
    

    
  //   if(date instanceof Date){
  //     console.log('correctdate==>', date);
  //   } else {
  //     date=this.getDOB(val);
  //     // date.toLocaleString('de-DE');
  //   }

  //   const input = event.target as HTMLInputElement;
  //     const dateValue = input.value;
  //     // console.log('date==>',dateValue)
  //      // Format the input value to dd.mm.yyyy if it's a valid date
  //      if (this.calenderEventForm.value.start.valid ||date instanceof Date) {
  //       const formattedDate = this.formatDate(dateValue);
  //       this.calenderEventForm.value.start.setValue(formattedDate, { emitEvent: false })
  //       // this.calenderEventForm.patchValue({
  //       //   start:formattedDate,
  //       //  });   
  //        console.log('formatted date==>',formattedDate)   
  //       } else {
  //       console.error('Invalid date format:', dateValue);
  //       let date2=this.getDOB(val);
  //       this.calenderEventForm.patchValue({
  //         start: date2,
  //       })
  //     }
  //   this.calenderEventForm.patchValue({
  //     end:date,
  //   })
  // }

  onDateChange(event,val){
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.calenderEventForm.value.start.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.calenderEventForm.value.start.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      this.calenderEventForm.patchValue({
        start: date,
      })
    }
  }

  
  getDOB(dob){
    if (dob && dob.charAt(2)=='.') {
    let year:string = dob.substr(6,4);
    let month:string = dob.substr(3,2);
    let day:string = dob.slice(0,2);
    dob=`${year}-${month}-${day}`;
    return dob;
    }else{
      return null;
    }
   
  }

   
  private formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('DD.MM.YYYY') : dateStr;
  }
  
  // onDateChange2(event,val){
  //   const input = event.target as HTMLInputElement;
  //   const dateValue = input.value;
  //   console.log('date==>',dateValue)
  //    // Format the input value to dd.mm.yyyy if it's a valid date
  //    if (this.calenderEventForm.value.end.valid) {
  //     const formattedDate = this.formatDate(dateValue);
  //     this.calenderEventForm.patchValue({
  //       end:formattedDate,
  //      });
  //   } else {
  //     console.error('Invalid date format:', dateValue);
  //     let date=this.getDOB(val);
  //     this.calenderEventForm.patchValue({
  //       end: date,
  //     })
  //   }
    
  // }
  onDateChange2(event,val){
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.calenderEventForm.value.start.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.calenderEventForm.value.end.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      this.calenderEventForm.patchValue({
        end: date,
      })
    }
    
  }

}
