import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KaderbildungService } from 'src/app/modules/kaderbildung/kaderbildung.service';
import { KaderBildung } from 'src/app/modules/kaderbildung/kaderbildung.types';

@Component({
  selector: 'app-kader-invites',
  templateUrl: './kader-invites.component.html',
  styleUrls: ['./kader-invites.component.scss']
})
export class KaderInvitesComponent implements OnInit {

  kader:KaderBildung={
    fname:"",
    history:{
      Kaderbildung: {
        isEmailOpen: undefined,
        isLinkOpen: undefined,
        emailSentDate: undefined,
        kaderLinkOpenDate: undefined,
        isEmailSent: undefined
      }
    }
  };
  gender="Lieber"
  constructor(
    private _arouter: ActivatedRoute,
    private _changeDetectorRef: ChangeDetectorRef,
    private _kaderbildungService: KaderbildungService,


  ) { }

  ngOnInit(): void {
    if (this._arouter.snapshot.paramMap.get('token')) {
      this.onGetData(this._arouter.snapshot.paramMap.get('token'));
    }
    this._changeDetectorRef.markForCheck();
  }

  onGetData(token: string) {
  this._kaderbildungService.getKaderbyToken(token).subscribe(data=>{
    this.kader=data;
    if(this.kader.gender=='Weiblich'){
      this.gender='Liebe'
    }
    // console.log('data==>',this.kader)
    setTimeout(() => {
      window.location.href = 'https://fcog.ch/'
    }, 7000);
  })
  }

}
