import { Component, OnInit, OnDestroy} from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import * as Leaflet from 'leaflet';
import { antPath } from 'leaflet-ant-path';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent],
})
export class Tab1Page implements OnInit, OnDestroy {
map: any; //Leaflet.map;

  constructor() {}

  ngOnInit() {}

  ionViewDidEnter() { this.leafletMap(); }

leafletMap(){
	var greenIcon = Leaflet.icon({
	iconUrl: 'assets/icon/placa.png',
	iconSize: [20, 20], //tamaño del icono
	iconAnchor: [15, 30], // Punto del icono que correspondera a la ubicacion del marcador
	});
	var centerIcon = Leaflet.icon({
	iconUrl: 'assets/icon/favicon.png',
	iconSize: [20, 20], //tamaño del icono
	iconAnchor: [15, 30], // Punto del icono que correspondera a la ubicacion del marcador
	});
	this.map = Leaflet.map('mapId').setView([41.4170, 1.9195], 14);
	Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	attribution: 'uab.cat @ Angular Leaflet',
	}).addTo(this.map);

	//Coordenadas del centro de corbera de llobregat
	const centroCorbera = [41.4170, 1.9195];

	//Tus puntos destino
	const Primera=[41.4296124, 1.9564378];
	const Segunda=[41.4332670, 1.9301158];
	const Tercera=[41.4286104, 1.8972987];
	const Cuarta=[41.4112760, 1.9114750];

	//Marcador del centro
	Leaflet.marker([41.4170, 1.9195], {icon: centerIcon}).addTo(this.map).bindPopup('Centro Corbera');


	Leaflet.marker([41.4296124, 1.9564378], {icon: greenIcon}).addTo(this.map).bindPopup('Primer campo de placas.');
	Leaflet.marker([41.4332670, 1.9301158], {icon: greenIcon}).addTo(this.map).bindPopup('Segundo campo de placas.');
	Leaflet.marker([41.4286104, 1.8972987], {icon: greenIcon}).addTo(this.map).bindPopup('Tercer campo de placas.');
	Leaflet.marker([41.4112760, 1.9114750], {icon: greenIcon}).addTo(this.map).bindPopup('Cuarto campo de placas.');
	

	antPath([[41.4170, 1.9195], [41.4296124, 1.9564378]],
	{color: '#0003b8', weight: 2, opacity: 1 })
	.addTo(this.map);

	antPath([[41.4170, 1.9195], [41.4332670, 1.9301158]],
	{color: '#0003b8', weight: 2, opacity: 1 })
	.addTo(this.map);

	antPath([[41.4170, 1.9195], [41.4286104, 1.8972987]],
	{color: '#0003b8', weight: 2, opacity: 1 })
	.addTo(this.map);

	antPath([[41.4170, 1.9195], [41.4112760, 1.9114750]],
	{color: '#0003b8', weight: 2, opacity: 1 })
	.addTo(this.map);
}
/**Remove map when we have multiple map object */
ngOnDestroy(){
	this.map.remove();
	}
}
