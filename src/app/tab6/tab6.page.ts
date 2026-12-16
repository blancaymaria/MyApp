import { Component, OnInit, OnDestroy, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonButton, IonIcon, IonToolbar } from '@ionic/angular/standalone';
import * as Leaflet from 'leaflet';
import { addIcons } from 'ionicons';
import { footsteps, informationCircle } from 'ionicons/icons';
import { Geolocation } from '@awesome-cordova-plugins/geolocation/ngx';
import 'leaflet-routing-machine';

@Component({
 selector: 'app-tab6',
 templateUrl: './tab6.page.html',
 styleUrls: ['./tab6.page.scss'],
 standalone: true,
 providers: [Geolocation],
 imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon,CommonModule, FormsModule]
})

export class Tab6Page implements OnInit, OnDestroy {
map: any; //Leaflet.Map;
lati: any = 0;
longi: any = 0;
whereLat: any;
whereLong: any;
myRoute: any;
data = new Array();
showed:boolean = true

constructor(private geolocation: Geolocation) {}

ngOnInit(){}

ionViewDidEnter() {
if (this.map) this.map = "";
this.loadmap2();
}

toggle() {
// recordar d'afegir leaflet-routing-machine.css a angular.ts
if (this.showed) {
  this.showed = false;
  this.myRoute.hide();
} else {
  this.showed = true;
  this.myRoute.show()
 }
}

loadmap2() {
var greenIcon = Leaflet.icon({
  iconUrl: 'assets/icon/Blue.png',
  iconSize: [50, 50], // size of the icon
  iconAnchor: [25, 50] // point of the icon which will correspond to marker's location});
});
this.map = Leaflet.map("mapId6").fitWorld();
Leaflet.tileLayer('http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: 'uab.cat CCBY-NC-4.0' }
).addTo(this.map);

this.geolocation.getCurrentPosition().then((resp) => {
  this.lati = resp.coords.latitude;
  this.longi = resp.coords.longitude;
  //console.log("Location: lati y longi", this.lati, this.longi);
  this.map.setView([this.lati, this.longi], 14);
  Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
   attribution: 'uab.cat © Angular LeafLet',
  }).addTo(this.map);
  Leaflet.marker([this.lati, this.longi], {icon: greenIcon}).addTo(this.map).bindPopup('Here');
  this.map.on('click', (e: any)=>{this.onMapClick(e)});
 }).catch((error) => {
  console.log('Error getting location', error);
 });
};

onMapClick(e: any) {
var item = new Array();
var newIcon = Leaflet.icon({
iconUrl: 'assets/icon/blue.png',
iconSize: [50, 50], // size of the icon
iconAnchor: [25, 50] // point of the icon which will correspond to marker's location});
});
item.push(e.latlng.lat);
item.push(e.latlng.lng);
this.data.push(item);
console.log(this.data);
this.showMePath(1);
}

showMePath (a:any) {
 var finLat, finLog:any;
 Leaflet.Icon.Default.prototype.options.shadowSize = [0,0];
 Leaflet.Icon.Default.prototype.options.shadowAnchor = [0,0];
 if (this.myRoute) this.myRoute.remove();
 this.myRoute = Leaflet.routing.control({
  //routeWhileDragging: true,
  waypoints: [
   Leaflet.latLng(this.data[this.data.length-1][0], this.data[this.data.length-1][1]),
   Leaflet.latLng(this.lati, this.longi),
   ],
  lineOptions: {missingRouteTolerance: 1, extendToWaypoints: true, addWaypoints: true, styles: [{color: 'blue', opacity: 0.5, weight: 2}]},
  show: true,
  showAlternatives: false,
  plan: Leaflet.Routing.plan([
  Leaflet.latLng(this.data[this.data.length-1][0], this.data[this.data.length-1][1]),
  Leaflet.latLng(this.lati, this.longi)], {
    createMarker: function(i, wp) {
      return Leaflet.marker(wp.latLng, {
        draggable: true,
        icon: Leaflet.icon({
        iconUrl: 'assets/icon/blue.png',
        iconSize: [50, 50], // size of the icon
        iconAnchor: [25, 50] // point of the icon which will correspond to marker's location});
        })
    });
  },
})
}).addTo(this.map);
}
IonViewWillLeave() { this.map.remove(); }

/**Remove map when we have multiple map object */
ngOnDestroy() {
	this.map.remove();
 }
}






