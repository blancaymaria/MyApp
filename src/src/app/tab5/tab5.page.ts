import { Component, OnInit, OnDestroy, AfterViewInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonButton, IonIcon, IonToolbar } from '@ionic/angular/standalone';
import * as Leaflet from 'leaflet';
import 'leaflet-providers';
import { addIcons } from 'ionicons';
import * as ionIcons from 'ionicons/icons';
//import * as L from 'leaflet';




@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss', 'CSS.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, CommonModule, FormsModule]
})
export class Tab5Page implements OnInit, OnDestroy, AfterViewInit{
map: any;
propertyList: any[] = [];
geojsonData: any;

 constructor() {
 addIcons(ionIcons);

 }

 ngOnInit(){

 }
 ngAfterViewInit():void {
 	this.loadDataAndInitializeMap();
 }


 leafletMap(){

    this.map = Leaflet.map('mapId5').setView([41.4167, 1.9313], 13);

    Leaflet.tileLayer.provider('Esri.WorldTopoMap').addTo(this.map);

   

    //Verificador de daros
    console.log('Total de feaures:' ,this.propertyList.length);

    for(const FeatureCollection of this.propertyList) {
      //Verifica que la feature tenga geometría
      if(!FeatureCollection.features || !Array.isArray(FeatureCollection.features)|| FeatureCollection.features.length === 0){
        console.warn('Feature sin features :', FeatureCollection);
        continue
      }

      //Accede al primer Feature dentro del featureCollection
      const feature = FeatureCollection.features[0];
      
      const coordinates = feature.geometry?.coordinates;
        if (!coordinates)continue;
        console.log("Feature:", feature.properties);
      
      //Verifica la propiedad de clasificación
      const clasAjt = feature.properties['D_CLAS_AJT'];
      if (!clasAjt) {
      console.warn("Feature sin D_CLAS_AJT:", feature);
      }
      

      const color = this.getColorByClasAjt(clasAjt); 
       console.log('Procesdando feature - Tipo: ${clasAjt}, Color: ${color}');

       

      const polygonArray = coordinates.flat(2);
      console.log("PolygonArray:", polygonArray);

      

    //Procesamiento de geometría MultiPolygon
     
    for ( const polygonGroup  of feature.geometry.coordinates) {
      for (const polygon of polygonGroup) {

    const latLngs =  polygon.map ((coord: number []) => [coord[1], coord[0]]);

        console.log("Latlngs:", latLngs);

     //Crea el polígono con verificacion final

      if (latLngs.length > 2) {
        Leaflet.polygon(latLngs, {
        color: color,
        fillColor: color,
        fillOpacity: 0.15,
        weight: 2

      }) 
        
         .addTo(this.map)
         .bindPopup('Tipo: ${clasAjt}');
       } else {
        console.warn('poligono con menos de 3 puntos:', latLngs);
      }
     }
   }
 }
}
 //inicia la leyenda
legendData = [
  { color: '#87CEEB', label: 'Sòl no urbanitzable' },
  { color: 'orange', label: 'Sòl urbà consolidat' },
  { color: 'black', label: 'Sòl urbà no consolidat' },
  { color: 'red', label: 'Sòl urbanitzable delimitat' },
  { color: 'blue', label: 'Sòl urbanitzable no delimitat' },
  
];
 
  //Fin de la leyenda
 

 getColorByClasAjt(clasAjt: string): string  {
  //Asisgna colores
    switch (clasAjt) {

      case " Sòl no urbanitzable ":
        return "blue";
      
      case " Sòl urbà consolidat ":
        return "orange";

      case " Sòl urbà no consolidat ":
        return "black";

      case " Sòl urbanitzable delimitat ":
        return "red";

      case " Sòl urbanitzable no delimitat ":
        return "#A52A2A";

      case " Sòl no urbà no consolidat ":
        return "green";

   


      default:
      return "#87CEEB";//Color por defecto  

  }
 }

 

 loadDataAndInitializeMap() {
   fetch('./assets/usosSueloData.json')
    .then(res => res.json())
    .then((data) => {
      //console.log('ddddd', data)
    	if(!data ||!Array.isArray(data.features)) {
    		throw new Error("El formato de JSON no es válido.");
    	}
      this.propertyList = data.features.map((
        feature: {geometry?: {coordinates?:number[][][],
      }}) => {

        

      	if (feature.geometry?.coordinates && Array.isArray(feature.geometry.coordinates)) {
      		feature.geometry.coordinates = feature.geometry.coordinates.map((polygon:number[][]) => {
      			return polygon.map((coord: number[])=>{
      			if(Array.isArray(coord) && coord.length ===2) {
      				return [coord[1], coord[0]];
      		}
      		return coord;
      	});




      });
     }
      	return feature;
      });
      this.leafletMap();
    })
    .catch(err => console.error(err));
 }
  
  


	
/**Remove map when we have multiple map object */
ngOnDestroy() {
	if (this.map) {
	this.map.remove();
 }
}
}