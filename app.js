(()=>{'use strict';
const $=id=>document.getElementById(id);
const status=s=>{$('status').textContent=s},network=s=>{$('net').textContent=s};
const fail=s=>{$('failure-text').textContent=s;$('failure').hidden=false;network('Map unavailable')};
if(!window.maplibregl||!maplibregl.supported()){fail('Could not load the map library or WebGL is unavailable. Check your connection and browser graphics settings, then reload.');return}
const town=[79.695,11.398],blank=()=>({type:'FeatureCollection',features:[]}),feat=(geometry,properties={})=>({type:'Feature',geometry,properties});
let map,range=null,places=[],busy=false,night=false,initialized=false;
try{map=new maplibregl.Map({container:'map',center:town,zoom:11.1,pitch:42,bearing:-18,maxPitch:75,attributionControl:true,antialias:true,style:{version:8,sources:{osm:{type:'raster',tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],tileSize:256,attribution:'© OpenStreetMap contributors'}},layers:[{id:'base',source:'osm',type:'raster'}]}});network('Loading map tiles')}
catch(e){fail('Map initialization failed: '+e.message);return}
const fit=()=>range?map.fitBounds(range,{padding:innerWidth<700?36:85,pitch:20,bearing:0,duration:1300}):map.flyTo({center:town,zoom:11.1,pitch:25,bearing:0,duration:1300});
$('home').onclick=fit;$('town').onclick=()=>{map.flyTo({center:town,zoom:16,pitch:60,bearing:-20,duration:1500});if(innerWidth<700)$('panel').classList.add('hidden')};
$('plus').onclick=()=>map.zoomIn();$('minus').onclick=()=>map.zoomOut();$('north').onclick=()=>map.easeTo({pitch:0,bearing:0});
$('close').onclick=()=>$('panel').classList.add('hidden');$('open').onclick=()=>$('panel').classList.remove('hidden');
function perspective(on){map.easeTo({pitch:on?60:0,bearing:on?-15:0});$('view2').classList.toggle('active',!on);$('view3').classList.toggle('active',on)}
$('view2').onclick=()=>perspective(false);$('view3').onclick=()=>perspective(true);
$('night').onclick=()=>{night=!night;$('night').classList.toggle('on',night);$('night').setAttribute('aria-checked',String(night));if(map.getLayer('base')){map.setPaintProperty('base','raster-brightness-max',night?.5:1);map.setPaintProperty('base','raster-saturation',night?-.55:0)}};
map.on('move',()=>{const p=map.getCenter();$('coords').textContent=p.lat.toFixed(4)+'° N · '+p.lng.toFixed(4)+'° E'});
map.on('error',e=>{console.warn('Map resource warning',e.error||e);if(!initialized)status('Map tiles are delayed. Check your connection.')});
async function query(q){let last;for(const url of ['https://overpass.kumi.systems/api/interpreter','https://overpass-api.de/api/interpreter']){const c=new AbortController(),timer=setTimeout(()=>c.abort(),20000);try{const r=await fetch(url,{method:'POST',body:new URLSearchParams({data:q}),signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}catch(e){last=e}finally{clearTimeout(timer)}}throw last||Error('Data service unavailable')}
function layers(){for(const id of ['boundary','places','buildings','trees'])map.addSource(id,{type:'geojson',data:blank()});
map.addLayer({id:'boundary-line',type:'line',source:'boundary',paint:{'line-color':'#e8bb69','line-width':3,'line-dasharray':[2,1]}});
map.addLayer({id:'buildings',type:'fill-extrusion',source:'buildings',minzoom:14,paint:{'fill-extrusion-color':['get','color'],'fill-extrusion-height':['get','height'],'fill-extrusion-opacity':.9}});
map.addLayer({id:'trees',type:'circle',source:'trees',minzoom:14,paint:{'circle-radius':4,'circle-color':'#237642'}});
map.addLayer({id:'places',type:'circle',source:'places',paint:{'circle-radius':5,'circle-color':'#d9b675','circle-stroke-color':'#254533','circle-stroke-width':2}});
for(const id of ['places','buildings'])map.on('click',id,e=>{const p=e.features?.[0]?.properties;if(!p)return;const node=document.createElement('div');const title=document.createElement('strong');title.textContent=p.name||'Mapped feature';node.append(title);if(p.height){const para=document.createElement('p');para.textContent='Height '+p.height+' m'+(p.estimated?' (estimated)':'');node.append(para)}new maplibregl.Popup().setLngLat(e.lngLat).setDOMContent(node).addTo(map)})}
async function geographic(){status('Map ready. Looking for administrative boundary and settlements…');
try{const d=await query('[out:json][timeout:25];relation[boundary=administrative][name~"^Chidambaram( Taluk| Subdistrict)?$",i](11.0,79.2,11.8,80.2);out tags geom bb;');
const rel=(d.elements||[]).filter(e=>e.type==='relation'&&e.members?.length&&/taluk|subdistrict/i.test(JSON.stringify(e.tags||{})));
if(rel.length===1){const r=rel[0],out=r.members.filter(m=>m.role==='outer'&&m.geometry?.length);
if(out.length){map.getSource('boundary').setData({type:'FeatureCollection',features:out.map(m=>feat({type:'LineString',coordinates:m.geometry.map(x=>[x.lon,x.lat])}))});const b=r.bounds;if(b&&[b.minlon,b.minlat,b.maxlon,b.maxlat].every(Number.isFinite))range=[[b.minlon,b.minlat],[b.maxlon,b.maxlat]]}}}
catch(e){console.warn('Boundary request failed',e)}
try{const d=await query('[out:json][timeout:25];node[place~"^(town|village|hamlet)$"][name](11.0,79.2,11.8,80.2);out body;');
places=(d.elements||[]).filter(x=>Number.isFinite(x.lon)&&Number.isFinite(x.lat)&&x.tags?.name).map(x=>({name:x.tags.name,ta:x.tags['name:ta']||'',coords:[x.lon,x.lat]}));
map.getSource('places').setData({type:'FeatureCollection',features:places.map(x=>feat({type:'Point',coordinates:x.coords},{name:x.name}))});
status(places.length+' regional settlements mapped. The taluk boundary requires official verification.')}
catch(e){status('Basemap ready. Live settlement search temporarily unavailable.')}} 
$('search').oninput=()=>{const q=$('search').value.toLowerCase().trim(),box=$('results');box.replaceChildren();if(!q)return;const found=places.filter(x=>(x.name+' '+x.ta).toLowerCase().includes(q)).slice(0,7);if(!found.length){const n=document.createElement('p');n.className='hint';n.textContent=places.length?'No matching place':'Settlement data is loading or unavailable';box.append(n)}for(const x of found){const b=document.createElement('button');b.textContent=x.name+(x.ta?' · '+x.ta:'');b.onclick=()=>{map.flyTo({center:x.coords,zoom:15,pitch:55});box.replaceChildren();$('search').value=x.name;if(innerWidth<700)$('panel').classList.add('hidden')};box.append(b)}};
$('load').onclick=async()=>{if(busy)return;if(map.getZoom()<14){status('Zoom to level 14 or higher to load buildings.');return}busy=true;$('load').disabled=true;status('Retrieving local mapped buildings…');const c=map.getCenter(),s=c.lat-.009,n=c.lat+.009,w=c.lng-.009,e=c.lng+.009;
try{const d=await query('[out:json][timeout:25];(way[building]('+s+','+w+','+n+','+e+');node[natural=tree]('+s+','+w+','+n+','+e+'););out geom;');
const buildings=[],trees=[];for(const item of d.elements||[]){if(item.type==='node'){trees.push(feat({type:'Point',coordinates:[item.lon,item.lat]}));continue}if(!item.geometry||item.geometry.length<4)continue;const p=item.geometry.map(q=>[q.lon,q.lat]);if(JSON.stringify(p[0])!==JSON.stringify(p.at(-1)))continue;const t=item.tags||{},h=parseFloat(t.height),l=parseFloat(t['building:levels']),height=Number.isFinite(h)&&h>0?h:Number.isFinite(l)&&l>0?l*3:7;
buildings.push(feat({type:'Polygon',coordinates:[p]},{name:t.name||'Mapped building',height,estimated:!(Number.isFinite(h)&&h>0),color:t.building==='temple'?'#bf9779':'#d4c3a5'}))}
map.getSource('buildings').setData({type:'FeatureCollection',features:buildings});map.getSource('trees').setData({type:'FeatureCollection',features:trees});status(buildings.length+' building footprints and '+trees.length+' trees loaded. Missing heights are estimated.')}
catch(e){status('Building data service unavailable. Try again later.')}finally{busy=false;$('load').disabled=false}};
function ready(){if(initialized)return;initialized=true;network('Map ready');try{layers();geographic()}catch(e){status('Basemap loaded, but map overlays failed: '+e.message)}}
map.once('load',ready);map.once('style.load',()=>setTimeout(()=>{if(!initialized&&map.isStyleLoaded())ready()},350));
setTimeout(()=>{if(!initialized){network('Map loading slowly');status('Map tiles have not loaded. Check your connection and reload.')}},10000);
})();