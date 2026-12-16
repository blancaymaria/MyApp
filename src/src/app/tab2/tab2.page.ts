import { Component,OnInit, OnDestroy} from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import * as Leaflet from 'leaflet';
import 'leaflet-providers';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent]
})
export class Tab7Page implements OnInit, OnDestroy{
  map: any;

  constructor() {}

 ngOnInit(){}

 ionViewDidEnter() { this.leafletMap(); }

 leafletMap(){
	var greenIcon = Leaflet.icon({
	iconUrl: 'assets/icon/Green.png',
	iconSize: [20, 20], //tamaño del icono
	iconAnchor: [15, 30], // Punto del icono que correspondera a la ubicacion del marcador
	});
	this.map = Leaflet.map('mapId7').setView([41.50053239592097,2.111917734146118], 10);
	Leaflet.tileLayer.provider('Esri.WorldImagery').addTo(this.map);

	Leaflet.marker([41.50053239592097,2.111917734146118], {icon: greenIcon}).addTo(this.map).bindPopup('UAB');
	
}
/**Remove map when we have multiple map object */
ngOnDestroy() {
	this.map.remove();
 }

}

