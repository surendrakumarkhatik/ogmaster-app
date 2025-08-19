import { Component, EventEmitter, OnInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators, NgForm  } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { Address } from "ngx-google-places-autocomplete/objects/address";
import { Member } from '../mitglieder.types';
import { MitgliederService } from '../mitglieder.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Team } from '../../teams/teams.types';
import { DateAdapter } from '@angular/material/core';
import moment from 'moment';
import { TeamsService } from '../../teams/teams.service';
//import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mitglieder-details',
  templateUrl: './mitglieder-details.component.html',
  styleUrls: ['./mitglieder-details.component.scss'],
  providers:[MitgliederService,TeamsService]
})
export class MitgliederDetailsComponent implements OnInit {
  //model: NgbDateStruct | undefined;
  @ViewChild('probeTainingNgForm') probeTainingNgForm: NgForm;

  member:Member={
    roles: []
  }
  mitgliederForm : FormGroup
  showForm: boolean = false;
  selectedRedio: any = '';
  trainersList = [];
  teams:Team[];
  trainersTypeahead = new EventEmitter<string>();
  trainersLoading: boolean;


  options :any= {
    componentRestrictions: {
      country: ['CH'], // Specify the desired country code
    },
    fields: ["address_components","geometry"],
    bounds: undefined, // You can specify bounds if needed
    strictBounds: false, // Whether to strictly enforce bounds
    origin: null, // You can specify the origin if needed
  };
  goolePostcode : any;
  gooleCity : any;
  isLoading = true;
  isEdit = false; // Whether;

  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _mitgliederService:MitgliederService,
    private _arouter: ActivatedRoute,
    private _router: Router,
    private _adapter: DateAdapter<Date>,
    private _teamsService: TeamsService,

  ) { }

  ngOnInit(): void {
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }
    this.mitgliederForm = this._formBuilder.group({
      remarks                         : [""],
      name                            : [""],
      fname                           : [""],
      gender                          : [""],
      birthday                        : [""],
      nationality                     : [""],
      mobile                          : [""],
      email                           : [""],
      exactTeamName                   : [""],
      function                        : [""],
    });

    this._teamsService.getAllTeams({ filter: 'junioren' })
    .subscribe(data => {
      this.teams = data;
      this.teams.sort((a: any, b: any) => {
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
    });

    if (this._arouter.snapshot.paramMap.get('id')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('id'));
    }else{
      this.isLoading = false;
    }
  }
  

  ngAfterViewInit() { }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  onGetData(id) {
    this._mitgliederService.getMemberById(id)
    .subscribe(data=>{
      this.isEdit=true;
      this.member = data;
      this.mitgliederForm.patchValue(this.member)
    })
  }

  
  onchange(event :any){    
    this.selectedRedio = event.target.value
     if(this.selectedRedio =='Ja'){
       this.showForm = true;
     }else{
       this.showForm = false;
     }
   }

  handleAddressChange(address: Address) {
    [ this.goolePostcode, this.gooleCity] = this.sUtils.autocompleteAddressByGoogle(address);

      this.mitgliederForm.patchValue({
        postcode: this.goolePostcode,
        city: this.gooleCity
    });
    console.log("goolePostcode :=>",this.goolePostcode);
    console.log("gooleCity :=>",this.gooleCity);
  }

  onReactiveFormSubmit(isDeleteAction) {
    if(this.mitgliederForm.invalid){
      Object.keys(this.mitgliederForm.controls)
      .forEach( control => {
          if (this.mitgliederForm.controls[control].invalid) {
            console.log('control invalid in member ==>', control);
          }
      }) 
      
      return
    }
    let finalobj=this.mitgliederForm.value
    let fn = this._mitgliederService.createMember(finalobj);
    // if(!this.isBusinessclub){
    //   for(let category of this.membercategories2List){
    //     if(category.name === 'Businessclub'){
    //       this.member.createBusinessclub = true;
    //     }
    //   }
    // }

    if (this.member && this.member._id) {
      fn = this._mitgliederService.updateMember(finalobj,this.member._id);
    }

    if (isDeleteAction) {
      fn = this._mitgliederService.deleteMember(this.member._id);
    }
    fn.subscribe(
      response => {
        // this.removeMemberType();
        this._router.navigate(['/mitglieder']);
        // this.toastr.onSuccess('Die Daten wurden erfolgreich gespeichert.', 'Erfolgreich');
      },
      error => {
        // this.toastr.onError('Fehlerhafte Eingabe, bitte nochmals versuchen.', 'Error');
      }
    );
  }

  onDelete() {
    if (window.confirm('Wirklich löschen?')) {
      this.onReactiveFormSubmit(true);
    }
  }

  getDOB(dob){
    if (dob.charAt(2)=='.') {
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
  
  onDateChange(event){
    const input = event.target as HTMLInputElement;
    const dateValue = input.value;
    // console.log('date==>',dateValue)
     // Format the input value to dd.mm.yyyy if it's a valid date
     if (this.mitgliederForm.value.birthday.valid) {
      const formattedDate = this.formatDate(dateValue);
      this.mitgliederForm.value.birthday.setValue(formattedDate, { emitEvent: false });
    } else {
      // console.error('Invalid date format:', dateValue);
      let date=this.getDOB(dateValue);
      this.mitgliederForm.patchValue({
        birthday: date,
      })
    }
    
  }




}
