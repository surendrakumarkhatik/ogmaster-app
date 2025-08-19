import { Component, OnInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators, NgForm  } from '@angular/forms';
import { ToastService } from 'src/app/shared/toast.service';
import { UtilsService } from 'src/app/shared/utils.service';
import { Address } from "ngx-google-places-autocomplete/objects/address";
import { TeamsService } from '../../teams/teams.service';
import { DateAdapter } from '@angular/material/core';
//import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-trainingslagerform-details',
  templateUrl: './trainingslagerform-details.component.html',
  styleUrls: ['./trainingslagerform-details.component.scss'],
  providers:[TeamsService]
})
export class TrainingslagerformDetailsComponent implements OnInit {
  //model: NgbDateStruct | undefined;
  @ViewChild('probeTainingNgForm') probeTainingNgForm: NgForm;

  probeTrainingForm : FormGroup
  showForm: boolean = false;
  selectedRedio: any = '';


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


  constructor(
    private _formBuilder: FormBuilder,
    private _toasterService: ToastService,
    private sUtils: UtilsService,
    private _teamService: TeamsService,
    private _adapter: DateAdapter<Date>,
  ) { }

  ngOnInit(): void {  
    this._adapter.setLocale('de-De');
    this._adapter.getFirstDayOfWeek = () => { return 1; }  
    this.probeTrainingForm = this._formBuilder.group({
      address: ["", [Validators.required,]],
      postcode: ["", [Validators.required,]],
      city: ["", [Validators.required]]
    });

  


  }
  

  ngAfterViewInit() { }

  ngOnDestroy(): void { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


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

    this.probeTrainingForm.patchValue({
      postcode: this.goolePostcode,
      city: this.gooleCity
  });
  console.log("goolePostcode :=>",this.goolePostcode);
  console.log("gooleCity :=>",this.gooleCity);
}


}
