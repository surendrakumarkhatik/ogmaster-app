import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TeamsService } from '../teams/teams.service';
import { TrainingDataWardobeAndSpace, WardobeAndSpace, WardobeAndSpaceList } from '../wardrobe-and-space-layout/wardrobe-and-space-layout.types';
import { Team } from '../teams/teams.types';
import { TrainingsplanService } from './trainingsplan.service';
import { ToastService } from 'src/app/shared/toast.service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import * as moment from 'moment-timezone';

@Component({
  selector: 'app-trainingsplan',
  templateUrl: './trainingsplan.component.html',
  styleUrls: ['./trainingsplan.component.scss'],
  providers: [TeamsService]
})
export class TrainingsplanComponent implements OnInit {
  page = { 'page': 1, 'limit': 0, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };
  teamsList: Team[];
  teamsList2: Team[];
  constructor(
    private _teamService: TeamsService,
    private _trainingsplanService: TrainingsplanService,
    private _changeDetectorRef: ChangeDetectorRef,
    private _toasterService: ToastService,
    private _formBuilder: FormBuilder,
    private _adapter: DateAdapter<Date>,

  ) { }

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
  trainingsPlanForm:FormGroup;
  customTrainings:FormArray;
  weekNum;
  year;
  firstDay = new Date();
  lastDay = new Date();
  date = new Date();
  todaysDate = new Date();
  currentDate = new Date();
  isDateSelected:Boolean = false;
  selectedDate: Date = new Date();
  selectedDay: number = 1;
  wardobeAndSpaceList: WardobeAndSpaceList | any = {
    week: "",
    year: "",
    trainings: []
  };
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

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }

    this.trainingsPlanForm = this._formBuilder.group({
     
      customTrainings          : this._formBuilder.array([ ]),
    })
    this._teamService.getAllTeams(this.page).subscribe((teams) => {
      this.teamsList2 = teams;
      this.teamsList2.sort((a: any, b: any) => {
        const isATeamNumber = typeof a.name === 'number';
        const isBTeamNumber = typeof b.name === 'number';

        // If both teams are numbers, compare them numerically
        if (isATeamNumber && isBTeamNumber) {
          return a.name as number - b.name as number;
        }

        // If one of them is a number, put it at the end
        if (isATeamNumber && !isBTeamNumber) return 1;
        if (!isATeamNumber && isBTeamNumber) return -1

        // If both are strings, sort them lexicographically
        return (a.name as string).localeCompare(b.name as string);
      });
    })
      const berlinNow = moment().tz('Europe/Berlin');
      this.weekNum = berlinNow.isoWeek();        // ISO week number
      this.year = berlinNow.format('YYYY');      // Year
      this.date = berlinNow.toDate();            // Store as JS Date if needed

    let currentDayOfWeek = this.date.getDay();
    // console.log('current day of week==>',currentDayOfWeek)
    if(currentDayOfWeek==0){
      this.weekNum=this.weekNum-1;;
    }
    this.wardobeAndSpaceList.year = this.year;
    this.wardobeAndSpaceList.week = this.weekNum;
    this._trainingsplanService.getTrainingsplan({ week: this.weekNum, year: this.year }).subscribe(res => {
      if (res?._id) {
        this.wardobeAndSpaceList = res;
        // console.log('wardobelist==>',this.wardobeAndSpaceList)
        this.trainingsPlanForm.patchValue({
          customTrainings :  this.wardobeAndSpaceList.customTrainings,
         });
         this.customTrainings = this._formBuilder.array([]);
         for(let tra of this.wardobeAndSpaceList.customTrainings){
          if(!tra.date){
            tra.date=""
          }
          const formGroup = this._formBuilder.group(tra);
          this.customTrainings.push(formGroup);
          this.trainingsPlanForm.setControl("customTrainings", this.customTrainings);
        }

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
        this.teamsList.sort((a: any, b: any) => {
          const isATeamNumber = typeof a.name === 'number';
          const isBTeamNumber = typeof b.name === 'number';
  
          // If both teams are numbers, compare them numerically
          if (isATeamNumber && isBTeamNumber) {
            return a.name as number - b.name as number;
          }
  
          // If one of them is a number, put it at the end
          if (isATeamNumber && !isBTeamNumber) return 1;
          if (!isATeamNumber && isBTeamNumber) return -1
  
          // If both are strings, sort them lexicographically
          return (a.name as string).localeCompare(b.name as string);
        });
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

            const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
            if (index && !index.teamName) {
              index.teamName = team.name
            }

            if (!index) {
              this.wardobeAndSpaceList.trainings.push(data)
            }

            if (training.day == 1) {
              this.wardobeAndSpace.Montag.push(data)
            } else if (training.day == 2) {
              this.wardobeAndSpace.Dienstag.push(data)

            } else if (training.day == 3) {
              this.wardobeAndSpace.Mittwoch.push(data)

            } else if (training.day == 4) {
              this.wardobeAndSpace.Donnerstag.push(data)

            } else if (training.day == 5) {
              this.wardobeAndSpace.Freitag.push(data)

            } else if (training.day == 6) {
              this.wardobeAndSpace.Samstag.push(data)

            } else if (training.day == 7) {
              this.wardobeAndSpace.Sonntag.push(data)
            }
          }
        }
      });
  }

  checkRemark(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.remark) {
      return index.remark;
    } else {
      return '';
    }
  }


  onInputChange(data: TrainingDataWardobeAndSpace, remark: string) {
    data.remark = remark;
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      index.remark = remark;
    } else {
      this.wardobeAndSpaceList.trainings.push(data)
    }
  }

  
  checkKein(data: TrainingDataWardobeAndSpace, event) {

    data.isChecked = event.target.checked;
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      index.isChecked = event.target.checked;
    } else {
      this.wardobeAndSpaceList.trainings.push(data)
    }

  }

  checkKein2(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.isChecked) {
      return true;
    } else {
      return false;
    }
  }

  
  checkGameCancel(data: TrainingDataWardobeAndSpace, event) {

    data.isGameCancel = event.target.checked;
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      index.isGameCancel = event.target.checked;
    } else {
      this.wardobeAndSpaceList.trainings.push(data)
    }

  }

  checkGameCancel2(id) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index?.isGameCancel) {
      return true;
    } else {
      return false;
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

  checkTeam(id: string, value, mont) {

    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === id);
    if (index) {
      index.teamName = value;
      this._changeDetectorRef.markForCheck();
      return value;
    } else {
      this.wardobeAndSpaceList.trainings.push(mont)
      this._changeDetectorRef.markForCheck();
      return value;
    }

  }

  onInputTimeChange(value, type, min, max, data: TrainingDataWardobeAndSpace) {
    const index = this.wardobeAndSpaceList.trainings.find(c => c._id === data._id);
    if (index) {
      if (value && value > max) {
        index[type] = max.toString();
      } else if (value && value < min) {
        index[type] = min.toString();
      } else {
        index[type] = value.toString();
      }
    } else {
      if (value && value > max) {
        data[type] = max.toString();
      } else if (value && value < min) {
        data[type] = min.toString();
      } else {
        data[type] = value.toString();
      }
      this.wardobeAndSpaceList.trainings.push(data)
    }

  }

  onInputTimeChange2(value,index,type,min,max){
    // console.log('vaue==>',value)
    if(value && value>max){
      if(type=='fromHours' ){
        this.customTrainings.at(index).patchValue({
          fromHours:max,
        })
      } else if(type=='toHours' ){
        this.customTrainings.at(index).patchValue({
          toHours:max,
        })
      } else if (type=='fromMinutes'){
        this.customTrainings.at(index).patchValue({
          fromMinutes:max,
        })
      } else if (type=='toMinutes'){
        this.customTrainings.at(index).patchValue({
          toMinutes:max,
        })
      }
      // console.log('value hour==>',this.customTrainings.at(index).value)    
    } else if(value && value<min) {
      if(type=='fromHours' ){
        this.customTrainings.at(index).patchValue({
          fromHours:min,
        })
      } else if(type=='toHours' ){
        this.customTrainings.at(index).patchValue({
          toHours:min,
        })
      } else if (type=='fromMinutes'){
        this.customTrainings.at(index).patchValue({
          fromMinutes:min,
        })
      } else if (type=='toMinutes'){
        this.customTrainings.at(index).patchValue({
          toMinutes:min,
        })
      }
    } else {
      if(type=='fromHours' ){
        this.customTrainings.at(index).patchValue({
          fromHours:value,
        })
      } else if(type=='toHours' ){
        this.customTrainings.at(index).patchValue({
          toHours:value,
        })
      } else if (type=='fromMinutes'){
        this.customTrainings.at(index).patchValue({
          fromMinutes:value,
        })
      } else if (type=='toMinutes'){
        this.customTrainings.at(index).patchValue({
          toMinutes:value,
        })
      } 
    }

  }





  goBack() {
    const berlinDate = moment(this.date).tz('Europe/Berlin').subtract(1, 'week');
    this.date = berlinDate.toDate();
    this.year = berlinDate.format('YYYY');
    this.weekNum = berlinDate.isoWeek();
    this.getTrainingsPlan();
  }

  goForward() {
    const berlinDate = moment(this.date).tz('Europe/Berlin').add(1, 'week');
    this.date = berlinDate.toDate();
    this.year = berlinDate.format('YYYY');
    this.weekNum = berlinDate.isoWeek();
    this.getTrainingsPlan();
  }




  getTrainingsPlan() {
    this.customTrainings.clear();
    this._trainingsplanService.getTrainingsplan({ week: this.weekNum, year: this.year }).subscribe(res => {
      if (res?._id) {
        this.wardobeAndSpaceList = res;
        // console.log('customTrainings==>',this.wardobeAndSpaceList?.customTrainings)
        if(this.wardobeAndSpaceList?.customTrainings){
          this.trainingsPlanForm.patchValue({
            customTrainings :  this.wardobeAndSpaceList.customTrainings,
          });
          this.customTrainings = this._formBuilder.array([]);
          for(let tra of this.wardobeAndSpaceList.customTrainings){
           if(!tra.date){
             tra.date=""
           }
           if(!tra.isGameCancel){
             tra.isGameCancel=false;
           }

           const formGroup = this._formBuilder.group(tra);
           this.customTrainings.push(formGroup);
           this.trainingsPlanForm.setControl("customTrainings", this.customTrainings);
         }
        } else {
          this.trainingsPlanForm.patchValue({
            customTrainings :  [""]
          });
        }
       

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

  dateDifference() {
    const m = moment(this.date).tz('Europe/Berlin');
    this.firstDay = m.startOf('isoWeek').toDate(); // Monday
    this.lastDay = m.endOf('isoWeek').toDate();   // Sunday
  }


  checkDate(day) {
    let selectedDay=this.reverseDays[day]
    let selectedDate =this.getDateOfWeekdayInWeek(selectedDay,this.weekNum,this.year)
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

    // Get the timestamp for yesterday in Berlin timezone
    const berlinNow = moment().tz('Europe/Berlin');
    const yesterday = berlinNow.clone().subtract(1, 'day');

    if (selectedDate && moment(selectedDate).isAfter(yesterday, 'day')) {
      const m = moment(selectedDate).tz('Europe/Berlin');

      this.selectedDate = m.toDate();
      this.weekNum = m.isoWeek();              // ISO week number (Monday start)
      this.year = m.format('YYYY');            // Full year
      this.date = m.toDate();
      this.selectedDay = m.isoWeekday();       // 1 = Monday, 7 = Sunday

      this.getTrainingsPlan();
    } else {
      return;
    }
  }


  checkDay(day){
    let selectedDay = this.reverseDays[day];
    if(this.selectedDay<=selectedDay){
      return true
    } else {
      return false;
    }

  }

   /**
     * Creates a new form group for schedule
     */
   createSchedule(): FormGroup {
    return this._formBuilder.group({
          day                   : [""],
          date                  : [""],
          teamName              : [""],
          fromHours             : [""],
          fromMinutes           : [""],
          toHours               : [""],
          toMinutes             : [""],
          wardrobe              : [""],
          space                 : [""],
          isChecked             : [false],
          isGameCancel          : [false],
          remark                : [""],
    });
  }

  addSchedule() {
    this.customTrainings = this.trainingsPlanForm.get("customTrainings") as FormArray;
    this.customTrainings.push(this.createSchedule());
  }

  removeSchedule(trauleIndex: number) {
    this.customTrainings = this.trainingsPlanForm.get("customTrainings") as FormArray;
    this.customTrainings.removeAt(trauleIndex);
  }

  updateDate(event,index){
    let currentDayOfWeek=event.target.value;
    let updatedDate=this.getDateOfWeekdayInWeek(currentDayOfWeek, this.weekNum, this.year);
    this.customTrainings.at(index).patchValue({
      date:updatedDate,
    })
  }

  onDateChange(event: MatDatepickerInputEvent<Date>,index: number) {
    let currentDayOfWeek = event.value.getDay();
    if (currentDayOfWeek==0){
      currentDayOfWeek=7;
    }
    this.customTrainings.at(index).patchValue({
      day:currentDayOfWeek,
    })
    // You can perform any actions based on the selected date here
  }

  

  onReactiveFormSubmit() {
    let finalobj= this.trainingsPlanForm.value.customTrainings
    this.wardobeAndSpaceList.customTrainings=finalobj;
    
    let fn = this._trainingsplanService.createTrainingsplan(this.wardobeAndSpaceList)
    if (this.wardobeAndSpaceList._id) {
      fn = this._trainingsplanService.updateTrainingsPlan(this.wardobeAndSpaceList, this.wardobeAndSpaceList._id)

    }
     
    fn.subscribe(
      response => {
        this.wardobeAndSpaceList = response;
        this._toasterService.onSuccess('Erfolgreich', 'Erfolgreich', 'Erfolgreich');

      },
      error => {
        this._toasterService.onError('Fehlerhafte', 'Fehlerhafte', 'Fehlerhafte');
      })

  }




}
