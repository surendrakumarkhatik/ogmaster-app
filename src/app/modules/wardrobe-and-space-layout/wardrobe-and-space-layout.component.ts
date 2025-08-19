import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Team } from '../teams/teams.types';
import { TeamsService } from '../teams/teams.service';
import { TrainingDataWardobeAndSpace, WardobeAndSpace, WardobeAndSpaceList } from './wardrobe-and-space-layout.types';
import * as moment from 'moment';
import { TrainingsplanService } from '../trainingsplan/trainingsplan.service';

@Component({
  selector: 'app-wardrobe-and-space-layout',
  templateUrl: './wardrobe-and-space-layout.component.html',
  styleUrls: ['./wardrobe-and-space-layout.component.scss'],
  providers: [TeamsService]

})
export class WardrobeAndSpaceLayoutComponent implements OnInit {
  page = { 'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };
  teamsList: Team[];

  constructor(
    private _teamService: TeamsService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _trainingsplanService: TrainingsplanService,

  ) { }
  currentDayOfWeek='';
  weekNum;
  year;
  firstDay = new Date();
  lastDay = new Date();
  date = new Date();
  currentDate = new Date();
  days = {
    1: 'Montag',
    2: 'Dienstag',
    3: 'Mittwoch',
    4: 'Donnerstag',
    5: 'Freitag',
    6: 'Samstag',
    7: 'Sonntag',
  }
  wardobeAndSpaceList: WardobeAndSpaceList | any = {
    week: "",
    year: "",
    trainings: [],
    customTrainings: [],
  };
  wardobeAndSpace: WardobeAndSpace | any = {
    Montag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Dienstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Mittwoch: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Donnerstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Freitag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Samstag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
    Sonntag: [{
      day: "",
      from: "",
      to: "",
      teamName: "",
      fromMinutes: "",
      fromHours: "",
      toMinutes: "",
      toHours: "",
    }],
  };



  ngOnInit(): void {


    this.currentDayOfWeek = this.days[this.date.getDay()];
    // console.log('current day of week==>',this.currentDayOfWeek)
    const now = new Date();
    const onejan = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = ((now.getTime() - onejan.getTime()) / 86400000) + 1;
    const weekNum = Math.ceil(dayOfYear / 7);
    let currentDayOfWeek = this.date.getDay();
    this.weekNum = weekNum;
    if(currentDayOfWeek==0){
      this.weekNum=this.weekNum-1;;
    }
    
    this.year = moment().format('yyyy');
    this.wardobeAndSpaceList.year = this.year;
    this.wardobeAndSpaceList.week = this.weekNum;
    this._trainingsplanService.getTrainingsplan({ week: this.weekNum, year: this.year }).subscribe(res => {
      if (res?._id) {
        this.wardobeAndSpaceList = res;
      } else {
        this.wardobeAndSpaceList.trainings = [];
      }
      this.getTeams();
    })

  }

  getTeams() {
    this._teamService.getAllTeams(this.page)
      .subscribe(data => {
        this.wardobeAndSpace.Montag = []
        this.wardobeAndSpace.Dienstag = []
        this.wardobeAndSpace.Mittwoch = []
        this.wardobeAndSpace.Donnerstag = []
        this.wardobeAndSpace.Freitag = []
        this.wardobeAndSpace.Samstag = []
        this.wardobeAndSpace.Sonntag = []
        this.teamsList = data;
        let arrayMonday = [], arrayTuesday = [], arrayWednesday = [], arrayThursday = [], arrayFriday = [], arraySaturday = [], arraySunday = [];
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
            }
            let index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
            if (index && !index?.teamName) {
              index.teamName = team.name
            }
            if (!index) {
              this.wardobeAndSpaceList.trainings.push(data)
            }

            if (training.day == 1) {
              if (index) {
                arrayMonday.push(index);
              } else {
                arrayMonday.push(data)
              }
              this.wardobeAndSpace.Montag.push(data)
            } else if (training.day == 2) {
              if (index) {
                arrayTuesday.push(index);
              } else {
                arrayTuesday.push(data)
              }
              this.wardobeAndSpace.Dienstag.push(data)

            } else if (training.day == 3) {
              if (index) {
                arrayWednesday.push(index);
              } else {
                arrayWednesday.push(data)
              }
              this.wardobeAndSpace.Mittwoch.push(data)

            } else if (training.day == 4) {
              if (index) {
                arrayThursday.push(index);
              } else {
                arrayThursday.push(data)
              }
              this.wardobeAndSpace.Donnerstag.push(data)

            } else if (training.day == 5) {
              if (index) {
                arrayFriday.push(index);
              } else {
                arrayFriday.push(data)
              }
              this.wardobeAndSpace.Freitag.push(data)

            } else if (training.day == 6) {
              if (index) {
                arraySaturday.push(index);
              } else {
                arraySaturday.push(data)
              }
              this.wardobeAndSpace.Samstag.push(data)

            } else if (training.day == 7) {
              if (index) {
                arraySunday.push(index);
              } else {
                arraySunday.push(data)
              }
              this.wardobeAndSpace.Sonntag.push(data)
            }
          }
        }
        for (let training of this.wardobeAndSpaceList.customTrainings) {
          let data = {
            _id: training._id,
            teamName: training.teamName,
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
          }


          if (training.day == 1) {

            arrayMonday.push(data)
            this.wardobeAndSpace.Montag.push(data)
          } else if (training.day == 2) {

            arrayTuesday.push(data)
            this.wardobeAndSpace.Dienstag.push(data)

          } else if (training.day == 3) {

            arrayWednesday.push(data)
            this.wardobeAndSpace.Mittwoch.push(data)

          } else if (training.day == 4) {

            arrayThursday.push(data)
            this.wardobeAndSpace.Donnerstag.push(data)

          } else if (training.day == 5) {

            arrayFriday.push(data)
            this.wardobeAndSpace.Freitag.push(data)

          } else if (training.day == 6) {

            arraySaturday.push(data)
            this.wardobeAndSpace.Samstag.push(data)

          } else if (training.day == 7) {

            arraySunday.push(data)
            this.wardobeAndSpace.Sonntag.push(data)
          }
        }

        this.wardobeAndSpace.Montag = this.quicksort(arrayMonday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Dienstag = this.quicksort(arrayTuesday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Mittwoch = this.quicksort(arrayWednesday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Donnerstag = this.quicksort(arrayThursday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Freitag = this.quicksort(arrayFriday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Samstag = this.quicksort(arraySaturday, "fromHours", "fromMinutes");
        this.wardobeAndSpace.Sonntag = this.quicksort(arraySunday, "fromHours", "fromMinutes");

      });
  }

  quicksort(arr, hourKey, minuteKey) {
    if (arr.length <= 1) {
      return arr;
    } else {
      const pivot = arr[0];
      const lessThanPivot = [];
      const greaterThanPivot = [];

      for (let i = 1; i < arr.length; i++) {
        if (arr[i][hourKey] < pivot[hourKey] || (arr[i][hourKey] === pivot[hourKey] && arr[i][minuteKey] <= pivot[minuteKey])) {
          lessThanPivot.push(arr[i]);
        } else {
          greaterThanPivot.push(arr[i]);
        }
      }

      return [...this.quicksort(lessThanPivot, hourKey, minuteKey), pivot, ...this.quicksort(greaterThanPivot, hourKey, minuteKey)];
    }
  }


  checkKein2(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.isChecked) {
      return true;
    } else {
      const index2 = this.wardobeAndSpaceList.customTrainings.find(c => c._id === id);
      if (index2?.isChecked) {
        return true;
      }
      return false;
    }
  }

  checkRemark(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.remark) {
      return index.remark;
    } else {
      const index2 = this.wardobeAndSpaceList.customTrainings.find(c => c._id === id);
      if (index2?.remark) {
        return index2.remark;
      }
      return '';
    }
  }

  checkDropdown(id: string, type: string, data: TrainingDataWardobeAndSpace) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.[type]) {
      return index[type];
    } else {
      const index2 = this.wardobeAndSpaceList.customTrainings.find(c => c._id === id);
      if (index2?.[type]) {
        return index2[type];
      }
      return data[type];
    }
  }

  checkTimes(id: string, type: string, value) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.[type]) {
      return index[type];
    } else {
      if (value) {

        return value
      } else {
        return '';
      }

    }
  }



}
