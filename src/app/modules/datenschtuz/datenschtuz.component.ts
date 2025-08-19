import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-datenschtuz',
  templateUrl: './datenschtuz.component.html',
  styleUrls: ['./datenschtuz.component.scss']
})
export class DatenschtuzComponent implements OnInit {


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
