import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormArray, FormBuilder } from '@angular/forms';
import { GameSchedules } from '../game-shedule-console/game-shedule-console.types';
import { GameSheduleService } from '../game-shedule-console/game-shedule.service';
import { HttpClient } from '@angular/common/http';
import { DateAdapter } from '@angular/material/core';
import { ToastService } from 'src/app/shared/toast.service';
import { TeamsService } from '../teams/teams.service';
import * as moment from 'moment';
import { Team } from '../teams/teams.types';
import { WardobeAndSpaceList, WardobeAndSpace, CancellationDataWardobeAndSpace, TrainingDataWardobeAndSpace } from '../wardrobe-and-space-layout/wardrobe-and-space-layout.types';
import { TrainingsplanService } from '../trainingsplan/trainingsplan.service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

@Component({
  selector: 'app-trainingsabwesenheiten',
  templateUrl: './trainingsabwesenheiten.component.html',
  styleUrls: ['./trainingsabwesenheiten.component.scss'],
  providers: [TeamsService]
})
export class TrainingsabwesenheitenComponent implements OnInit {
  page = { 'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };
  teamsList: Team[];
  teamsList2: Team[];
  wardobeAndSpaceList: WardobeAndSpaceList | any = {
    week: "",
    year: "",
    trainings: []
  };
  wardobeAndSpaceList2: WardobeAndSpaceList | any = {
    week: "",
    year: "",
    trainings: []
  };
 absentList=[];
  wardobeAndSpace: WardobeAndSpace = {
    Montag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Dienstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Mittwoch: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Donnerstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Freitag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Samstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
    Sonntag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
    }],
  };

  days = {
    1: 'Montag',
    2: 'Dienstag',
    3: 'Mittwoch',
    4: 'Donnerstag',
    5: 'Freitag',
    6: 'Samstag',
    7: 'Sonntag',
  }
  reverseDays = {
    'Montag': 1,
    'Dienstag': 2,
    'Mittwoch': 3,
    'Donnerstag': 4,
    'Freitag': 5,
    'Samstag': 6,
    'Sonntag': 7,
  }
  weekNum;
  year;
  
  firstDay = new Date();
  lastDay = new Date();
  date = new Date();
  todaysDate = new Date();
  currentDate = new Date();
  isDateSelected: Boolean = false;
  selectedDate: Date = new Date();
  selectedDay: number = 7;
  gameSchedule: GameSchedules | any = {
    '_id': '',
    'week': '',
    'year': '',

  };
  constructor(
    private _adapter: DateAdapter<Date>,
    private http: HttpClient,
    private _formBuilder: FormBuilder,
    private _trainingsplanService: TrainingsplanService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _teamService: TeamsService,
    private _toasterService: ToastService,
  ) { }

  ngOnInit(): void {

    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    const now = new Date();
    const onejan = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = ((now.getTime() - onejan.getTime()) / 86400000) + 1;
    const weekNum = Math.ceil(dayOfYear / 7);
    let currentDayOfWeek = this.date.getDay();
    this.weekNum = weekNum;
    if (currentDayOfWeek == 0) {
      this.weekNum = this.weekNum - 1;;
    }
    this.year = moment().format('yyyy');
    this.wardobeAndSpaceList.year = this.year;
    this.wardobeAndSpaceList.week = this.weekNum;

    this._trainingsplanService.getTrainingsplan({ week: this.weekNum, year: this.year }).subscribe(res => {
      if (res?._id) {
        this.wardobeAndSpaceList = res;
        // console.log('wardobelist==>',this.wardobeAndSpaceList)


      } else {
        this.wardobeAndSpaceList.trainings = [];
      }
      this.dateDifference()
      this.getTeams();
    })
  }

  getTeams() {
    this._teamService.getAllTeams(this.page)
      .subscribe(data => {
        this.wardobeAndSpace.Montag = [{}]
        this.wardobeAndSpace.Dienstag = [{}]
        this.wardobeAndSpace.Mittwoch = [{}]
        this.wardobeAndSpace.Donnerstag = [{}]
        this.wardobeAndSpace.Freitag = [{}]
        this.wardobeAndSpace.Samstag = [{}]
        this.wardobeAndSpace.Sonntag = [{}]
        this.teamsList = data;
        for (let team of this.teamsList) {
         
          for (let training of team.trainings) {
            let data = {
              _id: training._id,
              teamName: team.name,
              from: training.from,
              to: training.to,
              day: this.days[training.day],
              wardrobe: training.wardrobe,
              space: training.space,
              fromMinutes: training.fromMinutes,
              fromHours: training.fromHours,
              toMinutes: training.toMinutes,
              toHours: training.toHours,
              remark: training.remark,
              gameCancelReason: '',
              gameCancelNotice: '',
            }

            const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
            if (index && !index.teamName) {
              index.teamName = team.name;
              
            }
            if (!index) {
              this.wardobeAndSpaceList.trainings.push(data)
            }
            if(index && index.isChecked){
              this.absentList.push(index);
            }
          }
         
        }
        let absentList = this.sortObjectsByDay(this.absentList,'day')
        this.absentList=absentList;

      });
  }


  dateDifference() {
    let currentDayOfWeek = this.date.getDay();
    let difference = this.date.getDate() - currentDayOfWeek + (currentDayOfWeek === 0 ? -6 : 1);
    // Set the date object to the first day of the week
    this.firstDay = new Date(this.date.setDate(difference));

    // Calculate the last day of the week by adding 6 days to the first day
    this.lastDay = new Date(this.firstDay);
    this.lastDay.setDate(this.firstDay.getDate() + 6);
  }

  checkDate(day) {
    let selectedDay = this.reverseDays[day]
    let selectedDate = this.getDateOfWeekdayInWeek(selectedDay, this.weekNum, this.year)
    return selectedDate;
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

  filterDate(event: MatDatepickerInputEvent<Date>) {
    this.isDateSelected = true;
    const selectedDate = event.value;
    // Get the current date
    let currentDate = new Date();

    // Calculate the timestamp for yesterday
    let yesterdayTimestamp = currentDate.getTime() - (24 * 60 * 60 * 1000);
    if (selectedDate instanceof Date && selectedDate.getTime() > yesterdayTimestamp) {
      this.selectedDate = selectedDate;
      const onejan = new Date(selectedDate.getFullYear(), 0, 1);
      const dayOfYear = ((selectedDate.getTime() - onejan.getTime()) / 86400000) + 1;
      const weekNum = Math.ceil(dayOfYear / 7);
      this.weekNum = weekNum;
      this.year = moment(selectedDate).format('yyyy');
      this.date = selectedDate;
      this.selectedDay = this.selectedDate.getDay();
      if (this.selectedDay == 0) {
        this.selectedDay = 7;
      }
      this.getTrainingsPlan();
    }
  }

  checkDay(day) {
    let selectedDay = this.reverseDays[day];
    if (this.selectedDay <= selectedDay) {
      return true
    } else {
      return false;
    }

  }


  getTrainingsPlan() {
    this._trainingsplanService.getTrainingsplan({ week: this.weekNum, year: this.year }).subscribe(res => {
      if (res?._id) {
        this.wardobeAndSpaceList = res;
      } else {
        this.wardobeAndSpaceList._id = '';
        this.wardobeAndSpaceList.trainings = [];
        this.wardobeAndSpaceList.year = this.year;
        this.wardobeAndSpaceList.week = this.weekNum;

      }
      this.dateDifference()
    })
    this._changeDetectorRef.markForCheck();
  }

  sortObjectsByDay(objects, dayProperty) {
    const order = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
    return objects.sort((a, b) => order.indexOf(a[dayProperty]) - order.indexOf(b[dayProperty]));
  }

  changeNotice(data: TrainingDataWardobeAndSpace, gameCancelNotice: string) {
    data.gameCancelNotice = gameCancelNotice;
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      index.remark = gameCancelNotice;
    } else {
      this.wardobeAndSpaceList.trainings.push(data)
    }

  }
  
  checkNotice(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.remark) {
      return index.remark;
    } else {
      return '';
    }
  }

  
  updatedropdwn(event, type: string, data: TrainingDataWardobeAndSpace) {

    data[type] = event.target.value;
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      index[type] = event.target.value;
    } else {
      this.wardobeAndSpaceList.trainings.push(data)
    }

  }

  checkDropdown(id: string, type: string, data: TrainingDataWardobeAndSpace) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.[type]) {
      return index[type];
    } else {
      return data[type];
    }
  }

  onReactiveFormSubmit(id,data: TrainingDataWardobeAndSpace){
    const index = this.wardobeAndSpaceList2.trainings.find(c => c._id === id);
    if (index){
      index.gameCancelNotice=data.gameCancelNotice;
      index.gameCancelReason=data.gameCancelReason;

    } else {
      this.wardobeAndSpaceList2.trainings.push(data)
    }
    let fn = this._trainingsplanService.createTrainingsplan(this.wardobeAndSpaceList2)
    if (this.wardobeAndSpaceList._id) {
      fn = this._trainingsplanService.updateTrainingsPlan(this.wardobeAndSpaceList2, this.wardobeAndSpaceList2._id)

    }
     
    fn.subscribe(
      response => {
        this.wardobeAndSpaceList2= response;
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');

      },
      error => {
        this._toasterService.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
      })
  }

}
