/* Original, approximate outdoor observation deck experience. No extra map service. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.AtlasEdge=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const DECK=Object.freeze({
  lon:-74.00067,lat:40.75395,aboveStreet:335,
  // Approximate ellipsoid height (street elevation and vertical datum differ).
  fallbackHeight:312,eyeHeight:2.05,speed:2.2,heading:2.25,pitch:-.055,
  // The approximate outward-facing part of the virtual observation deck.
  vertices:Object.freeze([Object.freeze({x:1,y:3}),Object.freeze({x:11,y:8}),Object.freeze({x:11,y:-8}),Object.freeze({x:5,y:-4})]),
  start:Object.freeze({x:6,y:1})
 });
 const VIEW=Object.freeze({yaw:1.13,minPitch:-.30,maxPitch:.20,landscapeFov:88,portraitFov:96});
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 const radians=d=>d*Math.PI/180;
 const center={x:DECK.vertices.reduce((s,p)=>s+p.x,0)/3,y:DECK.vertices.reduce((s,p)=>s+p.y,0)/3};
 // Invisible boundary keeps movement within the approximate deck footprint.
 const WALKABLE=DECK.vertices.map(p=>({x:center.x+(p.x-center.x)*.89,y:center.y+(p.y-center.y)*.89}));
 function contains(p,vertices=WALKABLE){
  let positive=false,negative=false;
  for(let i=0;i<vertices.length;i++){
   const a=vertices[i],b=vertices[(i+1)%vertices.length],cross=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
   positive||=cross>1e-7;negative||=cross< -1e-7;
  }
  return !(positive&&negative);
 }
 function bound(p){
  if(!Number.isFinite(p.x)||!Number.isFinite(p.y))return {...DECK.start};
  if(contains(p))return {...p};
  let best=null,distance=Infinity;
  for(let i=0;i<WALKABLE.length;i++){
   const a=WALKABLE[i],b=WALKABLE[(i+1)%WALKABLE.length],dx=b.x-a.x,dy=b.y-a.y;
   const t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),0,1);
   const q={x:a.x+dx*t,y:a.y+dy*t},d=Math.hypot(p.x-q.x,p.y-q.y);
   if(d<distance){best=q;distance=d;}
  }
  return best;
 }
 function walk(position,heading,right,forward,dt){
  if(![heading,right,forward,dt].every(Number.isFinite))return bound(position);
  const m=Math.max(1,Math.hypot(right,forward)),step=DECK.speed*clamp(dt,0,.1)/m;
  return bound({x:position.x+step*(right*Math.cos(heading)+forward*Math.sin(heading)),y:position.y+step*(forward*Math.cos(heading)-right*Math.sin(heading))});
 }
 function limitLook(heading,pitch){
  return {heading:clamp(heading,DECK.heading-VIEW.yaw,DECK.heading+VIEW.yaw),pitch:clamp(pitch,VIEW.minPitch,VIEW.maxPitch)};
 }
 function look(heading,pitch,dx,dy){
  // Clamp the proposed yaw directly so dragging repeatedly cannot wrap
  // through the tower or jump between the two panorama limits.
  return {heading:clamp(heading+dx*.0035,DECK.heading-VIEW.yaw,DECK.heading+VIEW.yaw),
   pitch:clamp(pitch-dy*.0035,VIEW.minPitch,VIEW.maxPitch)};
 }
 function panoramaFov(aspect){return radians(aspect>=1?VIEW.landscapeFov:VIEW.portraitFov);}

 function joystick(dx,dy,radius){
  const magnitude=Math.hypot(dx,dy),r=Math.max(1,radius),dead=r*.075;
  if(magnitude<=dead)return {right:0,forward:0};
  const power=clamp((magnitude-dead)/(r-dead),0,1);
  return {right:dx/magnitude*power,forward:-dy/magnitude*power};
 }
 function approach(current,target,dt,tau){
  return target+(current-target)*Math.exp(-clamp(dt,0,.1)/tau);
 }
 function smoothAngle(current,target,dt){
  const difference=Math.atan2(Math.sin(target-current),Math.cos(target-current));
  return current+difference*(1-Math.exp(-clamp(dt,0,.1)/.055));
 }
 function streamingProfile(g,moving,loading,constrained=false){
  // Coarse coverage first, then refine. Slow deck motion does not cancel the
  // skyline tiles already queued in the visible frustum.
  const target=loading?Math.max(g.sse,20):moving?Math.max(g.sse,12):Math.max(g.sse,6);
  return {sse:constrained?Math.max(target,16):target,delay:0,cull:false,cullMultiplier:60,preload:!constrained};
 }
 function calibratedHeight(values){
  const valid=values.filter(h=>Number.isFinite(h)&&h>=285&&h<=345).sort((a,b)=>a-b);
  if(valid.length<2||valid.at(-1)-valid[0]>10)return DECK.fallbackHeight;
  return valid[Math.floor(valid.length/2)]+.3;
 }
 // Fixed daytime on the New York calendar date. 17:00 UTC is noon or
 // early afternoon locally, independent of the visitor's device time zone.
 function daylightTime(now=new Date()){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now);
  const part=type=>Number(parts.find(p=>p.type===type).value);
  return new Date(Date.UTC(part('year'),part('month')-1,part('day'),17));
 }
 class Experience{
  constructor({viewer,tiles,C,ui,onExit,onWarning,onStreamChange}){
   Object.assign(this,{viewer,tiles,C,ui,onExit,onWarning,onStreamChange});
   this.position={...DECK.start};this.heading=DECK.heading;this.pitch=DECK.pitch;this.height=DECK.fallbackHeight;
   this.keys=new Set();this.stick={right:0,forward:0};this.velocity={right:0,forward:0};this.lookHeading=this.heading;this.lookPitch=this.pitch;this.loading=true;this.moving=false;this.sampled=false;this.targetHeight=this.height;
   this.abort=new AbortController();this.frame=0;this.closed=false;
  }
  start(){
   const {viewer:v,C,tiles}=this,s=v.scene,c=s.screenSpaceCameraController;
   this.saved={inputs:c.enableInputs,transform:C.Matrix4.clone(v.camera.transform),fov:v.camera.frustum.fov,near:v.camera.frustum.near,
    position:C.Cartesian3.clone(v.camera.positionWC),orientation:{heading:v.camera.heading,pitch:v.camera.pitch,roll:v.camera.roll},
    shader:tiles.customShader,clock:C.JulianDate.clone(v.clock.currentTime),animate:v.clock.shouldAnimate,multiplier:v.clock.multiplier,
    sky:s.skyAtmosphere?.show,skyBrightness:s.skyAtmosphere?.brightnessShift,skySaturation:s.skyAtmosphere?.saturationShift,skyHue:s.skyAtmosphere?.hueShift,skyBox:s.skyBox?.show,sun:s.sun?.show,moon:s.moon?.show,fog:s.fog.enabled,background:C.Color.clone(s.backgroundColor)};
   v.camera.cancelFlight();v.camera.lookAtTransform(C.Matrix4.IDENTITY);c.enableInputs=false;
   this.setFraming();this.setDaylight();
   this.reframe();this.setCamera();
   this.ui.hud.hidden=false;this.ui.hint.textContent='Walk with the joystick. Drag to explore the skyline.';
   this.startedAt=performance.now();this.updateLoading(true);
   this.bind();
   let last=0;
   const tick=now=>{
    if(this.closed)return;
    if(v.isDestroyed()){this.onExit();return;}
    if(document.hidden){last=0;this.frame=requestAnimationFrame(tick);return;}
    const dt=last?clamp((now-last)/1000,0,.1):0;last=now;
    let right=this.stick.right+Number(this.keys.has('d')||this.keys.has('arrowright'))-Number(this.keys.has('a')||this.keys.has('arrowleft'));
    let forward=this.stick.forward+Number(this.keys.has('w')||this.keys.has('arrowup'))-Number(this.keys.has('s')||this.keys.has('arrowdown'));
    const magnitude=Math.max(1,Math.hypot(right,forward));right/=magnitude;forward/=magnitude;
    const requested=Math.hypot(right,forward)>.001;
    const tau=requested?.085:.038;
    this.velocity.right=approach(this.velocity.right,right,dt,tau);
    this.velocity.forward=approach(this.velocity.forward,forward,dt,tau);
    if(!requested&&Math.hypot(this.velocity.right,this.velocity.forward)<.005)this.velocity={right:0,forward:0};
    const nextHeading=smoothAngle(this.heading,this.lookHeading,dt),nextPitch=approach(this.pitch,this.lookPitch,dt,.055);
    const turning=Math.abs(Math.atan2(Math.sin(this.lookHeading-this.heading),Math.cos(this.lookHeading-this.heading)))>.001||Math.abs(this.lookPitch-this.pitch)>.001;
    const moving=requested||turning||Math.hypot(this.velocity.right,this.velocity.forward)>.005;
    if(moving!==this.moving){this.moving=moving;this.onStreamChange?.();}
    let changed=false;
    if(turning){this.heading=nextHeading;this.pitch=nextPitch;changed=true;}
    if(this.velocity.right||this.velocity.forward){
     const p=walk(this.position,this.heading,this.velocity.right,this.velocity.forward,dt);
     if(Math.hypot(p.x-this.position.x,p.y-this.position.y)>.0001){this.position=p;changed=true;}
    }
    if(this.loading&&this.tiles.tilesLoaded&&now-this.startedAt>300){this.updateLoading(false);}
    else if(this.loading&&now-this.startedAt>3500&&!this.slowLoading){this.slowLoading=true;if(this.ui.loading)this.ui.loading.textContent='Skyline detail is still loading…';}
    // Keep the initial streaming profile until the visible tiles are ready.
    // Never force a most-detailed query or block the joystick on tile loading.
    if(!this.sampled&&!this.moving&&!this.loading&&this.tiles.tilesLoaded){this.sampled=true;this.calibrate();}
    if(Math.abs(this.targetHeight-this.height)>.02){
     this.height=approach(this.height,this.targetHeight,dt,.35);this.reframe();changed=true;
    }
    if(changed)this.setCamera();
    this.frame=requestAnimationFrame(tick);
   };
   this.frame=requestAnimationFrame(tick);
  }
  setFraming(){
   const v=this.viewer,canvas=v.scene.canvas;
   if(v.camera.frustum instanceof this.C.PerspectiveFrustum){
    v.camera.frustum.fov=panoramaFov(canvas.clientWidth/Math.max(1,canvas.clientHeight));
    // Do not let fragments immediately around the standing camera fill
    // the frame. This does not remove the distant photorealistic buildings.
    v.camera.frustum.near=3;
   }
  }
  reframe(){this.transform=this.C.Transforms.eastNorthUpToFixedFrame(this.C.Cartesian3.fromDegrees(DECK.lon,DECK.lat,this.height));}
  world(p,z=0){const C=this.C;return C.Matrix4.multiplyByPoint(this.transform,new C.Cartesian3(p.x,p.y,z),new C.Cartesian3());}
  setCamera(){
   if(this.closed)return;
   this.viewer.camera.setView({destination:this.world(this.position,DECK.eyeHeight),orientation:{heading:this.heading,pitch:this.pitch,roll:0}});
   this.viewer.scene.requestRender();
  }
  updateLoading(loading){
   this.loading=loading;this.slowLoading=false;
   if(this.ui.loading){this.ui.loading.hidden=!loading;this.ui.loading.textContent='Loading skyline…';}
   this.onStreamChange?.();
  }
  calibrate(){
   const {C,viewer:v}=this;
   try{
    if(!v.scene.sampleHeightSupported||typeof v.scene.sampleHeight!=='function')return;
    // Sample already resident geometry once at rest. No forced tile requests,
    // no overlay, and only a small, eased correction to the approximate base.
    const heights=[DECK.start,{x:7,y:2},{x:8,y:-2}].map(p=>v.scene.sampleHeight(C.Cartographic.fromCartesian(this.world(p))));
    const result=calibratedHeight(heights);
    if(Number.isFinite(result)&&Math.abs(result-DECK.fallbackHeight)<=8)this.targetHeight=result;
   }catch(e){console.warn('Edge height calibration unavailable',e);}
  }
  setDaylight(){
   const C=this.C,v=this.viewer,s=v.scene;
   v.clock.currentTime=C.JulianDate.fromDate(daylightTime());v.clock.shouldAnimate=false;v.clock.multiplier=1;
   this.tiles.customShader=undefined;
   if(s.skyAtmosphere){s.skyAtmosphere.show=true;s.skyAtmosphere.brightnessShift=0;s.skyAtmosphere.saturationShift=0;s.skyAtmosphere.hueShift=0;}
   if(s.skyBox)s.skyBox.show=true;
   if(s.sun)s.sun.show=true;
   if(s.moon)s.moon.show=false;
   s.fog.enabled=false;s.backgroundColor=C.Color.fromCssColorString('#8bb8de');
   s.requestRender();
  }
  bind(){
   const {ui,viewer:v}=this,signal=this.abort.signal;
   const on=(element,type,fn,opts={})=>element.addEventListener(type,fn,{...opts,signal});
   const clear=()=>{this.keys.clear();this.stick={right:0,forward:0};this.velocity={right:0,forward:0};ui.knob.style.transform='translate(-50%, -50%)';};
   let stickId=null,lookId=null,lastX=0,lastY=0,stickRect=null;
   const updateStick=e=>{
    const rect=stickRect||ui.joystick.getBoundingClientRect(),r=Math.min(rect.width,rect.height)*.35;
    this.stick=joystick(e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2,r);
    ui.knob.style.transform='translate(calc(-50% + '+this.stick.right*r+'px), calc(-50% + '+(-this.stick.forward*r)+'px))';
   };
   on(ui.joystick,'pointerdown',e=>{if(stickId!==null)return;e.preventDefault();stickId=e.pointerId;stickRect=ui.joystick.getBoundingClientRect();updateStick(e);try{ui.joystick.setPointerCapture(e.pointerId);}catch(_){}});
   on(window,'pointermove',e=>{if(e.pointerId===stickId){e.preventDefault();updateStick(e);}},{capture:true,passive:false});
   const releaseStick=e=>{if(e.pointerId!==stickId)return;stickId=null;stickRect=null;this.stick={right:0,forward:0};ui.knob.style.transform='translate(-50%, -50%)';};
   for(const event of ['pointerup','pointercancel'])on(window,event,releaseStick,{capture:true});
   on(ui.joystick,'lostpointercapture',releaseStick);
   const canvas=v.scene.canvas;
   on(canvas,'pointerdown',e=>{if(lookId!==null||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();lookId=e.pointerId;lastX=e.clientX;lastY=e.clientY;try{canvas.setPointerCapture(e.pointerId);}catch(_){}},{capture:true});
   on(window,'pointermove',e=>{if(e.pointerId!==lookId)return;e.preventDefault();const target=look(this.lookHeading,this.lookPitch,e.clientX-lastX,e.clientY-lastY);this.lookHeading=target.heading;this.lookPitch=target.pitch;lastX=e.clientX;lastY=e.clientY;},{capture:true,passive:false});
   const releaseLook=e=>{if(e.pointerId===lookId)lookId=null;};
   for(const event of ['pointerup','pointercancel'])on(window,event,releaseLook,{capture:true});
   on(canvas,'lostpointercapture',releaseLook);
   on(canvas,'wheel',e=>e.preventDefault(),{passive:false,capture:true});
   on(window,'keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();this.onExit();return;}
    if(e.target?.matches?.('input,select,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
    const key=e.key.toLowerCase();
    if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){e.preventDefault();this.keys.add(key);}
   });
   on(window,'keyup',e=>this.keys.delete(e.key.toLowerCase()));
   on(window,'blur',()=>{clear();stickId=lookId=null;});
   on(document,'visibilitychange',()=>{if(document.hidden){clear();stickId=lookId=null;}});
   on(window,'resize',()=>{this.setFraming();v.scene.requestRender();});
   on(ui.reset,'click',()=>{clear();this.position={...DECK.start};this.heading=this.lookHeading=DECK.heading;this.pitch=this.lookPitch=DECK.pitch;this.motionBase=null;this.setCamera();});
   on(ui.exit,'click',this.onExit);
   // Permission is requested only when the visitor selects motion view.
   if(!('DeviceOrientationEvent' in window))ui.motion.hidden=true;
   on(ui.motion,'click',async()=>{
    if(this.motionActive){this.motionActive=false;this.motionBase=null;ui.motion.setAttribute('aria-pressed','false');return;}
    try{
     if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error('Permission denied');
     if(this.closed)return;this.motionActive=true;this.motionBase=null;ui.motion.setAttribute('aria-pressed','true');
    }catch(_){this.onWarning('Motion access unavailable. Drag the view instead.');}
   });
   on(window,'deviceorientation',e=>{
    if(!this.motionActive||!Number.isFinite(e.alpha)||!Number.isFinite(e.beta))return;
    if(!this.motionBase){this.motionBase={alpha:e.alpha,beta:e.beta,heading:this.heading,pitch:this.pitch};return;}
    const b=this.motionBase,d=((e.alpha-b.alpha+540)%360)-180;
    const target=limitLook(this.lookHeading-radians(d),this.lookPitch+radians(e.beta-b.beta));this.lookHeading=target.heading;this.lookPitch=target.pitch;this.motionBase={alpha:e.alpha,beta:e.beta};
   });
  }
  destroy(){
   if(this.closed)return;
   this.closed=true;cancelAnimationFrame(this.frame);this.abort.abort();
   const {viewer:v,tiles,C,saved,ui}=this;
   ui.hud.hidden=true;ui.motion.setAttribute('aria-pressed','false');ui.knob.style.transform='translate(-50%, -50%)';
   if(v.isDestroyed()||!saved)return;
   if(ui.loading)ui.loading.hidden=true;
   if(!tiles.isDestroyed?.())tiles.customShader=saved.shader;
   const s=v.scene;s.screenSpaceCameraController.enableInputs=saved.inputs;
   if(s.skyAtmosphere){s.skyAtmosphere.show=saved.sky;s.skyAtmosphere.brightnessShift=saved.skyBrightness;s.skyAtmosphere.saturationShift=saved.skySaturation;s.skyAtmosphere.hueShift=saved.skyHue;}
   if(s.skyBox)s.skyBox.show=saved.skyBox;
   if(s.sun)s.sun.show=saved.sun;
   if(s.moon)s.moon.show=saved.moon;
   s.fog.enabled=saved.fog;s.backgroundColor=saved.background;
   v.clock.currentTime=saved.clock;v.clock.shouldAnimate=saved.animate;v.clock.multiplier=saved.multiplier;
   v.camera.lookAtTransform(C.Matrix4.IDENTITY);v.camera.setView({destination:saved.position,orientation:saved.orientation});
   if(saved.fov&&v.camera.frustum instanceof C.PerspectiveFrustum){v.camera.frustum.fov=saved.fov;v.camera.frustum.near=saved.near;}
   v.camera.lookAtTransform(saved.transform);
   s.requestRender();
  }
 }
 return {DECK,VIEW,WALKABLE,contains,bound,walk,look,limitLook,panoramaFov,joystick,approach,smoothAngle,streamingProfile,calibratedHeight,daylightTime,Experience};
});
