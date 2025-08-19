import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { GameSheduleService } from '../game-shedule-console/game-shedule.service';
import { GameSchedules } from '../game-shedule-console/game-shedule-console.types';

import {DateAdapter} from '@angular/material/core';
@Component({
  selector: 'app-game-shedule',
  templateUrl: './game-shedule.component.html',
  styleUrls: ['./game-shedule.component.scss'],

})
export class GameSheduleComponent implements OnInit {


  currentDayOfWeek;
  weekNum;
  year;
  firstDay = new Date();
  lastDay = new Date();
  date = new Date();
  currentDate = new Date();
  date1 = moment().format('dd.MM.yyyy')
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

  gameSchedule: GameSchedules | any = {
    '_id': '',
    'week': '',
    'year': '',

  };
  constructor(
    private _gameSheduleService: GameSheduleService,
    private _adapter: DateAdapter<Date>

  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    const now = new Date();
    const onejan = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = ((now.getTime() - onejan.getTime()) / 86400000) + 1;
    const weekNum = Math.ceil(dayOfYear / 7);
    this.weekNum = weekNum;
    this.year = moment().format('yyyy');
    let currentDayOfWeek = this.date.getDay();
    this.weekNum = weekNum;
    if(currentDayOfWeek==0){
      this.weekNum=this.weekNum-1;;
    }
    // console.log('current Day==>',this.days[this.date.getDay()],this.date.getDay());
    this.currentDayOfWeek = this.days[this.date.getDay()];

    this.getGameSchedule()
  }


  getGameSchedule() {
    this._gameSheduleService.getGameSchedule({ week: this.weekNum, year: this.year }).subscribe(res => {
      // this._gameSheduleService.getGameSchedule({ week: this.weekNum, year: this.year }).subscribe(res => {

      this.gameSchedule = res;
      // console.log('game schedule==>',this.gameSchedule)

      this.dateDifference();
    })
  }

  checkDate(date) {
    let currentDayOfWeek = this.currentDate.getDay();
    if (currentDayOfWeek == 0) {
      currentDayOfWeek = 7;
    }
    // let yesterday = moment().subtract(1, 'days').format('dd.MM.yyyy')
    // let date2 = moment(date).format('dd.MM.yyyy')
    if (currentDayOfWeek == date) {
      return true;
    } else {
      return false;
    }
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
}
