import { Component, OnInit } from '@angular/core';


const USER_DATA = [
  {
    spieler: 'Oscar Ward',
    geburtstag: '1984-05-05',
    tel: 5550123,
    email: 'oscar@contoso.com',  
    remark: 'Ana Bowman',  
  },
  {
    spieler: 'Oscar Ward',
    geburtstag: '1984-05-05',
    tel: 5550123,
    email: 'oscar@contoso.com',  
    remark: 'Ana Bowman',  
  },
  {
    spieler: 'Oscar Ward',
    geburtstag: '1984-05-05',
    tel: 5550123,
    email: 'oscar@contoso.com',  
    remark: 'Ana Bowman',  
  },
  {
    spieler: 'Oscar Ward',
    geburtstag: '1984-05-05',
    tel: 5550123,
    email: 'oscar@contoso.com',  
    remark: 'Ana Bowman',  
  },

];

const COLUMNS_SCHEMA = [
  {
    key: 'spieler',
    type: 'text',
    label: 'Sppieler',
  },
  {
    key: 'geburtstag',
    type: 'date',
    label: 'Geburtstag',
  },
  {
    key: 'tel',
    type: 'number',
    label: 'Tel-Nr',
  },
  {
    key: 'email',
    type: 'email',
    label: 'E-mail',
  },
  {
    key: 'remark',
    type: 'text',
    label: 'Bemerkungen',
  },
  {
    key: 'isEdit',
    type: 'isEdit',
    label: 'Action',
  },
 
];

@Component({
  selector: 'app-kaderliste',
  templateUrl: './kaderliste.component.html',
  styleUrls: ['./kaderliste.component.scss']
})
export class KaderlisteComponent implements OnInit {

  displayedColumns: string[] = COLUMNS_SCHEMA.map((col) => col.key);
  dataSource = USER_DATA;
  columnsSchema: any = COLUMNS_SCHEMA;

  constructor() { }


  ngOnInit(): void {
    this.currentYear = new Date().getFullYear();
  }

  currentYear: number;
  ngAfterViewInit() {}

  ngOnDestroy(): void {}

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


}
