import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { GameSheduleService } from '../game-shedule-console/game-shedule.service';
import { GameSchedules } from '../game-shedule-console/game-shedule-console.types';

import { DateAdapter } from '@angular/material/core';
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
    this.year = moment().format('yyyy');
    this.weekNum = weekNum;
    if (currentDayOfWeek == 0) {
      this.weekNum = this.weekNum - 1;;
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
}
