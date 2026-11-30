(()=>{'use strict';
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s,chip=s=>$('statusChip').textContent=s;
const places={downtown:['Downtown Los Angeles',-118.2499,34.0505,16.2],longbeach:['Long Beach',-118.1885,33.7684,15.7],santamonica:['Santa Monica',-118.4961,34.0112,15.7],irvine:['Irvine',-117.8265,33.6846,15.5],county:['Los Angeles County and Irvine',-118.3,34.18,9],hollywood:['Hollywood',-118.3268,34.1016,16],griffith:['Griffith Observatory',-118.3004,34.1184,16],ucla:['UCLA',-118.4452,34.0689,16],csulb:['Cal State Long Beach',-118.1128,33.7838,16],uci:['UC Irvine',-117.8443,33.6405,16],spectrum:['Irvine Spectrum',-117.7415,33.6493,16],pier:['Santa Monica Pier',-118.4963,34.0094,16.5],malibu:['Malibu',-118.7798,34.0259,15],pasadena:['Pasadena',-118.1445,34.1478,16],lax:['Los Angeles International Airport',-118.4085,33.9416,15],palmdale:['Palmdale',-118.1165,34.5794,15],lancaster:['Lancaster',-118.1542,34.6868,15]};
Object.assign(places,{"sf":["San Francisco",-122.4194,37.7749,12],"goldengate":["Golden Gate Bridge",-122.477944,37.818889,14],"sfdown":["Downtown San Francisco",-122.401,37.79,16],"alcatraz":["Alcatraz Island",-122.423,37.827,15],"fisherman":["Fisherman’s Wharf",-122.416,37.808,16],"pier39":["Pier 39",-122.41,37.81,17],"baybridge":["San Francisco–Oakland Bay Bridge",-122.377,37.805,13],"goldenpark":["Golden Gate Park",-122.475,37.769,14],"palace":["Palace of Fine Arts",-122.448,37.802,17],"coit":["Coit Tower",-122.4058,37.8024,17],"ferry":["Ferry Building",-122.3933,37.7955,17],"salesforce":["Salesforce Tower",-122.3961,37.7897,17],"oceanbeach":["Ocean Beach",-122.509,37.759,14],"twinpeaks":["Twin Peaks",-122.4477,37.7544,15],"sausalito":["Sausalito",-122.484,37.857,14],"sd":["San Diego",-117.1611,32.7157,11.8],"sddown":["Downtown San Diego",-117.16,32.716,15.5],"sdbay":["San Diego Bay",-117.177,32.686,12.5],"coronado":["Coronado",-117.176,32.685,14.5],"coronadobridge":["Coronado Bridge",-117.144,32.687,14],"midway":["USS Midway Museum",-117.175,32.7137,17],"seaport":["Seaport Village",-117.171,32.709,16],"balboa":["Balboa Park",-117.146,32.731,15],"zoo":["San Diego Zoo",-117.149,32.736,16],"petco":["Petco Park",-117.157,32.7076,17],"gaslamp":["Gaslamp Quarter",-117.16,32.711,16],"lajolla":["La Jolla Cove",-117.272,32.85,15],"mission":["Mission Bay",-117.231,32.775,13.5],"pacificbeach":["Pacific Beach",-117.254,32.797,15],"pointloma":["Point Loma",-117.245,32.675,13.5],"cabrillo":["Cabrillo National Monument",-117.241,32.674,16],"ucsd":["UC San Diego",-117.234,32.88,15],"torrey":["Torrey Pines State Natural Reserve",-117.255,32.922,14],"hotelcoronado":["Hotel del Coronado",-117.178,32.681,17],"sdcoast":["San Diego Pacific Coast",-117.27,32.79,11.5],"california":["California coastal cities",-120,35.4,6]});
const regions={county:[-119.1,33.35,-117.55,34.85],sf:[-122.56,37.70,-122.34,37.87],sd:[-117.31,32.53,-116.92,33.12],sdcoast:[-117.38,32.62,-117.12,32.98],sdbay:[-117.25,32.59,-117.10,32.74],california:[-124.5,32.5,-114.1,42.05]};
let configuredToken='',photoBusy=false;
let map,viewer,tiles,mode='map',active='downtown',tilted=true,survey=false,request=0,timer,ready=false,abort;

const featuredLandmarks=[["queenmary","Queen Mary",-118.1901,33.7527],["aquarium","Aquarium of the Pacific",-118.1964,33.7621],["pyramid","Walter Pyramid",-118.1164,33.7875],["garden","Earl Burns Miller Japanese Garden",-118.1221,33.7858],["lbcivic","Long Beach Civic Center",-118.1991,33.7682],["lbcc","Long Beach Convention Center",-118.1876,33.7646],["shoreline","Shoreline Village",-118.1893,33.7597],["lbairport","Long Beach Airport",-118.1517,33.8177],["molaa","Museum of Latin American Art",-118.1784,33.7724],["rancholos","Rancho Los Alamitos",-118.1056,33.7778],["disneyhall","Walt Disney Concert Hall",-118.2491,34.0553],["broad","The Broad",-118.25,34.0544],["cityhall","Los Angeles City Hall",-118.243,34.0537],["unionstation","Union Station",-118.2365,34.0562],["crypto","Crypto.com Arena",-118.2673,34.043],["dodger","Dodger Stadium",-118.24,34.0739],["getty","Getty Center",-118.4741,34.078],["hollywoodsign","Hollywood Sign",-118.3215,34.1341],["lacma","Los Angeles County Museum of Art",-118.3592,34.0639],["smthird","Third Street Promenade",-118.4974,34.0164],["smplace","Santa Monica Place",-118.4944,34.0137],["uciarts","UCI Claire Trevor School of the Arts",-117.8428,33.649],["aldrich","Aldrich Park",-117.8427,33.6461],["greatpark","Great Park",-117.7259,33.6852],["irvinestation","Irvine Transportation Center",-117.7322,33.6569],["rosebowl","Rose Bowl Stadium",-118.1676,34.1613],["sofi","SoFi Stadium",-118.339,33.9535]];
for(const [key,name,lon,lat] of featuredLandmarks)places[key]=[name,lon,lat,17];
let labelsEnabled=true,nightEnabled=false,photoLabels=null,poiMarkers=[],poiTimer,poiAbort,poiGeneration=0,nearbyPOIs=[],lastPOIKey='';
const fixedPOIs=Object.entries(places).filter(([key])=>!regions[key]).map(([key,p])=>({key,name:p[0],lon:p[1],lat:p[2],featured:true}));
function mergedPOIs(){const result=fixedPOIs.slice();const names=new Set(result.map(p=>p.name.toLowerCase()));for(const p of nearbyPOIs){if(!names.has(p.name.toLowerCase())){result.push(p);names.add(p.name.toLowerCase())}}return result}
function updateLabels(){
 if(map&&ready){for(const marker of poiMarkers)marker.remove();poiMarkers=[];if(labelsEnabled&&mode==='map'&&map.getZoom()>=12){const b=map.getBounds();for(const p of mergedPOIs().filter(p=>b.contains([p.lon,p.lat])).slice(0,65)){const el=document.createElement('button');el.className='poi-label';el.textContent=p.name;el.title=p.name;el.addEventListener('click',e=>{e.stopPropagation();goPOI(p)});poiMarkers.push(new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([p.lon,p.lat]).addTo(map))}}}
 if(!viewer||mode!=='photo')return;
 if(!photoLabels){photoLabels=new Cesium.LabelCollection({scene:viewer.scene});viewer.scene.primitives.add(photoLabels)}
 photoLabels.removeAll();photoLabels.show=labelsEnabled;
 if(!labelsEnabled||nightEnabled)return;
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
 if(!labelsEnabled||nightEnabled)return;const center=viewCenter();if(!center||!center.range)return;
 const {lon,lat,range}=center;if(lon< -124.6||lon> -114||lat<32.45||lat>42.1)return;
 const key=mode+':'+Math.round(lon*100)+':'+Math.round(lat*100);if(key===lastPOIKey)return;
 lastPOIKey=key;const generation=++poiGeneration;poiAbort?.abort();poiAbort=new AbortController();const controller=poiAbort,t=setTimeout(()=>controller.abort(),10000);
 const around='(around:'+range+','+lat.toFixed(5)+','+lon.toFixed(5)+')';
 const query='[out:json][timeout:8];(nwr'+around+'["name"]["tourism"~"^(attraction|museum|gallery|viewpoint|zoo|aquarium)$"];nwr'+around+'["name"]["historic"];nwr'+around+'["name"]["amenity"~"^(university|library|theatre|townhall|place_of_worship|hospital)$"];nwr'+around+'["name"]["leisure"~"^(stadium|park)$"];nwr'+around+'["name"]["building"~"^(civic|public|cathedral|church|university|train_station)$"];);out center 100;';
 try{const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),signal:controller.signal});if(!r.ok)throw Error('POI service unavailable');const data=await r.json();if(generation!==poiGeneration||!labelsEnabled)return;nearbyPOIs=(data.elements||[]).map(e=>({name:e.tags?.name,lon:e.lon??e.center?.lon,lat:e.lat??e.center?.lat,featured:false})).filter(p=>p.name&&Number.isFinite(p.lon)&&Number.isFinite(p.lat));updateLabels()}catch(_){if(generation===poiGeneration)lastPOIKey=''}finally{clearTimeout(t)}
}
let nightLayer=null,nightProvider=null,nightEpoch=0,dayCamera=null,nightBusy=false,viewLighting='day',nightShader=null;
function syncLighting(){document.querySelectorAll('[data-lighting]').forEach(b=>{const on=b.dataset.lighting===viewLighting;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))})}
function simulatedNightShader(){
 if(nightShader)return nightShader;
 // Daytime textures are baked. Preserve their geometry and texture detail;
 // add a cool ambient tone and a restrained procedural facade emission.
 // This is artistic illumination, not surveyed window or streetlight data.
 nightShader=new Cesium.CustomShader({
  lightingModel:Cesium.LightingModel.UNLIT,
  fragmentShaderText:`
   float hashCell(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
    vec3 original=material.diffuse;
    vec3 normal=normalize(fsInput.attributes.normalEC);
    vec3 up=normalize(-czm_view[2].xyz); 
    // Use world-space radial up rather than camera orientation.
    vec3 radial=normalize(fsInput.attributes.positionWC);
    vec3 radialEC=normalize(mat3(czm_view)*radial);
    float facade=1.0-smoothstep(0.18,0.58,abs(dot(normal,radialEC)));
    vec3 p=fsInput.attributes.positionWC;
    // Use local orientation projections on a fixed world grid.
    vec3 east=normalize(cross(vec3(0.0,0.0,1.0),radial));
    vec3 north=cross(radial,east);
    vec3 nWorld=normalize(mat3(czm_inverseView)*normal);
    float side=abs(dot(nWorld,east));
    float across=mix(dot(p,east),dot(p,north),step(0.5,side));
    float height=length(p)-6370000.0;
    vec2 grid=vec2(across/3.2,height/3.5);
    vec2 cell=floor(grid), f=fract(grid);
    float windowMask=step(0.20,f.x)*(1.0-step(0.74,f.x))*step(0.27,f.y)*(1.0-step(0.66,f.y));
    float lit=step(0.70,hashCell(cell));
    float luminance=dot(original,vec3(.2126,.7152,.0722));
    float wall=smoothstep(.12,.48,luminance);
    vec3 ambient=original*vec3(.32,.40,.57)+vec3(.022,.032,.055);
    vec3 glow=vec3(1.0,.72,.36)*windowMask*lit*facade*wall*.72;
    material.diffuse=clamp(ambient+glow,0.0,1.0);
   }`
 });
 return nightShader;
}
async function applyNight(){
 const epoch=++nightEpoch;nightEnabled=viewLighting==='satellite';syncLighting();
 if(!viewer||mode!=='photo'){if(viewLighting!=='day'){viewLighting='day';nightEnabled=false;syncLighting();status('Open photorealistic mode first.')}return;}
 const v=viewer,g=v.scene.globe;
 if(viewLighting!=='satellite'){
   nightBusy=false;if(nightLayer)nightLayer.show=false;g.show=false;if(tiles)tiles.show=true;
   if(dayCamera){v.camera.cancelFlight();v.camera.setView(dayCamera);dayCamera=null;}
   try{if(tiles)tiles.customShader=viewLighting==='night3d'?simulatedNightShader():undefined;}
   catch(e){viewLighting='day';syncLighting();if(tiles)tiles.customShader=undefined;status('Simulated 3D lighting unavailable on this device.');return;}
   v.scene.backgroundColor=viewLighting==='night3d'?Cesium.Color.fromCssColorString('#060d20'):Cesium.Color.BLACK;
   chip(viewLighting==='night3d'?'3D NIGHT · SIMULATED':'PHOTO 3D ACTIVE');
   status(viewLighting==='night3d'?'3D night: original buildings with simulated facade illumination.':'Daytime photorealistic 3D tiles.');
   $('dataNotice').textContent=viewLighting==='night3d'?'Original photo-textured buildings, with artistic nighttime shading and procedural facade lights. Not actual nighttime photography.':'Real photo-textured 3D tiles. Provider coverage, quota and licensing apply.';
   v.scene.requestRender();schedulePOIs();return;
 }
 nightBusy=true;status('Loading NASA Earth at Night imagery…');
 try{
   if(!nightProvider)nightProvider=await Cesium.IonImageryProvider.fromAssetId(3812);
   if(epoch!==nightEpoch||viewLighting!=='satellite'||mode!=='photo')return;
   if(!nightLayer)nightLayer=v.imageryLayers.addImageryProvider(nightProvider);
   const center=viewCenter();dayCamera={destination:Cesium.Cartesian3.clone(v.camera.positionWC),orientation:{direction:Cesium.Cartesian3.clone(v.camera.directionWC),up:Cesium.Cartesian3.clone(v.camera.upWC)}};
   const lon=center?.lon??places[active][1],lat=center?.lat??places[active][2],alt=Math.max(35000,Math.min(1500000,v.camera.positionCartographic.height));
   if(tiles){tiles.customShader=undefined;tiles.show=false;}g.show=true;g.enableLighting=false;nightLayer.show=true;
   v.camera.cancelFlight();v.camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(lon,lat,alt),orientation:{heading:0,pitch:-Math.PI/2,roll:0},duration:.8});
   if(photoLabels)photoLabels.show=false;chip('SATELLITE NIGHT');status('NASA Black Marble · regional satellite night lights.');$('dataNotice').textContent='Real nighttime satellite imagery, not individual 3D buildings.';v.scene.requestRender();
 }catch(e){if(epoch!==nightEpoch)return;viewLighting='day';nightEnabled=false;syncLighting();g.show=false;if(tiles){tiles.show=true;tiles.customShader=undefined;}status('Satellite Night unavailable. Check access to asset 3812.');}
 finally{if(epoch===nightEpoch)nightBusy=false;}
}
function wirePhotoLabels(v){v.camera.moveEnd.addEventListener(schedulePOIs);const handler=new Cesium.ScreenSpaceEventHandler(v.scene.canvas);handler.setInputAction(m=>{const picked=v.scene.pick(m.position);if(picked?.id?.name&&Number.isFinite(picked.id.lon))goPOI(picked.id)},Cesium.ScreenSpaceEventType.LEFT_CLICK)}


// Graphics policy: estimate initial capacity, then measure sustained visible frame rate.
// Manual choices never change automatically. Memory budgets are tile cache targets, not VRAM measurements.
const graphics={performance:{name:'Performance',sse:20,scale:.8,cache:128,overflow:128,msaa:1,fps:30},balanced:{name:'Balanced',sse:10,scale:1,cache:256,overflow:256,msaa:2,fps:60},hd:{name:'HD',sse:4,scale:1.25,cache:512,overflow:256,msaa:4,fps:60},ultra:{name:'Ultra HD',sse:2,scale:1.5,cache:768,overflow:512,msaa:4,fps:60}};
const qualityLevels=['performance','balanced','hd','ultra'];
let qualityChoice='auto',effectiveQuality='balanced',qualityEpoch=0;
try{const saved=localStorage.getItem('california-quality');if(saved==='auto'||graphics[saved])qualityChoice=saved}catch(_){}
function initialQuality(){const lowMemory=navigator.deviceMemory!==undefined&&navigator.deviceMemory<=4;const lowCPU=navigator.hardwareConcurrency!==undefined&&navigator.hardwareConcurrency<=4;return lowMemory||lowCPU||navigator.connection?.saveData?'performance':'balanced'}
effectiveQuality=qualityChoice==='auto'?initialQuality():qualityChoice;
function currentGraphics(){return graphics[effectiveQuality]}
function applyGraphics(){
 const g=currentGraphics();qualityEpoch++;
 if($('qualitySelect'))$('qualitySelect').value=qualityChoice;
 if($('qualityStatus'))$('qualityStatus').textContent=(qualityChoice==='auto'?'Auto · ':'')+g.name+' · detail '+g.sse+' px · render '+g.scale+'×';
 if(viewer){viewer.useBrowserRecommendedResolution=effectiveQuality==='performance';viewer.resolutionScale=Math.min(g.scale,Math.max(.5,Math.sqrt(8000000/(Math.max(1,innerWidth*innerHeight)*(viewer.useBrowserRecommendedResolution?1:(devicePixelRatio||1)**2)))));viewer.targetFrameRate=g.fps;if('msaaSamples' in viewer.scene)viewer.scene.msaaSamples=g.msaa;viewer.scene.requestRender()}
 if(tiles){tiles.maximumScreenSpaceError=g.sse;tiles.cacheBytes=g.cache*1048576;tiles.maximumCacheOverflowBytes=g.overflow*1048576;tiles.dynamicScreenSpaceError=effectiveQuality==='performance';tiles.foveatedScreenSpaceError=effectiveQuality!=='ultra'}
}
function startQualityMonitor(v){
 let frames=0,start=performance.now(),seenEpoch=qualityEpoch,slow=0,fast=0,lastChange=performance.now();
 v.scene.postRender.addEventListener(()=>{
 const now=performance.now();
 if(mode!=='photo'||nightEnabled||document.hidden||qualityChoice!=='auto'||seenEpoch!==qualityEpoch){frames=0;start=now;slow=0;fast=0;seenEpoch=qualityEpoch;return}
 frames++;if(now-start<4000)return;const fps=frames*1000/(now-start);frames=0;start=now;
 if(now-lastChange<12000)return;
 slow=fps<23?slow+1:0;fast=fps>48?fast+1:0;
 const i=qualityLevels.indexOf(effectiveQuality),mobile=matchMedia('(pointer:coarse)').matches&&innerWidth<1000;
 const cap=mobile||navigator.connection?.saveData?1:2;
 if(slow>=2&&i>0){effectiveQuality=qualityLevels[i-1];lastChange=now;applyGraphics()}
 else if(fast>=3&&i<cap){effectiveQuality=qualityLevels[i+1];lastChange=now;applyGraphics()}
 });
 v.scene.canvas.addEventListener('webglcontextlost',()=>{if(qualityChoice==='auto'){effectiveQuality='performance';applyGraphics()}});
}

const blank=()=>({type:'FeatureCollection',features:[]});
const toggle=(id,on)=>{$(id).classList.toggle('on',on);$(id).setAttribute('aria-checked',String(on))};
const showPanel=on=>$('panel').classList.toggle('open',on);
function jump(k){if(!places[k])return;if(mode==='photo'&&viewer)viewer.camera.cancelFlight();active=k;const p=places[k];document.querySelectorAll('.destination').forEach(b=>b.classList.toggle('active',b.dataset.place===k));if(mode==='photo'&&viewer){if(nightEnabled&&nightLayer?.show){dayCamera=null;viewer.camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(p[1],p[2],regions[k]?Math.max(60000,Math.abs(regions[k][2]-regions[k][0])*95000):35000),orientation:{heading:0,pitch:-Math.PI/2,roll:0},duration:1.2});}else if(regions[k])viewer.camera.flyTo({destination:Cesium.Rectangle.fromDegrees(...regions[k]),duration:1.5});else{const target=Cesium.Cartesian3.fromDegrees(p[1],p[2]);viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(target,200),{offset:new Cesium.HeadingPitchRange(k==='goldengate'?-0.9:-.45,-.8,k==='goldengate'?3400:Math.max(650,1200*Math.pow(2,16-p[3]))),duration:1.2});}}else if(map){if(regions[k]){const b=regions[k];map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:45,pitch:0,bearing:0});}else map.flyTo({center:p.slice(1,3),zoom:p[3],pitch:tilted?62:0,bearing:tilted?-28:0});}if(innerWidth<800)showPanel(false)}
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
async function loadSurvey(){if(!survey||!ready||mode!=='map')return;const id=++request;abort?.abort();clearSurvey();if(map.getZoom()<15){status('Zoom to street level to load county footprints.');return}const c=map.getCenter(),b=map.getBounds(),d=.0035;if(c.lng< -119.1||c.lng> -117.55||c.lat<33.35||c.lat>34.85){status('County survey is available only in the original LA and Orange County area. Standard buildings remain available.');return}const orange=c.lng>-118.03&&c.lat<33.95;const endpoint=orange?'https://ocgis.com/survey/rest/services/Basemaps/Orange_County_Basemap_2026/MapServer/26/query':'https://dpw.gis.lacounty.gov/dpw/rest/services/buildingfootprints/MapServer/0/query';const geom={xmin:Math.max(b.getWest(),c.lng-d),ymin:Math.max(b.getSouth(),c.lat-d),xmax:Math.min(b.getEast(),c.lng+d),ymax:Math.min(b.getNorth(),c.lat+d),spatialReference:{wkid:4326}};const q=new URLSearchParams({f:'geojson',where:'1=1',geometry:JSON.stringify(geom),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'*',returnGeometry:'true',resultRecordCount:'1000'});abort=new AbortController();const ctrl=abort,t=setTimeout(()=>ctrl.abort(),15000);status('Loading county building outlines…');try{const r=await fetch(endpoint+'?'+q,{signal:ctrl.signal});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.error)throw Error(j.error.message);if(id!==request||!survey)return;const fs=(j.features||[]).filter(f=>['Polygon','MultiPolygon'].includes(f.geometry?.type)).map(f=>({...f,properties:{h:7}}));map.getSource('survey').setData({type:'FeatureCollection',features:fs});status(fs.length+' county footprints loaded. Survey height units are unverified; 7 m illustrative height used. Base map retained.');}catch(e){if(id===request&&survey)status('County service unavailable. Standard 3D map remains active.')}finally{clearTimeout(t)}}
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
async function photo(provided){if(photoBusy)return;const token=typeof provided==='string'?provided:$('ionToken').value.trim();if(!token){$('modalStatus').textContent='Enter a scoped Cesium ion token.';return}photoBusy=true;$('startCesium').disabled=true;$('modalStatus').textContent='Connecting to photo-textured 3D tiles…';chip('CONNECTING PHOTO 3D');try{await loadCesium();Cesium.Ion.defaultAccessToken=token;if(!viewer){$('cesium').hidden=false;viewer=new Cesium.Viewer('cesium',{globe:new Cesium.Globe(Cesium.Ellipsoid.WGS84),baseLayer:false,animation:false,timeline:false,geocoder:false,homeButton:false,navigationHelpButton:false,sceneModePicker:false,baseLayerPicker:false,fullscreenButton:false,infoBox:false,selectionIndicator:false,requestRenderMode:false,scene3DOnly:true,shadows:false});viewer.scene.globe.show=false;configureCamera(viewer);wirePhotoLabels(viewer);startQualityMonitor(viewer);applyGraphics();}
if(tiles){viewer.scene.primitives.remove(tiles);tiles=null}tiles=await Cesium.createGooglePhotorealistic3DTileset({maximumScreenSpaceError:currentGraphics().sse,cacheBytes:currentGraphics().cache*1048576,maximumCacheOverflowBytes:currentGraphics().overflow*1048576});viewer.scene.primitives.add(tiles);applyGraphics();$('map').hidden=true;$('cesium').hidden=false;mode='photo';$('standardMode').classList.remove('selected');$('photorealMode').classList.add('selected');$('dataNotice').textContent='Real photo-textured 3D tiles. Provider coverage, quota and licensing apply.';chip('PHOTO 3D ACTIVE');status('Streaming photorealistic tiles.');$('ionToken').value='';modal(false);viewer.useDefaultRenderLoop=true;viewer.resize();jump(active);applyNight();schedulePOIs()}catch(e){$('cesium').hidden=true;$('map').hidden=false;$('modalStatus').textContent='Photorealistic mode unavailable: '+e.message;chip('PHOTO 3D UNAVAILABLE');status('Photorealistic mode could not start. Standard map remains available.');modal(true);$('modalStatus').textContent='Photorealistic mode unavailable. Check token permissions, allowed URLs and quota.';}finally{photoBusy=false;$('startCesium').disabled=false}}
function standard(){if(viewLighting!=='day'){viewLighting='day';applyNight();}if(viewer){viewer.camera.cancelFlight();viewer.useDefaultRenderLoop=false;}mode='map';$('map').hidden=false;$('cesium').hidden=true;$('standardMode').classList.add('selected');$('photorealMode').classList.remove('selected');$('dataNotice').textContent='Mapped 3D footprints. Heights may be estimated.';chip(ready?'3D MAP READY':'STARTING MAP');map?.resize();jump(active);applyNight();schedulePOIs()}
document.querySelectorAll('[data-place]').forEach(el=>el.onclick=()=>jump(el.dataset.place));$('search').oninput=()=>{const q=$('search').value.toLowerCase().trim(),r=$('searchResults');r.replaceChildren();r.hidden=!q;if(!q)return;for(const [k,p] of Object.entries(places).filter(([,v])=>v[0].toLowerCase().includes(q))){const b=document.createElement('button');b.textContent=p[0];b.onclick=()=>{jump(k);r.hidden=true;$('search').value=p[0]};r.append(b)}if(!r.children.length)r.textContent='No featured destination matches.'};
$('qualitySelect').onchange=()=>{qualityChoice=$('qualitySelect').value;effectiveQuality=qualityChoice==='auto'?initialQuality():qualityChoice;try{localStorage.setItem('california-quality',qualityChoice)}catch(_){}applyGraphics()};window.addEventListener('resize',()=>{if(viewer)applyGraphics()});applyGraphics();
$('landmarkLabels').onclick=()=>{labelsEnabled=!labelsEnabled;toggle('landmarkLabels',labelsEnabled);if(!labelsEnabled){++poiGeneration;poiAbort?.abort()}updateLabels();if(labelsEnabled)schedulePOIs()};
document.querySelectorAll('[data-lighting]').forEach(b=>b.onclick=()=>{viewLighting=b.dataset.lighting;applyNight()});syncLighting();
$('openPanel').onclick=()=>showPanel(true);$('closePanel').onclick=()=>showPanel(false);$('perspective').onclick=()=>{tilted=!tilted;toggle('perspective',tilted);if(mode==='map')map?.easeTo({pitch:tilted?62:0,bearing:tilted?-28:0});else if(viewer){viewer.camera.cancelFlight();viewer.camera.setView({orientation:{heading:viewer.camera.heading,pitch:tilted?-.8:-Math.PI/2,roll:0}})}};
$('survey').onclick=()=>{survey=!survey;toggle('survey',survey);++request;abort?.abort();if(survey)schedule();else{clearSurvey();status('Standard map buildings active.')}};
$('photorealMode').onclick=()=>{if(mode!=='photo'){if(configuredToken)photo(configuredToken);else modal(true)}};$('standardMode').onclick=standard;$('modalClose').onclick=()=>modal(false);$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))modal(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape')modal(false)});$('startCesium').onclick=()=>photo();$('zoomIn').onclick=()=>mode==='photo'?viewer?.camera.zoomIn(250):map?.zoomIn();$('zoomOut').onclick=()=>mode==='photo'?viewer?.camera.zoomOut(250):map?.zoomOut();$('reset').onclick=()=>mode==='photo'?jump(active):map?.easeTo({bearing:0});mapInit();
(async()=>{try{const response=await fetch('/api/cesium-config',{cache:'no-store'});if(!response.ok)return;const data=await response.json();if(typeof data.token==='string'&&data.token.trim()){configuredToken=data.token.trim();await photo(configuredToken);}}catch(e){/* Local static hosting still supports manual entry. */}})();
})();