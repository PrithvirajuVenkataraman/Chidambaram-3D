(()=>{'use strict';
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s,chip=s=>$('statusChip').textContent=s;
const places={downtown:['Downtown Los Angeles',-118.2499,34.0505,16.2],longbeach:['Long Beach',-118.1885,33.7684,15.7],santamonica:['Santa Monica',-118.4961,34.0112,15.7],irvine:['Irvine',-117.8265,33.6846,15.5],county:['Los Angeles County and Irvine',-118.3,34.18,9],hollywood:['Hollywood',-118.3268,34.1016,16],griffith:['Griffith Observatory',-118.3004,34.1184,16],ucla:['UCLA',-118.4452,34.0689,16],csulb:['Cal State Long Beach',-118.1128,33.7838,16],uci:['UC Irvine',-117.8443,33.6405,16],spectrum:['Irvine Spectrum',-117.7415,33.6493,16],pier:['Santa Monica Pier',-118.4963,34.0094,16.5],malibu:['Malibu',-118.7798,34.0259,15],pasadena:['Pasadena',-118.1445,34.1478,16],lax:['Los Angeles International Airport',-118.4085,33.9416,15],palmdale:['Palmdale',-118.1165,34.5794,15],lancaster:['Lancaster',-118.1542,34.6868,15]};
let configuredToken='',photoBusy=false;
let map,viewer,tiles,mode='map',active='downtown',tilted=true,survey=false,request=0,timer,ready=false,abort;

const featuredLandmarks=[["queenmary","Queen Mary",-118.1901,33.7527],["aquarium","Aquarium of the Pacific",-118.1964,33.7621],["pyramid","Walter Pyramid",-118.1164,33.7875],["garden","Earl Burns Miller Japanese Garden",-118.1221,33.7858],["lbcivic","Long Beach Civic Center",-118.1991,33.7682],["lbcc","Long Beach Convention Center",-118.1876,33.7646],["shoreline","Shoreline Village",-118.1893,33.7597],["lbairport","Long Beach Airport",-118.1517,33.8177],["molaa","Museum of Latin American Art",-118.1784,33.7724],["rancholos","Rancho Los Alamitos",-118.1056,33.7778],["disneyhall","Walt Disney Concert Hall",-118.2491,34.0553],["broad","The Broad",-118.25,34.0544],["cityhall","Los Angeles City Hall",-118.243,34.0537],["unionstation","Union Station",-118.2365,34.0562],["crypto","Crypto.com Arena",-118.2673,34.043],["dodger","Dodger Stadium",-118.24,34.0739],["getty","Getty Center",-118.4741,34.078],["hollywoodsign","Hollywood Sign",-118.3215,34.1341],["lacma","Los Angeles County Museum of Art",-118.3592,34.0639],["smthird","Third Street Promenade",-118.4974,34.0164],["smplace","Santa Monica Place",-118.4944,34.0137],["uciarts","UCI Claire Trevor School of the Arts",-117.8428,33.649],["aldrich","Aldrich Park",-117.8427,33.6461],["greatpark","Great Park",-117.7259,33.6852],["irvinestation","Irvine Transportation Center",-117.7322,33.6569],["rosebowl","Rose Bowl Stadium",-118.1676,34.1613],["sofi","SoFi Stadium",-118.339,33.9535]];
for(const [key,name,lon,lat] of featuredLandmarks)places[key]=[name,lon,lat,17];
let labelsEnabled=true,nightEnabled=false,photoLabels=null,poiMarkers=[],poiTimer,poiAbort,poiGeneration=0,nearbyPOIs=[],lastPOIKey='';
const fixedPOIs=Object.entries(places).filter(([key])=>key!=='county').map(([key,p])=>({key,name:p[0],lon:p[1],lat:p[2],featured:true}));
function mergedPOIs(){const result=fixedPOIs.slice();const names=new Set(result.map(p=>p.name.toLowerCase()));for(const p of nearbyPOIs){if(!names.has(p.name.toLowerCase())){result.push(p);names.add(p.name.toLowerCase())}}return result}
function updateLabels(){
 if(map&&ready){for(const marker of poiMarkers)marker.remove();poiMarkers=[];if(labelsEnabled&&mode==='map'&&map.getZoom()>=12){const b=map.getBounds();for(const p of mergedPOIs().filter(p=>b.contains([p.lon,p.lat])).slice(0,65)){const el=document.createElement('button');el.className='poi-label';el.textContent=p.name;el.title=p.name;el.addEventListener('click',e=>{e.stopPropagation();goPOI(p)});poiMarkers.push(new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([p.lon,p.lat]).addTo(map))}}}
 if(!viewer||mode!=='photo')return;
 if(!photoLabels){photoLabels=new Cesium.LabelCollection({scene:viewer.scene});viewer.scene.primitives.add(photoLabels)}
 photoLabels.removeAll();photoLabels.show=labelsEnabled;
 if(!labelsEnabled)return;
 const camera=viewer.camera,alt=camera.positionCartographic.height;
 if(alt>35000)return;
 const center=viewCenter();if(!center)return;
 const radius=Math.min(35000,Math.max(1300,Math.abs(alt)*4));
 const selected=mergedPOIs().map(p=>({...p,dist:Math.hypot((p.lon-center.lon)*92000,(p.lat-center.lat)*111000)})).filter(p=>p.dist<radius).sort((a,b)=>Number(b.featured)-Number(a.featured)||a.dist-b.dist).slice(0,65);
 for(const p of selected){
   let pos=Cesium.Cartesian3.fromDegrees(p.lon,p.lat,45);
   try{const cart=Cesium.Cartographic.fromDegrees(p.lon,p.lat);const height=viewer.scene.sampleHeightSupported?viewer.scene.sampleHeight(cart):undefined;if(Number.isFinite(height))pos=Cesium.Cartesian3.fromDegrees(p.lon,p.lat,height+8)}catch(_){}
   photoLabels.add({id:p,position:pos,text:p.name,font:'600 14px sans-serif',fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.fromCssColorString('#142733'),outlineWidth:3,style:Cesium.LabelStyle.FILL_AND_OUTLINE,showBackground:true,backgroundColor:Cesium.Color.fromCssColorString('#102634').withAlpha(.86),backgroundPadding:new Cesium.Cartesian2(8,5),verticalOrigin:Cesium.VerticalOrigin.BOTTOM,pixelOffset:new Cesium.Cartesian2(0,-8),disableDepthTestDistance:Number.POSITIVE_INFINITY,scaleByDistance:new Cesium.NearFarScalar(250,1,18000,.65),distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,35000)});
 }
 viewer.scene.requestRender();
}
function viewCenter(){
 if(mode==='map'&&map){const c=map.getCenter();return {lon:c.lng,lat:c.lat,range:map.getZoom()>=13?1200:0}}
 if(mode==='photo'&&viewer){const v=viewer,canvas=v.scene.canvas;let p;try{p=v.scene.pickPositionSupported?v.scene.pickPosition(new Cesium.Cartesian2(canvas.clientWidth/2,canvas.clientHeight/2)):undefined}catch(_){}const cart=p?Cesium.Cartographic.fromCartesian(p):v.camera.positionCartographic;return {lon:Cesium.Math.toDegrees(cart.longitude),lat:Cesium.Math.toDegrees(cart.latitude),range:v.camera.positionCartographic.height<18000?1800:0}}
 return null
}
function goPOI(p){if(p.key&&places[p.key]){jump(p.key);return}if(mode==='photo'&&viewer){viewer.camera.cancelFlight();viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(p.lon,p.lat),100),{offset:new Cesium.HeadingPitchRange(-.4,-.8,650),duration:1.2})}else if(map)map.flyTo({center:[p.lon,p.lat],zoom:17,pitch:tilted?62:0})}
function schedulePOIs(){clearTimeout(poiTimer);poiTimer=setTimeout(()=>{updateLabels();loadPOIs()},700)}
async function loadPOIs(){
 if(!labelsEnabled)return;const center=viewCenter();if(!center||!center.range)return;
 const {lon,lat,range}=center;if(lon< -119.2||lon> -117.3||lat<33.25||lat>35)return;
 const key=mode+':'+Math.round(lon*100)+':'+Math.round(lat*100);if(key===lastPOIKey)return;
 lastPOIKey=key;const generation=++poiGeneration;poiAbort?.abort();poiAbort=new AbortController();const controller=poiAbort,t=setTimeout(()=>controller.abort(),10000);
 const around='(around:'+range+','+lat.toFixed(5)+','+lon.toFixed(5)+')';
 const query='[out:json][timeout:8];(nwr'+around+'["name"]["tourism"~"^(attraction|museum|gallery|viewpoint|zoo|aquarium)$"];nwr'+around+'["name"]["historic"];nwr'+around+'["name"]["amenity"~"^(university|library|theatre|townhall|place_of_worship|hospital)$"];nwr'+around+'["name"]["leisure"~"^(stadium|park)$"];nwr'+around+'["name"]["building"~"^(civic|public|cathedral|church|university|train_station)$"];);out center 100;';
 try{const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),signal:controller.signal});if(!r.ok)throw Error('POI service unavailable');const data=await r.json();if(generation!==poiGeneration||!labelsEnabled)return;nearbyPOIs=(data.elements||[]).map(e=>({name:e.tags?.name,lon:e.lon??e.center?.lon,lat:e.lat??e.center?.lat,featured:false})).filter(p=>p.name&&Number.isFinite(p.lon)&&Number.isFinite(p.lat));updateLabels()}catch(_){if(generation===poiGeneration)lastPOIKey=''}finally{clearTimeout(t)}
}
function applyNight(){document.body.classList.toggle('night-view',nightEnabled);toggle('nightMode',nightEnabled);if(viewer){viewer.scene.backgroundColor=nightEnabled?Cesium.Color.fromCssColorString('#050b19'):Cesium.Color.BLACK;viewer.scene.requestRender()}}
function wirePhotoLabels(v){v.camera.moveEnd.addEventListener(schedulePOIs);const handler=new Cesium.ScreenSpaceEventHandler(v.scene.canvas);handler.setInputAction(m=>{const picked=v.scene.pick(m.position);if(picked?.id?.name&&Number.isFinite(picked.id.lon))goPOI(picked.id)},Cesium.ScreenSpaceEventType.LEFT_CLICK)}

const blank=()=>({type:'FeatureCollection',features:[]});
const toggle=(id,on)=>{$(id).classList.toggle('on',on);$(id).setAttribute('aria-checked',String(on))};
const showPanel=on=>$('panel').classList.toggle('open',on);
function jump(k){if(!places[k])return;if(mode==='photo'&&viewer)viewer.camera.cancelFlight();active=k;const p=places[k];document.querySelectorAll('.destination').forEach(b=>b.classList.toggle('active',b.dataset.place===k));if(mode==='photo'&&viewer){if(k==='county')viewer.camera.flyTo({destination:Cesium.Rectangle.fromDegrees(-119.1,33.35,-117.55,34.85)});else{const target=Cesium.Cartesian3.fromDegrees(p[1],p[2]);viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(target,200),{offset:new Cesium.HeadingPitchRange(-.45,-.8,1200),duration:1.2});}}else if(map){if(k==='county')map.fitBounds([[-119.1,33.35],[-117.55,34.85]],{padding:45,pitch:0,bearing:0});else map.flyTo({center:p.slice(1,3),zoom:p[3],pitch:tilted?62:0,bearing:tilted?-28:0});}if(innerWidth<800)showPanel(false)}
function mapInit(){if(typeof window.maplibregl?.Map!=='function'){chip('MAP UNAVAILABLE');status('Map library failed to load. Check the connection and reload.');return}
try{map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:places.downtown.slice(1,3),zoom:16.2,pitch:62,bearing:-28,maxPitch:75,antialias:true});}catch(e){status('WebGL initialization failed: '+e.message);chip('MAP UNAVAILABLE');return}
map.on('error',e=>{console.warn(e.error||e);if(!ready&&mode==='map'&&!photoBusy)status('Map tiles delayed. Check the connection.')});
map.once('load',()=>{try{const style=map.getStyle();const first=style.layers.find(l=>l.type==='symbol')?.id;const source=Object.keys(style.sources).find(k=>k==='openmaptiles')||Object.keys(style.sources).find(k=>style.sources[k].type==='vector');
if(source){for(const l of style.layers.filter(l=>l.type==='fill-extrusion'&&l['source-layer']==='building'))map.setLayoutProperty(l.id,'visibility','none');
map.addLayer({id:'socal-buildings',type:'fill-extrusion',source,'source-layer':'building',minzoom:13,paint:{'fill-extrusion-color':['interpolate',['linear'],['to-number',['get','render_height'],8],0,'#d8c9af',30,'#aebcc4',120,'#849bad',300,'#c4cdd2'],'fill-extrusion-height':['max',0,['to-number',['get','render_height'],['to-number',['get','height'],7]]],'fill-extrusion-base':['max',0,['to-number',['get','render_min_height'],0]],'fill-extrusion-opacity':0.95}},first)}
map.addSource('survey',{type:'geojson',data:blank()});map.addLayer({id:'survey-buildings',type:'fill-extrusion',source:'survey',minzoom:15,paint:{'fill-extrusion-color':'#c6b79f','fill-extrusion-height':['get','h'],'fill-extrusion-opacity':.94}},first);ready=true;if(mode==='map'&&!photoBusy){chip('3D MAP READY');status('Map ready. Building geometry is based on mapped footprints; heights may be estimated.');}if(survey)schedule();schedulePOIs();}catch(e){status('Map overlay failed: '+e.message);console.error(e)}});
map.on('move',()=>{const c=map.getCenter();$('locationPill').textContent=c.lat.toFixed(4)+'° N · '+Math.abs(c.lng).toFixed(4)+'° W'});map.on('moveend',schedule);map.on('moveend',schedulePOIs);setTimeout(()=>{if(!ready&&mode==='map'&&!photoBusy)status('Map still loading. External tile services may be unavailable.')},14000)}
function clearSurvey(){if(map?.getSource('survey'))map.getSource('survey').setData(blank());if(map?.getLayer('socal-buildings'))map.setLayoutProperty('socal-buildings','visibility','visible')}
function schedule(){clearTimeout(timer);if(survey&&ready&&mode==='map')timer=setTimeout(loadSurvey,550)}
async function loadSurvey(){if(!survey||!ready||mode!=='map')return;const id=++request;abort?.abort();clearSurvey();if(map.getZoom()<15){status('Zoom to street level to load county footprints.');return}const c=map.getCenter(),b=map.getBounds(),d=.0035;const orange=c.lng>-118.03&&c.lat<33.95;const endpoint=orange?'https://ocgis.com/survey/rest/services/Basemaps/Orange_County_Basemap_2026/MapServer/26/query':'https://dpw.gis.lacounty.gov/dpw/rest/services/buildingfootprints/MapServer/0/query';const geom={xmin:Math.max(b.getWest(),c.lng-d),ymin:Math.max(b.getSouth(),c.lat-d),xmax:Math.min(b.getEast(),c.lng+d),ymax:Math.min(b.getNorth(),c.lat+d),spatialReference:{wkid:4326}};const q=new URLSearchParams({f:'geojson',where:'1=1',geometry:JSON.stringify(geom),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'*',returnGeometry:'true',resultRecordCount:'1000'});abort=new AbortController();const ctrl=abort,t=setTimeout(()=>ctrl.abort(),15000);status('Loading county building outlines…');try{const r=await fetch(endpoint+'?'+q,{signal:ctrl.signal});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.error)throw Error(j.error.message);if(id!==request||!survey)return;const fs=(j.features||[]).filter(f=>['Polygon','MultiPolygon'].includes(f.geometry?.type)).map(f=>({...f,properties:{h:7}}));map.getSource('survey').setData({type:'FeatureCollection',features:fs});status(fs.length+' county footprints loaded. Survey height units are unverified; 7 m illustrative height used. Base map retained.');}catch(e){if(id===request&&survey)status('County service unavailable. Standard 3D map remains active.')}finally{clearTimeout(t)}}
function modal(on){$('modalBackdrop').hidden=!on;if(on)$('modalStatus').textContent=''}
let cesiumLoad;
function loadCesium(){if(window.Cesium)return Promise.resolve();if(cesiumLoad)return cesiumLoad;cesiumLoad=new Promise((resolve,reject)=>{const base='https://cesium.com/downloads/cesiumjs/releases/1.132/Build/Cesium/';window.CESIUM_BASE_URL=base;const css=document.createElement('link');css.rel='stylesheet';css.href=base+'Widgets/widgets.css';document.head.append(css);const js=document.createElement('script');js.src=base+'Cesium.js';js.onload=resolve;js.onerror=()=>{js.remove();cesiumLoad=null;reject(Error('Cesium library unavailable'))};document.head.append(js)});return cesiumLoad}
function configureCamera(v){
 const c=v.scene.screenSpaceCameraController,E=Cesium.CameraEventType,K=Cesium.KeyboardEventModifier;
 c.enableInputs=true;c.enableTranslate=true;c.enableRotate=true;c.enableZoom=true;c.enableTilt=true;c.enableLook=true;
 c.rotateEventTypes=E.LEFT_DRAG;
 // Native touch pinch remains enabled; browser wheel gestures are handled separately.
 c.zoomEventTypes=[E.PINCH];
 c.tiltEventTypes=[E.RIGHT_DRAG,E.MIDDLE_DRAG,E.PINCH,{eventType:E.LEFT_DRAG,modifier:K.CTRL}];
 c.lookEventTypes=[{eventType:E.LEFT_DRAG,modifier:K.SHIFT}];
 c.inertiaSpin=.65;c.inertiaTranslate=.65;c.inertiaZoom=.65;
 c.minimumZoomDistance=5;c.maximumZoomDistance=20000000;
 const canvas=v.scene.canvas;
 canvas.style.touchAction='none';
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('pointerdown',()=>{v.camera.cancelFlight();c.enableInputs=true;});
 // Precision trackpads emit small fractional wheel deltas; Chromium pinch
 // emits ctrlKey+wheel, which Cesium's unmodified wheel binding can miss.
 let pendingZoom=0,pendingPan=0,frame=0,safariGesture=false,lastSafariScale=1;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 function flushWheel(){
   frame=0;
   if(mode!=='photo'||v.isDestroyed()){pendingZoom=0;pendingPan=0;return;}
   const camera=v.camera;
   // Use a picked surface distance when available, otherwise altitude.
   const center=new Cesium.Cartesian2(canvas.clientWidth/2,canvas.clientHeight/2);
   let distance=Math.max(20,camera.positionCartographic.height);
   try{if(v.scene.pickPositionSupported){const point=v.scene.pickPosition(center);if(point)distance=Cesium.Cartesian3.distance(camera.positionWC,point);}}catch(_){}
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
   if(mode!=='photo')return;
   e.preventDefault();e.stopImmediatePropagation();
   if(safariGesture)return;
   v.camera.cancelFlight();c.enableInputs=true;
   const unit=e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1;
   const dx=e.deltaX*unit,dy=e.deltaY*unit;
   // Two-finger vertical scrolling zooms, horizontal scrolling pans.
   // Ctrl-wheel covers trackpad pinch on Chrome/Edge and manual Ctrl-scroll.
   if(e.ctrlKey)enqueue(-dy*2);
   else if(e.shiftKey)enqueue(0,dx||dy);
   else enqueue(-dy,dx);
 },{passive:false,capture:true});
 // Safari desktop can deliver GestureEvents instead of ctrl-wheel.
 canvas.addEventListener('gesturestart',e=>{if(mode!=='photo')return;e.preventDefault();safariGesture=true;lastSafariScale=1;v.camera.cancelFlight();},{passive:false});
 canvas.addEventListener('gesturechange',e=>{if(mode!=='photo'||!safariGesture)return;e.preventDefault();const scale=Number(e.scale);if(scale>0&&Number.isFinite(scale)){enqueue(Math.log(scale/lastSafariScale)*400);lastSafariScale=scale;}},{passive:false});
 canvas.addEventListener('gestureend',e=>{if(!safariGesture)return;e.preventDefault();safariGesture=false;lastSafariScale=1;},{passive:false});
 window.addEventListener('blur',()=>{safariGesture=false;lastSafariScale=1;});
 v.camera.moveEnd.addEventListener(()=>{if(mode!=='photo')return;const p=v.camera.positionCartographic;if(p)$('locationPill').textContent=Cesium.Math.toDegrees(p.latitude).toFixed(4)+'° N · '+Math.abs(Cesium.Math.toDegrees(p.longitude)).toFixed(4)+'° W';});
}
async function photo(provided){if(photoBusy)return;const token=typeof provided==='string'?provided:$('ionToken').value.trim();if(!token){$('modalStatus').textContent='Enter a scoped Cesium ion token.';return}photoBusy=true;$('startCesium').disabled=true;$('modalStatus').textContent='Connecting to photo-textured 3D tiles…';chip('CONNECTING PHOTO 3D');try{await loadCesium();Cesium.Ion.defaultAccessToken=token;if(!viewer){$('cesium').hidden=false;viewer=new Cesium.Viewer('cesium',{globe:false,baseLayer:false,animation:false,timeline:false,geocoder:false,homeButton:false,navigationHelpButton:false,sceneModePicker:false,baseLayerPicker:false,fullscreenButton:false,infoBox:false,selectionIndicator:false,requestRenderMode:false,scene3DOnly:true,shadows:false});configureCamera(viewer);wirePhotoLabels(viewer);}
if(tiles){viewer.scene.primitives.remove(tiles);tiles=null}tiles=await Cesium.createGooglePhotorealistic3DTileset({maximumScreenSpaceError:innerWidth<800?24:16});viewer.scene.primitives.add(tiles);$('map').hidden=true;$('cesium').hidden=false;mode='photo';$('standardMode').classList.remove('selected');$('photorealMode').classList.add('selected');$('dataNotice').textContent='Real photo-textured 3D tiles. Provider coverage, quota and licensing apply.';chip('PHOTO 3D ACTIVE');status('Streaming photorealistic tiles.');$('ionToken').value='';modal(false);viewer.useDefaultRenderLoop=true;viewer.resize();jump(active);applyNight();schedulePOIs()}catch(e){$('cesium').hidden=true;$('map').hidden=false;$('modalStatus').textContent='Photorealistic mode unavailable: '+e.message;chip('PHOTO 3D UNAVAILABLE');status('Photorealistic mode could not start. Standard map remains available.');modal(true);$('modalStatus').textContent='Photorealistic mode unavailable. Check token permissions, allowed URLs and quota.';}finally{photoBusy=false;$('startCesium').disabled=false}}
function standard(){if(viewer){viewer.camera.cancelFlight();viewer.useDefaultRenderLoop=false;}mode='map';$('map').hidden=false;$('cesium').hidden=true;$('standardMode').classList.add('selected');$('photorealMode').classList.remove('selected');$('dataNotice').textContent='Mapped 3D footprints. Heights may be estimated.';chip(ready?'3D MAP READY':'STARTING MAP');map?.resize();jump(active);applyNight();schedulePOIs()}
document.querySelectorAll('[data-place]').forEach(el=>el.onclick=()=>jump(el.dataset.place));$('search').oninput=()=>{const q=$('search').value.toLowerCase().trim(),r=$('searchResults');r.replaceChildren();r.hidden=!q;if(!q)return;for(const [k,p] of Object.entries(places).filter(([,v])=>v[0].toLowerCase().includes(q))){const b=document.createElement('button');b.textContent=p[0];b.onclick=()=>{jump(k);r.hidden=true;$('search').value=p[0]};r.append(b)}if(!r.children.length)r.textContent='No featured destination matches.'};
$('landmarkLabels').onclick=()=>{labelsEnabled=!labelsEnabled;toggle('landmarkLabels',labelsEnabled);if(!labelsEnabled){++poiGeneration;poiAbort?.abort()}updateLabels();if(labelsEnabled)schedulePOIs()};
$('nightMode').onclick=()=>{nightEnabled=!nightEnabled;applyNight()};
$('openPanel').onclick=()=>showPanel(true);$('closePanel').onclick=()=>showPanel(false);$('perspective').onclick=()=>{tilted=!tilted;toggle('perspective',tilted);if(mode==='map')map?.easeTo({pitch:tilted?62:0,bearing:tilted?-28:0});else if(viewer){viewer.camera.cancelFlight();viewer.camera.setView({orientation:{heading:viewer.camera.heading,pitch:tilted?-.8:-Math.PI/2,roll:0}})}};
$('survey').onclick=()=>{survey=!survey;toggle('survey',survey);++request;abort?.abort();if(survey)schedule();else{clearSurvey();status('Standard map buildings active.')}};
$('photorealMode').onclick=()=>{if(mode!=='photo'){if(configuredToken)photo(configuredToken);else modal(true)}};$('standardMode').onclick=standard;$('modalClose').onclick=()=>modal(false);$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))modal(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape')modal(false)});$('startCesium').onclick=()=>photo();$('zoomIn').onclick=()=>mode==='photo'?viewer?.camera.zoomIn(250):map?.zoomIn();$('zoomOut').onclick=()=>mode==='photo'?viewer?.camera.zoomOut(250):map?.zoomOut();$('reset').onclick=()=>mode==='photo'?jump(active):map?.easeTo({bearing:0});mapInit();
(async()=>{try{const response=await fetch('/api/cesium-config',{cache:'no-store'});if(!response.ok)return;const data=await response.json();if(typeof data.token==='string'&&data.token.trim()){configuredToken=data.token.trim();await photo(configuredToken);}}catch(e){/* Local static hosting still supports manual entry. */}})();
})();