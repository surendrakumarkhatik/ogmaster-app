import { Component, OnInit } from '@angular/core';
import { UserBasicService, UsersBasicData } from 'src/app/core/services/user-basic.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent implements OnInit {
  currentUser: { user: any, role: string };

  constructor(
    private _userBasicService: UserBasicService
  ) { }

  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData();   
    console.log(this.currentUser);
  }

  ngAfterViewInit() {}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

}
