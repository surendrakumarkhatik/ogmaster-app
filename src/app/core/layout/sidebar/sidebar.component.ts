import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserBasicService } from 'src/app/core/services/user-basic.service';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  @Input() toggle:boolean=true;
  sidebar: boolean = this._userBasicService.sidebar;
  currentUser: { user: any, role: string,roles: string[] };
  constructor(
    private _userBasicService: UserBasicService,
    private _router: Router,

  ) { }

  ngOnInit(): void {
    this.currentUser = this._userBasicService.getUserData();  
    // this.currentUser.role='manager';
    // console.log('currentuser==>', this.currentUser)
    
  }

  goNavigate(url: string) {
    this._router.navigate([url]);
  }
  
  checkRole(arr){
    let set= new Set(arr);
    if(this.currentUser.roles.filter(item => set.has(item)).length){
      return true
    } else{
      return false;
    }

  }
}
