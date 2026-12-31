(()=>{'use strict';
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s,chip=s=>{document.body.dataset.renderStatus=s};
const places={downtown:['Downtown Los Angeles',-118.2499,34.0505,16.2],longbeach:['Long Beach',-118.1885,33.7684,15.7],santamonica:['Santa Monica',-118.4961,34.0112,15.7],irvine:['Irvine',-117.8265,33.6846,15.5],county:['Los Angeles County and Irvine',-118.3,34.18,9],hollywood:['Hollywood',-118.3268,34.1016,16],griffith:['Griffith Observatory',-118.3004,34.1184,16],ucla:['UCLA',-118.4452,34.0689,16],csulb:['Cal State Long Beach',-118.1128,33.7838,16],uci:['UC Irvine',-117.8443,33.6405,16],spectrum:['Irvine Spectrum',-117.7415,33.6493,16],pier:['Santa Monica Pier',-118.4963,34.0094,16.5],malibu:['Malibu',-118.7798,34.0259,15],pasadena:['Pasadena',-118.1445,34.1478,16],lax:['Los Angeles International Airport',-118.4085,33.9416,15],palmdale:['Palmdale',-118.1165,34.5794,15],lancaster:['Lancaster',-118.1542,34.6868,15]};
Object.assign(places,{"sf":["San Francisco",-122.4194,37.7749,12],"goldengate":["Golden Gate Bridge",-122.477944,37.818889,14],"sfdown":["Downtown San Francisco",-122.401,37.79,16],"alcatraz":["Alcatraz Island",-122.423,37.827,15],"fisherman":["Fisherman’s Wharf",-122.416,37.808,16],"pier39":["Pier 39",-122.41,37.81,17],"baybridge":["San Francisco–Oakland Bay Bridge",-122.377,37.805,13],"goldenpark":["Golden Gate Park",-122.475,37.769,14],"palace":["Palace of Fine Arts",-122.448,37.802,17],"coit":["Coit Tower",-122.4058,37.8024,17],"ferry":["Ferry Building",-122.3933,37.7955,17],"salesforce":["Salesforce Tower",-122.3961,37.7897,17],"oceanbeach":["Ocean Beach",-122.509,37.759,14],"twinpeaks":["Twin Peaks",-122.4477,37.7544,15],"sausalito":["Sausalito",-122.484,37.857,14],"sd":["San Diego",-117.1611,32.7157,11.8],"sddown":["Downtown San Diego",-117.16,32.716,15.5],"sdbay":["San Diego Bay",-117.177,32.686,12.5],"coronado":["Coronado",-117.176,32.685,14.5],"coronadobridge":["Coronado Bridge",-117.144,32.687,14],"midway":["USS Midway Museum",-117.175,32.7137,17],"seaport":["Seaport Village",-117.171,32.709,16],"balboa":["Balboa Park",-117.146,32.731,15],"zoo":["San Diego Zoo",-117.149,32.736,16],"petco":["Petco Park",-117.157,32.7076,17],"gaslamp":["Gaslamp Quarter",-117.16,32.711,16],"lajolla":["La Jolla Cove",-117.272,32.85,15],"mission":["Mission Bay",-117.231,32.775,13.5],"pacificbeach":["Pacific Beach",-117.254,32.797,15],"pointloma":["Point Loma",-117.245,32.675,13.5],"cabrillo":["Cabrillo National Monument",-117.241,32.674,16],"ucsd":["UC San Diego",-117.234,32.88,15],"torrey":["Torrey Pines State Natural Reserve",-117.255,32.922,14],"hotelcoronado":["Hotel del Coronado",-117.178,32.681,17],"sdcoast":["San Diego Pacific Coast",-117.27,32.79,11.5],"california":["California coastal cities",-120,35.4,6]});
const regions={county:[-119.1,33.35,-117.55,34.85],sf:[-122.56,37.70,-122.34,37.87],sd:[-117.31,32.53,-116.92,33.12],sdcoast:[-117.38,32.62,-117.12,32.98],sdbay:[-117.25,32.59,-117.10,32.74],california:[-124.5,32.5,-114.1,42.05]};
Object.assign(places,{"nyc":["New York City",-73.98,40.71,10.8],"manhattan":["Manhattan",-73.97,40.78,12],"brooklyn":["Brooklyn",-73.95,40.65,12],"queens":["Queens",-73.83,40.73,12],"bronx":["The Bronx",-73.87,40.85,12],"staten":["Staten Island",-74.14,40.58,12],"boston":["Boston",-71.0589,42.3601,14],"philadelphia":["Philadelphia",-75.1652,39.9526,14],"pittsburgh":["Pittsburgh",-79.9959,40.4406,14],"buffalo":["Buffalo",-78.8784,42.8864,14],"providence":["Providence",-71.4128,41.824,14],"newark":["Newark",-74.1724,40.7357,14],"jerseycity":["Jersey City",-74.0431,40.7178,14],"vegas":["Las Vegas metropolitan area",-115.16,36.14,11],"strip":["Las Vegas Strip",-115.173,36.115,15],"vegasdowntown":["Downtown Las Vegas",-115.143,36.17,15],"hoover":["Hoover Dam",-114.7378,36.0156,15],"lakemead":["Lake Mead",-114.49,36.1,11],"redrock":["Red Rock Canyon",-115.44,36.14,12],"zion":["Zion National Park",-113.03,37.3,11],"zioncanyon":["Zion Canyon",-112.97,37.27,14],"springdale":["Springdale, Utah",-113,37.19,15],"bryce":["Bryce Canyon National Park",-112.17,37.58,12],"stgeorge":["St. George",-113.584,37.0965,14],"slc":["Salt Lake City",-111.891,40.7608,14],"phoenix":["Phoenix",-112.074,33.4484,14],"tucson":["Tucson",-110.9747,32.2226,14],"scottsdale":["Scottsdale",-111.9261,33.4942,14],"albuquerque":["Albuquerque",-106.6504,35.0844,14],"santafe":["Santa Fe",-105.9378,35.687,14],"grandcanyon":["Grand Canyon South Rim",-112.11,36.06,12],"page":["Page and Glen Canyon",-111.48,36.92,13],"seattle":["Seattle",-122.3321,47.6062,14],"portland":["Portland",-122.6765,45.5231,14],"sanjose":["San Jose",-121.8863,37.3382,14],"oakland":["Oakland",-122.2711,37.8044,14],"sacramento":["Sacramento",-121.4944,38.5816,14],"fresno":["Fresno",-119.7871,36.7378,14],"santabarbara":["Santa Barbara",-119.6982,34.4208,14],"anaheim":["Anaheim",-117.9143,33.8366,14],"paloalto":["Palo Alto",-122.143,37.4419,14],"denver":["Denver",-104.9903,39.7392,14],"boulder":["Boulder",-105.2705,40.015,14],"coloradosprings":["Colorado Springs",-104.8214,38.8339,14],"boise":["Boise",-116.2023,43.615,14],"spokane":["Spokane",-117.426,47.6588,14],"reno":["Reno",-119.8138,39.5296,14],"honolulu":["Honolulu",-157.8583,21.3069,14],"anchorage":["Anchorage",-149.9003,61.2181,14],"chicago":["Chicago",-87.6298,41.8781,13],"detroit":["Detroit",-83.0458,42.3314,14],"minneapolis":["Minneapolis",-93.265,44.9778,14],"stpaul":["Saint Paul",-93.09,44.9537,14],"milwaukee":["Milwaukee",-87.9065,43.0389,14],"stlouis":["St. Louis",-90.1994,38.627,14],"kansascity":["Kansas City",-94.5786,39.0997,14],"indianapolis":["Indianapolis",-86.1581,39.7684,14],"columbus":["Columbus",-82.9988,39.9612,14],"cleveland":["Cleveland",-81.6944,41.4993,14],"cincinnati":["Cincinnati",-84.512,39.1031,14],"omaha":["Omaha",-95.9345,41.2565,14],"desmoines":["Des Moines",-93.6091,41.6005,14],"dc":["Washington, DC",-77.0369,38.9072,14],"baltimore":["Baltimore",-76.6122,39.2904,14],"miami":["Miami",-80.1918,25.7617,14],"miamibeach":["Miami Beach",-80.13,25.7907,14],"orlando":["Orlando",-81.3792,28.5383,14],"tampa":["Tampa",-82.4572,27.9506,14],"jacksonville":["Jacksonville",-81.6557,30.3322,14],"fortlauderdale":["Fort Lauderdale",-80.1373,26.1224,14],"atlanta":["Atlanta",-84.388,33.749,14],"charlotte":["Charlotte",-80.8431,35.2271,14],"raleigh":["Raleigh",-78.6382,35.7796,14],"nashville":["Nashville",-86.7816,36.1627,14],"memphis":["Memphis",-90.049,35.1495,14],"neworleans":["New Orleans",-90.0715,29.9511,14],"richmond":["Richmond",-77.436,37.5407,14],"charleston":["Charleston",-79.9311,32.7765,14],"savannah":["Savannah",-81.0998,32.0809,14],"virginiabeach":["Virginia Beach",-75.978,36.8529,14],"louisville":["Louisville",-85.7585,38.2527,14],"dallas":["Dallas",-96.797,32.7767,14],"fortworth":["Fort Worth",-97.3308,32.7555,14],"houston":["Houston",-95.3698,29.7604,14],"austin":["Austin",-97.7431,30.2672,14],"sanantonio":["San Antonio",-98.4936,29.4241,14],"elpaso":["El Paso",-106.485,31.7619,14],"okc":["Oklahoma City",-97.5164,35.4676,14],"tulsa":["Tulsa",-95.9928,36.154,14],"times":["Times Square",-73.9855,40.758,17],"empire":["Empire State Building",-73.9857,40.7484,17],"central":["Central Park",-73.9654,40.7829,14],"liberty":["Statue of Liberty",-74.0445,40.6892,17],"onewtc":["One World Trade Center",-74.0134,40.7127,17],"brooklynbridge":["Brooklyn Bridge",-73.9969,40.7061,15],"highline":["High Line",-74.0048,40.748,16],"grandcentral":["Grand Central Terminal",-73.9772,40.7527,17],"rockefeller":["Rockefeller Center",-73.9787,40.7587,17],"met":["Metropolitan Museum of Art",-73.9632,40.7794,17],"yankeestadium":["Yankee Stadium",-73.9262,40.8296,16],"coney":["Coney Island",-73.985,40.5749,15],"flushing":["Flushing Meadows Corona Park",-73.845,40.746,15],"statenferry":["Staten Island Ferry Terminal",-74.073,40.643,16],"sphere":["Las Vegas Sphere · Live reconstruction",-115.16194,36.12111,17],"bellagio":["Bellagio Fountains",-115.174,36.1127,17],"caesars":["Caesars Palace",-115.175,36.116,16],"luxor":["Luxor Las Vegas",-115.176,36.0955,17],"fremont":["Fremont Street Experience",-115.143,36.1697,17],"strat":["The STRAT",-115.155,36.1475,17],"allegiant":["Allegiant Stadium",-115.183,36.0908,16],"hooverbridge":["Mike O’Callaghan–Pat Tillman Memorial Bridge",-114.742,36.012,16],"watchman":["The Watchman",-112.991,37.189,14],"zionvisitor":["Zion Canyon Visitor Center",-112.986,37.2,16],"angels":["Angels Landing",-112.947,37.269,15],"narrows":["The Narrows (Temple of Sinawava)",-112.947,37.285,15],"ziontunnel":["Zion–Mount Carmel Tunnel",-112.964,37.213,15],"space":["Space Needle",-122.3493,47.6205,17],"willis":["Willis Tower",-87.6359,41.8789,17],"gateway":["Gateway Arch",-90.1847,38.6247,17],"capitol":["United States Capitol",-77.0091,38.8899,17],"lincoln":["Lincoln Memorial",-77.0502,38.8893,17],"fenway":["Fenway Park",-71.0972,42.3467,17],"independence":["Independence Hall",-75.15,39.9489,17],"southbeach":["South Beach",-80.13,25.78,15],"usa":["Contiguous United States",-98.5,39.5,4]});
Object.assign(regions,{"nyc":[-74.26,40.49,-73.69,40.92],"manhattan":[-74.03,40.7,-73.9,40.88],"brooklyn":[-74.05,40.56,-73.83,40.74],"queens":[-73.97,40.54,-73.7,40.81],"bronx":[-73.94,40.78,-73.76,40.92],"staten":[-74.26,40.49,-74.05,40.65],"vegas":[-115.4,35.94,-114.95,36.34],"lakemead":[-114.85,35.98,-114.1,36.48],"redrock":[-115.57,36.05,-115.34,36.22],"zion":[-113.25,37.12,-112.85,37.53],"bryce":[-112.25,37.46,-112.05,37.72],"usa":[-125,24.4,-66.8,49.4]});
const destinationGroups={"Northeast":["nyc","manhattan","brooklyn","queens","bronx","staten","boston","philadelphia","pittsburgh","buffalo","providence","newark","jerseycity"],"Southwest":["vegas","strip","vegasdowntown","hoover","lakemead","redrock","zion","zioncanyon","springdale","bryce","stgeorge","slc","phoenix","tucson","scottsdale","albuquerque","santafe","grandcanyon","page"],"Pacific and Mountain":["seattle","portland","sanjose","oakland","sacramento","fresno","santabarbara","anaheim","paloalto","denver","boulder","coloradosprings","boise","spokane","reno","honolulu","anchorage"],"Midwest":["chicago","detroit","minneapolis","stpaul","milwaukee","stlouis","kansascity","indianapolis","columbus","cleveland","cincinnati","omaha","desmoines"],"South and Atlantic":["dc","baltimore","miami","miamibeach","orlando","tampa","jacksonville","fortlauderdale","atlanta","charlotte","raleigh","nashville","memphis","neworleans","richmond","charleston","savannah","virginiabeach","louisville"],"Texas and Plains":["dallas","fortworth","houston","austin","sanantonio","elpaso","okc","tulsa"]};
Object.assign(places,{"deathvalley":["Death Valley National Park",-117.13,36.51,10],"furnace":["Furnace Creek",-116.865,36.456,15],"badwater":["Badwater Basin",-116.825,36.23,15],"zabriskie":["Zabriskie Point",-116.811,36.42,16],"dantes":["Dante's View",-116.726,36.22,14],"mesquite":["Mesquite Flat Sand Dunes",-117.116,36.606,14],"stovepipe":["Stovepipe Wells",-117.147,36.606,15],"beatty":["Beatty, Nevada",-116.759,36.909,14],"dvjunction":["Death Valley Junction",-116.414,36.302,14],"panamint":["Panamint Springs",-117.477,36.339,14],"artists":["Artist's Palette",-116.743,36.363,15],"pahrump":["Pahrump, Nevada",-115.983,36.208,13],"dvdrive":["Death Valley scenic road corridor",-116.92,36.48,10],"yosemite":["Yosemite National Park",-119.59,37.74,11],"joshua":["Joshua Tree National Park",-116.18,33.87,11],"sequoia":["Sequoia National Park",-118.57,36.49,11],"moab":["Moab, Utah",-109.55,38.57,14],"arches":["Arches National Park",-109.59,38.73,11],"monument":["Monument Valley",-110.1,36.98,12]});
Object.assign(regions,{deathvalley:[-118.05,35.65,-116.05,37.45],dvdrive:[-117.55,36.10,-115.90,37.05]});
destinationGroups["Parks and scenic roads"]=["deathvalley","furnace","badwater","zabriskie","dantes","mesquite","stovepipe","beatty","dvjunction","panamint","artists","pahrump","dvdrive","yosemite","joshua","sequoia","moab","arches","monument"];
for(const [k,n,x,y,z] of [["joshua","Joshua Tree National Park",-116.18,33.87,11],["hiddenvalley","Hidden Valley",-116.168,34.013,15],["skullrock","Skull Rock",-116.059,33.998,16],["archrock","Arch Rock",-116.016,33.985,16],["cholla","Cholla Cactus Garden",-115.93,33.925,15],["keysview","Keys View",-116.187,33.926,15],["jumborocks","Jumbo Rocks",-116.065,33.991,15],["barkerdam","Barker Dam",-116.143,34.033,15],["yellowstone","Yellowstone National Park",-110.59,44.6,10],["rockymountain","Rocky Mountain National Park",-105.68,40.35,11],["canyonlands","Canyonlands National Park",-109.88,38.32,11],["grandteton","Grand Teton National Park",-110.75,43.79,11],["glacier","Glacier National Park",-113.72,48.68,10],["olympic","Olympic National Park",-123.6,47.8,10],["mtrainier","Mount Rainier National Park",-121.76,46.85,11],["acadia","Acadia National Park",-68.22,44.35,12],["everglades","Everglades National Park",-80.72,25.37,10],["greatsmoky","Great Smoky Mountains National Park",-83.5,35.56,10]])places[k]=[n,x,y,z];
destinationGroups["National Parks"]=["joshua","zion","bryce","deathvalley","yosemite","sequoia","grandcanyon","arches","yellowstone","rockymountain","canyonlands","grandteton","glacier","olympic","mtrainier","acadia","everglades","greatsmoky"];
destinationGroups["Joshua Tree landmarks"]=["hiddenvalley","skullrock","archrock","cholla","keysview","jumborocks","barkerdam"];
let configuredToken='',photoBusy=false;
const START_PLACE='downtown'; // AerialView always starts in Downtown Los Angeles.
let map,viewer,tiles,mode='map',active=START_PLACE,tilted=true,ready=false;
let edgeSession=null,busSession=null;
function busActive(){return !!busSession;}
function edgeActive(){return !!edgeSession;}
function edgeDark(){return !busActive()&&!edgeActive()&&!!(liveWeather&&liveWeather.is_day===0);}

const featuredLandmarks=[["queenmary","Queen Mary",-118.1901,33.7527],["aquarium","Aquarium of the Pacific",-118.1964,33.7621],["pyramid","Walter Pyramid",-118.1164,33.7875],["garden","Earl Burns Miller Japanese Garden",-118.1221,33.7858],["lbcivic","Long Beach Civic Center",-118.1991,33.7682],["lbcc","Long Beach Convention Center",-118.1876,33.7646],["shoreline","Shoreline Village",-118.1893,33.7597],["lbairport","Long Beach Airport",-118.1517,33.8177],["molaa","Museum of Latin American Art",-118.1784,33.7724],["rancholos","Rancho Los Alamitos",-118.1056,33.7778],["disneyhall","Walt Disney Concert Hall",-118.2491,34.0553],["broad","The Broad",-118.25,34.0544],["cityhall","Los Angeles City Hall",-118.243,34.0537],["unionstation","Union Station",-118.2365,34.0562],["crypto","Crypto.com Arena",-118.2673,34.043],["dodger","Dodger Stadium",-118.24,34.0739],["getty","Getty Center",-118.4741,34.078],["hollywoodsign","Hollywood Sign",-118.3215,34.1341],["lacma","Los Angeles County Museum of Art",-118.3592,34.0639],["smthird","Third Street Promenade",-118.4974,34.0164],["smplace","Santa Monica Place",-118.4944,34.0137],["uciarts","UCI Claire Trevor School of the Arts",-117.8428,33.649],["aldrich","Aldrich Park",-117.8427,33.6461],["greatpark","Great Park",-117.7259,33.6852],["irvinestation","Irvine Transportation Center",-117.7322,33.6569],["rosebowl","Rose Bowl Stadium",-118.1676,34.1613],["sofi","SoFi Stadium",-118.339,33.9535]];
for(const [key,name,lon,lat] of featuredLandmarks)places[key]=[name,lon,lat,17];
let labelsEnabled=true,nightEnabled=false,photoLabels=null,poiMarkers=[],poiTimer,poiAbort,poiGeneration=0,nearbyPOIs=[],lastPOIKey='';
const fixedPOIs=Object.entries(places).filter(([key])=>key!=='usa'&&key!=='california'&&key!=='county').map(([key,p])=>({key,name:p[0],lon:p[1],lat:p[2],featured:true}));
function mergedPOIs(){const result=fixedPOIs.slice();const names=new Set(result.map(p=>p.name.toLowerCase()));for(const p of nearbyPOIs){if(!names.has(p.name.toLowerCase())){result.push(p);names.add(p.name.toLowerCase())}}return result}
function updateLabels(){
 if(busActive()||edgeActive()){if(photoLabels)photoLabels.show=false;return;}
 if(map&&ready){for(const marker of poiMarkers)marker.remove();poiMarkers=[];if(labelsEnabled&&mode==='map'&&map.getZoom()>=12){const b=map.getBounds();for(const p of mergedPOIs().filter(p=>b.contains([p.lon,p.lat])).slice(0,65)){const el=document.createElement('button');el.className='poi-label';el.textContent=p.name;el.title=p.name;el.addEventListener('click',e=>{e.stopPropagation();goPOI(p)});poiMarkers.push(new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([p.lon,p.lat]).addTo(map))}}}
 if(!viewer||mode!=='photo')return;
 if(!photoLabels){photoLabels=new Cesium.LabelCollection({scene:viewer.scene});viewer.scene.primitives.add(photoLabels)}
 collisionDirty=true;photoLabels.removeAll();photoLabels.show=labelsEnabled;
 if(!labelsEnabled||nightEnabled)return;
 const camera=viewer.camera,alt=camera.positionCartographic.height;
 if(alt>35000)return;
 const center=viewCenter();if(!center)return;
 const radius=Math.min(35000,Math.max(1300,Math.abs(alt)*4));
 const selected=mergedPOIs().map(p=>({...p,dist:Math.hypot((p.lon-center.lon)*111000*Math.cos(center.lat*Math.PI/180),(p.lat-center.lat)*111000)})).filter(p=>p.dist<radius).sort((a,b)=>Number(b.featured)-Number(a.featured)||a.dist-b.dist).slice(0,65);
 for(const p of selected){
   let pos=Cesium.Cartesian3.fromDegrees(p.lon,p.lat,45);
   try{const cart=Cesium.Cartographic.fromDegrees(p.lon,p.lat);const height=viewer.scene.sampleHeightSupported?viewer.scene.sampleHeight(cart):undefined;if(Number.isFinite(height))pos=Cesium.Cartesian3.fromDegrees(p.lon,p.lat,height+8)}catch(_){}
   photoLabels.add({show:false,id:p,position:pos,text:p.name,font:'600 14px sans-serif',fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.fromCssColorString('#142733'),outlineWidth:3,style:Cesium.LabelStyle.FILL_AND_OUTLINE,showBackground:true,backgroundColor:Cesium.Color.fromCssColorString('#102634').withAlpha(.86),backgroundPadding:new Cesium.Cartesian2(8,5),verticalOrigin:Cesium.VerticalOrigin.BOTTOM,pixelOffset:new Cesium.Cartesian2(0,-8),disableDepthTestDistance:Number.POSITIVE_INFINITY,scaleByDistance:new Cesium.NearFarScalar(250,1,18000,.65),distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,35000)});
 }
 viewer.scene.requestRender();
}
function viewCenter(){
 if(mode==='map'&&map){const c=map.getCenter();return {lon:c.lng,lat:c.lat,range:map.getZoom()>=10?15000:0}}
 if(mode==='photo'&&viewer){
  const v=viewer,canvas=v.scene.canvas,screen=new Cesium.Cartesian2(canvas.clientWidth/2,canvas.clientHeight/2);let cart=null;
  try{const ray=v.camera.getPickRay(screen);const point=ray&&v.scene.globe.pick(ray,v.scene);if(point)cart=Cesium.Cartographic.fromCartesian(point)}catch(_){}
  if(!cart){try{const point=v.camera.pickEllipsoid(screen,v.scene.globe.ellipsoid);if(point)cart=Cesium.Cartographic.fromCartesian(point)}catch(_){}}
  if(!cart)cart=v.camera.positionCartographic;
  return {lon:Cesium.Math.toDegrees(cart.longitude),lat:Cesium.Math.toDegrees(cart.latitude),range:v.camera.positionCartographic.height<85000?15000:0};
 }
 return null
}

let freewayEnabled=true,streetEnabled=false,roadsEnabled=true,roadLabels=null,roadTimer,roadAbort,roadGeneration=0,roadKey='',roadCache=new Map(),roadMarkers=[];
function roadStatus(text){$('roadStatus').textContent=text}
let roadDrawGeneration=0;
let collisionDirty=true, collisionStamp='', collisionLast=0;
const collisionCanvas=document.createElement('canvas'),collisionContext=collisionCanvas.getContext('2d'),collisionWidths=new Map();
function resolveLabelCollisions(v){
 if(mode!=='photo'||nightEnabled||photoWarming||priorityFlightActive()||sceneMoving)return;
 const now=performance.now();if(now-collisionLast<100)return;const c=v.camera,p=c.positionWC,d=c.directionWC,u=c.upWC,canvas=v.scene.canvas;
 const stamp=[p.x,p.y,p.z,d.x,d.y,d.z,u.x,u.y,u.z,canvas.clientWidth,canvas.clientHeight].join(':');
 if(!collisionDirty&&stamp===collisionStamp)return;
 collisionLast=now;collisionStamp=stamp;collisionDirty=false;
 if(collisionWidths.size>4096)collisionWidths.clear();const grid=new Map(),cell=64,screen=new Cesium.Cartesian2(),deltaScratch=new Cesium.Cartesian3(),w=canvas.clientWidth,h=canvas.clientHeight;
 function place(label){
  const distance=Cesium.Cartesian3.distance(c.positionWC,label.position),range=label.distanceDisplayCondition;
  const delta=Cesium.Cartesian3.subtract(label.position,c.positionWC,deltaScratch);
  if(Cesium.Cartesian3.dot(delta,c.directionWC)<=0||(range&&(distance<range.near||distance>range.far))){label.show=false;return;}
  const point=Cesium.SceneTransforms.worldToWindowCoordinates(v.scene,label.position,screen);
  if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.y)){label.show=false;return;}
  const key=label.font+'|'+label.text;let width=collisionWidths.get(key);
  if(width===undefined){if(collisionContext)collisionContext.font=label.font;width=collisionContext?collisionContext.measureText(label.text).width:label.text.length*9;collisionWidths.set(key,width);}
  const pad=label.backgroundPadding,halfW=width/2+(pad?.x||0)+5,halfH=12+(pad?.y||0)+4;
  const x=point.x+(label.pixelOffset?.x||0),y=point.y+(label.pixelOffset?.y||0);
  const b=[x-halfW,y-halfH-(label.verticalOrigin===Cesium.VerticalOrigin.BOTTOM?halfH:0),x+halfW,y+halfH];
  if(b[2]<0||b[0]>w||b[3]<0||b[1]>h){label.show=false;return;}
  const keys=[];for(let i=Math.floor(b[0]/cell);i<=Math.floor(b[2]/cell);i++)for(let j=Math.floor(b[1]/cell);j<=Math.floor(b[3]/cell);j++){const k=i+':'+j;keys.push(k);if((grid.get(k)||[]).some(a=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1])){label.show=false;return;}}
  label.show=true;for(const k of keys){if(!grid.has(k))grid.set(k,[]);grid.get(k).push(b);}
 }
 if(roadLabels)for(let i=0;i<roadLabels.length;i++)place(roadLabels.get(i));
 if(labelsEnabled&&photoLabels)for(let i=0;i<photoLabels.length;i++)place(photoLabels.get(i));
 if(collisionWidths.size>20000)collisionWidths.clear();
}

function clearRoads(){sceneRoadDrawing=false;collisionDirty=true;++roadDrawGeneration;if(roadLabels)roadLabels.removeAll();for(const m of roadMarkers)m.remove();roadMarkers=[]}
function scheduleRoads(){
  if(busActive())return;if(edgeActive())return;
  clearTimeout(roadTimer);
  if(mode==='map'&&map&&ready){
    const visible=roadsEnabled&&!nightEnabled?'visible':'none';
    for(const id of ['route-reference-labels','major-road-name-labels','street-name-labels']){
      if(map.getLayer(id))map.setLayoutProperty(id,'visibility',!nightEnabled&&(id==='route-reference-labels'?freewayEnabled:streetEnabled)?'visible':'none');
    }
    roadStatus(visible==='visible'?(map.getLayer('route-reference-labels')?'Road label layer enabled · OpenStreetMap':'Road label layer unavailable'):'');
    return;
  }
  roadTimer=setTimeout(loadRoads,850);
}
function roadView(){
 const p=viewCenter();if(!p)return null;
 const altitude=mode==='photo'&&viewer?Math.max(0,viewer.camera.positionCartographic.height):map?40075016/Math.pow(2,map.getZoom()):0;
 if(altitude>180000)return null;
 const radius=Math.max(1800,Math.min(15000,altitude*1.6));
 return {...p,radius};
}
function routeStyle(ref){return /^I\s*[- ]?\d/i.test(ref)?'#1854a3':/^US\s*[- ]?\d/i.test(ref)?'#f5f5ef':'#276744'}
function drawRoads(items){
  sceneRoadDrawing=false;clearRoads();if(!roadsEnabled||nightEnabled)return;
  if(mode==='map'&&map&&ready){
    for(const id of ['route-reference-labels','major-road-name-labels','street-name-labels']){
      if(map.getLayer(id))map.setLayoutProperty(id,'visibility',(id==='route-reference-labels'?freewayEnabled:streetEnabled)?'visible':'none');
    }
    roadStatus('Highway numbers and road names · OpenStreetMap');
  }else if(mode==='photo'&&viewer){
    if(!roadLabels){roadLabels=new Cesium.LabelCollection({scene:viewer.scene});viewer.scene.primitives.add(roadLabels)}
    const generation=roadDrawGeneration;let index=0;sceneRoadDrawing=true;
    function batch(){if(generation!==roadDrawGeneration)return;if(mode!=='photo'||!roadsEnabled||nightEnabled){sceneRoadDrawing=false;return;}const start=performance.now();
    while(index<items.length&&performance.now()-start<7){const p=items[index++];
      if(p.kind==='street'?!streetEnabled:!freewayEnabled)continue;
      let height=0;try{const cart=Cesium.Cartographic.fromDegrees(p.lon,p.lat);const h=viewer.scene.sampleHeightSupported?viewer.scene.sampleHeight(cart):viewer.scene.globe.getHeight(cart);if(Number.isFinite(h))height=h;}catch(_){}
      const color=p.kind==='street'?'#26323b':routeStyle(p.ref);
      roadLabels.add({show:false,position:Cesium.Cartesian3.fromDegrees(p.lon,p.lat,height+18),text:p.ref,font:p.kind==='street'?'bold 14px sans-serif':'bold 15px sans-serif',fillColor:color==='#f5f5ef'?Cesium.Color.BLACK:Cesium.Color.WHITE,showBackground:true,backgroundColor:Cesium.Color.fromCssColorString(color),backgroundPadding:new Cesium.Cartesian2(7,4),disableDepthTestDistance:Number.POSITIVE_INFINITY,scaleByDistance:new Cesium.NearFarScalar(200,1,40000,.85),distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,p.kind==='street'?25000:180000)});
    }
    collisionDirty=true;viewer.scene.requestRender();if(index<items.length)requestAnimationFrame(batch);else sceneRoadDrawing=false;
    }
    requestAnimationFrame(batch);
  }
}
function parseRoads(elements,center){
 const routes=[],names=[],used=new Set();
 for(const e of elements){
 const tags=e.tags||{},geom=e.geometry||[];
 if(!geom.length)continue;
 for(const [kind,value] of [['route',tags.ref],[/^(motorway|motorway_link|trunk|trunk_link)$/.test(tags.highway)?'freeway':'street',tags.name]]){
 if(!value)continue;
 const spacing=kind!=='street'?Math.max(250,center.radius/10):Math.max(110,center.radius/16);
 for(const label of String(value).split(';').map(v=>v.trim()).filter(Boolean)){
 for(let n=0;n<geom.length;n++){
 const g=geom[n],next=geom[n+1]||g;
 const lon=(g.lon+next.lon)/2,lat=(g.lat+next.lat)/2;
 if(!Number.isFinite(lon)||!Number.isFinite(lat))continue;
 const x=(lon-center.lon)*111000*Math.cos(center.lat*Math.PI/180),y=(lat-center.lat)*111000,dist=Math.hypot(x,y);
 if(dist>center.radius)continue;
 const k=kind+':'+label+':'+Math.round(x/spacing)+':'+Math.round(y/spacing);
 if(used.has(k))continue;used.add(k);
 (kind!=='street'?routes:names).push({ref:label,kind,lon,lat,dist,priority:tags.highway==='motorway'?0:1});
 }
 }
 }
 }
 // Bound label creation, height sampling and collision work in dense areas.
 return [
  ...routes.sort((a,b)=>a.priority-b.priority||a.dist-b.dist).slice(0,192),
  ...names.sort((a,b)=>a.dist-b.dist).slice(0,128)
 ];
}
// Decode the same OpenFreeMap vector source used by the aerial basemap.
async function vectorRoads(p,signal){
 const [{VectorTile},{default:Pbf}]=await Promise.all([import('https://esm.sh/@mapbox/vector-tile@2.0.4'),import('https://esm.sh/pbf@4.0.1')]);
 const style=await fetch('https://tiles.openfreemap.org/styles/liberty',{signal}).then(r=>{if(!r.ok)throw Error('Style unavailable');return r.json()});
 const source=style.sources.openmaptiles||Object.values(style.sources).find(v=>v.type==='vector');
 const meta=source.tiles?source:await fetch(source.url,{signal}).then(r=>{if(!r.ok)throw Error('Tile metadata unavailable');return r.json()});
 const z=Math.min(meta.maxzoom||14,14,Math.max(9,Math.round(Math.log2(40075016*Math.cos(p.lat*Math.PI/180)/(p.radius*1.2)))));
 const n=2**z,tx=lon=>(lon+180)/360*n,ty=lat=>(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n;
 const dx=p.radius/(111000*Math.max(.15,Math.cos(p.lat*Math.PI/180))),dy=p.radius/111000;
 const jobs=[];for(let x=Math.floor(tx(p.lon-dx));x<=Math.floor(tx(p.lon+dx));x++)for(let y=Math.max(0,Math.floor(ty(p.lat+dy)));y<=Math.min(n-1,Math.floor(ty(p.lat-dy)));y++)jobs.push([x,y]);
 jobs.sort((a,b)=>Math.hypot(a[0]+.5-tx(p.lon),a[1]+.5-ty(p.lat))-Math.hypot(b[0]+.5-tx(p.lon),b[1]+.5-ty(p.lat)));
 const rows=[];for(let offset=0;offset<jobs.length;offset+=6){if(signal.aborted)throw Error('Cancelled');rows.push(...await Promise.allSettled(jobs.slice(offset,offset+6).map(async ([x,y])=>{
 const xx=(x+n)%n,url=meta.tiles[0].replace('{z}',z).replace('{x}',xx).replace('{y}',y);
 const r=await fetch(url,{signal});if(!r.ok)throw Error('Vector tile '+r.status);
 const tile=new VectorTile(new Pbf(new Uint8Array(await r.arrayBuffer()))),layer=tile.layers.transportation_name;if(!layer)return [];
 const result=[];for(let i=0;i<layer.length;i++){const f=layer.feature(i),props=f.properties;if((!streetEnabled||!props.name)&&(!freewayEnabled||!props.ref))continue;const g=f.toGeoJSON(xx,y,z).geometry;for(const line of g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[])result.push({tags:{name:props.name,ref:props.ref,highway:props.class},geometry:line.map(([lon,lat])=>({lon,lat}))});}return result;
 })));}
 if(!rows.some(r=>r.status==='fulfilled'))throw Error('Vector roads unavailable');
 return parseRoads(rows.flatMap(r=>r.status==='fulfilled'?r.value:[]),p);
}
async function loadRoads(){
 if(priorityFlightActive())return;
 if(!roadsEnabled||nightEnabled){clearRoads();return}
 const p=roadView();if(!p){clearRoads();roadStatus('Zoom closer to see route numbers.');return}
 const key=mode+':'+Number(freewayEnabled)+Number(streetEnabled)+':'+Math.round(p.lon*100)+':'+Math.round(p.lat*100)+':'+Math.round(p.radius/2000);
 if(key===roadKey&&roadCache.has(key)){drawRoads(roadCache.get(key));return}
 roadKey=key;const id=++roadGeneration;roadAbort?.abort();
 if(roadCache.has(key)){drawRoads(roadCache.get(key));roadStatus('Highway numbers · OpenStreetMap');return}
 roadAbort=new AbortController();const ctrl=roadAbort;
 try{const items=await vectorRoads(p,ctrl.signal);if(id!==roadGeneration||ctrl.signal.aborted||mode!=='photo')return;if(items.length){drawRoads(items);roadCache.set(key,items);if(roadCache.size>24)roadCache.delete(roadCache.keys().next().value);roadStatus(items.filter(x=>x.kind==='route').length+' route labels · '+items.filter(x=>x.kind==='street').length+' street labels · OpenFreeMap');if((!freewayEnabled||items.some(x=>x.kind==='route'))&&(!streetEnabled||items.some(x=>x.kind==='street')))return;}}catch(e){console.warn('Vector road fallback',e)}
 if(ctrl.signal.aborted)return;
 const area=r=>'(around:'+Math.round(r)+','+p.lat.toFixed(5)+','+p.lon.toFixed(5)+')';
 const queries=[
 '[out:json][timeout:12];way'+area(p.radius)+'["highway"~"^(motorway|trunk|primary|secondary|tertiary)$"]["ref"];out geom;',
 '[out:json][timeout:12];way'+area(Math.min(p.radius,3000))+'["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"]["name"];out geom;'
 ];
 if(!streetEnabled)queries.splice(1,1);if(!freewayEnabled)queries.shift();
 roadStatus(streetEnabled?'Loading road labels…':'Loading route numbers…');
 async function requestRoads(query){
 for(const endpoint of ['https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter']){
 if(ctrl.signal.aborted)throw Error('Cancelled');
 const attempt=new AbortController(),cancel=()=>attempt.abort();ctrl.signal.addEventListener('abort',cancel,{once:true});const timer=setTimeout(cancel,16000);
 try{const response=await fetch(endpoint,{method:'POST',body:new URLSearchParams({data:query}),signal:attempt.signal});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();if(!Array.isArray(data.elements)||data.remark)throw Error('Incomplete response');return data.elements;}catch(e){if(ctrl.signal.aborted)throw e;}finally{clearTimeout(timer);ctrl.signal.removeEventListener('abort',cancel);}
 }
 throw Error('Road service unavailable');
 }
 const elements=new Map();let success=0;
 await Promise.all(queries.map(async query=>{try{const rows=await requestRoads(query);if(id!==roadGeneration||ctrl.signal.aborted||mode!=='photo'||!roadsEnabled||nightEnabled)return;success++;for(const e of rows)elements.set(e.id,e);const items=parseRoads([...elements.values()],p);drawRoads(items);roadStatus(items.filter(x=>x.kind==='route').length+' route labels · '+items.filter(x=>x.kind==='street').length+' street labels');}catch(e){console.warn('Road query failed',e);}}));
 if(id!==roadGeneration||ctrl.signal.aborted)return;
 if(success===queries.length){roadCache.set(key,parseRoads([...elements.values()],p));if(roadCache.size>24)roadCache.delete(roadCache.keys().next().value);}
 else {roadKey='';roadStatus(success?'Partial road data · move map to retry':'Road data unavailable · move map to retry');}

}

function goPOI(p){if(busActive())return;if(edgeActive())return;if(p.key&&places[p.key]){jump(p.key);return}if(mode==='photo'&&viewer){viewer.camera.cancelFlight();viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(p.lon,p.lat),100),{offset:new Cesium.HeadingPitchRange(-.4,-.8,650),duration:1.2})}else if(map)map.flyTo({center:[p.lon,p.lat],zoom:17,pitch:tilted?62:0})}
let photoWarming=false;

// Local simulated traffic, independent of road labels.
// Authored vehicle assets: CC BY 4.0; see vehicle credits.
const trafficAssetRoot='https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/';
const trafficCarModel=trafficAssetRoot+'CarConcept/glTF-Binary/CarConcept.glb';
const trafficTruckModel=trafficAssetRoot+'CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb';
let trafficViewer=null,trafficSource=null,trafficAbort=null,trafficKey='',trafficEpoch=0,trafficCars=[],trafficLast=0,trafficCheck=0;
let trafficCenter=null,trafficPending=false,trafficGraph=new Map(),trafficElevationAt=0;
function clearTraffic(){trafficCenter=null;trafficPending=false;trafficGraph.clear();trafficEpoch++;trafficAbort?.abort();trafficAbort=null;trafficKey='';trafficCars=[];if(trafficSource)trafficSource.entities.removeAll();}
function trafficArea(v){if(mode!=='photo'||photoWarming||photoBusy||nightEnabled||document.hidden||v.camera.positionCartographic.height>1800)return null;const c=v.camera.positionCartographic;return {lon:Cesium.Math.toDegrees(c.longitude),lat:Cesium.Math.toDegrees(c.latitude)};}
async function loadTraffic(v,p,key){
 trafficPending=true;const epoch=++trafficEpoch;trafficAbort?.abort();const ctrl=new AbortController();trafficAbort=ctrl;trafficKey=key;
 const timer=setTimeout(()=>ctrl.abort(),25000);
 try{
 const [{VectorTile},{default:Pbf}]=await Promise.all([import('https://esm.sh/@mapbox/vector-tile@2.0.4'),import('https://esm.sh/pbf@4.0.1')]);
 const style=await fetch('https://tiles.openfreemap.org/styles/liberty',{signal:ctrl.signal}).then(r=>r.json());
 const source=style.sources.openmaptiles||Object.values(style.sources).find(x=>x.type==='vector');
 const meta=source.tiles?source:await fetch(source.url,{signal:ctrl.signal}).then(r=>r.json());
 const z=14,n=2**z,x=Math.floor((p.lon+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(p.lat*Math.PI/180))/Math.PI)/2*n);
 const jobs=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)jobs.push([(x+dx+n)%n,y+dy]);
 const results=[];for(let offset=0;offset<jobs.length;offset+=2){if(ctrl.signal.aborted)return;results.push(...await Promise.allSettled(jobs.slice(offset,offset+2).map(async ([tx,ty])=>{
 const r=await fetch(meta.tiles[0].replace('{z}',z).replace('{x}',tx).replace('{y}',ty),{signal:ctrl.signal});if(!r.ok)throw Error('Traffic roads unavailable');
 const layer=new VectorTile(new Pbf(new Uint8Array(await r.arrayBuffer()))).layers.transportation;if(!layer)return [];
 const lines=[];for(let i=0;i<layer.length;i++){const f=layer.feature(i),pr=f.properties;if(!/^(motorway|trunk|primary|secondary|tertiary|minor)$/.test(pr.class)||pr.brunnel==='tunnel')continue;const g=f.toGeoJSON(tx,ty,z).geometry;for(const line of g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[]){if(line.length>1)lines.push({line,pr});}}return lines;
 })));}
 if(epoch!==trafficEpoch||ctrl.signal.aborted||!trafficArea(v))return;
 const roads=results.flatMap(r=>r.status==='fulfilled'?r.value:[]);if(!roads.length){trafficKey='';return;}
 const cos=Math.cos(p.lat*Math.PI/180),dist=(a,b)=>Math.hypot((a[0]-b[0])*111320*cos,(a[1]-b[1])*111320);
 const candidates=[];for(const {line,pr} of roads){let length=0;const cumulative=[0];for(let i=1;i<line.length;i++){length+=dist(line[i-1],line[i]);cumulative.push(length);}if(length<15)continue;const near=Math.min(...line.map(a=>dist(a,[p.lon,p.lat])));if(near<650)candidates.push({line,pr,length,cumulative,near});}
 candidates.sort((a,b)=>a.near-b.near);trafficCenter=p;trafficGraph=new Map();const nodeKey=a=>Math.round(a[0]*100000)+':'+Math.round(a[1]*100000);for(const road of candidates){for(const reverse of [false,true]){if(reverse&&Number(road.pr.oneway)===1||!reverse&&Number(road.pr.oneway)===-1)continue;const line=reverse?[...road.line].reverse():road.line,cumulative=reverse?road.cumulative.map((_,i)=>road.length-road.cumulative[road.cumulative.length-1-i]):road.cumulative;const edge={...road,line,cumulative};const k=nodeKey(line[0]);if(!trafficGraph.has(k))trafficGraph.set(k,[]);trafficGraph.get(k).push(edge);}}for(const car of [...trafficCars]){if(car.lon!==undefined&&dist([car.lon,car.lat],[p.lon,p.lat])>850){trafficSource.entities.remove(car.entity);trafficCars.splice(trafficCars.indexOf(car),1);}}
 const limit=sceneFPS<18?2:matchMedia('(pointer:coarse)').matches?6:12;
 for(const road of candidates){if(epoch!==trafficEpoch||ctrl.signal.aborted)break;if(trafficCars.length>=limit)break;if(trafficCars.some(c=>c.road.line===road.line||dist(c.road.line[0],road.line[0])<12))continue;if(Number(road.pr.oneway)===-1)continue;
 const truck=trafficCars.length%5===4,car={road,d:road.length*(.15+Math.random()*.7),speed:/motorway|trunk/.test(road.pr.class)?23:9+Math.random()*5,truck,position:new Cesium.Cartesian3(),orientation:new Cesium.Quaternion(),height:null};
 const color=Cesium.Color.fromCssColorString(['#e4e7eb','#34495e','#b52332','#d6a62d','#272b30'][trafficCars.length%5]);
 const position=new Cesium.CallbackProperty(()=>car.position,false),orientation=new Cesium.CallbackProperty(()=>car.orientation,false);
 car.entity=trafficSource.entities.add({show:false,position,orientation,model:{uri:truck?trafficTruckModel:trafficCarModel,scale:1,minimumPixelSize:0,maximumScale:1,runAnimations:false,shadows:Cesium.ShadowMode.DISABLED}});
 trafficCars.push(car);await new Promise(resolve=>setTimeout(resolve,300));
 }
 }catch(e){console.warn('Traffic loading failed',e);if(epoch===trafficEpoch)trafficKey='';}finally{clearTimeout(timer);if(epoch===trafficEpoch)trafficPending=false;}
}

function trafficDiagnostics(message){const el=document.getElementById('trafficDiagnostics');if(el)el.textContent=message;}
function wireTraffic(v){
 if(trafficViewer===v)return;trafficViewer=v;trafficSource=new Cesium.CustomDataSource('Simulated traffic');v.dataSources.add(trafficSource);
 v.scene.preUpdate.addEventListener(()=>{
 const now=performance.now();const dt=trafficLast?Math.max(0,Math.min(.1,(now-trafficLast)/1000)):0;trafficLast=now;sceneFrames++;if(now-sceneFrameStart>=2000){sceneFPS=sceneFrames*1000/Math.max(1,now-sceneFrameStart);sceneFrames=0;sceneFrameStart=now;}if(mode!=='photo'||photoWarming||photoBusy||nightEnabled||document.hidden){if(trafficKey||trafficCars.length)clearTraffic();return;}if(sceneMoving)return;if(!sceneStableSince)sceneStableSince=now;const stageElapsed=now-sceneStableSince;const canStartTraffic=(sceneStageReady&&stageElapsed>=1800)||stageElapsed>=10000;
 const p=trafficArea(v);trafficDiagnostics(!p?'Traffic: zoom closer':!canStartTraffic?'Traffic: waiting for map':trafficPending?'Traffic: loading roads/models':`Traffic: ${trafficCars.filter(c=>c.heightValid).length}/${trafficCars.length} positioned`);if(!p){if(trafficKey||trafficCars.length)clearTraffic();return;}
 if(!sceneMoving&&canStartTraffic&&now-trafficCheck>2500){trafficCheck=now;const key=Math.round(p.lon*250)+':'+Math.round(p.lat*250);if(!trafficPending&&(!trafficCars.length||!trafficCenter||Math.hypot((p.lon-trafficCenter.lon)*111320*Math.cos(p.lat*Math.PI/180),(p.lat-trafficCenter.lat)*111320)>450))loadTraffic(v,p,key);}
 for(const car of trafficCars){let r=car.road;if(car.heightValid){const remaining=r.length-car.d;const target=remaining<18?Math.max(3,car.speed*remaining/18):car.speed;car.currentSpeed=(car.currentSpeed??target)+(target-(car.currentSpeed??target))*(1-Math.exp(-dt*3));car.d+=car.currentSpeed*dt;}if(car.d>=r.length){const end=r.line[r.line.length-1],key=Math.round(end[0]*100000)+':'+Math.round(end[1]*100000),options=(trafficGraph.get(key)||[]).filter(e=>e.line.length>1&&Math.hypot(e.line[1][0]-r.line[r.line.length-2][0],e.line[1][1]-r.line[r.line.length-2][1])>0.000015);if(options.length){const overflow=car.d-r.length;r=car.road=options[Math.floor(Math.random()*options.length)];car.d=Math.min(overflow,r.length);}else{car.d=r.length;car.finishedAt??=now;if(now-car.finishedAt>1500){trafficSource.entities.remove(car.entity);car.retired=true;continue;}}}let i=1;while(i<r.cumulative.length-1&&r.cumulative[i]<car.d)i++;const a=r.line[i-1],b=r.line[i],t=(car.d-r.cumulative[i-1])/Math.max(.01,r.cumulative[i]-r.cumulative[i-1]);const lon=a[0]+(b[0]-a[0])*t,lat=a[1]+(b[1]-a[1])*t;
 car.lon=lon;car.lat=lat;if(now-(car.sampleTime||0)>750&&(!trafficElevationAt||now-trafficElevationAt>65)){trafficElevationAt=now;car.sampleTime=now;try{const h=v.scene.sampleHeight(Cesium.Cartographic.fromDegrees(lon,lat),trafficSource.entities.values);if(Number.isFinite(h)){if(car.height===null)car.height=h;if(Math.abs(h-car.height)<5)car.targetHeight=h;car.heightValid=true;}}catch(_){}}
 if(car.height===null||!car.heightValid){if(!car.heightPending){car.heightPending=true;v.scene.sampleHeightMostDetailed([Cesium.Cartographic.fromDegrees(lon,lat)],trafficSource.entities.values).then(points=>{const h=points[0]?.height;if(Number.isFinite(h)){car.height=h;car.targetHeight=h;car.heightValid=true;}}).catch(e=>console.warn('Road elevation unavailable',e)).finally(()=>{car.heightPending=false;});}car.entity.show=false;continue;}
 if(Number.isFinite(car.targetHeight))car.height+=(car.targetHeight-car.height)*Math.min(1,dt*5);Cesium.Cartesian3.fromDegrees(lon,lat,car.height+.04,undefined,car.position);
 const heading=Math.atan2((b[0]-a[0])*Math.cos(lat*Math.PI/180),b[1]-a[1]);
 if(car.heading===undefined)car.heading=heading;car.heading+=Math.atan2(Math.sin(heading-car.heading),Math.cos(heading-car.heading))*Math.min(1,dt*5);Cesium.Transforms.headingPitchRollQuaternion(car.position,new Cesium.HeadingPitchRoll(car.heading-Math.PI/2,0,0),undefined,undefined,car.orientation);car.entity.show=true;
 }
 if(trafficCars.some(c=>c.retired)){trafficCars=trafficCars.filter(c=>!c.retired);trafficCenter=null;}
 });
}

let tourDetailBoost=1;
let priorityFlightUntil=0,priorityFlightTimer=null,foamClear=null;
function priorityFlightActive(){return performance.now()<priorityFlightUntil;}
function beginPriorityFlight(settleMs=9000){
 priorityFlightUntil=performance.now()+settleMs;
 clearTimeout(priorityFlightTimer);clearTimeout(roadTimer);clearTimeout(poiTimer);
 roadAbort?.abort();poiAbort?.abort();livingCityAbort?.abort();
 if(photoLabels)photoLabels.show=false;
 if(roadLabels)roadLabels.show=false;
 if(livingPoints)livingPoints.show=false;
 if(livingBillboards)livingBillboards.show=false;
 if(freshBuildingsTileset)freshBuildingsTileset.show=false;
 foamClear?.();
}
function endPriorityFlight(){
 priorityFlightUntil=0;clearTimeout(priorityFlightTimer);
 if(photoLabels)photoLabels.show=labelsEnabled;
 if(roadLabels)roadLabels.show=true;
 if(livingPoints)livingPoints.show=true;
 if(livingBillboards)livingBillboards.show=true;
 syncFreshBuildings();schedulePOIs();scheduleLivingCity();
}
function schedulePriorityFlightEnd(ms=5000){
 clearTimeout(priorityFlightTimer);
 priorityFlightTimer=setTimeout(()=>{if(!skylineTourRunning){tourDetailBoost=1;applyTileDetail();}endPriorityFlight();},ms);
}
let sceneStageEpoch=0,sceneStageReady=false,sceneRoadDrawing=false,sceneMoving=false,sceneStableSince=0,sceneFrameStart=0,sceneFrames=0,sceneFPS=0;
function schedulePOIs(){
 if(busActive())return;if(edgeActive())return;
 if(photoWarming||photoBusy||priorityFlightActive())return;
 if(mode!=='photo'){scheduleRoads();clearTimeout(poiTimer);poiTimer=setTimeout(()=>{updateLabels();loadPOIs()},700);return;}
 const epoch=++sceneStageEpoch;sceneStageReady=false;sceneStableSince=performance.now();clearTimeout(roadTimer);clearTimeout(poiTimer);roadAbort?.abort();poiAbort?.abort();trafficAbort?.abort();
 roadTimer=setTimeout(async()=>{try{await loadRoads();}catch(e){console.warn('Road stage',e);}
 if(epoch!==sceneStageEpoch||mode!=='photo')return;
 const wait=()=>{if(epoch!==sceneStageEpoch||mode!=='photo')return;if(sceneRoadDrawing){poiTimer=setTimeout(wait,200);return;}poiTimer=setTimeout(async()=>{if(epoch!==sceneStageEpoch)return;try{updateLabels();await loadPOIs();}catch(e){console.warn('Landmark stage',e);}if(epoch===sceneStageEpoch){sceneStageReady=true;sceneStableSince=performance.now();}},350);};wait();
 },850);
}
async function loadPOIs(){
 if(!labelsEnabled||nightEnabled)return;const center=viewCenter();if(!center||!center.range)return;
 const {lon,lat,range}=center;if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lat)>85)return;
 const key=mode+':'+Math.round(lon*100)+':'+Math.round(lat*100);if(key===lastPOIKey)return;
 lastPOIKey=key;const generation=++poiGeneration;poiAbort?.abort();poiAbort=new AbortController();const controller=poiAbort,t=setTimeout(()=>controller.abort(),10000);
 const around='(around:'+range+','+lat.toFixed(5)+','+lon.toFixed(5)+')';
 const query='[out:json][timeout:8];(nwr'+around+'["name"]["tourism"~"^(attraction|museum|gallery|viewpoint|zoo|aquarium)$"];nwr'+around+'["name"]["historic"];nwr'+around+'["name"]["amenity"~"^(university|library|theatre|townhall|place_of_worship|hospital)$"];nwr'+around+'["name"]["leisure"~"^(stadium|park)$"];nwr'+around+'["name"]["building"~"^(civic|public|cathedral|church|university|train_station)$"];);out center 100;';
 try{const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),signal:controller.signal});if(!r.ok)throw Error('POI service unavailable');const data=await r.json();if(generation!==poiGeneration||!labelsEnabled)return;nearbyPOIs=(data.elements||[]).map(e=>({name:e.tags?.name,lon:e.lon??e.center?.lon,lat:e.lat??e.center?.lat,featured:false})).filter(p=>p.name&&Number.isFinite(p.lon)&&Number.isFinite(p.lat));updateLabels()}catch(_){if(generation===poiGeneration)lastPOIKey=''}finally{clearTimeout(t)}
}
let nightLayer=null,nightProvider=null,nightEpoch=0,dayCamera=null,nightBusy=false,viewLighting='day';

let starBox=null,skyState=null,parkShader=null;
function setParkSky(on){
 if(!viewer)return;const scene=viewer.scene;
 if(on){
 if(!skyState)skyState={box:scene.skyBox,atmosphere:scene.skyAtmosphere?.show,sun:scene.sun?.show,moon:scene.moon?.show};
 // Cesium's bundled Tycho star-map cube is astronomically sourced and correctly oriented.
 if(!starBox)starBox=new Cesium.SkyBox({sources:Object.fromEntries([['positiveX','px'],['negativeX','mx'],['positiveY','py'],['negativeY','my'],['positiveZ','pz'],['negativeZ','mz']].map(([face,suffix])=>[face,Cesium.buildModuleUrl('Assets/Textures/SkyBox/tycho2t3_80_'+suffix+'.jpg')]))});
 scene.skyBox=starBox;starBox.show=true;if(scene.skyAtmosphere)scene.skyAtmosphere.show=false;if(scene.sun)scene.sun.show=false;if(scene.moon)scene.moon.show=false;
 }else if(skyState){scene.skyBox=skyState.box;if(viewer.camera.frustum instanceof Cesium.PerspectiveFrustum)viewer.camera.frustum.fov=Cesium.Math.toRadians(60);if(scene.skyAtmosphere)scene.skyAtmosphere.show=skyState.atmosphere;if(scene.sun)scene.sun.show=skyState.sun;if(scene.moon)scene.moon.show=skyState.moon;skyState=null;}
 scene.requestRender();
}
function parkNightShader(){if(!parkShader)parkShader=new Cesium.CustomShader({lightingModel:Cesium.LightingModel.UNLIT,fragmentShaderText:`void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){material.diffuse=clamp(material.diffuse*vec3(.40,.46,.60)+vec3(.015,.022,.035),0.0,1.0);}`});return parkShader;}
let starFlightEpoch=0;
function startStargazing(key='starhiddenvalley'){
 if(busActive())stopBusTour();
 if(!starKeys.has(key))return;
 if(mode!=='photo'||!viewer){status('Open photorealistic mode to view the night sky.');return;}
 const v=viewer,p=places[key],camera=v.camera,epoch=++starFlightEpoch;
 active=key;viewLighting='stargaze';
 const [lon,lat]=p.slice(1,3);
 const elevations={starhiddenvalley:1280,starskullrock:1330,stararchrock:1160,starcholla:920,starkeysview:1580,starjumborocks:1340,starbarkerdam:1290};
 const valid=()=>epoch===starFlightEpoch&&active===key&&viewer===v&&mode==='photo'&&viewLighting==='stargaze';
 const fly=height=>camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(lon,lat,height+180),orientation:{heading:Cesium.Math.toRadians(35),pitch:Cesium.Math.toRadians(-5),roll:0},duration:1.5});
 camera.cancelFlight();
 try{applyNight();}catch(e){console.warn('Stargazing lighting failed',e);}
 if(camera.frustum instanceof Cesium.PerspectiveFrustum)camera.frustum.fov=Cesium.Math.toRadians(75);
 fly(elevations[key]);
 showPanel(false);
 // Refine only after the initial flight, never block navigation on remote tiles.
 const refine=async()=>{if(!valid())return;let timer;try{const result=await Promise.race([v.scene.sampleHeightMostDetailed([Cesium.Cartographic.fromDegrees(lon,lat)]),new Promise(resolve=>{timer=setTimeout(resolve,2500)})]);const height=result?.[0]?.height;if(valid()&&Number.isFinite(height)&&Math.abs(height-elevations[key])>30&&!camera.isFlying)fly(height);}catch(_){}finally{clearTimeout(timer);}};
 setTimeout(refine,2200);
}
function syncLighting(){document.querySelectorAll('[data-lighting]').forEach(b=>{const on=b.dataset.lighting===viewLighting;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))})}
async function applyNight(){clearRoads();++roadGeneration;roadAbort?.abort();roadKey='';
 ++nightEpoch;nightEnabled=false;if(!['day','stargaze'].includes(viewLighting))viewLighting='day'; // Day only; stargaze only via Stargazing destinationsyncLighting();
 if(!viewer||mode!=='photo'){if(viewLighting!=='day'){viewLighting='day';nightEnabled=false;syncLighting();status('Open photorealistic mode first.')}return;}
 const v=viewer,g=v.scene.globe;
 setParkSky(viewLighting==='stargaze');
 {
   nightBusy=false;if(nightLayer)nightLayer.show=false;g.show=false;if(tiles)tiles.show=true;
   if(dayCamera){v.camera.cancelFlight();v.camera.setView(dayCamera);dayCamera=null;}
   try{if(tiles)tiles.customShader=viewLighting==='stargaze'?parkNightShader():undefined;}
   catch(e){viewLighting='day';syncLighting();if(tiles)tiles.customShader=undefined;status('Simulated 3D lighting unavailable on this device.');return;}
   v.scene.backgroundColor=Cesium.Color.fromCssColorString('#6f9fc4');
   v.scene.fog.enabled=false;
   if(v.scene.skyAtmosphere)v.scene.skyAtmosphere.show=false;
   if(v.scene.globe)v.scene.globe.showGroundAtmosphere=false;
   if(v.scene.moon)v.scene.moon.show=true;
   chip('PHOTO 3D ACTIVE');
   status(viewLighting==='stargaze'?'Stargazing destination: astronomical sky with simulated moonlit terrain.':'Daytime photorealistic 3D tiles.');
   $('dataNotice').textContent=viewLighting==='stargaze'?'Astronomical sky background with simulated terrain lighting. Not a live or date-calibrated sky observation.':'';
   v.scene.requestRender();schedulePOIs();return;
 }
}
function wirePhotoLabels(v){v.scene.preRender.addEventListener(()=>resolveLabelCollisions(v));v.camera.moveStart.addEventListener(()=>{sceneMoving=true;applyTileDetail();applyFreshBudget();sceneStageReady=false;sceneStageEpoch++;clearTimeout(roadTimer);clearTimeout(poiTimer);roadAbort?.abort();poiAbort?.abort();trafficAbort?.abort();});v.camera.moveEnd.addEventListener(()=>{sceneMoving=false;applyTileDetail();applyFreshBudget();schedulePOIs();});const handler=new Cesium.ScreenSpaceEventHandler(v.scene.canvas);handler.setInputAction(m=>{if(busActive())return;if(edgeActive())return;const picked=v.scene.pick(m.position);if(picked?.id?.name&&Number.isFinite(picked.id.lon))goPOI(picked.id)},Cesium.ScreenSpaceEventType.LEFT_CLICK)}


// Graphics policy: estimate initial capacity, then measure sustained visible frame rate.
// Manual choices never change automatically. Memory budgets are tile cache targets, not VRAM measurements.
const graphics={performance:{name:'Performance',sse:16,scale:.8,cache:128,overflow:128,msaa:1,fps:60},balanced:{name:'Balanced',sse:10,scale:1,cache:256,overflow:256,msaa:2,fps:60},hd:{name:'HD',sse:4,scale:1.25,cache:512,overflow:256,msaa:4,fps:60},ultra:{name:'Ultra HD',sse:2,scale:1.5,cache:768,overflow:512,msaa:4,fps:60}};
const qualityLevels=['performance','balanced','hd','ultra'];
let qualityChoice='auto',effectiveQuality='balanced',qualityEpoch=0;
try{const saved=localStorage.getItem('california-quality');if(saved==='auto'||graphics[saved])qualityChoice=saved}catch(_){}
function deviceCapability(cores,memory,saveData,apple){return !saveData&&(cores>=6||apple)&&(memory===undefined||memory>4)}
function isCapableDevice(){return deviceCapability(navigator.hardwareConcurrency||0,navigator.deviceMemory,!!navigator.connection?.saveData,/iPhone|iPad/.test(navigator.userAgent||''))}
function initialQuality(){const lowMemory=navigator.deviceMemory!==undefined&&navigator.deviceMemory<=4;const lowCPU=navigator.hardwareConcurrency!==undefined&&navigator.hardwareConcurrency<=4;return isCapableDevice()?'hd':lowMemory||lowCPU||navigator.connection?.saveData?'performance':'balanced'}
effectiveQuality=qualityChoice==='auto'?initialQuality():qualityChoice;
function currentGraphics(){return graphics[effectiveQuality]}
// Shared tile budget: photorealistic tiles get priority share; fresh OSM
// buildings lighten first under FPS pressure (tileBudgetPressure 0..2).
let tileBudgetPressure=0;
function tileBudget(){const mem=navigator.deviceMemory,capable=isCapableDevice();const total=navigator.connection?.saveData?256:mem!==undefined&&mem<=4?320:capable?896:mem===undefined?640:mem<=8?640:896;const fresh=Math.round(total*.12/(1+tileBudgetPressure));return {total,photo:total-fresh,fresh};}
function applyFreshBudget(){if(!freshBuildingsTileset)return;if(busActive()||edgeActive()){freshBuildingsTileset.show=false;return;}const b=tileBudget();freshBuildingsTileset.maximumScreenSpaceError=(isCapableDevice()?24:36)+tileBudgetPressure*16+(sceneMoving?24:0);freshBuildingsTileset.cacheBytes=b.fresh*1048576;freshBuildingsTileset.maximumCacheOverflowBytes=Math.floor(b.fresh/2)*1048576;if(tileBudgetPressure>=2)freshBuildingsTileset.show=false;else if(freshBuildingsEnabled&&!priorityFlightActive()&&viewer)freshBuildingsTileset.show=freshBuildingsVisible(viewer.camera.positionCartographic.height);}
// One controller owns geometry, resolution, tile pressure and diagnostics.
function streamingPolicy(g,moving,pending,processing,connection,detailBoost=1,capable=false){
 const constrained=!!connection?.saveData||['slow-2g','2g','3g'].includes(connection?.effectiveType);
 if(detailBoost>1.08){const boost=Math.min(detailBoost,1.8);return {sse:Math.min(8/boost,Math.max(1,g.sse/boost)),delay:0,cull:true,cullMultiplier:20,preload:!constrained};}
 if(!moving)return {sse:g.sse,delay:0,cull:false,cullMultiplier:60,preload:!constrained};
 const pressure=pending+processing;
 // While dragging, favour a complete coarse scene over chasing stationary
 // detail for tiles that may already be leaving the viewport. The selected
 // quality is restored as soon as movement ends.
 const pressureFactor=constrained||pressure>24?1.5:1;
 return {
  // Drag smoothness first: coarse-but-complete scene while moving, full
  // stationary detail restored on release. Flight-destination preload must
  // not compete with the tiles under the user's finger.
  sse:Math.min(40,Math.max(capable?12:16,g.sse*(capable?2.5:2))*pressureFactor),
  delay:constrained?.35:capable?.12:.25,
  cull:true,
  cullMultiplier:20,
  preload:false
 };
}
const frameRates=[30,60,90,120,144,165,180,240,360,480];
let frameChoice='auto',refreshCap=60,frameTarget=60;
try{const saved=localStorage.getItem('atlas-fps');if(saved==='auto'||frameRates.includes(Number(saved)))frameChoice=saved;}catch(_){}
function selectFrameTarget(){frameTarget=frameChoice==='auto'?refreshCap:Number(frameChoice);if(viewer)viewer.targetFrameRate=photoWarming?Math.min(frameTarget,60):frameTarget;}
let refreshProbe=0,measuredHz=0;
function refreshTier(hz){return frameRates.reduce((best,n)=>hz>=n*.94?n:best,30);}
function probeRefresh(){const token=++refreshProbe;let windows=[],samples=[],last=0,started=performance.now();
 function finish(){if(!windows.length)return;windows.sort((a,b)=>b-a);measuredHz=windows[0];refreshCap=refreshTier(measuredHz);if(frameChoice==='auto'){frameTarget=refreshCap;if(viewer)viewer.targetFrameRate=photoWarming?Math.min(frameTarget,60):frameTarget;}}
 function tick(now){if(token!==refreshProbe)return;if(performance.now()-started>12000){finish();return;}
  if(document.hidden||photoWarming){last=0;requestAnimationFrame(tick);return;}
  if(last){const d=now-last;if(d>2&&d<50)samples.push(d);}
  last=now;
  if(samples.length>=40){samples.sort((a,b)=>a-b);windows.push(1000/samples[Math.floor(samples.length*.1)]);samples=[];last=0;if(windows.length>=3){finish();return;}}
  requestAnimationFrame(tick);}
 requestAnimationFrame(tick);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)probeRefresh();});
let hardware={cores:navigator.hardwareConcurrency||null,memory:navigator.deviceMemory||null,maxTexture:null,maxRenderbuffer:null,gpuTimer:false};
function inspectGraphics(v){try{const canvas=v.scene.canvas,gl=canvas.getContext('webgl2')||canvas.getContext('webgl');if(!gl)return;hardware.maxTexture=gl.getParameter(gl.MAX_TEXTURE_SIZE);hardware.maxRenderbuffer=gl.getParameter(gl.MAX_RENDERBUFFER_SIZE);hardware.gpuTimer=!!(gl.getExtension('EXT_disjoint_timer_query_webgl2')||gl.getExtension('EXT_disjoint_timer_query'));}catch(_){}}
let gpuMs=null,networkStats={count:0,bytes:0,ms:0,latency:0};let longTasks=0;
try{if(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes?.includes('resource')){new PerformanceObserver(list=>{for(const e of list.getEntries()){if(!/googleapis|cesium|openfreemap|overpass/i.test(e.name))continue;if(e.transferSize>0&&e.responseEnd>e.responseStart&&e.responseStart>0){networkStats.count++;networkStats.bytes+=e.transferSize;networkStats.ms+=e.responseEnd-e.responseStart;networkStats.latency+=Math.max(0,e.responseStart-e.requestStart);if(networkStats.count>100){for(const k of Object.keys(networkStats))networkStats[k]*=.5;}}}}).observe({type:'resource',buffered:true});}}catch(_){}
function installGpuTiming(v){try{const gl=v.scene.canvas.getContext('webgl2'),ext=gl?.getExtension('EXT_disjoint_timer_query_webgl2');if(!ext)return;let query=null,active=false,last=0;v.scene.preRender.addEventListener(()=>{if(gl.isContextLost()){query=null;active=false;gpuMs=null;return;}if(query&&gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE)){if(!gl.getParameter(ext.GPU_DISJOINT_EXT))gpuMs=gl.getQueryParameter(query,gl.QUERY_RESULT)/1e6;else gpuMs=null;gl.deleteQuery(query);query=null;}if(!query&&performance.now()-last>1000&&!gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY)){query=gl.createQuery();if(query){gl.beginQuery(ext.TIME_ELAPSED_EXT,query);active=true;last=performance.now();}}});v.scene.postRender.addEventListener(()=>{if(active){active=false;if(!gl.isContextLost())gl.endQuery(ext.TIME_ELAPSED_EXT);}});v.scene.canvas.addEventListener('webglcontextlost',()=>{query=null;active=false;gpuMs=null;});}catch(_){}}
try{if(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes?.includes('longtask')){new PerformanceObserver(list=>{longTasks+=list.getEntries().length;}).observe({type:'longtask'});}}catch(_){}

const adaptiveRenderer=(()=>{
 let p95=0,p99=0,scaleFactor=1,observed=null,detach=null,pending=0,processing=0,failures=0,fps=0,p90=0,stage='Idle',lastProgress=0;
 function cancel(){detach?.();detach=null;observed=null;pending=processing=0;stage='Idle';}
 function observe(t){if(t===observed)return;detach?.();observed=t;pending=processing=failures=0;lastProgress=performance.now();if(!t)return;
 const a=t.loadProgress.addEventListener((p,q)=>{if(p!==pending||q!==processing)lastProgress=performance.now();pending=p;processing=q;});
 let recoveryTimer=null;const b=t.tileFailed.addEventListener(()=>{failures++;if(failures%5===0&&mode==='photo'){status('Some photorealistic tiles failed. Checking recovery.');if(!recoveryTimer)recoveryTimer=setTimeout(()=>{recoveryTimer=null;if(tiles!==t||mode!=='photo'||photoBusy||busActive()||edgeActive()||sceneMoving||t.tilesLoaded)return;const p=viewCenter();if(p&&Number.isFinite(p.lon)&&Number.isFinite(p.lat))rememberSearchPoint({name:'Current location',lon:p.lon,lat:p.lat,zoom:16});if(tileRecoveryAttempts<2&&lastPhotoToken){tileRecoveryAttempts++;status('Retrying photorealistic tiles ('+tileRecoveryAttempts+'/2).');photo(lastPhotoToken,{automatic:true,recovery:true});return;}tileRecoveryAttempts=0;status('Photorealistic tiles interrupted. Retrying Cesium ion…');setTimeout(()=>{if(mode==='photo'&&lastPhotoToken&&!photoBusy&&!edgeActive())photo(lastPhotoToken,{automatic:true,recovery:true});},15000);},12000);}});detach=()=>{a();b();clearTimeout(recoveryTimer);};}
 function resolution(){if(!viewer)return;const g=currentGraphics();viewer.useBrowserRecommendedResolution=false;viewer.resolutionScale=Math.min(edgeActive()&&qualityChoice==='auto'?1:Infinity,photoWarming?.65:g.scale*scaleFactor,Math.max(.5,Math.sqrt((isCapableDevice()?12000000:8000000)/(Math.max(1,innerWidth*innerHeight)*(devicePixelRatio||1)**2))));}
 function diagnostics(){if(mode==='photo'&&tiles&&stage!=='GPU context lost')stage=sceneMoving?'Navigating':tiles.tilesLoaded?'Target detail':pending+processing>0&&performance.now()-lastProgress>6000?'Waiting for tile provider':'Streaming';const hw=$('hardwareDiagnostics');if(hw)hw.textContent='Display '+(measuredHz?Math.round(measuredHz)+' Hz':'measuring')+' · target '+frameTarget+' FPS'+' · '+(hardware.cores??'Unknown')+' logical CPU cores · RAM '+(hardware.memory?hardware.memory+' GB (estimate)':'unavailable')+' · max texture '+(hardware.maxTexture??'unknown')+' · GPU timer support '+(hardware.gpuTimer?'yes':'no/unknown')+' · long tasks '+longTasks+' · GPU '+(gpuMs===null?'unavailable':gpuMs.toFixed(2)+' ms')+' · measured resource transfer '+(networkStats.ms>0?(networkStats.bytes*8/networkStats.ms/1000).toFixed(2)+' Mbps':'unavailable');const el=$('renderDiagnostics');if(!el)return;const mb=tiles?Math.round((tiles.totalMemoryUsageInBytes||0)/1048576):0;el.textContent=stage+' · '+Math.round(fps)+' / '+frameTarget+' FPS · p90 '+Math.round(p90)+' ms · p95 '+Math.round(p95)+' ms · p99 '+Math.round(p99)+' ms · '+pending+' pending / '+processing+' processing · '+mb+' / '+tileBudget().photo+' MB photo budget · fresh '+tileBudget().fresh+' MB · '+failures+' tile errors · SSE '+(tiles?.maximumScreenSpaceError??'—');}
 function detail(){if(!tiles)return;observe(tiles);const t=tiles,g=currentGraphics();
 // Cesium computes screen-space error from camera distance on every frame.
 // Keep the target stable during zoom, pan and rotation.
 const constrained=!!navigator.connection?.saveData||['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType);
 const p=busActive()?{sse:Math.max(g.sse,constrained?20:10),delay:0,cull:false,cullMultiplier:60,preload:true}:edgeActive()?AtlasEdge.streamingProfile(g,edgeSession.moving,edgeSession.loading,constrained):streamingPolicy(g,sceneMoving,pending,processing,navigator.connection,tourDetailBoost,isCapableDevice());
 t.maximumScreenSpaceError=(busActive()||edgeActive())?p.sse:photoWarming?Math.max(16,p.sse):p.sse;
 t.dynamicScreenSpaceError=false;
 t.foveatedScreenSpaceError=true;
 t.foveatedTimeDelay=p.delay;
 t.cullRequestsWhileMoving=p.cull;
 t.cullRequestsWhileMovingMultiplier=p.cullMultiplier;
 t.preloadFlightDestinations=p.preload;
 t.preloadAncestors=true;t.preloadSiblings=true;
 stage=sceneMoving?'Navigating':t.tilesLoaded?'Target detail':'Streaming';
 viewer?.scene.requestRender();}
 function apply(){const g=currentGraphics();qualityEpoch++;if($('qualitySelect'))$('qualitySelect').value=qualityChoice;if($('qualityStatus'))$('qualityStatus').textContent=(qualityChoice==='auto'?'Auto · ':'')+g.name;
 if(viewer){resolution();viewer.targetFrameRate=photoWarming?Math.min(frameTarget,60):frameTarget;if('msaaSamples' in viewer.scene)viewer.scene.msaaSamples=photoWarming?1:edgeActive()&&qualityChoice==='auto'?Math.min(2,g.msaa):g.msaa;viewer.scene.requestRender();}
 if(tiles){const budget=tileBudget(),share=effectiveQuality==='performance'?.35:effectiveQuality==='balanced'?.55:effectiveQuality==='hd'?.8:1;tiles.cacheBytes=Math.round(budget.photo*share)*1048576;tiles.maximumCacheOverflowBytes=Math.min(g.overflow,Math.floor(budget.photo/2))*1048576;applyFreshBudget();detail();}}
 function monitor(v){inspectGraphics(v);installGpuTiming(v);let times=[],last=0,start=performance.now(),lastChange=start,slow=0,fast=0,seen=qualityEpoch,lastPolicy=0,failedUpgradeUntil=0,lastUpgrade=0;
 v.scene.postRender.addEventListener(()=>{const now=performance.now();if(mode!=='photo'||document.hidden||nightEnabled||photoWarming||seen!==qualityEpoch){times=[];last=0;start=now;seen=qualityEpoch;slow=fast=0;return;}if(now-lastPolicy>=500){lastPolicy=now;detail();}if(last)times.push(now-last);last=now;if(now-start<2500)return;fps=times.length*1000/Math.max(1,now-start);const sorted=times.slice().sort((a,b)=>a-b);const percentile=q=>sorted[Math.max(0,Math.ceil(sorted.length*q)-1)]||0;p90=percentile(.9);p95=percentile(.95);p99=percentile(.99);times=[];start=now;diagnostics();if((qualityChoice!=='auto'&&frameChoice!=='auto')||now-lastChange<6000)return;
 const i=qualityLevels.indexOf(effectiveQuality),memory=navigator.deviceMemory,cap=navigator.connection?.saveData?1:isCapableDevice()?3:memory!==undefined&&memory<=4?1:memory!==undefined&&memory<=8?2:3;
 slow=fps<frameTarget*.78||p90>1000/frameTarget*1.9||(gpuMs!==null&&gpuMs>1000/frameTarget*.95)?slow+1:0;fast=fps>=frameTarget*.9&&p90<1000/frameTarget*1.35&&!sceneMoving&&pending+processing<3?fast+1:0;
 if(slow>=3){if(now-lastUpgrade<30000)failedUpgradeUntil=now+120000;if(qualityChoice==='auto'&&tileBudgetPressure<2){tileBudgetPressure++;applyFreshBudget();}else if(qualityChoice==='auto'&&scaleFactor>.65){scaleFactor=Math.max(.65,scaleFactor-.1);resolution();}else if(qualityChoice==='auto'&&i>0){effectiveQuality=qualityLevels[i-1];apply();}else if(frameChoice==='auto'&&frameTarget>30){frameTarget=frameRates[frameRates.indexOf(frameTarget)-1];v.targetFrameRate=frameTarget;}lastChange=now;slow=fast=0;}
 else if(fast>=2&&now>=failedUpgradeUntil){lastUpgrade=now;if(qualityChoice==='auto'&&tileBudgetPressure>0){tileBudgetPressure--;applyFreshBudget();}else if(qualityChoice==='auto'&&scaleFactor<1){scaleFactor=Math.min(1,scaleFactor+.1);resolution();}else if(frameChoice==='auto'&&frameTarget<refreshCap){frameTarget=refreshCap;v.targetFrameRate=frameTarget;}else if(qualityChoice==='auto'&&i<cap){effectiveQuality=qualityLevels[i+1];apply();}lastChange=now;slow=fast=0;}});
 v.scene.canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();v.useDefaultRenderLoop=false;cancel();stage='GPU context lost';if(qualityChoice==='auto'){effectiveQuality='performance';scaleFactor=.65;}diagnostics();});
 v.scene.canvas.addEventListener('webglcontextrestored',()=>{lastChange=performance.now();apply();v.useDefaultRenderLoop=mode==='photo'&&!document.hidden;});document.addEventListener('visibilitychange',()=>{v.useDefaultRenderLoop=mode==='photo'&&!document.hidden;last=0;times=[];start=performance.now();if(!document.hidden&&mode==='photo')v.scene.requestRender();});}
 return {apply,detail,cancel,monitor,reset(){scaleFactor=1;}};
})();
function applyGraphics(){adaptiveRenderer.apply();}
function applyTileDetail(){adaptiveRenderer.detail();}
function cancelRefinement(){adaptiveRenderer.cancel();}
function startQualityMonitor(v){adaptiveRenderer.monitor(v);}

const toggle=(id,on)=>{$(id).classList.toggle('on',on);$(id).setAttribute('aria-checked',String(on))};
function selectPanelTab(tab){const places=tab==='places';$('placesPane').hidden=!places;$('settingsPane').hidden=places;$('placesTab').setAttribute('aria-pressed',String(places));$('settingsTab').setAttribute('aria-pressed',String(!places));$('placesPane').scrollTop=0;$('settingsPane').scrollTop=0;}
const showPanel=on=>{const panel=$('panel');panel.classList.toggle('open',on);panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));$('openPanel').setAttribute('aria-expanded',String(on));document.body.classList.toggle('panel-open',on);if(on)selectPanelTab('places');};
$('placesTab').onclick=()=>selectPanelTab('places');$('settingsTab').onclick=()=>selectPanelTab('settings');$('allCities').onclick=()=>{showPanel(true);selectPanelTab('places')};
let fallbackMap;
function showFallbackMap([name,lon,lat,zoom]){
 if(!fallbackMap){
  fallbackMap=document.createElement('iframe');
  fallbackMap.referrerPolicy='strict-origin-when-cross-origin';
  fallbackMap.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  $('map').append(fallbackMap);
 }
 const dy=.012*Math.pow(2,16-zoom),dx=dy/Math.max(.2,Math.cos(lat*Math.PI/180));
 const params=new URLSearchParams({bbox:[Math.max(-180,lon-dx),Math.max(-85,lat-dy),Math.min(180,lon+dx),Math.min(85,lat+dy)].join(','),layer:'mapnik',marker:[lat,lon].join(',')});
 fallbackMap.title=name+' · OpenStreetMap (2D)';
 fallbackMap.src='https://www.openstreetmap.org/export/embed.html?'+params;
 $('locationPill').textContent=Math.abs(lat).toFixed(4)+'° '+(lat<0?'S':'N')+' · '+Math.abs(lon).toFixed(4)+'° '+(lon<0?'W':'E');
 status('Showing '+name+' on the 2D map because 3D is unavailable.');
 chip('2D MAP');
}
let cameraNavigationEpoch=0;
function terrainTarget(lon,lat){let h=0;try{const p=Cesium.Cartographic.fromDegrees(lon,lat);const values=[viewer.scene.globe.getHeight(p),viewer.scene.sampleHeightSupported?viewer.scene.sampleHeight(p):undefined].filter(Number.isFinite);if(values.length)h=Math.max(...values);}catch(_){}return Cesium.Cartesian3.fromDegrees(lon,lat,h);}
function terrainFlight(lon,lat,radius,offset,duration){const v=viewer,epoch=++cameraNavigationEpoch;v.camera.cancelFlight();const target=terrainTarget(lon,lat);v.camera.flyToBoundingSphere(new Cesium.BoundingSphere(target,radius),{offset,duration,complete:()=>{if(!v.scene.sampleHeightSupported)return;const position=Cesium.Cartesian3.clone(v.camera.positionWC);let timer;Promise.race([v.scene.sampleHeightMostDetailed([Cesium.Cartographic.fromDegrees(lon,lat)]),new Promise(resolve=>{timer=setTimeout(resolve,3000);})]).then(points=>{const h=points?.[0]?.height;if(epoch!==cameraNavigationEpoch||mode!=='photo'||viewer!==v||!Number.isFinite(h)||Cesium.Cartesian3.distance(position,v.camera.positionWC)>5)return;const refined=Cesium.Cartesian3.fromDegrees(lon,lat,h);if(Cesium.Cartesian3.distance(target,refined)>30)v.camera.flyToBoundingSphere(new Cesium.BoundingSphere(refined,radius),{offset,duration:.6});}).catch(()=>{}).finally(()=>clearTimeout(timer));}});}
function jump(k){if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();if(palmDiveRunning)stopPalmDive();if(skylineTourRunning)stopSkylineTour();++cameraNavigationEpoch;if(!places[k])return;++starFlightEpoch;active=k;const p=places[k];scheduleLiveSky(p[1],p[2]);document.querySelectorAll('.destination').forEach(b=>b.classList.toggle('active',b.dataset.place===k));if(starKeys.has(k)&&mode==='photo'&&viewer){startStargazing(k);return;}if(viewLighting==='stargaze'){viewLighting='day';applyNight();}if(mode==='photo'&&viewer){beginPriorityFlight(8000);schedulePriorityFlightEnd(4500);applyTileDetail();viewer.camera.cancelFlight();if(nightEnabled&&nightLayer?.show){dayCamera=null;viewer.camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(p[1],p[2],regions[k]?Math.max(60000,Math.abs(regions[k][2]-regions[k][0])*95000):35000),orientation:{heading:0,pitch:-Math.PI/2,roll:0},duration:1.2});}else if(regions[k])viewer.camera.flyTo({destination:Cesium.Rectangle.fromDegrees(...regions[k]),duration:1.5});else{terrainFlight(p[1],p[2],200,new Cesium.HeadingPitchRange(k==='goldengate'?-0.9:-.45,-.8,k==='goldengate'?3400:k==='hoover'?1800:Math.max(650,1200*Math.pow(2,16-p[3]))),1.2);}}else if(map){if(regions[k]){const b=regions[k];map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:45,pitch:0,bearing:0});}else map.flyTo({center:p.slice(1,3),zoom:p[3],pitch:tilted?62:0,bearing:tilted?-28:0});}else{showFallbackMap(p);}if(starKeys.has(k)||$('atlasShell').classList.contains('compact'))showPanel(false)}
function mapInit(){if(typeof window.maplibregl?.Map!=='function'){showFallbackMap(places[active]||places.downtown);return}
try{map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:places.downtown.slice(1,3),zoom:16.2,pitch:62,bearing:-28,maxPitch:75,antialias:true});}catch(e){showFallbackMap(places[active]||places.downtown);return}
map.on('error',e=>{console.warn(e.error||e);if(!ready&&mode==='map'&&!photoBusy)status('Map tiles delayed. Check the connection.')});
map.once('load',()=>{if(fallbackMap){fallbackMap.remove();fallbackMap=null;}try{const style=map.getStyle();const first=style.layers.find(l=>l.type==='symbol')?.id;const source=Object.keys(style.sources).find(k=>k==='openmaptiles')||Object.keys(style.sources).find(k=>style.sources[k].type==='vector');
if(source){for(const l of style.layers.filter(l=>l.type==='fill-extrusion'&&l['source-layer']==='building'))map.setLayoutProperty(l.id,'visibility','none');
map.addLayer({layout:{visibility:'none'},id:'socal-buildings',type:'fill-extrusion',source,'source-layer':'building',minzoom:13,paint:{'fill-extrusion-color':['interpolate',['linear'],['to-number',['get','render_height'],8],0,'#d8c9af',30,'#aebcc4',120,'#849bad',300,'#c4cdd2'],'fill-extrusion-height':['max',0,['to-number',['get','render_height'],['to-number',['get','height'],7]]],'fill-extrusion-base':['max',0,['to-number',['get','render_min_height'],0]],'fill-extrusion-opacity':0.95}},first);
 const fontStack=['Noto Sans Regular'];
 const labelVisibility=freewayEnabled&&!nightEnabled?'visible':'none';
 const streetVisibility=streetEnabled&&!nightEnabled?'visible':'none';
 // OpenMapTiles stores road geometry and route/name attributes in transportation_name.
 // Add layers directly against that source layer. Do not infer its existence from
 // the current style's rendered layers.
 map.addLayer({id:'route-reference-labels',type:'symbol',source,'source-layer':'transportation_name',minzoom:6,
  filter:['all',['has','ref'],['!=',['get','ref'],'' ],['in',['get','class'],['literal',['motorway','trunk','primary','secondary','tertiary']]]],
  layout:{'symbol-placement':'line','symbol-spacing':220,'text-field':['to-string',['get','ref']],'text-font':fontStack,'text-size':['interpolate',['linear'],['zoom'],6,12,10,14,14,16,17,17],'text-keep-upright':true,'text-rotation-alignment':'map','text-pitch-alignment':'viewport','text-max-angle':45,'text-padding':2,'text-allow-overlap':false,'text-ignore-placement':false,'visibility':labelVisibility},
  paint:{'text-color':'#fff','text-halo-color':'#14232d','text-halo-width':3,'text-halo-blur':0.25}});
 map.addLayer({id:'major-road-name-labels',type:'symbol',source,'source-layer':'transportation_name',minzoom:13.5,maxzoom:19,
  filter:['all',['has','name'],['!=',['get','name'],'' ],['in',['get','class'],['literal',['motorway','trunk','primary','secondary']]]],
  layout:{'symbol-placement':'line','symbol-spacing':900,'text-field':['get','name'],'text-font':fontStack,'text-size':['interpolate',['linear'],['zoom'],13.5,10,16,12,19,14],'text-keep-upright':true,'text-rotation-alignment':'map','text-pitch-alignment':'viewport','text-max-angle':40,'text-padding':3,'text-allow-overlap':false,'text-ignore-placement':false,'visibility':labelVisibility},
  paint:{'text-color':'#f8f2d8','text-halo-color':'#17232c','text-halo-width':2.5}});
 map.addLayer({id:'street-name-labels',type:'symbol',source,'source-layer':'transportation_name',minzoom:15,maxzoom:20,
  filter:['all',['has','name'],['!=',['get','name'],'' ],['in',['get','class'],['literal',['tertiary','minor','service']]]],
  layout:{'symbol-placement':'line','symbol-spacing':750,'text-field':['get','name'],'text-font':fontStack,'text-size':['interpolate',['linear'],['zoom'],15,10,17,12,19,14],'text-keep-upright':true,'text-rotation-alignment':'map','text-pitch-alignment':'viewport','text-max-angle':35,'text-padding':3,'text-allow-overlap':false,'text-ignore-placement':false,'visibility':labelVisibility},
  paint:{'text-color':'#fff','text-halo-color':'#17232c','text-halo-width':2.5}});}
// Public USGS cached aerial basemap, below building geometry and labels.
try{
 map.addSource('usgs-aerial',{type:'raster',tiles:['https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}'],tileSize:256,maxzoom:16,attribution:'USGS, USDA · The National Map'});
 const anchor=map.getLayer('socal-buildings')?'socal-buildings':map.getStyle().layers.find(l=>l.type==='symbol')?.id;
 map.addLayer({id:'usgs-aerial-layer',type:'raster',source:'usgs-aerial',layout:{visibility:aerialEnabled?'visible':'none'},paint:{'raster-opacity':1}},anchor);
}catch(e){console.warn('Aerial layer unavailable',e)}
ready=true;if(mode==='map'&&!photoBusy){chip('3D MAP READY');status('Map ready. Building geometry is based on mapped footprints; heights may be estimated.');}schedulePOIs();}catch(e){status('Map overlay failed: '+e.message);console.error(e)}});
map.on('move',()=>{const c=map.getCenter();$('locationPill').textContent=c.lat.toFixed(4)+'° N · '+Math.abs(c.lng).toFixed(4)+'° W'});map.on('moveend',schedulePOIs);if(fallbackMap){fallbackMap.remove();fallbackMap=null;jump(active);}
setTimeout(()=>{if(!ready&&mode==='map'&&!photoBusy)status('Map still loading. External tile services may be unavailable.')},14000)}
function modal(on){$('modalBackdrop').hidden=!on;if(on)$('modalStatus').textContent=''}
let cesiumLoad;
function loadCesium(){if(window.Cesium)return Promise.resolve();if(cesiumLoad)return cesiumLoad;cesiumLoad=new Promise((resolve,reject)=>{const base='https://cesium.com/downloads/cesiumjs/releases/1.132/Build/Cesium/';window.CESIUM_BASE_URL=base;const css=document.createElement('link');css.rel='stylesheet';css.href=base+'Widgets/widgets.css';document.head.append(css);const js=document.createElement('script');js.src=base+'Cesium.js';const fail=()=>{clearTimeout(timer);js.remove();css.remove();cesiumLoad=null;reject(Error('Cesium library unavailable'))};const timer=setTimeout(fail,20000);js.onload=()=>{clearTimeout(timer);resolve();};js.onerror=fail;document.head.append(js)});return cesiumLoad}
function startsNearCentre(x,y,width,height){
 return x>=width*.3&&x<=width*.7&&y>=height*.3&&y<=height*.7;
}
function classifyTwoFingerGesture(totalX,totalY,centreStart){
 if(Math.hypot(totalX,totalY)<12)return null;
 return centreStart&&Math.abs(totalY)>=Math.abs(totalX)*2?'tilt':'pan';
}
function touchPanVector(dx,dy,heading,meters){
 return {
   east:(-dx*Math.cos(heading)+dy*Math.sin(heading))*meters,
   north:(dx*Math.sin(heading)+dy*Math.cos(heading))*meters
 };
}
function twoFingerComponents({dx,dy,zoom,angle,centreStart,totalX,totalY}){
 const tilt=classifyTwoFingerGesture(totalX,totalY,centreStart)==='tilt';
 return {
   panX:dx,
   panY:tilt?0:dy,
   tilt:tilt?-dy*.004:0,
   zoom,
   turn:Math.abs(angle)>.0015?-angle:0
 };
}
function configureCamera(v){
 const c=v.scene.screenSpaceCameraController,E=Cesium.CameraEventType,K=Cesium.KeyboardEventModifier;
 c.enableInputs=true;c.enableTranslate=true;c.enableRotate=true;c.enableZoom=true;c.enableTilt=true;c.enableLook=true;
 // One finger / left mouse drag: pan only. Rotation and tilt need two
 // fingers on touch, or right/middle mouse drag on desktop.
 c.translateEventTypes=E.LEFT_DRAG;
 c.rotateEventTypes=E.RIGHT_DRAG;
 // Touch pinch/tilt are handled below so Cesium cannot apply them twice.
 c.zoomEventTypes=[];
 c.tiltEventTypes=[E.RIGHT_DRAG,E.MIDDLE_DRAG,{eventType:E.LEFT_DRAG,modifier:K.CTRL}];
 c.lookEventTypes=[{eventType:E.LEFT_DRAG,modifier:K.SHIFT}];
 c.inertiaSpin=.65;c.inertiaTranslate=.65;c.inertiaZoom=.65;
 c.minimumZoomDistance=5;c.maximumZoomDistance=20000000;
 const canvas=v.scene.canvas;
 canvas.style.touchAction='none';
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 // Primary mouse and touch pans share the same frame-coalesced camera path.
 const fingers=new Map();let touchFrame=0,panX=0,panY=0,zoomDelta=0,tiltDelta=0,turnDelta=0,previous=null,twoFinger=null,touchMidpoint=null;
 const measure=()=>{const [a,b]=[...fingers.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(8,Math.hypot(b.x-a.x,b.y-a.y)),angle:Math.atan2(b.y-a.y,b.x-a.x)}:a?{x:a.x,y:a.y}:null;};
 let cachedAnchor=null,cachedAnchorAt=null;
 function pickTouchAnchor(midpoint){
   // Never GPU depth-pick in the drag path: it is a GPU depth
   // readback that stalls the pipeline every frame and makes dragging
   // stutter. A CPU ray/ellipsoid pick, cached for the gesture and only
   // refreshed when the midpoint drifts far, is smooth and accurate
   // enough for pan/zoom/rotate anchoring.
   if(cachedAnchor&&cachedAnchorAt&&midpoint&&Math.hypot(midpoint.x-cachedAnchorAt.x,midpoint.y-cachedAnchorAt.y)<160)return cachedAnchor;
   const rect=canvas.getBoundingClientRect();
   const screen=new Cesium.Cartesian2(
     midpoint?midpoint.x-rect.left:rect.width/2,
     midpoint?midpoint.y-rect.top:rect.height/2
   );
   let point=null;
   try{
     const ray=v.camera.getPickRay(screen);
     point=ray&&v.scene.globe.pick(ray,v.scene);
   }catch(_){}
   if(!point){try{point=v.camera.pickEllipsoid(screen,v.scene.globe.ellipsoid);}catch(_){point=null;}}
   if(point){cachedAnchor=point;cachedAnchorAt=midpoint?{x:midpoint.x,y:midpoint.y}:null;}
   return point;
 }
 function clearTouchAnchor(){cachedAnchor=null;cachedAnchorAt=null;}
 function applyTouch(){
   touchFrame=0;const dx=panX,dy=panY,z=zoomDelta,t=tiltDelta,w=turnDelta;panX=panY=zoomDelta=tiltDelta=turnDelta=0;
   if(mode!=='photo'||busActive()||edgeActive()||v.isDestroyed()||(!dx&&!dy&&!z&&!t&&!w))return;
   const cam=v.camera;
   const anchor=pickTouchAnchor(touchMidpoint);
   if(!anchor)return;
   const distance=Math.max(20,Math.min(20000000,Cesium.Cartesian3.distance(cam.positionWC,anchor)));
   const meters=2*distance*Math.tan((cam.frustum.fovy||Math.PI/3)/2)/Math.max(1,canvas.clientHeight);
   const enu=Cesium.Transforms.eastNorthUpToFixedFrame(anchor);
   const inverse=Cesium.Matrix4.inverse(enu,new Cesium.Matrix4());
   const local=Cesium.Matrix4.multiplyByPoint(inverse,cam.positionWC,new Cesium.Cartesian3());
   const scale=Math.max(.45,Math.min(2.2,Math.exp(-Math.max(-.8,Math.min(.8,z)))));
   local.x*=scale;local.y*=scale;local.z*=scale;
   if(w){
     const cos=Math.cos(w),sin=Math.sin(w),x=local.x,y=local.y;
     local.x=x*cos+y*sin;
     local.y=-x*sin+y*cos;
   }
   const heading=cam.heading+w;
   const pitch=Math.max(-Math.PI/2,Math.min(-.02,cam.pitch+t));
   if(t){
     const radialX=-Math.sin(cam.heading),radialY=-Math.cos(cam.heading);
     const radial=local.x*radialX+local.y*radialY;
     const side=local.x*radialY-local.y*radialX;
     const angle=Math.atan2(local.z,radial)-t;
     const radius=Math.hypot(radial,local.z);
     const nextRadial=Math.cos(angle)*radius;
     local.x=radialX*nextRadial+radialY*side;
     local.y=radialY*nextRadial-radialX*side;
     local.z=Math.sin(angle)*radius;
   }
   if(dx||dy){
     const pan=touchPanVector(dx,dy,heading,meters);
     local.x+=pan.east;
     local.y+=pan.north;
   }
   const destination=Cesium.Matrix4.multiplyByPoint(enu,local,new Cesium.Cartesian3());
   cam.setView({destination,orientation:{heading,pitch,roll:0}});
   v.scene.requestRender();
 }
 function flushTouch(){if(touchFrame){cancelAnimationFrame(touchFrame);applyTouch();}}
 function clearTouch(){flushTouch();fingers.clear();previous=null;twoFinger=null;clearTouchAnchor();c.enableInputs=!busActive()&&!edgeActive();}
 const touchSurface=canvas.parentElement||canvas;
 const tourOwnsTouch=()=>document.body.classList.contains('skyline-touring')||document.getElementById('palmDive')?.getAttribute('aria-pressed')==='true';
 touchSurface.addEventListener('pointerdown',e=>{
   if(mode!=='photo'||busActive()||edgeActive()||e.target!==canvas)return;
   const primaryMouse=e.pointerType==='mouse'&&e.button===0&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!e.metaKey;
   if(e.pointerType!=='touch'&&!primaryMouse){v.camera.cancelFlight();if(!fingers.size)c.enableInputs=true;return;}
   if(tourOwnsTouch())return;
   // Stop Cesium's native controller seeing pan pointers at all: its
   // LEFT_DRAG rotate/inertia must never turn a one-finger pan into a
   // rotation. Custom handling below is the only touch camera path.
   e.preventDefault();e.stopPropagation();
   if(fingers.size>=2)return;
   flushTouch();v.camera.cancelFlight();c.enableInputs=false;clearTouchAnchor();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});previous=measure();
   if(fingers.size===2){const rect=canvas.getBoundingClientRect();twoFinger={totalX:0,totalY:0,decided:false,centreStart:startsNearCentre(previous.x-rect.left,previous.y-rect.top,rect.width,rect.height)};touchMidpoint=previous;}
   try{touchSurface.setPointerCapture(e.pointerId);}catch(_){}
 },{capture:true});
 touchSurface.addEventListener('pointermove',e=>{
   if(!fingers.has(e.pointerId))return;
   e.preventDefault();e.stopPropagation();
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const now=measure(),last=previous;previous=now;touchMidpoint=now;
   if(!last||!now)return;
   if(fingers.size===1){
     // One finger: drag/pan only — never zoom, rotate or tilt.
     panX+=now.x-last.x;panY+=now.y-last.y;
   }else{
     const dx=now.x-last.x,dy=now.y-last.y;
     const angleDelta=Math.atan2(Math.sin(now.angle-last.angle),Math.cos(now.angle-last.angle));
     if(!twoFinger)twoFinger={totalX:0,totalY:0,decided:false,centreStart:false};
     twoFinger.totalX+=dx;twoFinger.totalY+=dy;
     let moveX=dx,moveY=dy;
     if(!twoFinger.decided){
       if(Math.hypot(twoFinger.totalX,twoFinger.totalY)<12){
         // Hold only the tiny classification movement; zoom and twist still
         // apply immediately, then the buffered pan/tilt is applied once.
         zoomDelta+=Math.log(now.d/last.d);
         if(Math.abs(angleDelta)>.0015)turnDelta-=angleDelta;
         if(!touchFrame)touchFrame=requestAnimationFrame(applyTouch);
         return;
       }
       twoFinger.decided=true;
       moveX=twoFinger.totalX;moveY=twoFinger.totalY;
     }
     const components=twoFingerComponents({
       dx:moveX,dy:moveY,
       zoom:Math.log(now.d/last.d),
       angle:angleDelta,
       centreStart:twoFinger.centreStart,
       totalX:twoFinger.totalX,
       totalY:twoFinger.totalY
     });
     panX+=components.panX;
     panY+=components.panY;
     tiltDelta+=components.tilt;
     zoomDelta+=components.zoom;
     turnDelta+=components.turn;
   }
   if(!touchFrame)touchFrame=requestAnimationFrame(applyTouch);
 },{capture:true});
 function releaseTouch(e){if(!fingers.has(e.pointerId))return;flushTouch();fingers.delete(e.pointerId);previous=measure();touchMidpoint=previous;clearTouchAnchor();if(fingers.size<2)twoFinger=null;if(!fingers.size)c.enableInputs=!busActive()&&!edgeActive();}
 for(const event of ['pointerup','pointercancel','lostpointercapture'])touchSurface.addEventListener(event,e=>{if(fingers.has(e.pointerId)){e.stopPropagation();releaseTouch(e);}});
 window.addEventListener('blur',clearTouch);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTouch();});
 // Precision trackpads emit small fractional wheel deltas; Chromium pinch
 // emits ctrlKey+wheel, which Cesium's unmodified wheel binding can miss.
 let pendingZoom=0,pendingPan=0,frame=0,safariGesture=false,lastSafariScale=1;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 function flushWheel(){
   frame=0;
   if(mode!=='photo'||busActive()||edgeActive()||v.isDestroyed()){pendingZoom=0;pendingPan=0;return;}
   const camera=v.camera;
   // Use a picked surface distance when available, otherwise altitude.
   // Altitude only: no GPU depth-pick readback in the input path.
   let distance=Math.max(20,camera.positionCartographic.height);
   distance=clamp(distance,20,20000000);
   if(pendingPan)camera.moveRight(clamp(pendingPan,-180,180)*distance*.0015);
   if(pendingZoom){
     const amount=distance*(1-Math.exp(-clamp(pendingZoom,-180,180)*.0025));
     if(amount>0)camera.zoomIn(Math.min(amount,Math.max(0,distance-5)));
     else camera.zoomOut(Math.min(-amount,20000000));
   }
   pendingZoom=0;pendingPan=0;v.scene.requestRender();
 }
 function enqueue(z,p=0){pendingZoom+=z;pendingPan+=p;if(!frame)frame=requestAnimationFrame(flushWheel);}
 canvas.addEventListener('wheel',e=>{
   if(mode!=='photo'||busActive()||edgeActive())return;
   e.preventDefault();e.stopImmediatePropagation();
   if(safariGesture)return;
   v.camera.cancelFlight();if(!fingers.size)c.enableInputs=true;
   const unit=e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1;
   const dx=e.deltaX*unit,dy=e.deltaY*unit;
   // Two-finger vertical scrolling zooms, horizontal scrolling pans.
   // Ctrl-wheel covers trackpad pinch on Chrome/Edge and manual Ctrl-scroll.
   if(e.ctrlKey)enqueue(-dy*2);
   else if(e.shiftKey)enqueue(0,dx||dy);
   else enqueue(-dy,dx);
 },{passive:false,capture:true});
 // Safari desktop can deliver GestureEvents instead of ctrl-wheel.
 canvas.addEventListener('gesturestart',e=>{if(mode!=='photo'||busActive()||edgeActive()||fingers.size||matchMedia('(pointer:coarse)').matches)return;e.preventDefault();safariGesture=true;lastSafariScale=1;v.camera.cancelFlight();},{passive:false});
 canvas.addEventListener('gesturechange',e=>{if(mode!=='photo'||busActive()||edgeActive()||!safariGesture)return;e.preventDefault();const scale=Number(e.scale);if(scale>0&&Number.isFinite(scale)){enqueue(Math.log(scale/lastSafariScale)*400);lastSafariScale=scale;}},{passive:false});
 canvas.addEventListener('gestureend',e=>{if(!safariGesture)return;e.preventDefault();safariGesture=false;lastSafariScale=1;},{passive:false});
 window.addEventListener('blur',()=>{safariGesture=false;lastSafariScale=1;});
 v.camera.moveEnd.addEventListener(()=>{if(mode!=='photo')return;const p=v.camera.positionCartographic;if(p)$('locationPill').textContent=Cesium.Math.toDegrees(p.latitude).toFixed(4)+'° N · '+Math.abs(Cesium.Math.toDegrees(p.longitude)).toFixed(4)+'° W';});
}
let aerialEnabled=true;
function setAerial(enabled){
 aerialEnabled=!!enabled;

 if(map?.getLayer('usgs-aerial-layer'))map.setLayoutProperty('usgs-aerial-layer','visibility',aerialEnabled?'visible':'none');
 if(mode==='map'&&aerialEnabled){$('dataNotice').textContent='USGS aerial imagery with mapped buildings and road labels. Capture dates vary.';chip('AERIAL MAP');}
}
function sphereCapParams(width,height){
 const a=width/2,radius=(a*a+height*height)/(2*height),centerHeight=height-radius;
 return {radius,centerHeight,maximumCone:Math.acos(-centerHeight/radius)};
}
function weatherDescription(code){
 if(code===0)return 'Clear';
 if(code<=3)return 'Partly cloudy';
 if(code===45||code===48)return 'Fog';
 if(code>=51&&code<=57)return 'Drizzle';
 if(code>=61&&code<=67)return 'Rain';
 if(code>=71&&code<=77)return 'Snow';
 if(code>=80&&code<=82)return 'Rain showers';
 if(code===85||code===86)return 'Snow showers';
 if(code>=95)return 'Thunderstorm';
 return 'Live weather';
}
let liveSkyEnabled=true,liveSkyKey='',liveSkyFetchedAt=0,liveSkyAbort=null,liveWeather=null;
function applyLiveSkyScene(v,weather){
 if(busActive())return;if(edgeActive())return;
 v.clock.currentTime=Cesium.JulianDate.now();v.clock.shouldAnimate=true;v.clock.multiplier=1;
 if(v.scene.sun)v.scene.sun.show=true;
 if(v.scene.moon)v.scene.moon.show=true;
 if(v.scene.skyAtmosphere)v.scene.skyAtmosphere.show=false;
 if(v.scene.globe)v.scene.globe.showGroundAtmosphere=false;
 v.scene.globe.enableLighting=liveSkyEnabled&&viewLighting==='day';
 // No fog / white haze overlay: it washed buildings out like snow.
 v.scene.fog.enabled=false;
}
async function scheduleLiveSky(lon,lat){
 if(busActive()||edgeActive()||!liveSkyEnabled||mode!=='photo'||!viewer||!Number.isFinite(lon)||!Number.isFinite(lat))return;
 const key=Math.round(lon*10)+':'+Math.round(lat*10),now=Date.now();
 if(key===liveSkyKey&&now-liveSkyFetchedAt<600000)return;
 liveSkyKey=key;liveSkyFetchedAt=now;liveSkyAbort?.abort();
 const ctrl=new AbortController();liveSkyAbort=ctrl;
 const params=new URLSearchParams({
   latitude:String(lat),longitude:String(lon),
   current:'temperature_2m,apparent_temperature,is_day,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
   daily:'sunrise,sunset',forecast_days:'1',timezone:'auto'
 });
 try{
   const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:ctrl.signal});
   if(!response.ok)throw Error('Weather unavailable');
   const data=await response.json();if(ctrl.signal.aborted||mode!=='photo'||!viewer)return;
   liveWeather=data.current;applyLiveSkyScene(viewer,liveWeather);
   const localTime=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit',timeZone:data.timezone}).format(new Date());
   const sunrise=data.daily?.sunrise?.[0]?.slice(11,16),sunset=data.daily?.sunset?.[0]?.slice(11,16);
   const hud=$('weatherHud');hud.hidden=false;
   hud.innerHTML=`<b>${localTime} local · ${Math.round(liveWeather.temperature_2m)}°C · ${weatherDescription(liveWeather.weather_code)}</b><br>Cloud ${Math.round(liveWeather.cloud_cover||0)}% · Wind ${Math.round(liveWeather.wind_speed_10m||0)} km/h${sunrise&&sunset?` · Sunrise ${sunrise} · Sunset ${sunset}`:''}`;
 }catch(e){if(e.name!=='AbortError')console.warn('Live weather unavailable',e);}
}
function wireLiveSky(v){
 v.camera.moveEnd.addEventListener(()=>{const p=viewCenter();if(p)scheduleLiveSky(p.lon,p.lat);});
}
const WATER_ANCHORS=[
 [-122.42,37.81],[-117.17,32.69],[-118.42,33.74],[-73.99,40.70],[-87.60,41.89],[-80.13,25.78],
 [151.21,-33.86],[103.86,1.28],[55.14,25.09],[55.137,25.115],[-0.08,51.50],[114.17,22.29]
];
function livingCityKinds(placeKey,lon,lat){
 const kinds=['streetlights'];
 if(['bellagio','strip','vegas','sphere'].includes(placeKey)||Math.hypot((lon+115.176)*111320,(lat-36.1127)*110540)<2500)kinds.push('fountains');
 return kinds;
}
function fountainHeight(t){return 48*4*t*(1-t);}
let livingCityEnabled=true,livingCityCenter=null,livingCityKey='',livingCityAbort=null,livingCityLastFrame=0;
let livingBillboards=null,livingPoints=null,livingActors=[],streetlightPoints=[],trafficLightPoints=[];
function livingSprite(kind){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.translate(64,64);
 if(kind==='plane'){
   ctx.fillStyle='rgba(245,250,252,.96)';
   ctx.beginPath();ctx.moveTo(0,-52);ctx.lineTo(9,-12);ctx.lineTo(52,24);ctx.lineTo(52,36);ctx.lineTo(10,24);ctx.lineTo(8,46);ctx.lineTo(22,58);ctx.lineTo(22,66);ctx.lineTo(0,60);ctx.lineTo(-22,66);ctx.lineTo(-22,58);ctx.lineTo(-8,46);ctx.lineTo(-10,24);ctx.lineTo(-52,36);ctx.lineTo(-52,24);ctx.lineTo(-9,-12);ctx.closePath();ctx.fill();
 }else if(kind==='boat'){
   ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.moveTo(0,-54);ctx.lineTo(0,24);ctx.lineTo(38,24);ctx.closePath();ctx.fill();
   ctx.fillStyle='#bae6fd';ctx.beginPath();ctx.moveTo(-4,-38);ctx.lineTo(-4,24);ctx.lineTo(-34,24);ctx.closePath();ctx.fill();
   ctx.fillStyle='#7c2d12';ctx.beginPath();ctx.moveTo(-46,30);ctx.lineTo(48,30);ctx.lineTo(34,50);ctx.lineTo(-32,50);ctx.closePath();ctx.fill();
 }else{
   ctx.strokeStyle='rgba(15,23,42,.92)';ctx.lineWidth=7;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(-48,8);ctx.quadraticCurveTo(-24,-22,0,4);ctx.quadraticCurveTo(24,-22,48,8);ctx.stroke();
 }
 return canvas;
}
function clearLivingCity(){
 if(livingBillboards)livingBillboards.removeAll();
 if(livingPoints)livingPoints.removeAll();
 livingActors=[];streetlightPoints=[];trafficLightPoints=[];
}
async function loadStreetlights(center){
 livingCityAbort?.abort();const ctrl=new AbortController();livingCityAbort=ctrl;
 const query='[out:json][timeout:8];way(around:1300,'+center.lat.toFixed(5)+','+center.lon.toFixed(5)+')[highway~"^(motorway|trunk|primary|secondary|tertiary|residential)$"];out geom 180;';
 try{
   const response=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),signal:ctrl.signal});
   if(!response.ok)throw Error('Roads unavailable');
   const data=await response.json();if(ctrl.signal.aborted||!livingCityEnabled||!livingPoints)return;
   let count=0;
   for(const way of data.elements||[]){
     const geometry=way.geometry||[];
     for(let i=0;i<geometry.length&&count<260;i+=2){
       const p=geometry[i];
       const point=livingPoints.add({position:Cesium.Cartesian3.fromDegrees(p.lon,p.lat,18),color:Cesium.Color.fromCssColorString('#ffbe55').withAlpha(.98),pixelSize:7});
       streetlightPoints.push(point);count++;
     }
     if(count>=260)break;
   }
 }catch(e){if(e.name!=='AbortError')console.warn('Streetlights unavailable',e);}
}
function buildLivingCity(v,center){
 clearLivingCity();livingCityCenter=center;
 if(!livingBillboards){livingBillboards=new Cesium.BillboardCollection({scene:v.scene});v.scene.primitives.add(livingBillboards);}
 if(!livingPoints){livingPoints=new Cesium.PointPrimitiveCollection();v.scene.primitives.add(livingPoints);}
 const kinds=livingCityKinds(active,center.lon,center.lat);
 const addActor=(kind,lon,lat,height,width,speed,radius,phase)=>{
   const billboard=livingBillboards.add({position:Cesium.Cartesian3.fromDegrees(lon,lat,height),image:livingSprite(kind),width,height:width,distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,60000)});
   livingActors.push({kind,billboard,centerLon:lon,centerLat:lat,height,speed,radius,phase});
 };
 if(kinds.includes('planes'))for(let i=0;i<5;i++)addActor('plane',center.lon,center.lat,1500+i*420,95,55+i*9,5200+i*900,i*1.37);
 if(kinds.includes('boats'))for(let i=0;i<7;i++)addActor('boat',center.lon+(i-3)*.006,center.lat+((i%3)-1)*.004,8,54,7+i,420+i*90,i*.83);
 if(kinds.includes('fountains')){
   for(let i=0;i<240;i++){
     const point=livingPoints.add({position:Cesium.Cartesian3.fromDegrees(-115.176,36.1127,620),color:Cesium.Color.fromCssColorString('#bfefff').withAlpha(.88),pixelSize:3});
     livingActors.push({kind:'fountain',point,phase:i/240,angle:i*2.39996,spread:.25+(i%9)/14});
   }
 }
 if(kinds.includes('streetlights'))loadStreetlights(center);
}
function scheduleLivingCity(){
 if(busActive())return;if(edgeActive())return;
 if(!livingCityEnabled||mode!=='photo'||!viewer||priorityFlightActive())return;
 const center=viewCenter();if(!center||center.range>30000)return;
 const key=Math.round(center.lon*100)+':'+Math.round(center.lat*100)+':'+active;
 if(key===livingCityKey)return;livingCityKey=key;buildLivingCity(viewer,center);
}
function updateTrafficLights(){
 if(!livingCityEnabled||!livingPoints)return;
 const dark=edgeDark();
 while(trafficLightPoints.length<trafficCars.length*2){
   trafficLightPoints.push(livingPoints.add({position:Cesium.Cartesian3.fromDegrees(0,0,-1000),color:Cesium.Color.WHITE,pixelSize:6}));
 }
 trafficLightPoints.forEach((point,index)=>{
   const car=trafficCars[Math.floor(index/2)];
   if(!dark||!car||!Number.isFinite(car.lon)||!Number.isFinite(car.height)){point.show=false;return;}
   const front=index%2===0,offset=front?2.4:-2.4,heading=car.heading||0;
   const lon=car.lon+Math.sin(heading)*offset/(111320*Math.cos(car.lat*Math.PI/180));
   const lat=car.lat+Math.cos(heading)*offset/110540;
   point.position=Cesium.Cartesian3.fromDegrees(lon,lat,car.height+1);
   point.color=front?Cesium.Color.fromCssColorString('#fff7cc'):Cesium.Color.fromCssColorString('#ff3b30');
   point.show=true;
 });
}
function wireLivingCity(v){
 v.camera.moveEnd.addEventListener(scheduleLivingCity);
 v.scene.preRender.addEventListener(()=>{
   if(!livingCityEnabled||mode!=='photo'||priorityFlightActive())return;
   const now=performance.now(),dt=Math.min(.05,(now-livingCityLastFrame)/1000||0);livingCityLastFrame=now;
   const dark=edgeDark();
   for(const point of streetlightPoints)point.show=dark;
   updateTrafficLights();
   for(const actor of livingActors){
     if(actor.kind==='fountain'){
       const t=(now/2600+actor.phase)%1,radius=42*actor.spread*t;
       const lon=-115.176+Math.cos(actor.angle)*radius/(111320*Math.cos(36.1127*Math.PI/180));
       const lat=36.1127+Math.sin(actor.angle)*radius/110540;
       actor.point.position=Cesium.Cartesian3.fromDegrees(lon,lat,620+fountainHeight(t));
       continue;
     }
     actor.phase+=dt*actor.speed/Math.max(80,actor.radius);
     const lon=actor.centerLon+Math.cos(actor.phase)*actor.radius/(111320*Math.cos(actor.centerLat*Math.PI/180));
     const lat=actor.centerLat+Math.sin(actor.phase)*actor.radius/110540;
     const bob=actor.kind==='boat'?Math.sin(now/900+actor.phase*5)*.7:0;
     actor.billboard.position=Cesium.Cartesian3.fromDegrees(lon,lat,actor.height+bob);
     actor.billboard.rotation=-(actor.phase+Math.PI/2);
   }
 });
}
let tramGroundOffset=-26,tramGroundSampled=false,tramFocusUntil=0; // NYC ellipsoidal ground approx; refined by translation, never rebuilt
const TRAM_ROUTE=[
 {name:'Manhattan station · East 60th St & Second Ave',lon:-73.96435,lat:40.76095,height:34},
 {name:'York Avenue tower',lon:-73.95865,lat:40.75975,height:84},
 {name:'Roosevelt Island tower',lon:-73.95505,lat:40.75805,height:68},
 {name:'Roosevelt Island station',lon:-73.95410,lat:40.75740,height:20}
];
function tramSegmentLengths(){
 const lengths=[];
 for(let i=1;i<TRAM_ROUTE.length;i++){
   const a=TRAM_ROUTE[i-1],b=TRAM_ROUTE[i];
   lengths.push(Math.hypot((b.lon-a.lon)*111320*Math.cos(a.lat*Math.PI/180),(b.lat-a.lat)*110540));
 }
 return lengths;
}
function tramDistanceMeters(){return tramSegmentLengths().reduce((sum,n)=>sum+n,0);}
function tramPointAt(t){
 const lengths=tramSegmentLengths(),total=lengths.reduce((sum,n)=>sum+n,0);
 let distance=Math.max(0,Math.min(1,t))*total;
 for(let i=0;i<lengths.length;i++){
   if(distance<=lengths[i]||i===lengths.length-1){
     const a=TRAM_ROUTE[i],b=TRAM_ROUTE[i+1],local=lengths[i]?Math.max(0,Math.min(1,distance/lengths[i])):0;
     const sag=(i===1?4.5:2)*Math.sin(local*Math.PI);
     return {
       lon:a.lon+(b.lon-a.lon)*local,
       lat:a.lat+(b.lat-a.lat)*local,
       height:tramGroundOffset+a.height+(b.height-a.height)*local-sag,
       heading:Math.atan2((b.lon-a.lon)*Math.cos(a.lat*Math.PI/180),b.lat-a.lat)
     };
   }
   distance-=lengths[i];
 }
}
let tramViewer=null,tramEntities=[],tramCabins=[];
function tramOffset(point,along,side,up){
 const heading=point.heading;
 return {
   lon:point.lon+(Math.sin(heading)*along+Math.cos(heading)*side)/(111320*Math.cos(point.lat*Math.PI/180)),
   lat:point.lat+(Math.cos(heading)*along-Math.sin(heading)*side)/110540,
   height:point.height+up
 };
}
function tramBox(v,dimensions,color,outline){
 const entity=v.entities.add({
   position:Cesium.Cartesian3.fromDegrees(TRAM_ROUTE[0].lon,TRAM_ROUTE[0].lat,tramGroundOffset+TRAM_ROUTE[0].height),
   box:{dimensions:new Cesium.Cartesian3(...dimensions),material:color,outline:!!outline,outlineColor:Cesium.Color.fromCssColorString('#5b1118')}
 });
 tramEntities.push(entity);return entity;
}
function installTramway(v){
 if(tramViewer===v)return;tramViewer=v;
 const cableMaterial=Cesium.Color.fromCssColorString('#111827');
 for(const side of [-4.2,4.2]){
   const positions=[];
   for(let i=0;i<=80;i++){
     const p=tramOffset(tramPointAt(i/80),0,side,0);
     positions.push(Cesium.Cartesian3.fromDegrees(p.lon,p.lat,p.height));
   }
   tramEntities.push(v.entities.add({polyline:{positions,width:3,material:cableMaterial}}));
 }
 for(const tower of TRAM_ROUTE.slice(1,3)){
   const ground=tramGroundOffset+tower.height-76;
   for(const [dx,dy] of [[-5,-5],[5,-5],[-5,5],[5,5]]){
     tramEntities.push(v.entities.add({
       position:Cesium.Cartesian3.fromDegrees(tower.lon+dx/(111320*Math.cos(tower.lat*Math.PI/180)),tower.lat+dy/110540,(tramGroundOffset+tower.height+ground)/2),
       cylinder:{length:tramGroundOffset+tower.height-ground,topRadius:.55,bottomRadius:.8,material:Cesium.Color.fromCssColorString('#6b7280')}
     }));
   }
   tramEntities.push(v.entities.add({
     position:Cesium.Cartesian3.fromDegrees(tower.lon,tower.lat,tramGroundOffset+tower.height-2),
     box:{dimensions:new Cesium.Cartesian3(13,2,2),material:Cesium.Color.fromCssColorString('#4b5563')}
   }));
 }
 for(const station of [TRAM_ROUTE[0],TRAM_ROUTE[3]]){
   tramEntities.push(v.entities.add({
     position:Cesium.Cartesian3.fromDegrees(station.lon,station.lat,tramGroundOffset+station.height-8),
     box:{dimensions:new Cesium.Cartesian3(22,15,13),material:Cesium.Color.fromCssColorString('#1e3a5f').withAlpha(.55),outline:true,outlineColor:Cesium.Color.fromCssColorString('#991b1b')},
     label:{text:station.name,font:'600 12px system-ui,sans-serif',fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.BLACK,outlineWidth:3,style:Cesium.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:Cesium.VerticalOrigin.BOTTOM,pixelOffset:new Cesium.Cartesian2(0,-42),distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,7000)}
   }));
   tramEntities.push(v.entities.add({
     position:Cesium.Cartesian3.fromDegrees(station.lon,station.lat,tramGroundOffset+station.height-1),
     box:{dimensions:new Cesium.Cartesian3(24,17,2),material:Cesium.Color.fromCssColorString('#991b1b')}
   }));
 }
 for(let cabinIndex=0;cabinIndex<2;cabinIndex++){
   const parts=[
     {entity:tramBox(v,[8.6,4.6,1.3],Cesium.Color.fromCssColorString('#c81e2b'),true),along:0,up:-6.1},
     {entity:tramBox(v,[8.4,4.45,1.8],Cesium.Color.fromCssColorString('#172554').withAlpha(.92)),along:0,up:-4.75},
     {entity:tramBox(v,[8.6,4.6,.9],Cesium.Color.fromCssColorString('#7f1d1d')),along:0,up:-3.65},
     {entity:tramBox(v,[7,3.4,.65],Cesium.Color.fromCssColorString('#7f1d1d')),along:0,up:-6.95},
     {entity:tramBox(v,[.35,.35,3.4],Cesium.Color.fromCssColorString('#374151')),along:-1.8,up:-1.7},
     {entity:tramBox(v,[.35,.35,3.4],Cesium.Color.fromCssColorString('#374151')),along:1.8,up:-1.7},
     {entity:tramBox(v,[4.6,.55,.55],Cesium.Color.fromCssColorString('#1f2937')),along:0,up:-.15}
   ];
   tramCabins.push({side:cabinIndex===0?-4.2:4.2,parts});
 }
 v.scene.preRender.addEventListener(updateTramway);
}
function tramAmbientT(now){
 const cycle=(now/1000)%430;
 if(cycle<18)return 0;
 if(cycle<208){const t=(cycle-18)/190;return t*t*(3-2*t);}
 if(cycle<226)return 1;
 if(cycle<416){const t=(cycle-226)/190;return 1-t*t*(3-2*t);}
 return 0;
}
function updateTramway(){
 if(!tramViewer)return;
 const camera=tramViewer.camera.positionCartographic;
 const mid=TRAM_ROUTE[1];
 const distance=Math.hypot((camera.longitude*180/Math.PI-mid.lon)*111320*Math.cos(mid.lat*Math.PI/180),(camera.latitude*180/Math.PI-mid.lat)*110540);
 const visible=mode==='photo'&&(distance<14000||performance.now()<tramFocusUntil);
 for(const entity of tramEntities)entity.show=visible;
 if(!visible)return;
 const now=performance.now(),ambient=tramAmbientT(now);
 const clampT=t=>Math.max(.025,Math.min(.975,t));const positions=[clampT(ambient),clampT(1-ambient)];
 tramCabins.forEach((cabin,index)=>{
   const point=tramPointAt(positions[index]);
   const sway=Math.sin(now/1400+index*2.1)*.012;
   const orientation=Cesium.Transforms.headingPitchRollQuaternion(
     Cesium.Cartesian3.fromDegrees(point.lon,point.lat,point.height),
     new Cesium.HeadingPitchRoll(point.heading-Math.PI/2,sway,sway*.6)
   );
   for(const part of cabin.parts){
     const p=tramOffset(point,part.along,cabin.side,part.up);
     part.entity.position=Cesium.Cartesian3.fromDegrees(p.lon,p.lat,p.height);
     part.entity.orientation=orientation;
     part.entity.show=true;
   }
 });
}
async function sampleTramGround(v){
 if(tramGroundSampled||!v.scene.sampleHeightSupported)return;
 try{
  const points=await v.scene.sampleHeightMostDetailed(TRAM_ROUTE.map(p=>Cesium.Cartographic.fromDegrees(p.lon,p.lat)),tramEntities);
  const heights=(points||[]).map(p=>p?.height).filter(Number.isFinite);
  if(!heights.length)return;
  tramGroundSampled=true;
  // Route heights are metres above local ground; sampled tile height is the
  // ellipsoidal ground height, so shift the whole reconstruction onto it.
  const offset=Math.min(...heights),delta=offset-tramGroundOffset;
  if(Math.abs(delta)>3){
   tramGroundOffset=offset;
   // Translate existing entities along the ellipsoid normal; cabins follow
   // tramGroundOffset each frame. No teardown/rebuild mid-view.
   for(const e of tramEntities){
     const pos=e.position?.getValue?.(v.clock.currentTime);
     if(pos){const r=Cesium.Cartesian3.magnitude(pos);if(r>0)e.position=Cesium.Cartesian3.multiplyByScalar(pos,(r+delta)/r,new Cesium.Cartesian3());}
   }
  }
 }catch(_){}
}
function viewTramway(){
 if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();
 if(skylineTourRunning)stopSkylineTour();
 if(palmDiveRunning)stopPalmDive();
 if(mode!=='photo'||!viewer||photoBusy){status('Enable photorealistic 3D before viewing the Roosevelt Island Tramway.');return;}
 ++cameraNavigationEpoch;++starFlightEpoch;active='manhattan';
 installTramway(viewer);showPanel(false);
 tramFocusUntil=performance.now()+90000;updateTramway();
 beginPriorityFlight(14000);
 tourDetailBoost=1.6;applyTileDetail();
 viewer.camera.flyTo({
   destination:Cesium.Cartesian3.fromDegrees(-73.9675,40.7525,360),
   orientation:{heading:.72,pitch:-.34,roll:0},
   duration:2.6,
   complete:()=>{sampleTramGround(viewer);schedulePriorityFlightEnd(5000);},
   cancel:()=>{tourDetailBoost=1;applyTileDetail();endPriorityFlight();}
 });
 status('Roosevelt Island Tramway · cabins crossing the East River');
}
const FRESH_LANDMARKS=[
 {id:'las-vegas-sphere',name:'Sphere · live reconstruction',lon:-115.16194,lat:36.12111,width:157,height:112,clipRadius:84,showDistance:16000}
];
let freshLandmarkViewer=null,freshLandmarkPrimitives=[],freshLandmarkLabel=null,sphereCanvases=[],sphereCanvasIndex=0,sphereMaterial=null,sphereLastDraw=0;
function drawSphereShow(canvas,now){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,show=Math.floor(now/9000)%4,t=(now%9000)/9000;
 const gradient=ctx.createLinearGradient(0,0,0,h);
 if(show===0){gradient.addColorStop(0,'#f7fbff');gradient.addColorStop(.55,'#b9d9e8');gradient.addColorStop(1,'#315f7d');}
 else if(show===1){gradient.addColorStop(0,'#020617');gradient.addColorStop(.6,'#172554');gradient.addColorStop(1,'#312e81');}
 else if(show===2){gradient.addColorStop(0,'#7dd3fc');gradient.addColorStop(.55,'#fda4af');gradient.addColorStop(1,'#f97316');}
 else{gradient.addColorStop(0,'#111827');gradient.addColorStop(.5,'#7c3aed');gradient.addColorStop(1,'#0891b2');}
 ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
 if(show===0){
   const cx=w/2+Math.sin(t*Math.PI*2)*70,cy=h*.52;
   ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,cy,190,105,0,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#2563eb';ctx.beginPath();ctx.arc(cx,cy,72,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(cx,cy,34,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(cx-24,cy-26,13,0,Math.PI*2);ctx.fill();
 }else if(show===1){
   ctx.fillStyle='#fef9c3';ctx.beginPath();ctx.arc(w*.68,h*.34,58,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#172554';ctx.beginPath();ctx.arc(w*.68+34,h*.30,52,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.9)';
   for(let i=0;i<130;i++){const x=(i*83)%w,y=(i*47)%h;ctx.fillRect(x,y,2,2);}
 }else if(show===2){
   ctx.fillStyle='#fff7ed';ctx.beginPath();ctx.arc(w/2,h*(.72-t*.28),74,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='rgba(69,26,3,.72)';
   for(let i=0;i<9;i++){const x=i*128-40,y=h*.78+Math.sin(i*2.1)*12;ctx.beginPath();ctx.moveTo(x,h);ctx.lineTo(x+55,y);ctx.lineTo(x+120,h);ctx.fill();}
 }else{
   for(let band=0;band<7;band++){
     ctx.strokeStyle=`hsla(${185+band*28},95%,68%,.82)`;ctx.lineWidth=18;ctx.beginPath();
     for(let x=0;x<=w;x+=16){const y=h*.24+band*42+Math.sin(x/95+t*Math.PI*4+band)*24;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
     ctx.stroke();
   }
   ctx.fillStyle='rgba(255,255,255,.94)';ctx.font='700 54px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('LAS VEGAS',w/2,h*.52);
 }
 ctx.fillStyle='rgba(0,0,0,.16)';
 for(let y=4;y<h;y+=9)for(let x=(y%18?4:8);x<w;x+=9)ctx.fillRect(x,y,2,2);
}
function circlePositions(lon,lat,radius){
 const positions=[],latRad=lat*Math.PI/180;
 for(let i=0;i<48;i++){
   const a=i/48*Math.PI*2;
   positions.push(lon+Math.cos(a)*radius/(111320*Math.cos(latRad)),lat+Math.sin(a)*radius/110540);
 }
 return Cesium.Cartesian3.fromDegreesArray(positions);
}

let freshBuildingsEnabled=true,freshBuildingsTileset=null,freshBuildingsLoading=null,freshBuildingsGeneration=0;
function freshBuildingsVisible(height){return Number.isFinite(height)&&height<14000;}
async function syncFreshBuildings(){
 const generation=++freshBuildingsGeneration;
 if(!freshBuildingsEnabled){if(freshBuildingsTileset)freshBuildingsTileset.show=false;return;}
 if(!viewer||mode!=='photo')return;
 try{
  if(!freshBuildingsTileset){
   if(!freshBuildingsLoading)freshBuildingsLoading=Cesium.createOsmBuildingsAsync({showOutline:false});
   const tileset=await freshBuildingsLoading;freshBuildingsLoading=null;
   freshBuildingsTileset=tileset;
   tileset.maximumScreenSpaceError=isCapableDevice()?24:36;
   tileset.cacheBytes=tileBudget().fresh*1048576;
   tileset.maximumCacheOverflowBytes=Math.floor(tileBudget().fresh/2)*1048576;
   tileset.style=new Cesium.Cesium3DTileStyle({color:{conditions:[["defined(${height}) && ${height} > 120","color('rgba(84,102,122,0.92)')"],["defined(${height}) && ${height} > 45","color('rgba(122,106,88,0.92)')"],["true","color('rgba(140,118,94,0.90)')"]]}});
   viewer.scene.primitives.add(tileset);
  }
  if(generation!==freshBuildingsGeneration)return;
  freshBuildingsTileset.show=!busActive()&&!edgeActive()&&freshBuildingsEnabled&&!priorityFlightActive()&&freshBuildingsVisible(viewer.camera.positionCartographic.height);
  status('Fresh buildings (OSM 2026) on worldwide · newer buildings over photo tiles');
 }catch(e){freshBuildingsLoading=null;console.warn('Cesium OSM Buildings unavailable',e);status('Fresh buildings unavailable on this token/device');}
}
function wireFreshBuildings(v){v.camera.moveEnd.addEventListener(()=>{if(freshBuildingsTileset)freshBuildingsTileset.show=!busActive()&&!edgeActive()&&freshBuildingsEnabled&&!priorityFlightActive()&&freshBuildingsVisible(v.camera.positionCartographic.height);});}
async function installFreshLandmarks(v,tileset){
 if(!v||!tileset)return;
 try{
   if(Cesium.ClippingPolygonCollection?.isSupported?.(v.scene)){
     tileset.clippingPolygons=new Cesium.ClippingPolygonCollection({
       polygons:FRESH_LANDMARKS.map(place=>new Cesium.ClippingPolygon({positions:circlePositions(place.lon,place.lat,place.clipRadius)})),
       inverse:false
     });
   }
 }catch(e){console.warn('Fresh landmark clipping unavailable',e);}
 if(freshLandmarkViewer===v&&freshLandmarkPrimitives.length)return;
 freshLandmarkViewer=v;
 const place=FRESH_LANDMARKS[0],params=sphereCapParams(place.width,place.height);
 let ground=610;
 try{
   const sampled=await v.scene.sampleHeightMostDetailed([Cesium.Cartographic.fromDegrees(place.lon,place.lat)]);
   if(Number.isFinite(sampled?.[0]?.height))ground=sampled[0].height;
 }catch(_){}
 sphereCanvases=[document.createElement('canvas'),document.createElement('canvas')];
 for(const canvas of sphereCanvases){canvas.width=1024;canvas.height=512;drawSphereShow(canvas,performance.now());}
 sphereMaterial=Cesium.Material.fromType('Image',{image:sphereCanvases[0]});
 const dome=new Cesium.Primitive({
   geometryInstances:new Cesium.GeometryInstance({
     geometry:new Cesium.EllipsoidGeometry({
       radii:new Cesium.Cartesian3(params.radius,params.radius,params.radius),
       maximumCone:params.maximumCone,stackPartitions:48,slicePartitions:96,
       vertexFormat:Cesium.VertexFormat.POSITION_NORMAL_AND_ST
     }),
     id:place.id
   }),
   appearance:new Cesium.MaterialAppearance({material:sphereMaterial,translucent:false,closed:true}),
   modelMatrix:Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(place.lon,place.lat,ground+params.centerHeight)),
   asynchronous:false
 });
 const base=new Cesium.Primitive({
   geometryInstances:new Cesium.GeometryInstance({
     geometry:new Cesium.CylinderGeometry({length:10,topRadius:82,bottomRadius:86,slices:96,vertexFormat:Cesium.VertexFormat.POSITION_NORMAL_AND_ST}),
     id:place.id+'-base'
   }),
   appearance:new Cesium.MaterialAppearance({material:Cesium.Material.fromType('Color',{color:new Cesium.Color(.08,.09,.11,1)}),translucent:false,closed:true}),
   modelMatrix:Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(place.lon,place.lat,ground+5)),
   asynchronous:false
 });
 freshLandmarkPrimitives=[dome,base];
 for(const primitive of freshLandmarkPrimitives)v.scene.primitives.add(primitive);
 freshLandmarkLabel=v.entities.add({
   position:Cesium.Cartesian3.fromDegrees(place.lon,place.lat,ground+place.height+28),
   label:{text:place.name,font:'600 13px system-ui,sans-serif',fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.BLACK,outlineWidth:3,style:Cesium.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:Cesium.VerticalOrigin.BOTTOM,distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,place.showDistance)}
 });
 v.scene.preRender.addEventListener(()=>{
   const camera=v.camera.positionCartographic;
   const distance=Math.hypot((camera.longitude*180/Math.PI-place.lon)*111320*Math.cos(place.lat*Math.PI/180),(camera.latitude*180/Math.PI-place.lat)*110540);
   const visible=mode==='photo'&&distance<place.showDistance;
   for(const primitive of freshLandmarkPrimitives)primitive.show=visible;
   if(freshLandmarkLabel)freshLandmarkLabel.show=visible;
   const now=performance.now();
   if(visible&&now-sphereLastDraw>750){
     sphereLastDraw=now;sphereCanvasIndex=1-sphereCanvasIndex;
     drawSphereShow(sphereCanvases[sphereCanvasIndex],now);
     if(sphereMaterial)sphereMaterial.uniforms.image=sphereCanvases[sphereCanvasIndex];
   }
 });
}
function setStartupCamera(v){const p=places[START_PLACE];v.camera.viewBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(p[1],p[2]),200),new Cesium.HeadingPitchRange(-.45,-.8,Math.max(650,1200*Math.pow(2,16-p[3]))));}
let tileRecoveryAttempts=0,lastPhotoToken='',lastPhotoError='';
async function photo(provided,{automatic=false,recovery=false}={}){if(photoBusy)return;if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();const token=typeof provided==='string'?provided:($('ionToken').value.trim()||configuredToken||lastPhotoToken);if(!token){$('modalStatus').textContent='Enter a scoped Cesium ion token.';return}lastPhotoToken=token;if(!recovery)tileRecoveryAttempts=0;photoBusy=true;photoWarming=true;clearTimeout(roadTimer);clearTimeout(poiTimer);roadAbort?.abort();poiAbort?.abort();$('startCesium').disabled=true;$('modalStatus').textContent='Connecting to photo-textured 3D tiles…';chip('CONNECTING PHOTO 3D');try{await loadCesium();Cesium.Ion.defaultAccessToken=token;if(!viewer){$('cesium').hidden=false;viewer=new Cesium.Viewer('cesium',{globe:new Cesium.Globe(Cesium.Ellipsoid.WGS84),baseLayer:false,animation:false,timeline:false,geocoder:false,homeButton:false,navigationHelpButton:false,sceneModePicker:false,baseLayerPicker:false,fullscreenButton:false,infoBox:false,selectionIndicator:false,requestRenderMode:true,maximumRenderTimeChange:Infinity,scene3DOnly:true,shadows:false});viewer.scene.globe.show=true;viewer.useDefaultRenderLoop=false;viewer.scene.requestRenderMode=false;configureCamera(viewer);setStartupCamera(viewer);wirePhotoLabels(viewer);/* Simulated cars removed: movement/physics inaccurate. */wireLiveSky(viewer);wireLivingCity(viewer);wireFreshBuildings(viewer);installTramway(viewer);wireShorelineFoam(viewer);startQualityMonitor(viewer);applyGraphics();}
if(tiles){viewer.scene.primitives.remove(tiles);tiles=null}tiles=await Cesium.createGooglePhotorealistic3DTileset({maximumScreenSpaceError:Math.max(16,currentGraphics().sse),cacheBytes:currentGraphics().cache*1048576,maximumCacheOverflowBytes:currentGraphics().overflow*1048576});viewer.scene.primitives.add(tiles);installFreshLandmarks(viewer,tiles);if(map){for(const marker of poiMarkers)marker.remove();poiMarkers=[];map.remove();map=null;ready=false;}applyGraphics();applyTileDetail();$('map').hidden=true;$('cesium').hidden=false;mode='photo';$('dataNotice').textContent='';chip('PHOTO 3D ACTIVE');status('Streaming photorealistic tiles.');$('ionToken').value='';modal(false);viewer.useDefaultRenderLoop=true;viewer.resize();if(automatic&&!recovery){active=START_PLACE;viewLighting='day';document.querySelectorAll('.destination').forEach(b=>b.classList.toggle('active',b.dataset.place===START_PLACE));setStartupCamera(viewer);scheduleLiveSky(places[START_PLACE][1],places[START_PLACE][2]);}else jump(active);applyNight();syncFreshBuildings();const startupTiles=tiles;let finished=false;let removeReady;const finish=()=>{if(finished)return;finished=true;removeReady?.();if(tiles!==startupTiles)return;photoWarming=false;if(mode==='photo'){if(qualityChoice==='auto')adaptiveRenderer.reset();if(frameChoice==='auto')frameTarget=refreshCap;applyGraphics();probeRefresh();setTimeout(()=>{if(mode==='photo'&&tiles===startupTiles&&!sceneMoving)schedulePOIs();},1500);}};removeReady=startupTiles.initialTilesLoaded.addEventListener(()=>setTimeout(finish,350));setTimeout(finish,8000);}catch(e){lastPhotoError=e.message||String(e);photoWarming=false;mode='photo';$('map').hidden=true;$('cesium').hidden=false;$('modalStatus').textContent='Photorealistic mode unavailable: '+e.message;chip('PHOTO 3D UNAVAILABLE');status('Photorealistic Cesium ion could not start. Retrying…');modal(true);$('modalStatus').textContent='Configured Cesium ion token was rejected: '+lastPhotoError+' Check token permissions, allowed URLs and quota, then retry.';$('startCesium').textContent='Retry with configured token';}finally{photoBusy=false;$('startCesium').disabled=false}}
function standard(){if(mode==='photo')return;if(configuredToken||lastPhotoToken)photo(configuredToken||lastPhotoToken,{automatic:true});else modal(true);}
Object.assign(places,{"london":["London, UK",-0.1276,51.5072,16],"edinburgh":["Edinburgh, UK",-3.1883,55.9533,16],"manchester":["Manchester, UK",-2.2426,53.4808,16],"dublin":["Dublin, Ireland",-6.2603,53.3498,16],"towerbridge":["Tower Bridge, London",-0.0754,51.5055,16],"paris":["Paris, France",2.3522,48.8566,16],"eiffel":["Eiffel Tower, Paris",2.2945,48.8584,16],"lyon":["Lyon, France",4.8357,45.764,16],"amsterdam":["Amsterdam, Netherlands",4.9041,52.3676,16],"brussels":["Brussels, Belgium",4.3517,50.8503,16],"berlin":["Berlin, Germany",13.405,52.52,16],"munich":["Munich, Germany",11.582,48.1351,16],"hamburg":["Hamburg, Germany",9.9937,53.5511,16],"frankfurt":["Frankfurt, Germany",8.6821,50.1109,16],"zurich":["Zurich, Switzerland",8.5417,47.3769,16],"vienna":["Vienna, Austria",16.3738,48.2082,16],"rome":["Rome, Italy",12.4964,41.9028,16],"colosseum":["Colosseum, Rome",12.4922,41.8902,16],"milan":["Milan, Italy",9.19,45.4642,16],"venice":["Venice, Italy",12.3155,45.4408,16],"florence":["Florence, Italy",11.2558,43.7696,16],"barcelona":["Barcelona, Spain",2.1734,41.3851,16],"madrid":["Madrid, Spain",-3.7038,40.4168,16],"lisbon":["Lisbon, Portugal",-9.1393,38.7223,16],"athens":["Athens, Greece",23.7275,37.9838,16],"copenhagen":["Copenhagen, Denmark",12.5683,55.6761,16],"stockholm":["Stockholm, Sweden",18.0686,59.3293,16],"oslo":["Oslo, Norway",10.7522,59.9139,16],"helsinki":["Helsinki, Finland",24.9384,60.1699,16],"prague":["Prague, Czechia",14.4378,50.0755,16],"warsaw":["Warsaw, Poland",21.0122,52.2297,16],"budapest":["Budapest, Hungary",19.0402,47.4979,16],"tallinn":["Tallinn, Estonia",24.7536,59.437,16],"riga":["Riga, Latvia",24.1052,56.9496,16],"vilnius":["Vilnius, Lithuania",25.2797,54.6872,16],"bucharest":["Bucharest, Romania",26.1025,44.4268,16]});
Object.assign(destinationGroups,{"Europe · UK and Ireland":["london","edinburgh","manchester","dublin","towerbridge"],"Europe · Western":["paris","eiffel","lyon","amsterdam","brussels","berlin","munich","hamburg","frankfurt","zurich","vienna"],"Europe · Southern":["rome","colosseum","milan","venice","florence","barcelona","madrid","lisbon","athens"],"Europe · Northern and Eastern":["copenhagen","stockholm","oslo","helsinki","prague","warsaw","budapest","tallinn","riga","vilnius","bucharest"]});
Object.assign(places,{"toronto":["Toronto, Canada",-79.3832,43.6532,16],"cntower":["CN Tower, Canada",-79.3871,43.6426,16],"vancouver":["Vancouver, Canada",-123.1207,49.2827,16],"montreal":["Montreal, Canada",-73.5673,45.5019,16],"calgary":["Calgary, Canada",-114.0719,51.0447,16],"ottawa":["Ottawa, Canada",-75.6972,45.4215,16],"edmonton":["Edmonton, Canada",-113.4909,53.5461,16],"quebeccity":["Quebec City, Canada",-71.208,46.8139,16],"winnipeg":["Winnipeg, Canada",-97.1384,49.8951,16],"halifax":["Halifax, Canada",-63.5752,44.6488,16],"victoriabc":["Victoria, Canada",-123.3656,48.4284,16],"niagara":["Niagara Falls, Canada",-79.074,43.0799,16],"banff":["Banff, Canada",-115.5708,51.1784,14],"tokyo":["Tokyo, Japan",139.7671,35.6812,16],"shibuya":["Shibuya Crossing, Japan",139.7006,35.6595,16],"shinjuku":["Shinjuku, Japan",139.7003,35.6909,16],"tokyotower":["Tokyo Tower, Japan",139.7454,35.6586,16],"skytree":["Tokyo Skytree, Japan",139.8107,35.7101,16],"osaka":["Osaka, Japan",135.5023,34.6937,16],"kyoto":["Kyoto, Japan",135.7681,35.0116,16],"yokohama":["Yokohama, Japan",139.638,35.4437,16],"nagoya":["Nagoya, Japan",136.9066,35.1815,16],"kobe":["Kobe, Japan",135.1955,34.6901,16],"hiroshima":["Hiroshima, Japan",132.4553,34.3853,16],"fukuoka":["Fukuoka, Japan",130.4017,33.5902,16],"sapporo":["Sapporo, Japan",141.3545,43.0618,16],"sendai":["Sendai, Japan",140.8719,38.2682,16],"fuji":["Mount Fuji, Japan",138.7274,35.3606,12],"sydney":["Sydney, Australia",151.2093,-33.8688,16],"opera":["Sydney Opera House, Australia",151.2153,-33.8568,16],"harbourbridge":["Sydney Harbour Bridge, Australia",151.2108,-33.8523,16],"melbourne":["Melbourne, Australia",144.9631,-37.8136,16],"brisbane":["Brisbane, Australia",153.026,-27.4705,16],"perth":["Perth, Australia",115.8605,-31.9505,16],"adelaide":["Adelaide, Australia",138.6007,-34.9285,16],"canberra":["Canberra, Australia",149.13,-35.2809,16],"goldcoast":["Gold Coast, Australia",153.43,-28.002,16],"hobart":["Hobart, Australia",147.3272,-42.8821,16],"darwin":["Darwin, Australia",130.8456,-12.4634,16],"cairns":["Cairns, Australia",145.7709,-16.9186,16],"bondi":["Bondi Beach, Australia",151.2743,-33.8915,16],"newcastleau":["Newcastle, Australia",151.7817,-32.9283,16]});
Object.assign(destinationGroups,{"Canada":["toronto","cntower","vancouver","montreal","calgary","ottawa","edmonton","quebeccity","winnipeg","halifax","victoriabc","niagara","banff"],"Japan":["tokyo","shibuya","shinjuku","tokyotower","skytree","osaka","kyoto","yokohama","nagoya","kobe","hiroshima","fukuoka","sapporo","sendai","fuji"],"Australia":["sydney","opera","harbourbridge","melbourne","brisbane","perth","adelaide","canberra","goldcoast","hobart","darwin","cairns","bondi","newcastleau"]});
Object.assign(places,{"route66":["Historic Route 66 (overview)",-98.5,37.5,5],"route66santa":["Route 66 · Santa Monica",-118.496,34.009,16],"route66kingman":["Route 66 · Kingman",-114.053,35.19,15],"route66seligman":["Route 66 · Seligman",-112.875,35.326,15],"route66amarillo":["Route 66 · Amarillo",-101.86,35.207,15]});
regions.route66=[-119,33,-87,42.5];
const scenicGroups={"National Parks":destinationGroups["National Parks"],"Joshua Tree landmarks":destinationGroups["Joshua Tree landmarks"],"Scenic Routes and Places":[...destinationGroups["Parks and scenic roads"],"route66","route66santa","route66kingman","route66seligman","route66amarillo","lajolla","central","redrock","lakemead"],"Monuments and Landmarks":["hoover","liberty","goldengate","brooklynbridge","empire","cabrillo"]};
delete destinationGroups["Parks and scenic roads"];
function uniqueCatalogGroups(groups){const seen=new Set(),result={};for(const [name,keys] of Object.entries(groups)){result[name]=keys.filter(key=>{if(!places[key])throw Error("Unknown destination "+key);const p=places[key],identity=p[0].trim().toLowerCase();if(seen.has(identity))return false;seen.add(identity);return true;});}return result;}
Object.assign(places,{"singapore":["Singapore",103.851,1.29,16],"marinabay":["Marina Bay, Singapore",103.859,1.283,16],"sentosa":["Sentosa, Singapore",103.83,1.249,16],"hongkong":["Hong Kong",114.169,22.319,16],"hkcentral":["Central, Hong Kong",114.158,22.282,16],"kowloon":["Kowloon, Hong Kong",114.172,22.318,16],"auckland":["Auckland, New Zealand",174.763,-36.848,16],"wellington":["Wellington, New Zealand",174.777,-41.287,16],"christchurch":["Christchurch, New Zealand",172.636,-43.532,16],"taipei":["Taipei, Taiwan",121.565,25.033,16],"taipei101":["Taipei 101, Taiwan",121.565,25.0339,16],"kaohsiung":["Kaohsiung, Taiwan",120.301,22.627,16],"kualalumpur":["Kuala Lumpur, Malaysia",101.687,3.139,16],"petronas":["Petronas Towers, Malaysia",101.712,3.158,16],"penang":["George Town, Penang, Malaysia",100.335,5.414,16],"rio":["Rio de Janeiro, Brazil",-43.172,-22.906,16],"saopaulo":["São Paulo, Brazil",-46.633,-23.55,16],"copacabana":["Copacabana, Brazil",-43.184,-22.971,16],"mexicocity":["Mexico City, Mexico",-99.133,19.433,16],"guadalajara":["Guadalajara, Mexico",-103.35,20.674,16],"capetown":["Cape Town, South Africa",18.424,-33.925,16],"johannesburg":["Johannesburg, South Africa",28.047,-26.204,16],"buenosaires":["Buenos Aires, Argentina",-58.382,-34.604,16],"santiago":["Santiago, Chile",-70.669,-33.449,16]});
Object.assign(destinationGroups,{"Singapore":["singapore","marinabay","sentosa"],"Hong Kong":["hongkong","hkcentral","kowloon"],"New Zealand":["auckland","wellington","christchurch"],"Taiwan":["taipei","taipei101","kaohsiung"],"Malaysia":["kualalumpur","petronas","penang"],"Brazil":["rio","saopaulo","copacabana"],"Mexico":["mexicocity","guadalajara"],"South Africa":["capetown","johannesburg"],"Argentina":["buenosaires"],"Chile":["santiago"]});
for(const k of ["hiddenvalley","skullrock","archrock","cholla","keysview","jumborocks","barkerdam"])places['star'+k]=[places[k][0]+' Stargazing',...places[k].slice(1)];
const starKeys=new Set(["starhiddenvalley","starskullrock","stararchrock","starcholla","starkeysview","starjumborocks","starbarkerdam"]);
Object.assign(scenicGroups,{'Joshua Tree Stargazing':["starhiddenvalley","starskullrock","stararchrock","starcholla","starkeysview","starjumborocks","starbarkerdam"]});
// Experimental destinations: disable this flag to remove the entire group.
const enableMiddleEast=true;
const middleEastPlaces={"dubai":["Dubai, UAE",55.2744,25.1972,16],"dubaimarina":["Dubai Marina, UAE",55.139,25.08,16],"palmjumeirah":["Palm Jumeirah, UAE",55.135,25.112,14],"abudhabi":["Abu Dhabi, UAE",54.3667,24.4667,16],"sharjah":["Sharjah, UAE",55.39,25.35,15],"doha":["Doha, Qatar",51.53,25.32,16],"lusail":["Lusail, Qatar",51.49,25.42,15],"thepearl":["The Pearl, Qatar",51.55,25.37,15],"riyadh":["Riyadh, Saudi Arabia",46.685,24.711,16],"jeddah":["Jeddah, Saudi Arabia",39.17,21.54,15],"alula":["AlUla, Saudi Arabia",37.923,26.62,14],"manama":["Manama, Bahrain",50.58,26.23,16],"kuwaitcity":["Kuwait City, Kuwait",47.98,29.375,16],"muscat":["Muscat, Oman",58.54,23.61,15],"salalah":["Salalah, Oman",54.1,17.02,15],"amman":["Amman, Jordan",35.93,31.95,15],"petra":["Petra, Jordan",35.44,30.328,15],"telaviv":["Tel Aviv, Israel",34.78,32.08,16],"jerusalem":["Jerusalem",35.23,31.78,15]};
if(enableMiddleEast){Object.assign(places,middleEastPlaces);destinationGroups['Middle East (experimental)']=Object.keys(middleEastPlaces);}
const catalogGroups=uniqueCatalogGroups({...scenicGroups,California:['downtown','longbeach','santamonica','irvine','county','sf','goldengate','sd','sddown','sdcoast','sdbay','california'],...Object.fromEntries(Object.entries(destinationGroups).filter(([name])=>!Object.hasOwn(scenicGroups,name)))});
// Country-first hierarchy: existing options (Midwest, Southwest, Stargazing,
// East/West, parks...) live inside their country bundle for easy access.
const catalogHierarchy={
 USA:{'East Coast / New York':['nyc','manhattan','brooklyn','queens','bronx','staten'],California:catalogGroups.California,Northeast:catalogGroups.Northeast,Southwest:catalogGroups.Southwest,'Pacific and Mountain':catalogGroups['Pacific and Mountain'],Midwest:catalogGroups.Midwest,'South and Atlantic':catalogGroups['South and Atlantic'],'Texas and Plains':catalogGroups['Texas and Plains'],'National Parks':catalogGroups['National Parks'],'Scenic Routes and Places':catalogGroups['Scenic Routes and Places'],'Monuments and Landmarks':catalogGroups['Monuments and Landmarks']},
 Europe:{'UK and Ireland':catalogGroups['Europe · UK and Ireland'],Western:catalogGroups['Europe · Western'],Southern:catalogGroups['Europe · Southern'],'Northern and Eastern':catalogGroups['Europe · Northern and Eastern']},
 Canada:{Canada:catalogGroups.Canada},Japan:{Japan:catalogGroups.Japan},Australia:{Australia:catalogGroups.Australia},
 'Middle East':{UAE:['dubai','dubaimarina','palmjumeirah','abudhabi','sharjah'],Qatar:['doha','lusail','thepearl'],'Saudi Arabia':['riyadh','jeddah','alula'],Bahrain:['manama'],Kuwait:['kuwaitcity'],Oman:['muscat','salalah'],Jordan:['amman','petra'],Israel:['telaviv','jerusalem']},
 Singapore:{Singapore:catalogGroups.Singapore},'Hong Kong':{'Hong Kong':catalogGroups['Hong Kong']},'New Zealand':{'New Zealand':catalogGroups['New Zealand']},Taiwan:{Taiwan:catalogGroups.Taiwan},Malaysia:{Malaysia:catalogGroups.Malaysia},Brazil:{Brazil:catalogGroups.Brazil},Mexico:{Mexico:catalogGroups.Mexico},'South Africa':{'South Africa':catalogGroups['South Africa']},Argentina:{Argentina:catalogGroups.Argentina},Chile:{Chile:catalogGroups.Chile}};
const catalogNodes={stargaze:$('stargaze'),skyline:$('skylineTour'),tram:$('tramView'),palm:$('palmDive'),edge:$('edgeExperienceEntry')};
function buildCatalog(){const root=$('destinations');const state=$('regionFilter').value;root.replaceChildren();
 for(const [country,subs] of Object.entries(catalogHierarchy)){if(state!=='all'&&state!==country)continue;
  const countrySection=document.createElement('details');countrySection.className='region-group country-group';countrySection.open=state!=='all'||country==='USA';
  const count=Object.values(subs).reduce((n,keys)=>n+(keys?.length||0),0);
  const title=document.createElement('summary');title.textContent=country+' · '+count;countrySection.append(title);
  for(const [group,keys] of Object.entries(subs)){if(!keys?.length)continue;
   const section=document.createElement('details');section.className='region-group';section.open=state!=='all';
   const sub=document.createElement('summary');sub.textContent=group+' · '+keys.length;section.append(sub);
   for(const key of keys){if(!places[key])continue;const b=document.createElement('button');b.className='destination'+(key===active?' active':'');b.dataset.place=key;b.textContent=places[key][0];b.onclick=()=>jump(key);section.append(b)}
   if(country==='USA'&&group==='East Coast / New York'){section.append(catalogNodes.skyline,catalogNodes.tram);section.append(catalogNodes.edge);}
   if(country==='Middle East'&&group==='UAE')section.append(catalogNodes.palm);
   countrySection.append(section);
   if(country==='USA'&&group==='East Coast / New York')countrySection.append(catalogNodes.stargaze);
  }
  root.append(countrySection)}}
function buildStarCatalog(){const root=$('starDestinations');root.replaceChildren();for(const group of ['Joshua Tree Stargazing']){const section=document.createElement('details');section.className='region-group';const title=document.createElement('summary');title.textContent='Joshua Tree';section.append(title);for(const key of catalogGroups[group]){const b=document.createElement('button');b.className='destination';b.dataset.place=key;b.textContent=places[key][0];b.onclick=()=>jump(key);section.append(b);}root.append(section);}}
$('regionFilter').onchange=buildCatalog;buildCatalog();
document.querySelectorAll('[data-place]').forEach(el=>el.onclick=()=>jump(el.dataset.place));const landmarkAliases=[{name:'Burj Khalifa, Dubai, UAE',lon:55.2744,lat:25.1972,aliases:['burj khalifa','burj kalifa','burj qualifa','bootsqualifa','burjkhalifa','burj khalifa tower']},{name:'Burj Al Arab, Dubai, UAE',lon:55.1853,lat:25.1412,aliases:['burj al arab','burj arab']},{name:'Sheikh Zayed Grand Mosque, Abu Dhabi, UAE',lon:54.474,lat:24.4128,aliases:['sheikh zayed mosque','grand mosque abu dhabi']},{name:'Eiffel Tower, Paris, France',lon:2.2945,lat:48.8584,aliases:['eiffel tower','ifel tower']},{name:'Statue of Liberty, New York, USA',lon:-74.0445,lat:40.6892,aliases:['statue of liberty']},{name:'Tokyo Skytree, Japan',lon:139.8107,lat:35.7101,aliases:['tokyo skytree']},{name:'Sydney Opera House, Australia',lon:151.2153,lat:-33.8568,aliases:['sydney opera house']}];
let typedEpoch=0,typedTimer,typedAbort,typedFirst=null;
function searchNorm(q){return q.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
function landmarkMatches(q){const n=searchNorm(q);return landmarkAliases.map(p=>({p,score:Math.max(...p.aliases.map(a=>{const x=searchNorm(a);return x===n?1:x.includes(n)&&n.length>=3?.9:similarity(n,x)}))})).filter(x=>x.score>=.72).sort((a,b)=>b.score-a.score);}
function rememberSearchPoint(p){const key='__search_destination';places[key]=[p.name||'Search destination',p.lon,p.lat,p.zoom||16];active=key;status(places[key][0]);}
function flySearchPoint(p){if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();if(palmDiveRunning)stopPalmDive();if(skylineTourRunning)stopSkylineTour();if(viewLighting==='stargaze'){viewLighting='day';applyNight();}rememberSearchPoint(p);scheduleLiveSky(p.lon,p.lat);if(mode==='photo'&&viewer){beginPriorityFlight(8000);schedulePriorityFlightEnd(4500);applyTileDetail();viewer.camera.cancelFlight();terrainFlight(p.lon,p.lat,200,new Cesium.HeadingPitchRange(-.45,-.65,1800),1.2);}else if(map){map.stop();map.flyTo({center:[p.lon,p.lat],zoom:16,pitch:tilted?62:0});}else{showFallbackMap([p.name,p.lon,p.lat,16]);}if($('atlasShell').classList.contains('compact'))showPanel(false);}
function searchButton(root,name,action){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{++typedEpoch;typedAbort?.abort();clearTimeout(typedTimer);root.hidden=true;$('search').value=name;action();};root.append(b);return b;}
function typedSearch(){const q=$('search').value.trim(),root=$('searchResults'),epoch=++typedEpoch;typedAbort?.abort();clearTimeout(typedTimer);typedFirst=null;root.replaceChildren();root.hidden=!q;if(!q)return;const n=searchNorm(q),seen=new Set();function add(name,action){const key=searchNorm(name);if(seen.has(key))return;seen.add(key);const b=searchButton(root,name,action);if(!typedFirst)typedFirst=b;}
for(const [key,tour] of Object.entries(AtlasBus.TOURS)){const names=[searchNorm(tour.name+' bus tour'),searchNorm(tour.name+' sightseeing bus')];if(names.some(x=>x===n||n.length>=5&&x.startsWith(n)))add(tour.name+' bus tour',()=>startBusTour(key));}
if(['edge','edgenyc','theedge','edgeexperience','hudsonyardsedge','observationdeck','30hudsonyards'].some(x=>x===n||n.length>=3&&x.startsWith(n)))add('Edge NYC experience',startEdgeExperience);
for(const {p} of landmarkMatches(q))add(p.name,()=>flySearchPoint(p));
const local=Object.entries(places).map(([k,p])=>({k,p,score:searchNorm(p[0]).includes(n)?1:similarity(n,searchNorm(p[0].split(',')[0]))})).filter(x=>x.score>=.72).sort((a,b)=>b.score-a.score).slice(0,8);for(const {k,p} of local)add(p[0],()=>jump(k));
if(q.length<3)return;const note=document.createElement('div');note.textContent='Searching worldwide…';root.append(note);typedTimer=setTimeout(async()=>{const ctrl=new AbortController();typedAbort=ctrl;const timer=setTimeout(()=>ctrl.abort(),10000);try{const data=await worldwideSearch(cleanDestination(q),ctrl.signal);if(epoch!==typedEpoch)return;note.remove();for(const f of rankWorldwide(cleanDestination(q),data.features||[])){if(f.geometry?.type!=='Point')continue;const [lon,lat]=f.geometry.coordinates;if(!Number.isFinite(lon)||!Number.isFinite(lat))continue;const p=f.properties||{},name=[...new Set([p.name,p.city,p.state,p.country].filter(Boolean))].join(', ');if(name)add(name,()=>flySearchPoint({name,lon,lat}));}if(!seen.size){note.textContent='No matches. Try a landmark and city name.';root.append(note);}}catch(e){if(epoch!==typedEpoch)return;note.textContent='Worldwide search unavailable. Try again.';}finally{clearTimeout(timer);}},450);}
$('search').oninput=typedSearch;$('search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if($('search').value.trim()){++typedEpoch;typedAbort?.abort();clearTimeout(typedTimer);voiceNavigate($('search').value).catch(err=>{const root=$('searchResults');root.hidden=false;root.textContent=err.message;});}}});
$('fpsSelect').value=frameChoice;$('fpsSelect').onchange=()=>{frameChoice=$('fpsSelect').value;try{localStorage.setItem('atlas-fps',frameChoice)}catch(_){}selectFrameTarget();};selectFrameTarget();probeRefresh();document.addEventListener('visibilitychange',()=>{if(!document.hidden)probeRefresh();});window.addEventListener('focus',probeRefresh);let displayProbeTimer;window.addEventListener('resize',()=>{clearTimeout(displayProbeTimer);displayProbeTimer=setTimeout(probeRefresh,500);});setInterval(()=>{if(!document.hidden)probeRefresh();},30000);$('qualitySelect').onchange=()=>{qualityChoice=$('qualitySelect').value;adaptiveRenderer.reset();effectiveQuality=qualityChoice==='auto'?initialQuality():qualityChoice;try{localStorage.setItem('california-quality',qualityChoice)}catch(_){}applyGraphics()};let viewportFrame=0;
function syncViewport(){
 if(viewportFrame)return;
 viewportFrame=requestAnimationFrame(()=>{
 viewportFrame=0;
 const vv=window.visualViewport,root=document.documentElement,shell=$('atlasShell');
 const w=Math.max(1,Math.floor(vv?.width||root.clientWidth||innerWidth));
 const h=Math.max(1,Math.floor(vv?.height||root.clientHeight||innerHeight));
 // Every UI element shares the same visible viewport rectangle, including on iOS
 // when the browser chrome, keyboard, or page zoom changes the visual viewport.
 shell.style.width=w+'px';shell.style.height=h+'px';
 shell.style.left=Math.max(0,vv?.pageLeft??window.scrollX??0)+'px';
 shell.style.top=Math.max(0,vv?.pageTop??window.scrollY??0)+'px';
 shell.classList.toggle('compact',w<=900||h<=520);
 shell.classList.toggle('short',h<=420);
 if(mode==='map')map?.resize();else if(viewer){viewer.resize();viewer.scene.requestRender();}
 });
}
window.addEventListener('resize',()=>{syncViewport();if(viewer)applyGraphics()});
window.visualViewport?.addEventListener('resize',syncViewport);
window.visualViewport?.addEventListener('scroll',syncViewport);
window.addEventListener('orientationchange',syncViewport);
window.addEventListener('pageshow',syncViewport);
syncViewport();applyGraphics();
function refreshRoadToggles(){roadsEnabled=freewayEnabled||streetEnabled;toggle('highwayLabels',freewayEnabled);if($('streetLabels'))toggle('streetLabels',streetEnabled);++roadGeneration;roadAbort?.abort();clearTimeout(roadTimer);const cached=roadCache.get(roadKey);if(cached&&mode==='photo')drawRoads(cached);else clearRoads();roadKey='';scheduleRoads();if(!roadsEnabled)roadStatus('');}
$('highwayLabels').onclick=()=>{freewayEnabled=!freewayEnabled;refreshRoadToggles()};
if($('streetLabels'))$('streetLabels').onclick=()=>{streetEnabled=!streetEnabled;refreshRoadToggles()};
$('landmarkLabels').onclick=()=>{labelsEnabled=!labelsEnabled;toggle('landmarkLabels',labelsEnabled);if(!labelsEnabled){++poiGeneration;poiAbort?.abort()}updateLabels();if(labelsEnabled)schedulePOIs()};
document.querySelectorAll('[data-lighting]').forEach(b=>b.onclick=()=>{if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();viewLighting='day';applyNight();if(liveWeather&&viewer)applyLiveSkyScene(viewer,liveWeather);});
$('liveSkyToggle').onclick=()=>{
 liveSkyEnabled=!liveSkyEnabled;
 $('liveSkyToggle').classList.toggle('on',liveSkyEnabled);
 $('liveSkyToggle').setAttribute('aria-checked',String(liveSkyEnabled));
 if(!liveSkyEnabled){$('weatherHud').hidden=true;clearLiveSkyVisuals();if(viewer){viewer.scene.globe.enableLighting=false;viewer.scene.fog.enabled=false;}}
 else{liveSkyKey='';const p=viewCenter();if(p)scheduleLiveSky(p.lon,p.lat);}
};
$('livingCityToggle').onclick=()=>{
 livingCityEnabled=!livingCityEnabled;
 $('livingCityToggle').classList.toggle('on',livingCityEnabled);
 $('livingCityToggle').setAttribute('aria-checked',String(livingCityEnabled));
 if(!livingCityEnabled){livingCityAbort?.abort();clearLivingCity();livingCityKey='';}
 else scheduleLivingCity();
};

$('freshBuildingsToggle').onclick=()=>{
 freshBuildingsEnabled=!freshBuildingsEnabled;
 $('freshBuildingsToggle').classList.toggle('on',freshBuildingsEnabled);
 $('freshBuildingsToggle').setAttribute('aria-checked',String(freshBuildingsEnabled));
 syncFreshBuildings();
};
buildStarCatalog();syncLighting();
$('openPanel').onclick=()=>showPanel(!$('panel').classList.contains('open'));$('closePanel').onclick=()=>{showPanel(false);$('openPanel').focus({preventScroll:true})};$('perspective').onclick=()=>{if(busActive())return;if(edgeActive())return;tilted=!tilted;toggle('perspective',tilted);if(mode==='map')map?.easeTo({pitch:tilted?62:0,bearing:tilted?-28:0});else if(viewer){viewer.camera.cancelFlight();viewer.camera.setView({orientation:{heading:viewer.camera.heading,pitch:tilted?-.8:-Math.PI/2,roll:0}})}};
$('modalClose').onclick=()=>modal(false);$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))modal(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('modalBackdrop').hidden)modal(false);else if($('panel').classList.contains('open')){showPanel(false);$('openPanel').focus({preventScroll:true})}}});$('startCesium').onclick=()=>photo();$('zoomIn').onclick=()=>edgeActive()?undefined:skylineTourRunning?setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,.3)):mode==='photo'?viewer?.camera.zoomIn(250):map?.zoomIn();$('zoomOut').onclick=()=>edgeActive()?undefined:skylineTourRunning?setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,-.3)):mode==='photo'?viewer?.camera.zoomOut(250):map?.zoomOut();$('reset').onclick=()=>edgeActive()?undefined:mode==='photo'?jump(active):map?.easeTo({bearing:0});let recognition=null,voiceGeneration=0,voiceSearchAbort=null;

function streetNorm(s){return s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\bp\s*c\s*h\b/g,'pacific coast highway').replace(/\b(?:avenue|ave|street|st|boulevard|blvd|road|rd|highway|hwy|drive|dr|lane|ln|freeway|fwy)\b/g,'').replace(/[^\p{L}\p{N}]/gu,'');}
function similarity(a,b){if(!a||!b)return 0;let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(row[j]+1,n[j-1]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=n;}return 1-row[b.length]/Math.max(a.length,b.length);}
function streetScore(a,b){a=streetNorm(a);b=streetNorm(b);const sound=s=>s.replace(/^x/,'z').replace(/ph/g,'f').replace(/c(?=[ei])/g,'s').replace(/[ckq]/g,'k').replace(/[aeiouyw]/g,'').replace(/(.)\1+/g,'$1');const x=sound(a),y=sound(b);return Math.max(similarity(a,b),x.length>=3&&y.length>=3?.88*similarity(x,y):0);}
function parseIntersection(q){const m=q.replace(/^(?:the\s+)?(?:intersection|corner|junction)\s+of\s+/i,'').match(/^(.+?)(?:\s+and\s+|\s*&\s*|\s+at\s+)(.+)$/i);if(!m)return null;const p=m[2].split(/,\s*|\s+in\s+/i);return {a:m[1].trim(),b:p.shift().trim(),city:p.join(', ').trim()};}
function rankIntersections(elements,a,b){const nodes=new Map(),hits=[];for(const w of elements){if(w.type!=='way'||!w.nodes||!w.geometry)continue;const names=[w.tags?.name,w.tags?.alt_name,w.tags?.ref,w.tags?.['name:en']].filter(Boolean).flatMap(n=>n.split(';'));if(!names.length)continue;const scores=[a,b].map(q=>Math.max(...names.map(n=>streetScore(q,n))));if(Math.max(...scores)<.65)continue;for(let i=0;i<w.nodes.length;i++){const p=w.geometry[i];if(!p)continue;const id=w.nodes[i];if(!nodes.has(id))nodes.set(id,[[],[]]);for(let j=0;j<2;j++)if(scores[j]>=.65)nodes.get(id)[j].push({id:w.id,name:names[0],score:scores[j],lat:p.lat,lon:p.lon});}}for(const pair of nodes.values())for(const x of pair[0])for(const y of pair[1]){if(x.id===y.id||streetNorm(x.name)===streetNorm(y.name))continue;const label=x.name+' & '+y.name,score=(x.score+y.score)/2;if(!hits.some(h=>h.label===label&&Math.hypot(h.lat-x.lat,h.lon-x.lon)<.001))hits.push({...x,label,score});}return hits.sort((a,b)=>b.score-a.score);}
async function navigateIntersection(p,signal,generation){let c=viewCenter();if(p.city){const r=await fetch('https://photon.komoot.io/api/?limit=5&q='+encodeURIComponent(p.city),{signal});if(!r.ok)throw Error('City lookup unavailable');const f=(await r.json()).features?.find(f=>f.geometry?.type==='Point');if(!f)throw Error('City not found');const [lon,lat]=f.geometry.coordinates;c={lon,lat,range:15000};}if(!c?.range)throw Error('Specify a city for the intersection');const query='[out:json][timeout:25];way(around:'+(p.city?12000:5000)+','+c.lat+','+c.lon+')[highway][name];out geom;';const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),signal});if(!r.ok)throw Error('Street lookup unavailable');const hits=rankIntersections((await r.json()).elements||[],p.a,p.b);if(generation!==voiceGeneration)return;if(!hits.length)throw Error('No connected intersection found. Try full street names and city.');let best=hits[0];if(best.score<.95||hits[1]?.score>=best.score-.08){const options=hits.filter(h=>h.score>=best.score-.12).slice(0,5);const choice=prompt('Confirm intersection by number:\n'+options.map((h,i)=>(i+1)+'. '+h.label+' ('+h.lat.toFixed(4)+', '+h.lon.toFixed(4)+')').join('\n'),'1');if(choice===null)return;best=options[Number(choice)-1];if(!best)throw Error('Invalid selection');}if(mode==='photo'&&viewer){viewer.camera.cancelFlight();viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(best.lon,best.lat),80),{offset:new Cesium.HeadingPitchRange(-.45,-.8,650),duration:1.4});}else if(map){map.stop();map.flyTo({center:[best.lon,best.lat],zoom:17,pitch:tilted?62:0});}status(best.label);}

function resolveVoiceDestination(q){
 const norm=x=>x.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const n=norm(q),aliases={nyc:'nyc'};
 if(Object.hasOwn(aliases,n)&&places[aliases[n]])return aliases[n];
 const entries=Object.entries(places);
 const exact=entries.filter(([k,v])=>norm(k)===n||norm(v[0])===n);
 if(exact.length===1)return exact[0][0];
 if(exact.length>1)return exact.find(([k])=>norm(k)===n)?.[0]||null;
 const short=entries.filter(([k,v])=>norm(v[0].split(/[,·]/)[0])===n);
 return short.length===1?short[0][0]:null;
}
async function worldwideSearch(q,signal){let data;try{const r=await fetch('https://photon.komoot.io/api/?limit=15&q='+encodeURIComponent(q),{signal});if(!r.ok)throw Error('Place search unavailable');data=await r.json();}catch(e){if(signal.aborted)throw e;}if(!data?.features?.length){const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=10&name='+encodeURIComponent(q),{signal});if(!r.ok)throw Error('Worldwide search unavailable');const d=await r.json();data={features:(d.results||[]).map(p=>({geometry:{type:'Point',coordinates:[p.longitude,p.latitude]},properties:{name:p.name,state:p.admin1,country:p.country}}))};}return data;}
function rankWorldwide(q,features){const words=q.toLowerCase().replace(/,/g,' ').split(/\s+/).filter(Boolean);const score=f=>{const p=f.properties||{},name=String(p.name||'').toLowerCase(),context=[p.name,p.city,p.county,p.state,p.country].join(' ').toLowerCase();return words.filter(w=>context.includes(w)).length*4+(q.toLowerCase().startsWith(name)?5:0);};return features.filter(f=>f.geometry?.type==='Point'&&f.properties?.name&&f.geometry.coordinates?.length>=2&&f.geometry.coordinates.every(Number.isFinite)&&Math.abs(f.geometry.coordinates[0])<=180&&Math.abs(f.geometry.coordinates[1])<=90).sort((a,b)=>score(b)-score(a));}
function cleanDestination(raw){return raw.trim().replace(/^(?:hey atlas[, ]+)?(?:please\s+)?(?:(?:can|could|would) you\s+)?(?:go to|take me to|fly(?: me)? to|navigate to|show me|visit|find|search for|let's go to)\s+/i,'').replace(/\s+please[.!?]*$/i,'').replace(/[.!?]+$/,'').trim();}
async function voiceNavigate(raw){if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();if(palmDiveRunning)stopPalmDive();if(skylineTourRunning)stopSkylineTour();++cameraNavigationEpoch;
 const generation=++voiceGeneration;voiceSearchAbort?.abort();
 const q=cleanDestination(raw);
 if(!q)return;
 for(const [key,tour] of Object.entries(AtlasBus.TOURS)){if(searchNorm(q)===searchNorm(tour.name+' bus tour')){startBusTour(key);return;}}
 if(['edge','edgenyc','theedge','edgeexperience','hudsonyardsedge','30hudsonyards'].includes(searchNorm(q))){startEdgeExperience();return;}
 const matches=landmarkMatches(q),landmark=matches[0];if(landmark&&landmark.score===1){flySearchPoint(landmark.p);return;}
 const found=resolveVoiceDestination(q);if(found){jump(found);return;}
 const controller=new AbortController();voiceSearchAbort=controller;
 const intersection=parseIntersection(q);
 const timer=setTimeout(()=>controller.abort(),intersection?40000:12000);
 try{
 if(intersection){await navigateIntersection(intersection,controller.signal,generation);return;}
 const data=await worldwideSearch(q,controller.signal);
 if(generation!==voiceGeneration)return;
 const features=(data.features||[]).filter(f=>f.geometry?.type==='Point');
 const words=q.toLowerCase().replace(/,/g,' ').split(/\s+/).filter(Boolean);
 const score=f=>{const p=f.properties||{},name=String(p.name||'').toLowerCase(),context=[p.name,p.city,p.county,p.state,p.country].join(' ').toLowerCase();return words.filter(w=>context.includes(w)).length*4+(q.toLowerCase().startsWith(name)?5:0);};
 const ranked=rankWorldwide(q,features);let f=ranked[0];if(!f)throw Error('Destination not found');const label=f=>[...new Set([f.properties.name,f.properties.city,f.properties.state,f.properties.country].filter(Boolean))].join(', ');const exact=searchNorm(f.properties.name)===searchNorm(q)||searchNorm(label(f))===searchNorm(q);if(!exact||ranked.slice(1).some(x=>score(x)>=score(f)-2&&Math.hypot(x.geometry.coordinates[0]-f.geometry.coordinates[0],x.geometry.coordinates[1]-f.geometry.coordinates[1])>.05)){const options=ranked.slice(0,5);const choice=prompt('Confirm destination:\n'+options.map((x,i)=>(i+1)+'. '+label(x)).join('\n'),'1');if(choice===null)return;f=options[Number(choice)-1];if(!f)throw Error('Invalid destination selection');}if(generation!==voiceGeneration)return;
 const [lon,lat]=f.geometry.coordinates;if(!Number.isFinite(lon)||!Number.isFinite(lat))throw Error('Invalid location');
 rememberSearchPoint({name:label(f),lon,lat});const p=f.properties||{},extent=p.extent,water=/water|lake|reservoir|bay|sea|ocean/i.test([p.osm_key,p.osm_value,p.type].join(' '));
 let bounds=null;if(Array.isArray(extent)&&extent.length===4&&extent.every(Number.isFinite)){const [a,b,c,d]=extent;bounds=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];if(bounds[2]-bounds[0]<.0001||bounds[3]-bounds[1]<.0001)bounds=null;}
 if(mode==='photo'&&viewer){viewer.camera.cancelFlight();
 if(bounds){viewer.camera.flyTo({destination:Cesium.Rectangle.fromDegrees(...bounds),duration:1.4});}
 else{terrainFlight(lon,lat,water?5000:200,new Cesium.HeadingPitchRange(-.45,water?-.65:-.8,water?18000:1800),1.4);}}
 else if(map){map.stop();if(bounds)map.fitBounds([[bounds[0],bounds[1]],[bounds[2],bounds[3]]],{padding:50,pitch:0});else map.flyTo({center:[lon,lat],zoom:water?10:15,pitch:tilted?62:0});}else showFallbackMap(places[active]);
 }catch(e){if(generation!==voiceGeneration)return;throw e;}finally{clearTimeout(timer);}
}
const voiceButton=$('voiceNavigate');
let micPermissionPending=null;
function requestMicrophonePermission(){
 if(micPermissionPending)return micPermissionPending;
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return Promise.resolve('unsupported');
 micPermissionPending=(async()=>{
  try{
   if(navigator.permissions?.query){try{const p=await navigator.permissions.query({name:'microphone'});if(p.state==='granted')return 'granted';if(p.state==='denied')return 'denied';}catch(_){}}
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   stream.getTracks().forEach(track=>track.stop());
   return 'granted';
  }catch(e){return e.name==='NotAllowedError'?'denied':e.name==='NotFoundError'?'missing':'unavailable';}
 })().finally(()=>{micPermissionPending=null;});
 return micPermissionPending;
}
function microphoneNotice(state){
 if(!voiceButton)return;
 if(state==='granted'){voiceButton.title='Speak a destination';return;}
 voiceButton.title=state==='unsupported'?'Microphone access unavailable. Open in Safari or Chrome.':state==='missing'?'No microphone detected.':'Tap microphone to enable voice navigation. Check browser permissions if blocked.';
}
function startupMicrophone(){if(!voiceButton)return;requestMicrophonePermission().then(microphoneNotice);}

function voiceState(on,title){voiceButton.setAttribute('aria-pressed',String(on));voiceButton.style.color=on?'#ff6262':'';voiceButton.title=title;voiceButton.setAttribute('aria-label',title);}
function voiceFallback(message){const q=window.prompt(message+' Enter a destination instead:');if(q?.trim())voiceNavigate(q).catch(e=>alert(e.message));}
if(voiceButton)voiceButton.onclick=()=>{
 const Speech=window.webkitSpeechRecognition||window.SpeechRecognition;
 if(!Speech){voiceFallback('Speech recognition is unavailable in this browser. Open this link in Safari or Chrome for voice navigation.');return;}
 if(recognition){const previous=recognition;recognition=null;try{previous.abort();}catch(_){}voiceState(false,'Speak a destination');}
 const r=new Speech();recognition=r;r.lang=navigator.language?.startsWith('en')?navigator.language:'en-US';r.interimResults=false;r.maxAlternatives=5;
 let heard=false,failed='',cancelled=false;
 const reset=()=>{if(recognition===r){recognition=null;voiceState(false,'Speak a destination');}};
 voiceState(true,'Listening for a destination');
 r.onresult=e=>{if(recognition!==r)return;const alternatives=Array.from(e.results[0],x=>x.transcript).filter(Boolean);const q=alternatives.find(x=>{const n=cleanDestination(x);return resolveVoiceDestination(n)||landmarkMatches(n).some(m=>m.score===1);})||alternatives[0];if(!q||heard)return;heard=true;reset();try{r.stop();}catch(_){}voiceNavigate(q).catch(err=>alert('Destination search failed: '+err.message));};
 r.onerror=e=>{if(recognition!==r)return;failed=e.error;reset();if(failed==='not-allowed'||failed==='service-not-allowed'){requestMicrophonePermission().then(state=>{microphoneNotice(state);alert(state==='granted'?'Microphone enabled. Tap the microphone again to speak.':'Voice access is blocked. Allow microphone access in browser settings, or open AerialView directly in Safari or Chrome.');});}else if(failed!=='aborted')alert('Voice recognition: '+failed+'. Check microphone permission and try again.');};
 r.onend=()=>{if(recognition!==r)return;reset();if(!heard&&!failed&&!cancelled)voiceButton.title='No speech received. Tap to try again.';};
 try{r.start();}catch(e){reset();alert('Could not start microphone: '+e.message);}
};
startupMicrophone();
(async()=>{chip('CONNECTING PHOTO 3D');status('Connecting to photorealistic Cesium ion…');for(let attempt=0;attempt<3&&mode!=='photo';attempt++){const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),5000);try{const response=await fetch('/api/cesium-config',{cache:'no-store',signal:controller.signal});clearTimeout(timeout);if(response.ok){const data=await response.json();if(typeof data.token==='string'&&data.token.trim()){configuredToken=data.token.trim();await photo(configuredToken,{automatic:true});break;}}}catch(e){clearTimeout(timeout);}if(mode!=='photo')await new Promise(resolve=>setTimeout(resolve,1200));}if(mode!=='photo'&&!photoBusy){chip('PHOTO 3D UNAVAILABLE');status('Photorealistic Cesium ion could not start.');modal(true);$('modalStatus').textContent=configuredToken?('Configured Cesium ion token was rejected: '+lastPhotoError):'No Cesium ion token was returned by /api/cesium-config. Check CESIUM_ION_TOKEN in Vercel Production env and redeploy.';}})();


/* Shoreline foam: OSM coastline polylines, animated alpha. No custom shaders. */
function wireShorelineFoam(v){
 const C=Cesium;let entities=[],ctrl=null,cacheKey='',timer=null,epoch=0;
 const clear=()=>{for(const e of entities)v.entities.remove(e);entities=[];};
 const enabled=()=>!busActive()&&!edgeActive()&&mode==='photo'&&viewLighting==='day'&&!document.hidden&&!priorityFlightActive()&&v.camera.positionCartographic.height<12000;
 foamClear=clear;
 async function refresh(){
  if(!enabled()){clear();cacheKey='';return;}
  const c=viewCenter();if(!c||!Number.isFinite(c.lon))return;
  const h=v.camera.positionCartographic.height,radius=Math.round(Math.max(2000,Math.min(8000,h*1.2)));
  const key=Math.round(c.lon*50)+':'+Math.round(c.lat*50)+':'+radius;
  if(key===cacheKey)return;cacheKey=key;const my=++epoch;
  ctrl?.abort();ctrl=new AbortController();
  const q='[out:json][timeout:20];way(around:'+radius+','+c.lat+','+c.lon+')[natural=coastline];out geom;';
  try{
   let r=null;
   for(const ep of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){
    try{r=await fetch(ep,{method:'POST',body:new URLSearchParams({data:q}),signal:ctrl.signal});if(r.ok)break;}catch(e){if(e.name==='AbortError')throw e;}
   }
   if(!r||!r.ok)throw Error('coastline unavailable');
   const data=await r.json();if(my!==epoch||!enabled())return;
   clear();
   for(const way of (data.elements||[]).slice(0,40)){
    const pts=(way.geometry||[]).filter(g=>Number.isFinite(g.lon)&&Number.isFinite(g.lat));
    if(pts.length<2)continue;
    const positions=C.Cartesian3.fromDegreesArrayHeights(pts.flatMap(g=>[g.lon,g.lat,6]));
    [[24,.35,0],[14,.55,1.4],[7,.85,2.8]].forEach(([width,base,phase])=>{
     entities.push(v.entities.add({polyline:{positions,width,clampToGround:false,
      material:new C.ColorMaterialProperty(new C.CallbackProperty(()=>C.Color.WHITE.withAlpha(base*(0.45+0.55*Math.abs(Math.sin(performance.now()/1400+phase)))),false)),
      distanceDisplayCondition:new C.DistanceDisplayCondition(0,14000)}}));
    });
   }
  }catch(e){if(e.name!=='AbortError')cacheKey='';}
 }
 const schedule=()=>{clearTimeout(timer);timer=setTimeout(refresh,400);};
 v.camera.moveEnd.addEventListener(schedule);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else schedule();});
 schedule();
}

/* Ocean-only overlay (disabled, kept for reference): OpenMapTiles water polygons, never a rectangular sea plane. */
function wireCoastalWaves(v){
 const C=Cesium, cache=new Map(), shown=new Map();let timer,controller,epoch=0,metaPromise,material,lastKey='';
 const clear=()=>{++epoch;controller?.abort();clearTimeout(timer);lastKey='';for(const group of shown.values())for(const p of group)v.scene.primitives.remove(p);shown.clear();};
 const enabled=()=>!busActive()&&!edgeActive()&&!surfFailed&&mode==='photo'&&viewLighting==='day'&&!document.hidden&&!!tiles&&v.camera.positionCartographic.height<18000;
 function waveMaterial(){
  if(material)return material;
  material=new C.Material({fabric:{type:'AtlasSurf',uniforms:{time:0.0,strength:1.0},source:`
czm_material czm_getMaterial(czm_materialInput materialInput){
 czm_material m=czm_getDefaultMaterial(materialInput);
 vec2 p=materialInput.st;
 float phase=p.x*95.0+p.y*43.0-time*1.8;
 float secondary=p.x*163.0-p.y*79.0-time*2.4;
 float crest=sin(phase+0.28*sin(secondary));
 float foam=smoothstep(0.82,0.99,crest)*smoothstep(-0.45,0.65,sin(secondary));
 m.diffuse=mix(vec3(0.035,0.22,0.29),vec3(0.83,0.94,0.96),foam);
 m.normal=normalize(vec3(0.24*cos(phase),0.14*cos(secondary),1.0));
 m.specular=0.55;
 m.shininess=32.0;
 m.alpha=mix(0.68,0.94,foam)*strength;
 return m;
}`},translucent:true});
  return material;
 }
 async function metadata(){
  if(!metaPromise)metaPromise=(async()=>{const s=await fetch('https://tiles.openfreemap.org/styles/liberty').then(r=>{if(!r.ok)throw Error('Ocean style unavailable');return r.json()});const src=s.sources.openmaptiles||Object.values(s.sources).find(x=>x.type==='vector');return src.tiles?src:fetch(src.url).then(r=>{if(!r.ok)throw Error('Ocean metadata unavailable');return r.json()});})().catch(e=>{metaPromise=null;throw e});
  return metaPromise;
 }
 async function tilePolygons(z,x,y,signal){
  const key=z+'/'+x+'/'+y;if(cache.has(key))return cache.get(key);
  const [meta,{VectorTile},{default:Pbf}]=await Promise.all([metadata(),import('https://esm.sh/@mapbox/vector-tile@2.0.4'),import('https://esm.sh/pbf@4.0.1')]);
  const r=await fetch(meta.tiles[0].replace('{z}',z).replace('{x}',x).replace('{y}',y),{signal});if(!r.ok)throw Error('Ocean tile '+r.status);
  const layer=new VectorTile(new Pbf(new Uint8Array(await r.arrayBuffer()))).layers.water,polys=[];
  if(layer)for(let i=0;i<layer.length;i++){const f=layer.feature(i);if(!['ocean','sea'].includes(f.properties.class))continue;const g=f.toGeoJSON(x,y,z).geometry;for(const p of g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[])if(p[0]?.length>=4)polys.push(p);}
  cache.set(key,polys);if(cache.size>48)cache.delete(cache.keys().next().value);return polys;
 }
 function surfGeometry(polys,z,tx,ty){
  const n=2**z,west=tx/n*360-180,east=(tx+1)/n*360-180;
  const tileLat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI;
  const north=tileLat(ty),south=tileLat(ty+1);
  const positions=[],normals=[],uv=[],indices=[];
  const inside=(p,r)=>{let hit=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
  for(const poly of polys)for(const ring of poly){
   for(let i=1;i<ring.length;i++){
    const a=ring[i-1],b=ring[i],eps=0.00003;
    if([west,east].some(q=>Math.abs(a[0]-q)<eps&&Math.abs(b[0]-q)<eps)||[north,south].some(q=>Math.abs(a[1]-q)<eps&&Math.abs(b[1]-q)<eps))continue;
    const cos=Math.max(.1,Math.cos((a[1]+b[1])*Math.PI/360)),dx=(b[0]-a[0])*111320*cos,dy=(b[1]-a[1])*111320,L=Math.hypot(dx,dy);if(L<3)continue;
    let nx=-dy/L,ny=dx/L;const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    const wet=(p)=>inside(p,poly[0])&&!poly.slice(1).some(r=>inside(p,r));
    const test=(sign)=>wet([mid[0]+sign*nx*5/(111320*cos),mid[1]+sign*ny*5/111320]);
    if(!test(1)){if(!test(-1))continue;nx=-nx;ny=-ny;}
    const cols=Math.min(100,Math.ceil(L/8)),rows=40,base=positions.length/3;
    if(base+((cols+1)*(rows+1))>55000)break;
    for(let j=0;j<=cols;j++){
     const f=j/cols,lon=a[0]+(b[0]-a[0])*f,lat=a[1]+(b[1]-a[1])*f;
     const origin=C.Cartesian3.fromDegrees(lon,lat,3),off=C.Cartesian3.fromDegrees(lon+nx/(111320*cos),lat+ny/111320,3);
     const dir=C.Cartesian3.normalize(C.Cartesian3.subtract(off,origin,new C.Cartesian3()),new C.Cartesian3());
     for(let k=0;k<=rows;k++){const d=2+k;const p=C.Cartesian3.fromDegrees(lon+nx*d/(111320*cos),lat+ny*d/111320,3);positions.push(p.x,p.y,p.z);normals.push(dir.x,dir.y,dir.z);uv.push(j*L/cols,d);}
    }
    for(let j=0;j<cols;j++)for(let k=0;k<rows;k++){const q=base+j*(rows+1)+k;indices.push(q,q+1,q+rows+1,q+1,q+rows+2,q+rows+1);}
   }
  }
  if(!indices.length)return null;
  return new C.Geometry({attributes:{position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE,componentsPerAttribute:3,values:new Float64Array(positions)}),normal:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.FLOAT,componentsPerAttribute:3,values:new Float32Array(normals)}),st:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.FLOAT,componentsPerAttribute:2,values:new Float32Array(uv)})},indices:new Uint16Array(indices),primitiveType:C.PrimitiveType.TRIANGLES,boundingSphere:C.BoundingSphere.fromVertices(positions)});
 }
 function surfAppearance(){
  const mat=new C.Material({fabric:{type:'AtlasBreakingSurf',uniforms:{surfTime:0.0},source:`
czm_material czm_getMaterial(czm_materialInput materialInput){czm_material m=czm_getDefaultMaterial(materialInput);m.diffuse=vec3(0.1+0.01*sin(surfTime));return m;}`},translucent:true});
  return new C.Appearance({material:mat,translucent:true,closed:false,renderState:{depthTest:{enabled:true},depthMask:false,cull:{enabled:false},blending:C.BlendingState.ALPHA_BLEND},vertexShaderSource:`
in vec3 position3DHigh;
in vec3 position3DLow;
in vec3 normal;
in vec2 st;
in float batchId;
uniform float surfTime;
out float vFoam;
out float vHeight;
void main(){
 vec4 p=czm_computePosition();
 vec3 up=normalize(position3DHigh+position3DLow);
 float d=st.y;
 float envelope=smoothstep(2.0,7.0,d)*(1.0-smoothstep(22.0,42.0,d));
 float phase=d*0.52+surfTime*2.5+0.16*sin(st.x*0.09);
 float crest=sin(phase);
 float amp=1.65*envelope;
 float curl=amp*1.35*cos(phase);
 float h=amp*(crest+0.18*sin(2.0*phase));
 vec3 displacement=up*h+normal*curl;
 p.xyz+=displacement;
 vFoam=smoothstep(0.65,0.96,crest)*envelope;
 vHeight=h;
 gl_Position=czm_modelViewProjectionRelativeToEye*p;
}`,fragmentShaderSource:`
in float vFoam;
in float vHeight;
void main(){
 czm_materialInput mi; mi.st=vec2(vFoam,vHeight); czm_material baseMaterial=czm_getMaterial(mi);
 vec3 water=mix(vec3(0.025,0.28,0.34)+baseMaterial.diffuse*0.01,vec3(0.95,0.98,1.0),vFoam);
 out_FragColor=vec4(water,0.55+0.43*vFoam);
}`});
 }
 function geometry(polys){
  const ring=r=>C.Cartesian3.fromDegreesArray(r.slice(0,-1).flatMap(p=>p.slice(0,2)));
  return polys.map(p=>new C.GeometryInstance({geometry:new C.PolygonGeometry({polygonHierarchy:new C.PolygonHierarchy(ring(p[0]),p.slice(1).filter(r=>r.length>=4).map(r=>new C.PolygonHierarchy(ring(r)))),height:2.8,vertexFormat:C.EllipsoidSurfaceAppearance.VERTEX_FORMAT,granularity:C.Math.toRadians(.005)})}));
 }
 async function refresh(){
  if(!enabled()){clear();return;}
  const p=viewCenter();if(!p||Math.abs(p.lat)>85)return;
  const h=v.camera.positionCartographic.height,z=h<2500?14:h<7000?13:12,n=2**z;
  const x=Math.floor((p.lon+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(p.lat*Math.PI/180))/Math.PI)/2*n);
  const key=z+'/'+x+'/'+y;if(key===lastKey)return;lastKey=key;
  controller?.abort();controller=new AbortController();const signal=controller.signal,e=++epoch;
  const jobs=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(y+dy>=0&&y+dy<n)jobs.push([(x+dx+n)%n,y+dy]);
  const wanted=new Set(jobs.map(([a,b])=>z+'/'+a+'/'+b));
  for(const [k,primitive] of shown)if(!wanted.has(k)){for(const p of primitive)v.scene.primitives.remove(p);shown.delete(k);}
  for(let i=0;i<jobs.length;i+=3){
   const results=await Promise.allSettled(jobs.slice(i,i+3).map(async([a,b])=>({k:z+'/'+a+'/'+b,polys:await tilePolygons(z,a,b,signal)})));
   if(e!==epoch||signal.aborted||!enabled())return;
   for(const result of results){if(result.status==='rejected'){lastKey='';continue;}const {k,polys}=result.value;if(shown.has(k)||!polys.length)continue;
    try{const primitive=new C.Primitive({geometryInstances:geometry(polys),appearance:new C.EllipsoidSurfaceAppearance({aboveGround:true,material:waveMaterial(),translucent:true}),asynchronous:true});v.scene.primitives.add(primitive);shown.set(k,[primitive]);}catch(err){console.warn('Ocean geometry skipped',err);}
   }
  }
 }
 const schedule=(delay=350)=>{clearTimeout(timer);timer=setTimeout(async()=>{try{await refresh();}catch(e){lastKey='';console.warn('Ocean overlay unavailable',e);}if(enabled()&&!lastKey)schedule(3000);},delay);};
 v.camera.moveEnd.addEventListener(()=>schedule());
 let wasEnabled=false;
 let surfFailed=false;
 v.scene.renderError.addEventListener((scene,error)=>{if(!shown.size||surfFailed)return;surfFailed=true;console.warn('Coastal rendering disabled after GPU error',error);clear();setTimeout(()=>{if(!v.isDestroyed())v.useDefaultRenderLoop=true;},0);});
 v.scene.preRender.addEventListener(()=>{const on=enabled();if(on&&material){material.uniforms.time=performance.now()/1000;const h=v.camera.positionCartographic.height;material.uniforms.strength=h<2500?1:h<7000?.75:.45;}if(on)for(const group of shown.values())for(const p of group)if(p.appearance?.material?.uniforms?.surfTime!==undefined)p.appearance.material.uniforms.surfTime=performance.now()/1000;if(on!==wasEnabled){wasEnabled=on;if(on)schedule();else clear();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else schedule()});
}

function binocularRange(magnification){return 7200/Math.max(1,Math.min(4,magnification));}
function nextBinocularMagnification(current,delta){return Math.max(1,Math.min(4,current*Math.exp(delta)));}
const SKYLINE_SONG_ID='a-bCVe5PR8E';
let skylineTourFrame=0,skylineTourRunning=false,skylineAudio=null,skylineRotorGain=null;
let skylineMagnification=1,skylineTargetMagnification=1,skylineLookHeading=0,skylineLookPitch=0;
let skylineTargetLookHeading=0,skylineTargetLookPitch=0;const skylinePointers=new Map();let skylinePinchDistance=0;
function updateBinocularOverlay(){
 const overlay=$('binocularOverlay'),active=skylineTourRunning&&skylineTargetMagnification>1.08;
 overlay.hidden=!active;if(!active)return;
 const w=window.innerWidth,h=window.innerHeight,r=Math.min(w*.42,h*.30),cy=h*.42,offset=r*.58;
 const left=w/2-offset,right=w/2+offset;
 const maskRect=$('binocularMaskRect');maskRect.setAttribute('width',w);maskRect.setAttribute('height',h);
 for(const [id,cx] of [['binocularLensLeft',left],['binocularLensRight',right],['binocularCutoutLeft',left],['binocularCutoutRight',right]]){const lens=$(id);lens.setAttribute('cx',cx);lens.setAttribute('cy',cy);lens.setAttribute('r',r);}
 $('binocularReticle').setAttribute('d',`M${w/2-18} ${cy}H${w/2-6}M${w/2+6} ${cy}H${w/2+18}M${w/2} ${cy-18}V${cy-6}M${w/2} ${cy+6}V${cy+18}`);
 $('binocularLabel').textContent=`${skylineTargetMagnification.toFixed(1)}× · Manhattan`;
 const b=$('binocularButton');b.setAttribute('aria-pressed',String(active));b.textContent=active?'Lower binoculars':'Binoculars';
}
function setBinocularMagnification(value){skylineTargetMagnification=Math.max(1,Math.min(4,value));tourDetailBoost=Math.min(1.8,skylineTargetMagnification);applyTileDetail();updateBinocularOverlay();}
let skylinePlayer=null,skylinePlayerReady=false,skylineSongWanted=false;
function loadSkylineMusic(){
 skylinePlayerReady=false;
 $('skylineMusicPlayer').innerHTML='<div id="skylineYoutube"></div>';
 const create=()=>{
   if(!skylineTourRunning||!window.YT?.Player)return;
   skylinePlayer=new YT.Player('skylineYoutube',{
     videoId:SKYLINE_SONG_ID,
     playerVars:{autoplay:1,mute:1,playsinline:1,rel:0,loop:1,playlist:SKYLINE_SONG_ID},
     events:{
       onReady:e=>{skylinePlayerReady=true;e.target.mute();e.target.playVideo();if(skylineSongWanted){e.target.unMute();e.target.setVolume(100);e.target.playVideo();}},
       onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING&&skylineSongWanted){const play=$('skylinePlaySong');play.textContent='♪ Playing';setTimeout(()=>{if(skylineTourRunning)play.hidden=true;},1200);}}
     }
   });
 };
 if(window.YT?.Player)create();
 else{
   const previous=window.onYouTubeIframeAPIReady;
   window.onYouTubeIframeAPIReady=()=>{previous?.();create();};
   if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){
     const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';document.head.append(script);
   }
 }
}
function playSkylineSong(){
 skylineSongWanted=true;
 const play=$('skylinePlaySong');play.textContent='Song starting…';
 if(skylinePlayerReady&&skylinePlayer){skylinePlayer.unMute();skylinePlayer.setVolume(100);skylinePlayer.playVideo();}
 else loadSkylineMusic();
}
function stopSkylineTour(){
 skylineTourRunning=false;cancelAnimationFrame(skylineTourFrame);
 if(skylineAudio){skylineAudio.close().catch(()=>{});skylineAudio=null;skylineRotorGain=null;}
 skylineMagnification=skylineTargetMagnification=1;tourDetailBoost=1;applyTileDetail();skylineLookHeading=skylineLookPitch=skylineTargetLookHeading=skylineTargetLookPitch=0;
 skylinePointers.clear();skylinePinchDistance=0;skylineSongWanted=false;skylinePlayerReady=false;try{skylinePlayer?.destroy();}catch(_){}skylinePlayer=null;
 $('skylineMusicPlayer').innerHTML='';$('skylineHud').hidden=true;$('binocularOverlay').hidden=true;
 document.body.classList.remove('skyline-touring');
 const b=$('skylineTour');if(b){b.textContent='NYC helicopter tour';b.setAttribute('aria-pressed','false');}
 const binocular=$('binocularButton');binocular.setAttribute('aria-pressed','false');binocular.textContent='Binoculars';
 if(viewer&&mode==='photo')viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
}
function skylineRotor(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=new A();skylineAudio=a;a.resume().catch(()=>{});const buffer=a.createBuffer(1,a.sampleRate*2,a.sampleRate),samples=buffer.getChannelData(0);let low=0;for(let i=0;i<samples.length;i++){low=.96*low+.04*(Math.random()*2-1);samples[i]=low;}const noise=a.createBufferSource();noise.buffer=buffer;noise.loop=true;const filter=a.createBiquadFilter();filter.type='lowpass';filter.frequency.value=240;const gain=a.createGain();gain.gain.value=.045;skylineRotorGain=gain;const pulse=a.createOscillator();pulse.frequency.value=13;const depth=a.createGain();depth.gain.value=.025;pulse.connect(depth).connect(gain.gain);noise.connect(filter).connect(gain).connect(a.destination);noise.start();pulse.start();}catch(_){}}
function startSkylineTour(){
 if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();
 if(palmDiveRunning)stopPalmDive();

 if(skylineTourRunning){stopSkylineTour();return;}
 if(mode!=='photo'||!viewer||photoBusy){status('Enable photorealistic 3D before starting the NYC helicopter tour.');return;}
 ++cameraNavigationEpoch;++starFlightEpoch;active='manhattan';
 const v=viewer,C=Cesium;v.camera.cancelFlight();skylineTourRunning=true;
 skylineMagnification=skylineTargetMagnification=1;tourDetailBoost=1.4;applyTileDetail();skylineLookHeading=skylineLookPitch=skylineTargetLookHeading=skylineTargetLookPitch=0;
 const b=$('skylineTour');b.textContent='Stop helicopter tour';b.setAttribute('aria-pressed','true');
 showPanel(false);document.body.classList.add('skyline-touring');$('skylineHud').hidden=false;skylineSongWanted=false;const play=$('skylinePlaySong');play.hidden=false;play.textContent='▶ Play song';loadSkylineMusic();skylineRotor();updateBinocularOverlay();
 const target=C.Cartesian3.fromDegrees(-73.9855,40.7505,180);let start=0;
 const frame=now=>{
   if(!skylineTourRunning||mode!=='photo'||viewer!==v||v.isDestroyed()){stopSkylineTour();return;}
   if(!start)start=now;
   skylineMagnification+=(skylineTargetMagnification-skylineMagnification)*.08;
   skylineLookHeading+=(skylineTargetLookHeading-skylineLookHeading)*.08;
   skylineLookPitch+=(skylineTargetLookPitch-skylineLookPitch)*.08;
   const angle=(now-start)/120000*Math.PI*2;
   const sway=Math.max(0,skylineMagnification-1);
   const heading=angle+skylineLookHeading+Math.sin(now/900)*.003*sway;
   const pitch=Math.max(-.65,Math.min(-.08,-.32+skylineLookPitch+Math.cos(now/1100)*.002*sway));
   v.camera.lookAt(target,new C.HeadingPitchRange(heading,pitch,binocularRange(skylineMagnification)));
   if(skylineTargetMagnification>1.08)$('binocularSvg').style.transform=`translate(${Math.sin(now/900)*3*sway}px,${Math.cos(now/1100)*2*sway}px)`;
   v.scene.requestRender();skylineTourFrame=requestAnimationFrame(frame);
 };
 v.camera.flyToBoundingSphere(new C.BoundingSphere(target,100),{offset:new C.HeadingPitchRange(0,-.32,7200),duration:3,complete:()=>{if(skylineTourRunning)skylineTourFrame=requestAnimationFrame(frame);},cancel:()=>{if(skylineTourRunning)stopSkylineTour();}});
 status('NYC helicopter tour · Pinch or scroll for binoculars · Drag to look around');
}
$('skylineTour').onclick=startSkylineTour;
$('tramView').onclick=viewTramway;
$('stopSkylineTour').onclick=stopSkylineTour;
$('binocularButton').onclick=()=>setBinocularMagnification(skylineTargetMagnification>1.08?1:2.6);
$('skylinePlaySong').onclick=playSkylineSong;
document.addEventListener('keydown',e=>{
 if(!skylineTourRunning)return;
 if(e.key==='Escape')stopSkylineTour();
 else if(e.key.toLowerCase()==='b')setBinocularMagnification(skylineTargetMagnification>1.08?1:2.6);
 else if(e.key==='+'||e.key==='=')setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,.3));
 else if(e.key==='-')setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,-.3));
});
window.addEventListener('resize',updateBinocularOverlay);
$('cesium').addEventListener('wheel',e=>{
 if(!skylineTourRunning)return;
 e.preventDefault();e.stopPropagation();
 setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,-e.deltaY*.0015));
},{capture:true,passive:false});
$('cesium').addEventListener('pointerdown',e=>{
 if(!skylineTourRunning)return;
 e.preventDefault();e.stopPropagation();viewer?.camera.cancelFlight();
 skylinePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(skylinePointers.size===2){const [a,b]=[...skylinePointers.values()];skylinePinchDistance=Math.hypot(b.x-a.x,b.y-a.y);}
 try{$('cesium').setPointerCapture(e.pointerId);}catch(_){}
},{capture:true});
$('cesium').addEventListener('pointermove',e=>{
 if(!skylineTourRunning||!skylinePointers.has(e.pointerId))return;
 e.preventDefault();e.stopPropagation();
 const previous=skylinePointers.get(e.pointerId);
 skylinePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(skylinePointers.size===2){
   const [a,b]=[...skylinePointers.values()],distance=Math.hypot(b.x-a.x,b.y-a.y);
   if(skylinePinchDistance>0)setBinocularMagnification(nextBinocularMagnification(skylineTargetMagnification,Math.log(distance/skylinePinchDistance)));
   skylinePinchDistance=distance;
 }else if(skylinePointers.size===1){
   skylineTargetLookHeading=Math.max(-.35,Math.min(.35,skylineTargetLookHeading-(e.clientX-previous.x)*.0008));
   skylineTargetLookPitch=Math.max(-.18,Math.min(.18,skylineTargetLookPitch-(e.clientY-previous.y)*.0005));
 }
},{capture:true});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('cesium').addEventListener(event,e=>{
 if(!skylinePointers.has(e.pointerId))return;
 skylinePointers.delete(e.pointerId);skylinePinchDistance=0;
},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&skylineTourRunning)stopSkylineTour();});
let palmDiveFrame=0,palmDiveRunning=false,palmDiveAudio=null;
function stopPalmDive(){palmDiveRunning=false;cancelAnimationFrame(palmDiveFrame);if(palmDiveAudio){palmDiveAudio.close().catch(()=>{});palmDiveAudio=null;}const b=$('palmDive');if(b){b.textContent='Palm Jumeirah skydiving';b.setAttribute('aria-pressed','false');}}
function palmWind(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=new A();palmDiveAudio=a;a.resume().catch(()=>{});const buffer=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;const source=a.createBufferSource();source.buffer=buffer;source.loop=true;const filter=a.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;const gain=a.createGain();gain.gain.value=.09;source.connect(filter).connect(gain).connect(a.destination);source.start();return gain;}catch(_){}}
function startPalmDive(){if(busActive())stopBusTour();if(edgeActive())stopEdgeExperience();if(palmDiveRunning){stopPalmDive();return;}if(mode!=='photo'||!viewer||photoBusy){status('Enable photorealistic 3D before starting the Palm Jumeirah experience.');return;}if(skylineTourRunning)stopSkylineTour();++cameraNavigationEpoch;++starFlightEpoch;const v=viewer,C=Cesium;v.camera.cancelFlight();rememberSearchPoint({name:'Palm Jumeirah, Dubai',lon:55.137,lat:25.115,zoom:14});palmDiveRunning=true;const b=$('palmDive');b.textContent='Stop skydiving';b.setAttribute('aria-pressed','true');showPanel(false);const gain=palmWind();let start=0;const frame=now=>{if(!palmDiveRunning||mode!=='photo'||viewer!==v||v.isDestroyed()){stopPalmDive();return;}if(!start)start=now;const elapsed=(now-start)/1000,t=Math.min(1,elapsed/65),smooth=t*t*(3-2*t);const height=4200*(1-smooth)+350*smooth;v.camera.setView({destination:C.Cartesian3.fromDegrees(55.137+.008*smooth,25.115-.006*smooth,height),orientation:{heading:.15*Math.sin(t*Math.PI),pitch:-1.25+.55*smooth,roll:.025*Math.sin(t*12)}});v.scene.requestRender();if(gain)gain.gain.value=.09*(1-.65*t);if(t<1)palmDiveFrame=requestAnimationFrame(frame);else{stopPalmDive();status('Palm Jumeirah virtual skydive complete.');}};v.camera.flyTo({destination:C.Cartesian3.fromDegrees(55.137,25.115,4200),orientation:{heading:0,pitch:-1.25,roll:0},duration:3,complete:()=>{if(palmDiveRunning)palmDiveFrame=requestAnimationFrame(frame);},cancel:()=>stopPalmDive()});status('Palm Jumeirah · Virtual skydiving');}
$('palmDive').onclick=startPalmDive;
document.addEventListener('keydown',e=>{if(e.key==='Escape')stopPalmDive();});
$('cesium').addEventListener('pointerdown',()=>{if(palmDiveRunning){stopPalmDive();viewer?.camera.cancelFlight();}},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPalmDive();});

function showEdgeNotice(message){const el=$('edgeLaunchNotice');el.textContent=message;el.hidden=!message;}
function startEdgeExperience(){
 if(busActive())stopBusTour();
 if(edgeActive()){stopEdgeExperience();return;}
 showEdgeNotice('');
 if(!window.AtlasEdge||mode!=='photo'||!viewer||!tiles||photoBusy){
  showEdgeNotice(photoBusy?'The 3D map is loading. Try again when it is ready.':'The Edge experience needs photorealistic 3D. Enable it, then try again.');
  if(!photoBusy){modal(true);$('modalStatus').textContent='Edge requires the existing Cesium photorealistic map.';}
  return;
 }
 if(palmDiveRunning)stopPalmDive();if(skylineTourRunning)stopSkylineTour();
 ++cameraNavigationEpoch;++starFlightEpoch;++sceneStageEpoch;++poiGeneration;++roadGeneration;
 clearTimeout(roadTimer);clearTimeout(poiTimer);roadAbort?.abort();poiAbort?.abort();trafficAbort?.abort();liveSkyAbort?.abort();livingCityAbort?.abort();
 endPriorityFlight();viewer.camera.cancelFlight();
 const priorLighting=viewLighting;
 if(viewLighting==='stargaze'){viewLighting='day';applyNight();}
 viewer.camera.cancelFlight();endPriorityFlight();
 clearRoads();clearLivingCity();if(photoLabels)photoLabels.show=false;if(freshBuildingsTileset)freshBuildingsTileset.show=false;
 const priorActive=active;active='manhattan';
 const ui={hud:$('edgeHud'),joystick:$('edgeJoystick'),knob:$('edgeKnob'),hint:$('edgeHint'),loading:$('edgeLoading'),exit:$('edgeExit'),reset:$('edgeReset'),motion:$('edgeMotion')};
 const session=new AtlasEdge.Experience({viewer,tiles,C:Cesium,ui,onExit:stopEdgeExperience,onStreamChange:applyTileDetail,onWarning:message=>{ui.hint.textContent=message;}});
 session.priorLighting=priorLighting;session.priorActive=priorActive;
 edgeSession=session;
 $('edgeExperience').setAttribute('aria-pressed','true');
 document.body.classList.add('edge-walking');showPanel(false);
 try{
  session.start();applyGraphics();
  $('edgeJoystick').focus({preventScroll:true});
  
  status('Edge NYC · Daylight skyline from a standing observation deck');
 }catch(e){console.warn('Edge experience unavailable',e);stopEdgeExperience();showPanel(true);showEdgeNotice('The 3D deck could not start on this device. Try again.');}
}
function stopEdgeExperience(){
 const session=edgeSession;if(!session)return;edgeSession=null;livingCityAbort?.abort();
 session.destroy();document.body.classList.remove('edge-walking');
 $('edgeExperience').setAttribute('aria-pressed','false');
 active=session.priorActive;viewLighting=session.priorLighting;applyGraphics();
 if(viewer&&mode==='photo'&&!viewer.isDestroyed()){
  clearLivingCity();livingCityKey='';applyNight();syncLighting();syncFreshBuildings();updateLabels();schedulePOIs();scheduleLivingCity();
  liveSkyKey='';const p=viewCenter();if(p)scheduleLiveSky(p.lon,p.lat);
 }
}
$('edgeExperience').onclick=startEdgeExperience;
function startBusTour(key){
 const notice=$('busNotice');notice.hidden=true;
 if(busActive())stopBusTour();
 if(mode!=='photo'||!viewer||!tiles||photoBusy){notice.textContent=photoBusy?'The 3D map is loading. Try again shortly.':'Enable photorealistic 3D to start a bus tour.';notice.hidden=false;if(!photoBusy){modal(true);$('modalStatus').textContent='Bus tours require the existing photorealistic map.';}return;}
 if(edgeActive())stopEdgeExperience();if(palmDiveRunning)stopPalmDive();if(skylineTourRunning)stopSkylineTour();
 ++cameraNavigationEpoch;++starFlightEpoch;++sceneStageEpoch;++poiGeneration;++roadGeneration;
 clearTimeout(roadTimer);clearTimeout(poiTimer);roadAbort?.abort();poiAbort?.abort();trafficAbort?.abort();liveSkyAbort?.abort();livingCityAbort?.abort();endPriorityFlight();viewer.camera.cancelFlight();
 const priorLighting=viewLighting;viewLighting='day';applyNight();syncLighting();clearRoads();clearLivingCity();if(photoLabels)photoLabels.show=false;if(freshBuildingsTileset)freshBuildingsTileset.show=false;
 const ui={hud:$('busHud'),title:$('busTitle'),subtitle:$('busSubtitle'),exit:$('busExit'),toggle:$('busToggle'),rate:$('busRate'),view:$('busView'),reset:$('busReset'),hint:$('busHint'),progress:$('busProgress'),stop:$('busStop'),speed:$('busSpeed')};
 const session=new AtlasBus.Experience({C:Cesium,viewer,ui,key,onExit:stopBusTour,onStreamChange:applyTileDetail});session.priorLighting=priorLighting;busSession=session;
 document.body.classList.add('bus-touring');showPanel(false);session.start();applyGraphics();
}
function stopBusTour(){
 const session=busSession;if(!session)return;busSession=null;session.destroy();document.body.classList.remove('bus-touring');viewLighting=session.priorLighting;applyGraphics();
 if(viewer&&mode==='photo'&&!viewer.isDestroyed()){applyNight();syncLighting();syncFreshBuildings();updateLabels();schedulePOIs();livingCityKey='';scheduleLivingCity();liveSkyKey='';const p=viewCenter();if(p)scheduleLiveSky(p.lon,p.lat);}
}
document.querySelectorAll('[data-bus]').forEach(b=>b.onclick=()=>startBusTour(b.dataset.bus));

})();

