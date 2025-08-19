import { Component, OnInit } from '@angular/core';
import { TeamsService } from '../../teams/teams.service';

@Component({
  selector: 'app-probetraining-list',
  templateUrl: './probetraining-list.component.html',
  styleUrls: ['./probetraining-list.component.scss'],
  providers:[TeamsService]
})
export class ProbetrainingListComponent implements OnInit  {
  teamsCategories = [];
  constructor(
    private _teamService: TeamsService,
  ) { }

  ngOnInit(): void {

    this._teamService.getAllTeams({ 'filter': 'junioren', 'key': 'trialTrainingSequence', 'sort': 1 }).subscribe(response=>{
      this.teamsCategories=response;
      
    })
  }

  ngAfterViewInit() {}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

}
