import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';

import {
  EventSettingsModel,
  DayService,
  WeekService,
  WorkWeekService,
  MonthService,
  AgendaService,
  ResizeService,
  DragAndDropService,
  ScheduleComponent,
  ICalendarImportService
} from '@syncfusion/ej2-angular-schedule';
import { HttpClient } from '@angular/common/http';
import { GameSheduleService } from './game-shedule.service';
import { Team } from '../teams/teams.types';
import { TeamsService } from '../teams/teams.service';
import * as moment from 'moment-timezone';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { GameSchedules } from './game-shedule-console.types';
import { ToastService } from 'src/app/shared/toast.service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { DateAdapter } from '@angular/material/core';
// import { parseICS } from 'ical.js';
@Component({
  selector: 'app-game-shedule-console',
  templateUrl: './game-shedule-console.component.html',
  styleUrls: ['./game-shedule-console.component.scss'],
  providers: [
    DayService,
    WeekService,
    WorkWeekService,
    MonthService,
    AgendaService,
    ResizeService,
    DragAndDropService,
    ICalendarImportService,
    TeamsService,
  ],
})
export class GameSheduleConsoleComponent implements OnInit {


  public buttons = { browse: 'Choose file' }
  public eventSettings: EventSettingsModel = {
    dataSource: [

    ],

  };

  gameScheduleForm: FormGroup;
  schedule: FormArray;


  days = {
    1: 'Montag',
    2: 'Dienstag',
    3: 'Mittwoch',
    4: 'Donnerstag',
    5: 'Freitag',
    6: 'Samstag',
    7: 'Sonntag',
    0: 'Sonntag',
  }
  weekNum;
  year;
  firstDay = new Date();
  lastDay = new Date();
  date = moment.tz("Europe/Berlin").toDate();
  todaysDate = moment.tz("Europe/Berlin").toDate();
  currentDate = moment.tz("Europe/Berlin").toDate();

  isDateSelected: Boolean = false;
  selectedDate: Date = new Date();
  selectedDay: number = 7;
  gameSchedule: GameSchedules | any = {
    '_id': '',
    'week': '',
    'year': '',

  };
  @ViewChild('schedule') scheduleObj: ScheduleComponent;

  page = { 'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };
  teamsList: Team[];
  events: any[];

  constructor(
    private _adapter: DateAdapter<Date>,
    private http: HttpClient,
    private _formBuilder: FormBuilder,
    private _gameSheduleService: GameSheduleService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _teamService: TeamsService,
    private _toasterService: ToastService,



  ) { }

  ngOnInit(): void {
    // Set German locale (for labels, month names, etc.)
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }

    // Always use Europe/Berlin timezone
    const now = moment.tz("Europe/Berlin").toDate();

    // First day of the year in German timezone
    const onejan = moment.tz([now.getFullYear(), 0, 1], "Europe/Berlin").toDate();

    // Day of year calculation in Berlin TZ
    const dayOfYear = ((now.getTime() - onejan.getTime()) / 86400000) + 1;

    // Week number (basic, but we prefer ISO below)
    const weekNum = Math.ceil(dayOfYear / 7);
    console.log('week num==>', weekNum);

    // ISO-compliant week number in Berlin TZ
    const weekNum2 = this.getISOWeekNumber(now);
    console.log('week num 2==>', weekNum2);

    // Current year in Berlin TZ
    this.year = moment.tz(now, "Europe/Berlin").format("YYYY");

    // Fix: also get current day in Berlin TZ
    let currentDayOfWeek = moment.tz(now, "Europe/Berlin").day(); // 0=Sunday..6=Saturday

    this.weekNum = weekNum2;
    if (currentDayOfWeek === 0) {
      this.weekNum = this.weekNum - 1;
    }

    // Initialize reactive form
    this.gameScheduleForm = this._formBuilder.group({
      week: [""],
      year: [""],
      schedule: this._formBuilder.array([this.createSchedule()]),
    });

    // Fetch teams and sort alphabetically
    this._teamService.getTeams(this.page).subscribe(data => {
      this.teamsList = data.data;
      this.teamsList.sort((a, b) => {
        let nameA = a.name.toUpperCase();
        let nameB = b.name.toUpperCase();
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      });
    });

    // Finally, load current week’s game schedule
    this.getGameSchedule();
  }


  getISOWeekNumber(date: Date): number {
    // Copy the date to avoid modifying the original reference
    const tempDate = new Date(date);

    // Set to Thursday of the current week to ensure we're in the correct ISO week
    tempDate.setDate(tempDate.getDate() + 4 - (tempDate.getDay() || 7));

    // Get the first day of the year
    const firstJan = new Date(tempDate.getFullYear(), 0, 1);

    // Calculate week number using the difference in days and divide by 7
    const weekNumber = Math.ceil(((tempDate.getTime() - firstJan.getTime()) / 86400000 + 1) / 7);
    return weekNumber;
  }


  getGameSchedule() {
    this._gameSheduleService.getGameSchedule({ week: this.weekNum, year: this.year }).subscribe(res => {
      // console.log('week , year==>',this.weekNum,this.year)
      console.log('res==>', res)
      if (res?._id) {
        this.gameSchedule = res;
        this.gameSchedule.schedule.sort((a, b) => a.day - b.day);
        if (this.isDateSelected == true) {
          this.gameScheduleForm.patchValue(this.gameSchedule);
          this.schedule = this._formBuilder.array([]);
          for (const shed of this.gameSchedule.schedule) {

            if (this.selectedDay <= parseInt(shed.day)) {
              if (!shed.kickHours) {
                shed.kickHours = ""
              }
              if (!shed.kickMinutes) {
                shed.kickMinutes = ""
              }
              if (!shed.day) {
                shed.day = ""
              }
              if (!shed.typeOfGame) {
                shed.typeOfGame = ""
              }
              const formGroup = this._formBuilder.group(shed);
              this.schedule.push(formGroup);
              this.gameScheduleForm.setControl("schedule", this.schedule);
            }

          }

        } else {
          this.gameScheduleForm.patchValue(this.gameSchedule);
          this.schedule = this._formBuilder.array([]);
          // console.log('schedule==>',this.gameSchedule.schedule)
          for (const shed of this.gameSchedule.schedule) {
            if (!shed.kickHours) {
              shed.kickHours = ""
            }
            if (!shed.kickMinutes) {
              shed.kickMinutes = ""
            }
            if (!shed.day) {
              shed.day = ""
            }
            if (!shed.typeOfGame) {
              shed.typeOfGame = ""
            }
            if (!shed.isGameCancel) {
              shed.isGameCancel = false;
            }
            const formGroup = this._formBuilder.group(shed);
            this.schedule.push(formGroup);
          }
          this.gameScheduleForm.setControl("schedule", this.schedule);
        }


      } else {

        this.gameSchedule._id = '';
        this.gameSchedule.schedule = [];
        this.gameSchedule.year = this.year;
        this.gameSchedule.week = this.weekNum;
        this.schedule = this._formBuilder.array([]);
        this.gameScheduleForm.patchValue(this.gameSchedule)
        this.gameScheduleForm.setControl("schedule", this.schedule);
        this.addSchedule();


      }
      this.dateDifference();
    })
  }

  // goBack() {
  //   this.isDateSelected = false;
  //   let newDate = new Date(this.date);
  //   this.date = newDate;
  //   newDate.setDate(newDate.getDate() - 7);
  //   this.year = newDate.getFullYear();
  //   const onejan = new Date(newDate.getFullYear(), 0, 1);
  //   const dayOfYear = ((newDate.getTime() - onejan.getTime()) / 86400000) + 1;
  //   // const weekNum = Math.ceil(dayOfYear / 7);
  //   const weekNum = this.getISOWeekNumber(this.date)
  //   this.weekNum = weekNum;
  //   // this.weekNum =1;
  //   this.getGameSchedule()
  // }

  // goForward() {
  //   this.isDateSelected = false;
  //   let newDate = new Date(this.date);
  //   this.date = newDate;
  //   newDate.setDate(newDate.getDate() + 7);
  //   this.year = newDate.getFullYear();
  //   const onejan = new Date(newDate.getFullYear(), 0, 1);
  //   const dayOfYear = ((newDate.getTime() - onejan.getTime()) / 86400000) + 1;
  //   // const weekNum = Math.ceil(dayOfYear / 7);
  //  const weekNum = this.getISOWeekNumber(this.date)
  //   this.weekNum = weekNum;
  //   // this.weekNum += 1;
  //   this.getGameSchedule()

  // }

    goBack() {
    this.isDateSelected = false;

    // Always keep date in Berlin timezone
    let newDate = moment.tz(this.date, "Europe/Berlin").subtract(7, "days").toDate();
    this.date = newDate;

    // Year in Berlin TZ
    this.year = moment.tz(newDate, "Europe/Berlin").year();

    // ISO week number in Berlin TZ
    this.weekNum = this.getISOWeekNumber(newDate);

    this.getGameSchedule();
  }

  goForward() {
    this.isDateSelected = false;

    // Always keep date in Berlin timezone
    let newDate = moment.tz(this.date, "Europe/Berlin").add(7, "days").toDate();
    this.date = newDate;

    // Year in Berlin TZ
    this.year = moment.tz(newDate, "Europe/Berlin").year();

    // ISO week number in Berlin TZ
    this.weekNum = this.getISOWeekNumber(newDate);

    this.getGameSchedule();
  }


  /**
    * Creates a new form group for schedule
    */
  createSchedule(): FormGroup {
    return this._formBuilder.group({
      day: [""],
      date: [""],
      kickHours: [""],
      kickMinutes: [""],
      homeTeam: [""],
      visitingTeam: [""],
      wardobeHome: [""],
      wardobeGuest: [""],
      space: [""],
      supplyGate: [false],
      isGameCancel: [false],
      typeOfGame: [""],
      remark: [""],
    });
  }



  logControlValidity(control: FormGroup | FormArray): void {
    Object.keys(control.controls).forEach(key => {
      const childControl = control.get(key);
      if (childControl instanceof FormGroup || childControl instanceof FormArray) {
        this.logControlValidity(childControl);
      } else {
        console.log(`${key} validity:`, childControl.valid);
      }
    });
  }

  addSchedule() {
    this.schedule = this.gameScheduleForm.get("schedule") as FormArray;
    this.schedule.push(this.createSchedule());
  }

  removeSchedule(sheduleIndex: number) {
    this.schedule = this.gameScheduleForm.get("schedule") as FormArray;
    this.schedule.removeAt(sheduleIndex);
  }






  // Function to extract date details
  getDateDetails(dateString) {
    // Extracting year, month, day, hours, minutes
    const year = dateString.substr(0, 4);
    const month = dateString.substr(4, 2);
    const day = dateString.substr(6, 2);
    const hours = dateString.substr(9, 2);
    const minutes = dateString.substr(11, 2);

    return {
      year: year,
      month: month,
      day: day,
      hours: hours,
      minutes: minutes
    };
  }

  onReactiveFormSubmit() {
    // console.log('value==>',this.gameScheduleForm.value)
    if (this.gameScheduleForm.invalid) {

      Object.keys(this.gameScheduleForm.controls)
        .forEach(control => {
          if (this.gameScheduleForm.controls[control].invalid) {
            console.log('control invalid in game shedule ==>', control);
          }
        })
      return


    }

    let finalobj = this.gameScheduleForm.value
    if (this.isDateSelected) {
      let schedule = this.gameScheduleForm.value.schedule

      for (let i = 0; i < schedule.length; i++) {
        let index = this.gameSchedule.schedule.find(c => c._id === schedule[i]._id);
        if (index) {
          index.day = schedule[i].day;
          index.date = schedule[i].date;
          index.kickHours = schedule[i].kickHours;
          index.kickMinutes = schedule[i].kickMinutes;
          index.homeTeam = schedule[i].homeTeam;
          index.visitingTeam = schedule[i].visitingTeam;
          index.wardobeHome = schedule[i].wardobeHome;
          index.wardobeGuest = schedule[i].wardobeGuest;
          index.space = schedule[i].space;
          index.supplyGate = schedule[i].supplyGate;
          index.typeOfGame = schedule[i].typeOfGame;
          index.remark = schedule[i].remark;
        } else {
          this.gameSchedule.schedule.push(schedule[i])
        }

      }
      finalobj.schedule = this.gameSchedule.schedule;
    }
    let fn = this._gameSheduleService.createGameSchedules(finalobj);

    if (this.gameSchedule && this.gameSchedule._id) {
      fn = this._gameSheduleService.updateGameSchedules(finalobj, this.gameSchedule._id);
    }


    fn.subscribe(
      response => {
        this.getGameSchedule();
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');
      },
      error => {
        console.log('error==>', error);
        this._toasterService.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
      }
    );

  }


  // dateDifference() {
  //   let currentDayOfWeek = this.date.getDay();
  //   let difference = this.date.getDate() - currentDayOfWeek + (currentDayOfWeek === 0 ? -6 : 1);
  //   // Set the date object to the first day of the week
  //   this.firstDay = new Date(this.date.setDate(difference));

  //   // Calculate the last day of the week by adding 6 days to the first day
  //   this.lastDay = new Date(this.firstDay);
  //   this.lastDay.setDate(this.firstDay.getDate() + 6);
  // }
  
dateDifference(): void {
  // Always work in Berlin timezone
  const today = moment.tz(this.date, "Europe/Berlin");

  // Get Monday → Sunday of current week in Berlin
  this.firstDay = today.clone().startOf("isoWeek").toDate();
  this.lastDay = today.clone().endOf("isoWeek").toDate();

  // Log Berlin time (formatted via moment, but keep Date in variables)
  console.log(
    "First Day of the Week (Berlin):",
    moment(this.firstDay).tz("Europe/Berlin").format("YYYY-MM-DD HH:mm z")
  );
  console.log(
    "Last Day of the Week (Berlin):",
    moment(this.lastDay).tz("Europe/Berlin").format("YYYY-MM-DD HH:mm z")
  );
}




  onInputChange(value, index, type, min, max) {
    if (value && value > max) {
      if (type == 'kickHours') {
        this.schedule.at(index).patchValue({
          kickHours: max,
        })
      } else if (type == 'kickMinutes') {
        this.schedule.at(index).patchValue({
          kickMinutes: max,
        })
      }
      // console.log('value hour==>',this.schedule.at(index).value)    
    } else if (value && value < min) {
      if (type == 'kickHours') {
        this.schedule.at(index).patchValue({
          kickHours: min,
        })
      } else if (type == 'kickMinutes') {
        this.schedule.at(index).patchValue({
          kickMinutes: min,
        })
      }
    } else {
      if (type == 'kickHours') {
        this.schedule.at(index).patchValue({
          kickHours: value,
        })
      } else if (type == 'kickMinutes') {
        this.schedule.at(index).patchValue({
          kickMinutes: value,
        })
      }
    }

  }

  // filterDate(event: MatDatepickerInputEvent<Date>) {
  //   this.isDateSelected = true;
  //   const selectedDate = event.value;
  //   // Get the current date
  //   let currentDate = new Date();

  //   // Calculate the timestamp for yesterday
  //   let yesterdayTimestamp = currentDate.getTime() - (24 * 60 * 60 * 1000);
  //   if (selectedDate instanceof Date && selectedDate.getTime() > yesterdayTimestamp) {
  //     this.selectedDate = selectedDate;
  //     const onejan = new Date(selectedDate.getFullYear(), 0, 1);
  //     const dayOfYear = ((selectedDate.getTime() - onejan.getTime()) / 86400000) + 1;
  //     const weekNum = Math.ceil(dayOfYear / 7);
  //     this.weekNum = weekNum;
  //     this.year = moment(selectedDate).format('yyyy');
  //     this.date = selectedDate;
  //     this.selectedDay = this.selectedDate.getDay();
  //     if (this.selectedDay == 0) {
  //       this.selectedDay = 7;
  //     }
  //     this.getGameSchedule();
  //   } else {
  //     return
  //   }
  // }


  filterDate(event: MatDatepickerInputEvent<Date>) {
  this.isDateSelected = true;
  const selectedDate = moment.tz(event.value, "Europe/Berlin").toDate();

  let currentDate = moment.tz("Europe/Berlin").toDate();
  let yesterdayTimestamp = currentDate.getTime() - (24 * 60 * 60 * 1000);

  if (selectedDate instanceof Date && selectedDate.getTime() > yesterdayTimestamp) {
    this.selectedDate = selectedDate;
    const weekNum = this.getISOWeekNumber(selectedDate);
    this.weekNum = weekNum;
    this.year = moment(selectedDate).tz("Europe/Berlin").format('YYYY');
    this.date = selectedDate;
    this.selectedDay = this.selectedDate.getDay();
    if (this.selectedDay == 0) this.selectedDay = 7;
    this.getGameSchedule();
  }
}


  onDateChange(event: MatDatepickerInputEvent<Date>, index: number) {
  if (!event.value) return;

  // Convert the picked date to Berlin timezone
  const berlinDate = moment(event.value).tz('Europe/Berlin');

  // Get day of week (1=Monday, ... 7=Sunday)
  let currentDayOfWeek = berlinDate.isoWeekday();

  this.schedule.at(index).patchValue({
    day: currentDayOfWeek,
    date: berlinDate.toDate() // important: store UTC Date so backend remains consistent
  });

  console.log('Picked date (Berlin):', berlinDate.format('YYYY-MM-DD HH:mm z'));
}

  updateDate(event, index) {
    let currentDayOfWeek = event.target.value;
    let updatedDate = this.getDateOfWeekdayInWeek(currentDayOfWeek, this.weekNum, this.year);
    this.schedule.at(index).patchValue({
      date: updatedDate,
    })

  }

  getDateOfWeekdayInWeek(weekday, weekNumber, year) {
    let date = new Date(year, 0, 1); // January 1st of the year
    let dayOfWeek = date.getDay(); // Get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    let daysToAdd = (weekNumber - 1) * 7; // Calculate the number of days to add
    let targetDayOfWeek = (weekday - dayOfWeek + 7) % 7; // Calculate the target day of the week relative to January 1st
    // Adjust the date to the target day of the week in the target week
    date.setDate(date.getDate() + targetDayOfWeek + daysToAdd);
    return date;
  }


  changeCheckBox(event, field, targetField, index) {
    if (event.target.checked) {
      let target = {}
      target[targetField] = false;
      this.schedule.at(index).patchValue(target)

    }
  }


}
