import { Component, OnInit,Renderer2  } from '@angular/core';

@Component({
  selector: 'app-wetterprognose',
  templateUrl: './wetterprognose.component.html',
  styleUrls: ['./wetterprognose.component.scss']
})
export class WetterprognoseComponent implements OnInit {
  constructor(private renderer: Renderer2) { }

  ngOnInit(): void {
    this.loadWidgetScript();
  }
  loadWidgetScript(): void {
    const script = this.renderer.createElement('script');
    script.type = 'text/javascript';
    script.text = "_wcomWidget({id: 'wcom-e8b3de3a3cecd66f13a64495682b7e76',location: 'CH6295540',format: '300x250',type: 'spaces'})";
    this.renderer.appendChild(document.body, script);
  }

}
