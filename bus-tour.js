(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasBus=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){'use strict';
const TOURS={
 nyc:{name:'New York City',subtitle:'Midtown to downtown',stops:[['Central Park South',-73.9767,40.7647],['Rockefeller Center',-73.9798,40.7591],['Times Square',-73.9864,40.7567],['Empire State Building',-73.9867,40.7482],['Flatiron District',-73.9890,40.7410],['World Trade Center',-74.0128,40.7128]]},
 london:{name:'London',subtitle:'Westminster and the City',stops:[['Marble Arch',-.1584,51.5135],['Piccadilly',-.1402,51.5075],['Trafalgar Square',-.1281,51.5078],['Westminster',-.1252,51.5007],['South Bank',-.1168,51.5036],['Tower Bridge',-.0753,51.5055]]},
 sf:{name:'San Francisco',subtitle:'Waterfront and Marina',stops:[['Ferry Building',-122.3946,37.7954],['Pier 39',-122.4108,37.8080],['Fisherman’s Wharf',-122.4161,37.8077],['Fort Mason',-122.4271,37.8044],['Palace of Fine Arts',-122.4466,37.8020],['Marina Green',-122.4385,37.8060]]},
 dubai:{name:'Dubai',subtitle:'Downtown and the canal',stops:[['Museum of the Future district',55.2812,25.2192],['DIFC',55.2770,25.2110],['Dubai Mall district',55.2794,25.1985],['Burj Khalifa Boulevard',55.2731,25.1946],['Business Bay',55.2689,25.1864]]}
};
const DEG=Math.PI/180,R=6371000,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function distance(a,b){const p=a[1]*DEG,q=b[1]*DEG,d=(b[0]-a[0])*DEG;return 2*R*Math.asin(Math.min(1,Math.sqrt(Math.sin((q-p)/2)**2+Math.cos(p)*Math.cos(q)*Math.sin(d/2)**2)));}
function bearing(a,b){const p=a[1]*DEG,q=b[1]*DEG,d=(b[0]-a[0])*DEG;return Math.atan2(Math.sin(d)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(d));}
function validPoint(p){return Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=180&&Math.abs(p[1])<=85;}
function buildRoute(data,tour){
 const raw=data?.routes?.[0]?.geometry?.coordinates,waypoints=data?.waypoints;
 if(data?.code!=='Ok'||!Array.isArray(raw)||raw.length<2||raw.length>50000||waypoints?.length!==tour.stops.length)throw Error('No verified road route was returned.');
 const points=[],lengths=[];let total=0;
 for(const p of raw){if(!validPoint(p))throw Error('Invalid road coordinates.');const d=points.length?distance(points.at(-1),p):0;if(d>1800)throw Error('Road geometry contains a gap.');if(!points.length||d>.05){total+=d;points.push(p.slice(0,2));lengths.push(total);}}
 if(total<100||total>70000||points.length<2)throw Error('Unexpected route length.');
 const stops=[];let cursor=0;
 for(let i=0;i<waypoints.length;i++){const p=waypoints[i].location,requested=tour.stops[i].slice(1);if(!validPoint(p)||distance(p,requested)>150)throw Error('A sightseeing stop is not close to a drivable road.');
 let best=Infinity,idx=cursor;for(let j=cursor;j<points.length;j++){const d=distance(p,points[j]);if(d<best){best=d;idx=j;}}if(best>80)throw Error('A stop is missing from the road route.');cursor=idx;stops.push({name:tour.stops[i][0],distance:lengths[idx]});}
 return {points,lengths,total,stops};
}
function sample(route,s){s=clamp(s,0,route.total);let a=0,b=route.lengths.length-1;while(b-a>1){const m=(a+b)>>1;if(route.lengths[m]<=s)a=m;else b=m;}const t=(s-route.lengths[a])/(route.lengths[b]-route.lengths[a]);return [route.points[a][0]+(route.points[b][0]-route.points[a][0])*t,route.points[a][1]+(route.points[b][1]-route.points[a][1])*t];}
function heading(route,s){return bearing(sample(route,Math.max(0,s-5)),sample(route,Math.min(route.total,s+5)));}
function speedTarget(route,s,rate){const turn=Math.abs(angle(heading(route,s),heading(route,Math.min(route.total,s+14))));return Math.min(8.5*rate/(1+2.8*turn),Math.sqrt(2*2.1*Math.max(0,route.total-s)));}
function speedStep(v,target,dt){return v+clamp(target-v,-2.1*dt,1.3*dt);}
const mem=new Map();let lastRequest=0;
async function requestRoute(key,signal,fetcher=fetch){
 const tour=TOURS[key];if(!tour)throw Error('Unknown tour.');
 if(mem.has(key))return mem.get(key);
 const cacheKey='atlas-bus-route-v1-'+key;try{const stored=JSON.parse(localStorage.getItem(cacheKey));if(Date.now()-stored?.time<30*86400000){const route=buildRoute(stored.data,tour);mem.set(key,route);return route;}}catch(_){}
 if(Date.now()-lastRequest<1100)throw Error('Please wait a moment before requesting another route.');
 lastRequest=Date.now();const path=tour.stops.map(s=>s.slice(1).join(',')).join(';');
 const response=await fetcher('https://routing.openstreetmap.de/routed-car/route/v1/driving/'+path+'?overview=full&geometries=geojson&steps=false&alternatives=false',{signal});
 if(!response.ok)throw Error('The free road routing service is unavailable.');
 const data=await response.json(),route=buildRoute(data,tour);mem.set(key,route);
 try{localStorage.setItem(cacheKey,JSON.stringify({time:Date.now(),data}));}catch(_){}return route;
}
class Experience{
 constructor({C,viewer,ui,key,onExit,onStreamChange=()=>{},routeProvider=requestRoute,heightProvider,modelUrl='./assets/open-top-bus.gltf'}){
 Object.assign(this,{C,viewer,ui,key,onExit,onStreamChange,routeProvider,heightProvider,modelUrl});
 this.abort=new AbortController();this.listeners=[];this.s=0;this.speed=0;this.rate=1;this.paused=false;this.loading=true;this.moving=false;this.yaw=0;this.pitch=0;this.lookYaw=0;this.lookPitch=0;this.heights=[];this.exterior=false;this.dead=false;
 }
 bind(el,event,fn,options){el.addEventListener(event,fn,options);this.listeners.push(()=>el.removeEventListener(event,fn,options));}
 message(s){this.ui.hint.textContent=s;}
 async start(){
 const {viewer:v,C,ui}=this,scene=v.scene,camera=v.camera;this.old={destination:C.Cartesian3.clone(camera.positionWC),direction:C.Cartesian3.clone(camera.directionWC),up:C.Cartesian3.clone(camera.upWC),inputs:scene.screenSpaceCameraController.enableInputs,transform:C.Matrix4.clone(camera.transform),near:camera.frustum.near,lighting:scene.globe?.enableLighting,shadows:v.shadows,clock:C.JulianDate.clone(v.clock.currentTime),animate:v.clock.shouldAnimate};
 ui.hud.hidden=false;ui.title.textContent=TOURS[this.key].name;ui.subtitle.textContent=TOURS[this.key].subtitle;ui.progress.value=0;ui.stop.textContent='Preparing tour';ui.speed.textContent='0 km/h';ui.toggle.textContent='Pause';ui.rate.value='1';ui.view.textContent='Bus view';ui.toggle.disabled=true;scene.screenSpaceCameraController.enableInputs=false;
 camera.cancelFlight();camera.lookAtTransform(C.Matrix4.IDENTITY);camera.frustum.near=.25;if(scene.globe)scene.globe.enableLighting=false;v.shadows=false;v.clock.shouldAnimate=false;const localNoon=new Date(Date.UTC(2026,5,21,12)-TOURS[this.key].stops[0][1]/15*3600000);v.clock.currentTime=C.JulianDate.fromDate(localNoon);
 this.bind(ui.exit,'click',this.onExit);this.bind(ui.toggle,'click',()=>{this.paused=!this.paused;ui.toggle.textContent=this.paused?'Resume':'Pause';if(!this.paused&&this.heightFailed){this.heightFailed=false;this.ensureHeights();}});
 this.bind(ui.rate,'change',()=>this.rate=Number(ui.rate.value));this.bind(ui.reset,'click',()=>{this.lookYaw=this.lookPitch=0;});
 this.bind(ui.view,'click',()=>{this.exterior=!this.exterior;this.lookYaw=this.lookPitch=0;ui.view.textContent=this.exterior?'Upper deck':'Bus view';});
 this.bind(document,'keydown',e=>{if(e.key==='Escape')this.onExit();if(e.target?.tagName==='SELECT'||e.target?.tagName==='BUTTON')return;const delta=.12;if(e.key==='ArrowLeft')this.lookYaw-=delta;else if(e.key==='ArrowRight')this.lookYaw+=delta;else if(e.key==='ArrowUp')this.lookPitch+=delta;else if(e.key==='ArrowDown')this.lookPitch-=delta;else return;e.preventDefault();this.limitLook();});
 let pointer=null;const canvas=scene.canvas;
 this.bind(canvas,'pointerdown',e=>{if(pointer!==null)return;pointer=e.pointerId;canvas.setPointerCapture?.(pointer);this.px=e.clientX;this.py=e.clientY;e.preventDefault();e.stopImmediatePropagation();},true);
 this.bind(canvas,'pointermove',e=>{if(e.pointerId!==pointer)return;this.lookYaw-=(e.clientX-this.px)*.004;this.lookPitch+=(e.clientY-this.py)*.004;this.px=e.clientX;this.py=e.clientY;this.limitLook();e.preventDefault();e.stopImmediatePropagation();},true);
 const release=e=>{if(e.pointerId===pointer)pointer=null;};this.bind(canvas,'pointerup',release,true);this.bind(canvas,'pointercancel',release,true);
 this.bind(document,'visibilitychange',()=>{if(document.hidden){this.paused=true;this.speed=0;ui.toggle.textContent='Resume';}});
 this.message('Loading the road route…');const timeout=setTimeout(()=>this.abort.abort(),18000);
 try{
 this.route=await this.routeProvider(this.key,this.abort.signal);if(this.dead)return;
 const p=sample(this.route,0);this.bearing=heading(this.route,0);camera.setView({destination:C.Cartesian3.fromDegrees(...p,250),orientation:{heading:this.bearing,pitch:-Math.PI/2,roll:0}});
 this.message('Preparing the road surface and bus…');this.onStreamChange();
 const result=await C.Model.fromGltfAsync({url:this.modelUrl,modelMatrix:C.Matrix4.IDENTITY,minimumPixelSize:0,allowPicking:false,shadows:C.ShadowMode.DISABLED});
 if(this.dead){result.destroy();return;}this.model=scene.primitives.add(result);this.model.show=false;
 await this.ensureHeights();if(this.dead)return;if(this.heights.length<2){this.heights=[];this.heightFailed=false;await this.ensureHeights();}if(this.dead)return;if(this.heights.length<2)throw Error('Road surface is not ready. Exit and try again when the 3D map is loaded.');
 this.loading=false;ui.toggle.disabled=false;this.message('Drag to look around.');this.onStreamChange();this.last=performance.now();this.frame(this.last);
 }catch(e){if(!this.dead){this.loading=false;this.message(e.name==='AbortError'?'Road request timed out. Exit and try again.':e.message||'Tour could not start.');this.onStreamChange();}}finally{clearTimeout(timeout);}
 }
 limitLook(){this.lookYaw=clamp(this.lookYaw,-2.45,2.45);this.lookPitch=clamp(this.lookPitch,-.6,.95);}
 async ensureHeights(){
 if(this.heightPending||this.dead||!this.route)return;this.heightPending=true;const {C,viewer:v}=this;
 const start=this.heights.length,distances=[];for(let i=start;i<start+14;i++){const d=Math.min(this.route.total,i*15);if(i>0&&d<=Math.min(this.route.total,(i-1)*15))break;distances.push(d);}
 if(!distances.length){this.heightPending=false;return;}
 try{const samples=distances.map(d=>{const p=sample(this.route,d);return C.Cartographic.fromDegrees(...p);});
 let timer;const result=await Promise.race([this.heightProvider?this.heightProvider(samples):v.scene.sampleHeightMostDetailed(samples,this.model?[this.model]:[]),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Road sample timeout')),18000);})]).finally(()=>clearTimeout(timer));
 if(this.dead)return;
 for(let i=0;i<distances.length;i++){const h=result[i]?.height,last=this.heights.at(-1);if(!Number.isFinite(h)||last&&Math.abs(h-last.h)>Math.max(3,(distances[i]-last.d)*.45)){this.heightFailed=true;break;}this.heights.push({d:distances[i],h});}
 }catch(_){this.heightFailed=true;}finally{this.heightPending=false;}
 }
 roadHeight(s){const i=Math.min(this.heights.length-2,Math.floor(s/15)),a=this.heights[Math.max(0,i)],b=this.heights[Math.max(1,i+1)];return a&&b?a.h+(b.h-a.h)*clamp((s-a.d)/(b.d-a.d),0,1):undefined;}
 frame(now){
 if(this.dead)return;const {C,viewer:v,ui}=this,dt=clamp((now-this.last)/1000,0,.08);this.last=now;
 const available=this.heights.at(-1)?.d??0,margin=available-this.s;
 if(margin<110&&available<this.route.total&&!this.heightFailed)this.ensureHeights();
 const hold=available<this.route.total&&margin<12;
 let target=this.paused||hold?0:speedTarget(this.route,this.s,this.rate);if(available<this.route.total)target=Math.min(target,Math.sqrt(4.2*Math.max(0,margin-10)));
 this.speed=speedStep(this.speed,target,dt);this.s=Math.min(available,this.route.total,this.s+this.speed*dt);
 if(this.heightFailed&&hold){this.paused=true;ui.toggle.textContent='Resume';this.message('Road detail unavailable. Resume to retry.');}
 else if(hold&&!this.paused)this.message('Waiting for road detail…');else if(!this.paused)this.message('Drag to look around.');
 const moving=this.speed>.15;if(moving!==this.moving){this.moving=moving;this.onStreamChange();}
 this.bearing+=angle(this.bearing,heading(this.route,this.s))*(1-Math.exp(-dt*5));this.yaw+=(this.lookYaw-this.yaw)*(1-Math.exp(-dt*12));this.pitch+=(this.lookPitch-this.pitch)*(1-Math.exp(-dt*12));
 const p=sample(this.route,this.s),h=this.roadHeight(this.s),base=C.Cartesian3.fromDegrees(...p,h+.06);
 const matrix=C.Transforms.headingPitchRollToFixedFrame(base,new C.HeadingPitchRoll(this.bearing-Math.PI/2,0,0));this.model.modelMatrix=matrix;this.model.show=true;
 if(this.model.ready)for(const name of ['wheel-front-left','wheel-front-right','wheel-rear-left','wheel-rear-right']){const node=this.model.getNode(name);if(node?.originalMatrix){const rotation=C.Matrix4.fromRotationTranslation(C.Matrix3.fromRotationX(-this.s/.46));node.matrix=C.Matrix4.multiply(node.originalMatrix,rotation,new C.Matrix4());}}
 const offset=this.exterior?new C.Cartesian3(-13,0,6.5):new C.Cartesian3(3.9,-.68,3.95);
 const eye=C.Matrix4.multiplyByPoint(matrix,offset,new C.Cartesian3());
 v.camera.setView({destination:eye,orientation:{heading:this.bearing+this.yaw,pitch:(this.exterior?-.20:0)+this.pitch,roll:0}});
 ui.progress.value=this.s/this.route.total;const next=this.route.stops.find(x=>x.distance>this.s+15);ui.stop.textContent=next?'Next: '+next.name:'Tour complete';ui.speed.textContent=Math.round(this.speed*3.6)+' km/h';
 if(this.s>=this.route.total-.25){ui.progress.value=1;this.paused=true;this.speed=0;ui.toggle.disabled=true;ui.stop.textContent='Tour complete';this.message('Explore the view or exit the tour.');}
 v.scene.requestRender();this.raf=requestAnimationFrame(t=>this.frame(t));
 }
 destroy(){if(this.dead)return;this.dead=true;this.abort.abort();cancelAnimationFrame(this.raf);for(const remove of this.listeners)remove();this.ui.hud.hidden=true;const {viewer:v,C}=this;if(v.isDestroyed())return;if(this.model)v.scene.primitives.remove(this.model);if(this.old){v.scene.screenSpaceCameraController.enableInputs=this.old.inputs;if(v.scene.globe)v.scene.globe.enableLighting=this.old.lighting;v.shadows=this.old.shadows;v.clock.currentTime=this.old.clock;v.clock.shouldAnimate=this.old.animate;v.camera.frustum.near=this.old.near;v.camera.lookAtTransform(C.Matrix4.IDENTITY);v.camera.setView({destination:this.old.destination,orientation:{direction:this.old.direction,up:this.old.up}});v.camera.lookAtTransform(this.old.transform);v.scene.requestRender();}}
}
return {TOURS,distance,bearing,buildRoute,sample,heading,speedTarget,speedStep,requestRoute,Experience};
});
