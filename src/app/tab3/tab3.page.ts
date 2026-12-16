import { Component,OnInit, OnDestroy } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent , IonIcon, IonButtons} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import * as Leaflet from 'leaflet';
import 'leaflet-providers';
import { DomSanitizer} from '@angular/platform-browser'

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon, ExploreContainerComponent],
})
export class Tab3Page implements OnInit {
wurl0: any;
wurl1: any;
wurl2: any;
k: any;
 
 constructor(private domsanitizer: DomSanitizer) {}
ngOnInit() {
 this.wurl1 = this.domsanitizer.bypassSecurityTrustResourceUrl('https://static-m.meteo.cat/ginys/mapaPrediccio?language=ca&color=2c3e50&target=_blank');
this.wurl2 = this.domsanitizer.bypassSecurityTrustResourceUrl('https://static-m.meteo.cat/ginys/mapaAvisos?language=ca&color=2c3e50&target=_blank');
this.wurl0 = this.wurl1;
this.k = 0;

 }
 toggle(){
if(this.k == 0) { this.wurl0 = this.wurl2; this.k=1}
else {this.wurl0 = this.wurl1; this.k = 0}
}

}