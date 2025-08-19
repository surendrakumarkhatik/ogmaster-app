import { Component, OnInit } from '@angular/core';
import { TagesMenuConsoleService } from '../tages-menu-console/tages-menu-console.service';
import { TagesMenu } from './tages-menu.types';
import { MeatDeclarationsService } from '../meat-declarations/meat-declarations.service';
import { MeatDeclarations } from '../meat-declarations/meat-declarations.tyoes';
import { SnacksService } from '../snacks/snacks.service';
import { Snacks } from '../snacks/snacks.types';

@Component({
  selector: 'app-tages-menu',
  templateUrl: './tages-menu.component.html',
  styleUrls: ['./tages-menu.component.scss']
})
export class TagesMenuComponent implements OnInit {


  currentDate = new Date();
  tagesMenuList: TagesMenu[] = []
  meatDiclarationsList: MeatDeclarations[] = []
  snackList: Snacks[] = []
  page = { 'page': 1, 'limit': 10, 'totalElements': 0, 'totalPages': 0, 'filter': '', 'sort': -1, 'key': 'createdAt' };

  constructor(
    private _tagesMenuConsoleService: TagesMenuConsoleService,
    private _meatDeclarationsService: MeatDeclarationsService,
    private _snacksService: SnacksService,
  ) { }

  ngOnInit(): void {
    this.getTagesMenus(1);
    this.getMeatDeclarations(1);
    this.getSnacks(1);
  }

  getTagesMenus(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._tagesMenuConsoleService.getTagesmenus(this.page)
      .subscribe(data => {
        this.tagesMenuList = data;
      });
  }

  getMeatDeclarations(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._meatDeclarationsService.getMeatDeclarationss(this.page)
      .subscribe(data => {
        this.meatDiclarationsList = data;
      });
  }

  getSnacks(page: number) {
    this.page.page = page;
    this.page.limit = 0;
    this._snacksService.getSnackss(this.page)
      .subscribe(data => {
        this.snackList = data;
      });

  }

  fixNumber(value) {
    if (typeof (value) == 'string') {
     value= parseFloat(value);
    }
    return value.toFixed(2);
  }

}
