import { Component, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, NgForm, FormArray } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { Address } from "ngx-google-places-autocomplete/objects/address";
import * as moment from 'moment';

import { ActivatedRoute, Router } from '@angular/router';
import { TeamsService } from 'src/app/modules/teams/teams.service';
import { EventsService } from '../../events.service';
import { Trainingslager } from '../../invitations.types';
import { DateAdapter } from '@angular/material/core';
//import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-trainingslager-details',
  templateUrl: './trainingslager-details.component.html',
  styleUrls: ['./trainingslager-details.component.scss'],
  providers: [TeamsService, EventsService]
})
export class TrainingslagerDetails implements OnInit {
  //model: NgbDateStruct | undefined;
  @ViewChild('probeTainingNgForm') probeTainingNgForm: NgForm;

  trainingCampForm: FormGroup
  showForm: boolean = false;
  selectedRedio: any = '';
  isEdit: boolean = false;

  options: any = {
    componentRestrictions: {
      country: ['CH'], // Specify the desired country code
    },
    fields: ["address_components", "geometry"],
    bounds: undefined, // You can specify bounds if needed
    strictBounds: false, // Whether to strictly enforce bounds
    origin: null, // You can specify the origin if needed
  };
  trainersList = [];
  teams = [];
  goolePostcode: any;
  gooleCity: any;
  trainersTypeahead = new EventEmitter<string>();
  trainersLoading: boolean;

  page = {
    'pageNumber': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1,
    'key': 'createdAt', 'event': '', 'eventCategory': '', 'team': ''
  };
  instructions: FormArray;
  traininslager: Trainingslager = {
  }
  eventCategory: string;



  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _teamService: TeamsService,
    private _eventService: EventsService,
    private _router: Router,
    private _arouter: ActivatedRoute,
    private _adapter: DateAdapter<Date>,


  ) {
    this.traininslager.instructions = []
    // this.traininslager.instructions = [
    //   {
    //     "label": "Dauer",
    //     "content": ""
    //   },
    //   {
    //     "label": "Abflug",
    //     "content": ""
    //   },
    //   {
    //     "label": "Rückflug",
    //     "content": ""
    //   },
    //   {
    //     "label": "Reisekleidung",
    //     "content": "Red Star Repräsentationstrainer\nRed Star Parka"
    //   },
    //   {
    //     "label": "Besammlung",
    //     "content": "Wird noch bekannt gegeben"
    //   },
    //   {
    //     "label": "Treffpunkt",
    //     "content": "Wird noch bekannt gegeben"
    //   },
    //   {
    //     "label": "Wo",
    //     "content": ""
    //   },
    //   {
    //     "label": "Hotel",
    //     "content": ""
    //   },
    //   {
    //     "label": "Link Hotel",
    //     "content": ""
    //   },
    //   {
    //     "label": "Verpflegung",
    //     "content": "Vollpension"
    //   },
    //   {
    //     "label": "Getränke",
    //     "content": "Wasser zu den Mahlzeiten\nWasser zu den Trainingseinheiten"
    //   },
    //   {
    //     "label": "Infrastruktur Hotel",
    //     "content": ""
    //   },
    //   {
    //     "label": "Distanz zur Sportanlage",
    //     "content": ""
    //   },
    //   {
    //     "label": "Infrastruktur Sportanlage",
    //     "content": ""
    //   },
    //   {
    //     "label": "Sportutensilien",
    //     "content": "Komplettes Trainingsset\nSchienbeinschoner\nNockenschuhe"
    //   },
    //   {
    //     "label": "Trainingszeiten",
    //     "content": "Trainingszeiten10.00-12.00 Uhr /15.00-17.00 Uhr\nWasser zu den Trainingseinheiten"
    //   },
    //   {
    //     "label": "Schäden",
    //     "content": "Der Verursacher haftet vollumfänglich für alle Schäden. Der Verein lehnt jede Haftung ab."
    //   },
    //   {
    //     "label": "Reiseversicherung",
    //     "content": "Optional, direkter Abschluss über Marco Bolli: m.bolli@knechtreisen.ch oder 079 794 45 60"
    //   }
    // ]


  }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.eventCategory = 'trainingslager';
    this.trainingCampForm = this._formBuilder.group({
      event                     : [""],
      teams                     : [""],
      title                     : [""],
      emailTextForCity          : [""],
      emailTextForTeams         : [""],
      registrationDeadline      : [""],
      departureFlightNumber     : [""],
      arrivalFlightNumber       : [""],
      eventPrice                : [""],
      partialPayment            : [""],
      zahlungsfrist             : [""],
      zahlungsfrist1tz          : [""],
      zahlungsfrist2tz          : [""],
      instructions              : this._formBuilder.array([this.createInstructions()]),
    });

    this._arouter.params.subscribe(param => {
      if (param['id']) {
        this._eventService.getMasterdataById(param['id'])
          .subscribe(data => {
            this.traininslager = data;
            // console.log('trainingslager==>', this.traininslager)
            this.isEdit = true;
            // Bind it with form
            this.trainingCampForm.patchValue(this.traininslager);
            this.instructions = this._formBuilder.array([]);
            for (const instruct of this.traininslager.instructions) {
              const formGroup = this._formBuilder.group(instruct);
              this.instructions.push(formGroup);

            }
            this.trainingCampForm.setControl("instructions", this.instructions);

          });
      } else {
        this.traininslager.instructions = [
              {
                "label": "Dauer",
                "content": ""
              },
              {
                "label": "Abflug",
                "content": ""
              },
              {
                "label": "Rückflug",
                "content": ""
              },
              {
                "label": "Reisekleidung",
                "content": "Red Star Repräsentationstrainer\nRed Star Parka"
              },
              {
                "label": "Besammlung",
                "content": "Wird noch bekannt gegeben"
              },
              {
                "label": "Treffpunkt",
                "content": "Wird noch bekannt gegeben"
              },
              {
                "label": "Wo",
                "content": ""
              },
              {
                "label": "Hotel",
                "content": ""
              },
              {
                "label": "Link Hotel",
                "content": ""
              },
              {
                "label": "Verpflegung",
                "content": "Vollpension"
              },
              {
                "label": "Getränke",
                "content": "Wasser zu den Mahlzeiten\nWasser zu den Trainingseinheiten"
              },
              {
                "label": "Infrastruktur Hotel",
                "content": ""
              },
              {
                "label": "Distanz zur Sportanlage",
                "content": ""
              },
              {
                "label": "Infrastruktur Sportanlage",
                "content": ""
              },
              {
                "label": "Sportutensilien",
                "content": "Komplettes Trainingsset\nSchienbeinschoner\nNockenschuhe"
              },
              {
                "label": "Trainingszeiten",
                "content": "Trainingszeiten10.00-12.00 Uhr /15.00-17.00 Uhr\nWasser zu den Trainingseinheiten"
              },
              {
                "label": "Schäden",
                "content": "Der Verursacher haftet vollumfänglich für alle Schäden. Der Verein lehnt jede Haftung ab."
              },
              {
                "label": "Reiseversicherung",
                "content": "Optional, direkter Abschluss über Marco Bolli: m.bolli@knechtreisen.ch oder 079 794 45 60"
              }
            ]
      }
    });

    this._teamService.getAllTeams({ filter: 'junioren' })
      .subscribe(data => {
        this.teams = data;
      });

    // Binding arrays to form as formarrays
    this.instructions = this._formBuilder.array([]);

    for (const instruction of this.traininslager.instructions) {
      const formGroup = this._formBuilder.group(instruction);
      this.instructions.push(formGroup);
    }

    this.trainingCampForm.setControl("instructions", this.instructions);

  }


  ngAfterViewInit() { }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  onchange(event: any) {
    this.selectedRedio = event.target.value
    if (this.selectedRedio == 'Ja') {
      this.showForm = true;
    } else {
      this.showForm = false;
    }
  }


  createInstructions(): FormGroup {

    return this._formBuilder.group({
      label: [""],
      content: [""],

    });
  }

  getDOB(dob) {
    if (dob && dob.charAt(2) == '.') {
      let year: string = dob.substr(6, 4);
      let month: string = dob.substr(3, 2);
      let day: string = dob.slice(0, 2);
      dob = `${year}-${month}-${day}`;
      return dob;
    } else {
      return null;
    }

  }

  private formatDate(dateStr: string): string {
    // Parse the date as dd.mm.yyyy to ensure correct interpretation
    const date = moment(dateStr, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('DD.MM.YYYY') : dateStr;
  }
  onDateChange(event, field) {
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue,field)
    // console.log('trainingCampForm==>',this.trainingCampForm.value)

    // Format the input value to dd.mm.yyyy if it's a valid date
    if (this.trainingCampForm?.value[field]?.valid) {
      const formattedDate = this.formatDate(dateValue);
      let patchvalue = {}
      patchvalue[field] = formattedDate;

      this.trainingCampForm.patchValue(patchvalue)
    } else {
      // console.error('Invalid date format:', dateValue);
      let date = this.getDOB(dateValue);
      let patchvalue = {}
      patchvalue[field] = date;
      this.trainingCampForm.patchValue(patchvalue)
    }

  }

  addInstructions() {
    this.instructions = this.trainingCampForm.get("instructions") as FormArray;
    this.instructions.push(this.createInstructions());
  }

  removeInstructions(sheduleIndex: number) {
    this.instructions = this.trainingCampForm.get("instructions") as FormArray;
    this.instructions.removeAt(sheduleIndex);
  }

  onReactiveFormSubmit(isDeleteAction) {

    if (this.trainingCampForm.invalid) {
      Object.keys(this.trainingCampForm.controls)
        .forEach(control => {
          if (this.trainingCampForm.controls[control].invalid) {
            console.log('control invalid in trainingcamp ==>', control);
          }
        })
      return
    }
    console.log('value==>',this.trainingCampForm.value);

    let finalObj = this.trainingCampForm.value;

    finalObj.eventCategory = this.eventCategory;

    this.traininslager.eventCategory = this.eventCategory;
    let fn = this._eventService.createMasterdata(finalObj);
    if (this.traininslager && this.traininslager._id) {
      fn = this._eventService.updateMasterdata(finalObj, this.traininslager._id);
    }

    if (isDeleteAction) {
      fn = this._eventService.deleteMasterdata(this.traininslager._id);
    }

    fn.subscribe(
      response => {
        this._router.navigate(['/events/masterdata/trainingslager']);
        this._toasterService.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich', 'success');
      },
      error => {
        this._toasterService.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error', 'error');
      }
    );
  }

  goBack() {
    this._router.navigate(['/events/masterdata/trainingslager']);
  }

}
