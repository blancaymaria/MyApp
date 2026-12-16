import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import * as Leaflet from 'leaflet';
import 'leaflet-providers';
//import { addIcons } from 'ionicons';
//import { footsteps, informationCircle } from 'ionicons/icons';
//import { Geolocation } from '@awesome-cordova-plugins/geolocation/ngx';
//import 'leaflet-routing-machine';

@Component({
selector: 'app-tab4',
templateUrl: './tab4.page.html',
styleUrls: ['./tab4.page.scss'],
standalone: true,
providers: [Geolocation],
imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})

export class Tab4Page implements OnInit{
map: any; //Leaflet.Map;
propertyList: any[] = [];

constructor() {}

ngOnInit() { 
}


ionViewDidEnter() { this.leafletMap(); }

leafletMap(){

var PinkIcon = Leaflet.icon({
  iconUrl: 'assets/icon/Pink.png',
  iconSize: [30, 30],
  iconAnchor: [15, 30]
    });
var GreenIcon = Leaflet.icon({
  iconUrl: 'assets/icon/Green.png',
  iconSize: [30, 30],
  iconAnchor: [15, 30]
  });
var BlueIcon = Leaflet.icon({
  iconUrl: 'assets/icon/Blue.png',
  iconSize: [30, 30],
  iconAnchor: [15, 30]
    });



const Urbanizaciones = Leaflet.layerGroup();

const CanArmengol = Leaflet.marker([41.413740060170966, 1.895156491215244], {icon: PinkIcon})
  .bindPopup('Can Armengol')
  .addTo(Urbanizaciones);

const SanCristofol = Leaflet.marker([41.416047345784769, 1.902822279911671], {icon: PinkIcon})
  .bindPopup('San Cristofol')
  .addTo(Urbanizaciones);

const LaAmuntVell = Leaflet.marker([41.411018362041517, 1.906309867041349], {icon: PinkIcon})
  .bindPopup('La Amunt Vell')
  .addTo(Urbanizaciones);

const CanRigol = Leaflet.marker([41.406960981885469, 1.908528453979246], {icon: PinkIcon})
  .bindPopup('Can Rigol')
  .addTo(Urbanizaciones);

const NucliUrba = Leaflet.marker([41.416608347123159, 1.927540868447379], {icon: PinkIcon})
  .bindPopup('Nucli Urba')
  .addTo(Urbanizaciones);

const BonReposB = Leaflet.marker([41.420175191406358, 1.923234690828059], {icon: PinkIcon})
  .bindPopup('Bon Repos B')
  .addTo(Urbanizaciones);

const BonReposA = Leaflet.marker([41.424164480428139, 1.920282489900857], {icon: PinkIcon})
  .bindPopup('Bon Repos A')
  .addTo(Urbanizaciones);

const BonReposC = Leaflet.marker([41.419097990795386, 1.917643709996298], {icon: PinkIcon})
  .bindPopup('Bon Repos C')
  .addTo(Urbanizaciones);

const BonReposD = Leaflet.marker([41.422193211208565, 1.915522956158671], {icon: PinkIcon})
  .bindPopup('Bon Repos D')
  .addTo(Urbanizaciones);

const LaCreuDeLArgal = Leaflet.marker([41.428446738760314, 1.907140675332007], {icon: PinkIcon})
  .bindPopup("La Creu de L'Argal")
  .addTo(Urbanizaciones);

const LaCreuDeLArgalJunior = Leaflet.marker([41.429758980254007, 1.916204838342831], {icon: PinkIcon})
  .bindPopup("La Creu de L'Argal Junior")
  .addTo(Urbanizaciones);

const CanColl = Leaflet.marker([41.431693066389116, 1.940881549309596], {icon: PinkIcon})
  .bindPopup('Can Coll')
  .addTo(Urbanizaciones);

const CanLlopard = Leaflet.marker([41.437607668767356, 1.954338280065227], {icon: PinkIcon})
  .bindPopup('Can Llopard')
  .addTo(Urbanizaciones);

const CanPalet = Leaflet.marker([41.43926369280193, 1.965787980552967], {icon: PinkIcon})
  .bindPopup('Can Palet')
  .addTo(Urbanizaciones);

const LaSoleia = Leaflet.marker([41.441118864710539, 1.972322412683309], {icon: PinkIcon})
  .bindPopup('La Soleia')
  .addTo(Urbanizaciones);

const MasDEnPuig = Leaflet.marker([41.438747319065548, 1.975274009364212], {icon: PinkIcon})
  .bindPopup("Mas D'En Puig")
  .addTo(Urbanizaciones);

const SantaMariaDeLAvall = Leaflet.marker([41.423420158187845, 1.948340572871136], {icon: PinkIcon})
  .bindPopup("Santa Maria de L'Avall")
  .addTo(Urbanizaciones);

const CanMargarit = Leaflet.marker([41.425178910899923, 1.93899965852455], {icon: PinkIcon})
  .bindPopup('Can Margarit')
  .addTo(Urbanizaciones);

const LesParretes = Leaflet.marker([41.418093225062101, 1.913885172090524], {icon: PinkIcon})
  .bindPopup('Les Parretes')
  .addTo(Urbanizaciones);

const LaCreuDeSussalba = Leaflet.marker([41.441162111541836, 1.963791337921431], {icon: PinkIcon})
  .bindPopup('La Creu De Sussalba')
  .addTo(Urbanizaciones);

const LesCasesPirals = Leaflet.marker([41.427681625137502, 1.958319925831058], {icon: PinkIcon})
  .bindPopup('Les Cases Pirals')
  .addTo(Urbanizaciones);

const CorberaDeDalt = Leaflet.marker([41.417004908505263, 1.918454409340631], {icon: PinkIcon})
  .bindPopup('Corbera de Dalt')
  .addTo(Urbanizaciones);

const ElSoleiDelsHerbatges = Leaflet.marker([41.419925964156448, 1.906589250733086], {icon: PinkIcon})
  .bindPopup("El Solei dels Herbatges")
  .addTo(Urbanizaciones);

const CanCanonge = Leaflet.marker([41.436907824745575, 1.957411894071978], {icon: PinkIcon})
  .bindPopup('Can Canonge')
  .addTo(Urbanizaciones);

const CanGuixots = Leaflet.marker([41.41502658364179, 1.907277190430619], {icon: PinkIcon})
  .bindPopup('Can Guixots')
  .addTo(Urbanizaciones);

const CanPlanesSud = Leaflet.marker([41.408301941114267, 1.92004836914266], {icon: PinkIcon})
  .bindPopup('Can Planes Sud')
  .addTo(Urbanizaciones);

const ElMirador = Leaflet.marker([41.420234452120489, 1.940598148268446], {icon: PinkIcon})
.bindPopup('Mirador')
.addTo(Urbanizaciones);
const CorberaDeLlobregat = Leaflet.layerGroup();

const Corbera= Leaflet.polygon([
  [41.439620512241405,1.990408174275327],
[41.436912942061433,1.985907694404818],
[41.435623730047865,1.986900867555583],
[41.434839267921774,1.98680773783178],
[41.434272173488949,1.984602281233494],
[41.433340098492408,1.979127876686311],
[41.432172125998704,1.974198329464259],
[41.430332032732245,1.972898814157636],
[41.42788674996887,1.97052960859943],
[41.421530076103494,1.962410274239748],
[41.419602602265265,1.95569456061675],
[41.419903848410222,1.953179418322741],
[41.420376069848061,1.951869727103645],
[41.420648041257301,1.950492706643699],
[41.420965929346714,1.948741252313216],
[41.420234114754976,1.946554020316749],
[41.419286868417913,1.945191565406643],
[41.417508736568969,1.945183084268152],
[41.41867890745241,1.942270701653688],
[41.418979297159254,1.940509676789473],
[41.418995116674658,1.939360187640307],
[41.418983850827516,1.938859659680746],
[41.418945453237484,1.938043980271007],
[41.418883103070989,1.937817802008361],
[41.418697493630759,1.937396181639222],
[41.418622833795851,1.937232522937841],
[41.418620656178867,1.937227980188126],
[41.418608998989129,1.937206060373821],
[41.418589868972425,1.937183816070463],
[41.418544186327345,1.937130984873999],
[41.418378231367193,1.936941939778075],
[41.418263347575525,1.936816105159735],
[41.417686540533488,1.936305101094646],
[41.417294937903897,1.936018220732756],
[41.4169800677506,1.935800005168687],
[41.416078326690439,1.935647853223937],
[41.415971473881278,1.935656036494011],
[41.415245574847454,1.936315883859199],
[41.415208086709548,1.936652985467148],
[41.414640633885497,1.932437379637087],
[41.411639982362374,1.927394617238276],
[41.410591021773435,1.926351502993162],
[41.407930644011941,1.923195379912085],
[41.406855745977545,1.920438305789027],
[41.40639325845757,1.918239737319519],
[41.404515473782908,1.908435919689978],
[41.404461409465299,1.907215318908828],
[41.40464669936997,1.904693510888289],
[41.404649816514507,1.904651943717426],
[41.404655682958001,1.904624689055242],
[41.404664261658127,1.904598583994333],
[41.404695035931461,1.904519645780315],
[41.404717300804506,1.904464538351393],
[41.404728751121425,1.904437308281661],
[41.404808545459154,1.904289718694389],
[41.406990046920122,1.900421756545168],
[41.407225865595557,1.9000064836795],
[41.40827956080166,1.888215270624951],
[41.408238389700188,1.885634702025994],
[41.408143208740775,1.884951143004571],
[41.408561018616176,1.884320454538903],
[41.40958795122625,1.882920791716625],
[41.409896164265398,1.882623554154881],
[41.410134921411093,1.882402056773797],
[41.411593499022018,1.881186349388991],
[41.412424301028018,1.881473841714443],
[41.414227434602473,1.8822865205539],
[41.414704296048761,1.883352321125996],
[41.415461575298664,1.885111963134045],
[41.41611471429546,1.886049172232586],
[41.417061118143693,1.88735593950213],
[41.418919561713643,1.888754656235297],
[41.421897689897229,1.889184308029874],
[41.423008850781834,1.88750741593928],
[41.425766117660871,1.888938541773793],
[41.430024270074476,1.89131183101441],
[41.430164675030483,1.891450551333788],
[41.430318043219231,1.891622647902477],
[41.430476628857747,1.891811455263832],
[41.430503235928427,1.891948750923914],
[41.430538558945599,1.892203488505922],
[41.43057663484602,1.89248169854707],
[41.430613087386945,1.892854007665372],
[41.430606537140761,1.892961630566385],
[41.430563389100264,1.893207622319429],
[41.430493432895219,1.893558219734172],
[41.43043524417206,1.893817905233216],
[41.430335045739774,1.894179093065569],
[41.430177570299655,1.894631963785722],
[41.430070200944719,1.89488303824885],
[41.429027836864861,1.896849593089692],
[41.430614288329757,1.900507210337283],
[41.431352538864878,1.903317840914944],
[41.432018889034246,1.908865579352108],
[41.432125217347718,1.916791299256198],
[41.432051702650057,1.924714712421788],
[41.434688807123351,1.93261867544353],
[41.434727629026199,1.933005611380365],
[41.434738389421113,1.933113917261656],
[41.434938740634635,1.936158092547467],
[41.434366443381599,1.938490508980683],
[41.436149673910919,1.943554606844904],
[41.436797338226711,1.944906612543989],
[41.438009930606739,1.946320135226977],
[41.441121481503309,1.949505102227632],
[41.439828264849794,1.953297556043851],
[41.44144551588122,1.961623415610479],
[41.442134728889961,1.962741360152632],
[41.442527084432946,1.96363772218077],
[41.442541808465336,1.963671782373423],
[41.442559870370687,1.963714614178176],
[41.442571295529206,1.963743135436418],
[41.442585046657065,1.963777986848152],
[41.44260835189656,1.963841139148333],
[41.442797496723848,1.964358079721135],
[41.44280877906791,1.964392166213252],
[41.442814612744542,1.964414434570763],
[41.442819044826571,1.964434096469361],
[41.4428228929036,1.964453021886476],
[41.442826753008369,1.964474884705076],
[41.442830576530461,1.964499988555315],
[41.442831831509395,1.964512024216192],
[41.442982435583374,1.966206185777072],
[41.442983373670572,1.966237804529238],
[41.442983006612728,1.966270729645387],
[41.442660249927627,1.970727126804788],
[41.442280770566903,1.973852952516311],
[41.442904546143964,1.982253679927889],
[41.443542404771485,1.984992858895003],
[41.439620512241405,1.990408174275327]
], {
  color: 'rojo',
  fillColor: '#f03',
  fillOpacity: 0.3
}).bindPopup('Corbera De Llobregat')
  .addTo(CorberaDeLlobregat);

const streets =Leaflet.tileLayer('https://{s}.tile.opentopomap.org/%7Bz%7D/%7Bx%7D/%7By%7D.png', {maxZoom: 19,attribution: 'OpenTopo'
});

const osm =
Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 19,
attribution: 'OS'
});

const satellite =
Leaflet.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
maxZoom: 17,
attribution: 'ArcGIS'
});

const map = Leaflet.map('mapId4', {
center: [41.4167, 1.9313],
zoom: 13,
layers: [osm]
});

const baseLayers = {
'OpenStreetMap': osm,
'OpenTopo': streets,
'Satellite': satellite
};

const overlays = {
'Urbanizaciones': Urbanizaciones,
'Corbera de Llobregat' :CorberaDeLlobregat
};

const layerControl = Leaflet.control.layers(baseLayers, overlays).addTo(map)

const Primera= Leaflet.marker([41.4296124, 1.9564378], {icon:GreenIcon}).bindPopup('Primer camp de plaques.');
const Segona = Leaflet.marker([41.4332670, 1.9301158], {icon: GreenIcon}).bindPopup('segon camp de plaques.');
const Tercera = Leaflet.marker([41.4286104, 1.8972987], {icon: GreenIcon}).bindPopup('Tercer camp de plaques.');
const Quarta = Leaflet.marker([41.41122760, 1.9114750], {icon: GreenIcon}).bindPopup('Quart camp de plaques.');

const placas = Leaflet.layerGroup([Primera, Segona, Tercera, Quarta]);

layerControl.addOverlay(placas, 'Plaques Solars ');

}
/** Remove map when we have multiple map object */
ngOnDestroy() {
this.map.remove();
    }
  }
