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
  fallbackHeight:312,eyeHeight:2.05,speed:2.2,heading:2.28,
  vertices:Object.freeze([Object.freeze({x:-18,y:8}),Object.freeze({x:13,y:15}),Object.freeze({x:12,y:-12})]),
  start:Object.freeze({x:-3,y:7})
 });
 const MODES=['local','day','sunset','night'];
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
 function look(heading,pitch,dx,dy){
  return {heading:((heading+dx*.0035)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),pitch:clamp(pitch-dy*.0035,-1.54,1.25)};
 }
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
 // NOAA-style fractional-year solar approximation. Used only for display lighting.
 function solarElevation(date,lon=DECK.lon,lat=DECK.lat){
  const start=Date.UTC(date.getUTCFullYear(),0,1),day=(date.getTime()-start)/86400000;
  const gamma=2*Math.PI/365*(day-.5);
  const decl=.006918-.399912*Math.cos(gamma)+.070257*Math.sin(gamma)-.006758*Math.cos(2*gamma)+.000907*Math.sin(2*gamma)-.002697*Math.cos(3*gamma)+.00148*Math.sin(3*gamma);
  const eq=229.18*(.000075+.001868*Math.cos(gamma)-.032077*Math.sin(gamma)-.014615*Math.cos(2*gamma)-.040849*Math.sin(2*gamma));
  const utc=date.getUTCHours()*60+date.getUTCMinutes()+date.getUTCSeconds()/60;
  const angle=radians(((utc+eq+4*lon)%1440+1440)%1440/4-180),phi=radians(lat);
  return Math.asin(clamp(Math.sin(phi)*Math.sin(decl)+Math.cos(phi)*Math.cos(decl)*Math.cos(angle),-1,1))*180/Math.PI;
 }
 function localDate(date){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
  const part=type=>Number(parts.find(p=>p.type===type).value);
  return Date.UTC(part('year'),part('month')-1,part('day'));
 }
 function lightSettings(mode,now=new Date()){
  let date=new Date(now);
  if(mode!=='local'){
   const base=localDate(now);
   if(mode==='day')date=new Date(base+17*3600000);
   else if(mode==='night')date=new Date(base+5*3600000);
   else if(mode==='sunset'){
    // Find the descending +2 degree crossing, including UTC rollover.
    let best=Infinity;
    for(let minutes=17*60;minutes<=26*60;minutes+=5){
     const candidate=new Date(base+minutes*60000),e=solarElevation(candidate);
     if(solarElevation(new Date(candidate.getTime()+300000))<e&&Math.abs(e-2)<best){best=Math.abs(e-2);date=candidate;}
    }
   }
  }
  const elevation=solarElevation(date);
  const profile=lightingProfile(elevation,mode);
  return {date,elevation,...profile,label:mode==='night'?'Night':elevation<=-8?'Night':elevation<6?'Twilight':'Day'};
 }
 function smoothstep(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
 function lightingProfile(elevation,mode='local'){
  // Keep daylight photography neutral until the sun is near the horizon.
  const darkness=mode==='night'?1:mode==='day'?0:1-smoothstep(-12,6,elevation);
  const warm=mode==='day'||mode==='night'?0:clamp(1-Math.abs(elevation-1.5)/9,0,1);
  // Window lights emerge during golden hour, independently of sky exposure.
  const windows=mode==='night'?1:mode==='day'?0:1-smoothstep(-8,5,elevation);
  return {darkness,warm:mode==='sunset'?1:warm,windows,
   skyBrightness:darkness?-.62*darkness:0,skySaturation:darkness?-.28*darkness:0,
   skyHue:warm?-.018*warm:0};
 }
 // Generate restrained light candidates from public mapped lamps, then fill
 // sparse areas with approximate evenly spaced road lights. No private data.
 function streetlightCandidates(elements,limit=120){
  const result=[],cells=new Set(),distance=(a,b)=>Math.hypot((b.lon-a.lon)*84200,(b.lat-a.lat)*111000);
  const add=p=>{
   if(result.length>=limit||!Number.isFinite(p?.lon)||!Number.isFinite(p?.lat))return;
   const key=Math.round(p.lon*84200/28)+':'+Math.round(p.lat*111000/28);
   if(cells.has(key))return;cells.add(key);result.push({lon:p.lon,lat:p.lat});
  };
  for(const e of elements||[])if(e.type==='node'&&e.tags?.highway==='street_lamp')add(e);
  const ways=(elements||[]).filter(e=>e.type==='way'&&Array.isArray(e.geometry));
  for(const way of ways){
   let remainder=0;
   for(let i=1;i<way.geometry.length&&result.length<limit;i++){
    const a=way.geometry[i-1],b=way.geometry[i],length=distance(a,b);
    if(!Number.isFinite(length)||length<=0)continue;
    for(let d=remainder;d<length&&result.length<limit;d+=46)add({lon:a.lon+(b.lon-a.lon)*d/length,lat:a.lat+(b.lat-a.lat)*d/length});
    remainder=(remainder-length%46+46)%46;
   }
   if(result.length>=limit)break;
  }
  return result;
 }
 // Reusable city shader. Positions and a city-local ENU basis keep the facade
 // grid stable when the camera moves. Derivatives supply normals on photo meshes
 // that do not have glTF NORMAL attributes. Far windows fade to prevent aliasing.
 function createCityLightingShader(C,origin){
  const frame=C.Transforms.eastNorthUpToFixedFrame(origin);
  const axis=i=>C.Cartesian3.fromElements(frame[i],frame[i+1],frame[i+2]);
  return new C.CustomShader({
   lightingModel:C.LightingModel.UNLIT,
   uniforms:{
    u_darkness:{type:C.UniformType.FLOAT,value:0},
    u_warmth:{type:C.UniformType.FLOAT,value:0},
    u_windows:{type:C.UniformType.FLOAT,value:0},
    u_cityOrigin:{type:C.UniformType.VEC3,value:origin},
    u_cityEast:{type:C.UniformType.VEC3,value:axis(0)},
    u_cityNorth:{type:C.UniformType.VEC3,value:axis(4)},
    u_cityUp:{type:C.UniformType.VEC3,value:axis(8)}
   },
   fragmentShaderText:`
    float cityHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
      vec3 eye=fsInput.attributes.positionEC;
      vec3 delta=fsInput.attributes.positionWC-u_cityOrigin;
      vec3 local=vec3(dot(delta,u_cityEast),dot(delta,u_cityNorth),dot(delta,u_cityUp));
      vec3 crossN=cross(dFdx(eye),dFdy(eye));
      vec3 normal=czm_inverseViewRotation*(crossN/max(length(crossN),0.00001));
      float facade=1.0-smoothstep(.18,.70,abs(dot(normal,u_cityUp)));
      // Align windows to two dominant urban facade directions. Use a stable
      // block seed for varying facade widths and floor occupancies.
      mat2 streetGrid=mat2(.875,.485,-.485,.875);
      vec2 rotated=streetGrid*local.xy;
      vec2 localN=streetGrid*vec2(dot(normal,u_cityEast),dot(normal,u_cityNorth));
      bool eastFace=abs(localN.x)>abs(localN.y);
      float across=eastFace?rotated.y:rotated.x;
      float depth=eastFace?rotated.x:rotated.y;
      vec2 block=floor(vec2(across,depth)/24.0);
      float building=cityHash(vec3(block,0.0));
      float width=mix(2.2,4.2,building);
      float floorHeight=mix(3.1,4.0,building);
      vec2 grid=vec2(across/width,local.z/floorHeight);
      vec2 cell=fract(grid);
      vec2 footprint=fwidth(grid);
      vec2 aa=clamp(footprint,vec2(.035),vec2(.24));
      vec2 panel=smoothstep(vec2(.16,.20)-aa,vec2(.16,.20)+aa,cell)*
        (1.0-smoothstep(vec2(.84,.78)-aa,vec2(.84,.78)+aa,cell));
      float occupancy=cityHash(vec3(floor(grid),floor(depth/7.0)));
      float floorLit=cityHash(vec3(block,floor(grid.y)));
      float density=mix(.20,.68,building)*mix(.55,1.0,floorLit);
      float windowOn=step(1.0-density*u_windows,occupancy);
      // At subpixel distances use average emitted energy, not a flickering
      // checkerboard or a hard cutoff. Details survive in the distant skyline.
      float resolution=1.0-smoothstep(.40,1.30,max(footprint.x,footprint.y));
      float glow=mix(density*u_windows*.39,windowOn*panel.x*panel.y,resolution);
      glow*=facade*smoothstep(8.0,24.0,local.z);
      float distanceFade=1.0-smoothstep(10000.0,28000.0,length(eye));
      vec3 photo=material.diffuse;
      float luma=dot(photo,vec3(.2126,.7152,.0722));
      // Preserve the photo-derived geometry and contrast. In daylight, no
      // shader is attached; at night dark surfaces remain deep blue-grey.
      vec3 night=mix(vec3(luma),photo,.60)*vec3(.105,.135,.20)+vec3(.008,.011,.018);
      vec3 twilight=photo*vec3(1.04,.89,.78);
      vec3 lit=mix(photo,twilight,u_warmth*.34);
      lit=mix(lit,night,u_darkness*.97);
      vec3 warm=vec3(1.0,.70,.36),neutral=vec3(.83,.91,1.0),amber=vec3(1.0,.44,.15);
      vec3 lightColor=mix(warm,neutral,smoothstep(.45,.85,building));
      lightColor=mix(lightColor,amber,step(.93,occupancy)*.32);
      // Ambient scatter stays subtle; preserve silhouettes instead of a black
      // horizon. Bright windows use soft highlight roll-off.
      float haze=smoothstep(1500.0,23000.0,length(eye))*u_darkness;
      lit=mix(lit,vec3(.038,.052,.078),haze*.50);
      vec3 emitted=lightColor*glow*distanceFade*(.50+.30*luma);
      lit+=emitted*(1.0-clamp(lit,0.0,1.0));
      material.diffuse=clamp(lit,0.0,1.0);
    }`
  });
 }

 class Experience{
  constructor({viewer,tiles,C,ui,onExit,onWarning,onStreamChange}){
   Object.assign(this,{viewer,tiles,C,ui,onExit,onWarning,onStreamChange});
   this.position={...DECK.start};this.heading=DECK.heading;this.pitch=-.12;this.height=DECK.fallbackHeight;
   this.keys=new Set();this.stick={right:0,forward:0};this.velocity={right:0,forward:0};this.lookHeading=this.heading;this.lookPitch=this.pitch;this.mode='local';this.loading=true;this.moving=false;this.sampled=false;this.targetHeight=this.height;
   this.abort=new AbortController();this.frame=0;this.closed=false;this.lightAt=0;
  }
  start(){
   const {viewer:v,C,tiles}=this,s=v.scene,c=s.screenSpaceCameraController;
   this.saved={inputs:c.enableInputs,transform:C.Matrix4.clone(v.camera.transform),fov:v.camera.frustum.fov,
    position:C.Cartesian3.clone(v.camera.positionWC),orientation:{heading:v.camera.heading,pitch:v.camera.pitch,roll:v.camera.roll},
    shader:tiles.customShader,clock:C.JulianDate.clone(v.clock.currentTime),animate:v.clock.shouldAnimate,multiplier:v.clock.multiplier,
    sky:s.skyAtmosphere?.show,skyBrightness:s.skyAtmosphere?.brightnessShift,skySaturation:s.skyAtmosphere?.saturationShift,skyHue:s.skyAtmosphere?.hueShift,skyBox:s.skyBox?.show,sun:s.sun?.show,moon:s.moon?.show,fog:s.fog.enabled,background:C.Color.clone(s.backgroundColor)};
   v.camera.cancelFlight();v.camera.lookAtTransform(C.Matrix4.IDENTITY);c.enableInputs=false;
   if(v.camera.frustum instanceof C.PerspectiveFrustum)v.camera.frustum.fov=C.Math.toRadians(78);
   this.reframe();this.setCamera();
   this.ui.hud.hidden=false;this.ui.hint.textContent='Walk with the joystick. Drag to look around.';
   this.startedAt=performance.now();this.updateLoading(true);
   this.bind();this.setLighting('local');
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
    if(this.mode==='local'&&now-this.lightAt>60000)this.setLighting('local');
    this.frame=requestAnimationFrame(tick);
   };
   this.frame=requestAnimationFrame(tick);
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
    const heights=[DECK.start,{x:4,y:3},{x:8,y:-3}].map(p=>v.scene.sampleHeight(C.Cartographic.fromCartesian(this.world(p))));
    const result=calibratedHeight(heights);
    if(Number.isFinite(result)&&Math.abs(result-DECK.fallbackHeight)<=8)this.targetHeight=result;
   }catch(e){console.warn('Edge height calibration unavailable',e);}
  }
  setLighting(mode){
   if(this.closed||!MODES.includes(mode))return;
   this.mode=mode;this.lightAt=performance.now();
   const C=this.C,v=this.viewer,s=v.scene,light=lightSettings(mode),dark=light.darkness;
   v.clock.currentTime=C.JulianDate.fromDate(light.date);v.clock.shouldAnimate=mode==='local';v.clock.multiplier=1;
   if(s.skyAtmosphere){s.skyAtmosphere.show=true;s.skyAtmosphere.brightnessShift=light.skyBrightness;s.skyAtmosphere.saturationShift=light.skySaturation;s.skyAtmosphere.hueShift=light.skyHue;}
   if(s.skyBox)s.skyBox.show=dark<.9;
   if(s.sun)s.sun.show=light.elevation>-1;
   if(s.moon)s.moon.show=dark>.15;
   s.fog.enabled=false;
   s.backgroundColor=C.Color.fromCssColorString(dark>.83?'#142238':dark>.1?'#6d7899':'#8bb8de');
   try{
    if(dark>0||light.warm>0){
     if(!this.shader)this.shader=createCityLightingShader(C,C.Cartesian3.fromDegrees(DECK.lon,DECK.lat,DECK.fallbackHeight-DECK.aboveStreet));
     this.shader.setUniform('u_darkness',dark);this.shader.setUniform('u_warmth',light.warm);this.shader.setUniform('u_windows',light.windows);
     this.tiles.customShader=this.shader;
    }else this.tiles.customShader=this.saved.shader;
   }catch(e){
    this.tiles.customShader=this.saved.shader;
    this.onWarning('City lighting is unavailable on this device. Sky lighting is still active.');
    console.warn('Edge lighting unavailable',e);
   }
   
   for(const b of this.ui.lighting)b.setAttribute('aria-pressed',String(b.dataset.edgeLighting===mode));
   this.ui.time.textContent=new Intl.DateTimeFormat(undefined,{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'}).format(light.date)+' NYC · '+(mode==='sunset'?'Sunset':light.label);
   this.dark=dark;this.windows=light.windows;
   this.onStreamChange?.();s.requestRender();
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
   for(const b of ui.lighting)on(b,'click',()=>this.setLighting(b.dataset.edgeLighting));
   on(ui.reset,'click',()=>{clear();this.position={...DECK.start};this.heading=this.lookHeading=DECK.heading;this.pitch=this.lookPitch=-.12;this.motionBase=null;this.setCamera();});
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
    this.lookHeading=b.heading-radians(d);this.lookPitch=clamp(b.pitch+radians(e.beta-b.beta),-1.54,1.25);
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
   this.shader?.destroy();this.shader=null;
   const s=v.scene;s.screenSpaceCameraController.enableInputs=saved.inputs;
   if(s.skyAtmosphere){s.skyAtmosphere.show=saved.sky;s.skyAtmosphere.brightnessShift=saved.skyBrightness;s.skyAtmosphere.saturationShift=saved.skySaturation;s.skyAtmosphere.hueShift=saved.skyHue;}
   if(s.skyBox)s.skyBox.show=saved.skyBox;
   if(s.sun)s.sun.show=saved.sun;
   if(s.moon)s.moon.show=saved.moon;
   s.fog.enabled=saved.fog;s.backgroundColor=saved.background;
   v.clock.currentTime=saved.clock;v.clock.shouldAnimate=saved.animate;v.clock.multiplier=saved.multiplier;
   v.camera.lookAtTransform(C.Matrix4.IDENTITY);v.camera.setView({destination:saved.position,orientation:saved.orientation});
   if(saved.fov&&v.camera.frustum instanceof C.PerspectiveFrustum)v.camera.frustum.fov=saved.fov;
   v.camera.lookAtTransform(saved.transform);
   s.requestRender();
  }
 }
 return {DECK,MODES,WALKABLE,contains,bound,walk,look,joystick,approach,smoothAngle,streamingProfile,calibratedHeight,solarElevation,lightingProfile,lightSettings,streetlightCandidates,createCityLightingShader,Experience};
});
