const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const js=fs.readFileSync('app.js','utf8'),html=fs.readFileSync('index.html','utf8');test('application parses',()=>new vm.Script(js));test('DOM references exist and IDs unique',()=>{const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);for(const m of js.matchAll(/\$\('([^']+)'\)/g))assert.ok(ids.includes(m[1]),m[1]);});test('Santa Monica searchable but not shortcut',()=>{assert.ok(js.includes("santamonica:['Santa Monica'"));assert.ok(!html.includes('>SANTA MONICA</button>'));});test('FPS choices',()=>{for(const n of [30,60,90,120,144,165,180,240,360,480])assert.ok(html.includes('value="'+n+'"'));});
test('dragging relaxes tile detail and culls stale requests',()=>{
  const start=js.indexOf('function streamingPolicy');
  const end=js.indexOf('\nconst frameRates',start);
  assert.ok(start>=0&&end>start,'streamingPolicy should be present');
  const streamingPolicy=vm.runInNewContext(js.slice(start,end)+';streamingPolicy');
  for(const sse of [16,10,4,2]){
    const moving=streamingPolicy({sse},true,0,0,{effectiveType:'4g'});
    assert.ok(moving.sse>sse,`moving SSE ${moving.sse} should exceed stationary SSE ${sse}`);
    assert.equal(moving.cull,true);
    assert.equal(moving.preload,false);
    assert.ok(moving.delay>=0.2);
    const stationary=streamingPolicy({sse},false,0,0,{effectiveType:'4g'});
    assert.equal(stationary.sse,sse);
    assert.equal(stationary.delay,0);
    const capable=streamingPolicy({sse},true,0,0,{effectiveType:'4g'},1,true);
    assert.ok(capable.sse>=Math.max(12,sse*2.5),'dragging must relax detail enough to stay smooth');
    assert.equal(capable.delay,0.12);
    assert.equal(capable.preload,false,'flight preload must not compete while dragging');
    const binocular=streamingPolicy({sse},true,0,0,{effectiveType:'4g'},2.6);
    assert.ok(binocular.sse<stationary.sse);
    assert.equal(binocular.cull,true,'stale requests culled during detail boost');
    assert.equal(binocular.preload,true);
  }
});
test('two-finger diagonal drag pans and only centre-start vertical drag tilts',()=>{
  const start=js.indexOf('function startsNearCentre');
  const end=js.indexOf('\nfunction configureCamera',start);
  assert.ok(start>=0&&end>start,'touch gesture helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({startsNearCentre,classifyTwoFingerGesture,touchPanVector,twoFingerComponents})');
  assert.equal(helpers.startsNearCentre(500,400,1000,800),true);
  assert.equal(helpers.startsNearCentre(100,400,1000,800),false);
  assert.equal(helpers.classifyTwoFingerGesture(40,40,true),'pan');
  assert.equal(helpers.classifyTwoFingerGesture(10,40,true),'tilt');
  assert.equal(helpers.classifyTwoFingerGesture(10,40,false),'pan');
  assert.equal(helpers.classifyTwoFingerGesture(4,8,true),null);
  assert.deepEqual({...helpers.touchPanVector(10,0,0,2)},{east:-20,north:0});
  assert.deepEqual({...helpers.touchPanVector(0,10,0,2)},{east:0,north:20});
  const combined=helpers.twoFingerComponents({dx:8,dy:30,zoom:.2,angle:.1,centreStart:true,totalX:8,totalY:30});
  assert.equal(combined.panX,8);
  assert.equal(combined.panY,0);
  assert.ok(combined.tilt<0);
  assert.equal(combined.zoom,.2);
  assert.ok(combined.turn<0);
  assert.ok(!js.includes("twoFinger.mode='rotate'"),'two-finger movement should not lock out pan, zoom or rotation');
  assert.ok(js.includes('pickTouchAnchor'));
  // One finger / left drag pans only; rotation needs two fingers or right drag.
  assert.ok(js.includes('c.translateEventTypes=E.LEFT_DRAG'));
  assert.ok(js.includes('c.rotateEventTypes=E.RIGHT_DRAG'));
  assert.ok(!js.includes('c.rotateEventTypes=E.LEFT_DRAG'));
  assert.ok(js.includes('One finger: drag/pan only'));
  assert.ok(js.includes("e.preventDefault();e.stopPropagation();"),'touch pointers must not reach Cesium native rotate/inertia');
  assert.ok(html.includes('One finger: drag to pan'));
});
test('helicopter binocular zoom and official music embed are wired',()=>{
  const start=js.indexOf('function binocularRange');
  const end=js.indexOf('\nlet skylineTourFrame',start);
  assert.ok(start>=0&&end>start,'binocular helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({binocularRange,nextBinocularMagnification})');
  assert.equal(helpers.binocularRange(1),7200);
  assert.equal(helpers.binocularRange(2),3600);
  assert.equal(helpers.binocularRange(99),1800);
  assert.ok(helpers.nextBinocularMagnification(1,Math.log(2))>1.99);
  assert.equal(helpers.nextBinocularMagnification(4,1),4);
  assert.equal(helpers.nextBinocularMagnification(1,-1),1);
  for(const id of ['skylineHud','skylineMusicPlayer','binocularButton','stopSkylineTour','binocularOverlay','binocularLabel'])assert.ok(html.includes('id="'+id+'"'),id);
  assert.ok(js.includes("SKYLINE_SONG_ID='a-bCVe5PR8E'"));
  assert.ok(js.includes('YT.Player'));
  assert.ok(html.includes('id="binocularCutout"'));
  assert.ok(html.includes('id="skylinePlaySong"'));
  assert.ok(js.includes('tourDetailBoost'));
  const css=fs.readFileSync('style.css','utf8');
  assert.ok(css.includes('justify-content:center'));
  assert.ok(css.includes('width:min(420px,100%)'));
  assert.ok(!js.includes('.mp3'));
});
test('fresh landmark override rebuilds the Las Vegas Sphere',()=>{
  const start=js.indexOf('function sphereCapParams');
  const end=js.indexOf('\nconst FRESH_LANDMARKS',start);
  assert.ok(start>=0&&end>start,'sphere geometry helper should be present');
  const sphereCapParams=vm.runInNewContext(js.slice(start,end)+';sphereCapParams');
  const p=sphereCapParams(157,112);
  assert.ok(Math.abs(p.radius-83.5)<0.2);
  assert.ok(Math.abs(p.centerHeight-28.5)<0.2);
  assert.ok(p.maximumCone>Math.PI/2&&p.maximumCone<Math.PI);
  assert.ok(js.includes("id:'las-vegas-sphere'"));
  assert.ok(js.includes('ClippingPolygonCollection'));
  assert.ok(js.includes('drawSphereShow'));
});
test('live sky weather codes, no precipitation, no white fog/haze overlay',()=>{
  const start=js.indexOf('function weatherDescription');
  const end=js.indexOf('\nlet liveSkyEnabled',start);
  assert.ok(start>=0&&end>start,'weather helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({weatherDescription})');
  assert.equal(helpers.weatherDescription(0),'Clear');
  assert.equal(helpers.weatherDescription(61),'Rain');
  assert.equal(helpers.weatherDescription(71),'Snow');
  assert.ok(!js.includes('precipitationKind'));assert.ok(!js.includes('precipitationCollection'));assert.ok(!js.includes('buildLiveSkyVisuals'));
  assert.ok(js.includes('api.open-meteo.com/v1/forecast'));
  assert.ok(!js.includes('fogDensityForWeather'));assert.ok(!js.includes('fog.enabled=true'));
  assert.ok(js.includes('fog.enabled=false'));assert.ok(!js.includes('skyAtmosphere.show=true'));
  assert.ok(js.includes('showGroundAtmosphere=false'));
  assert.ok(html.includes('id="weatherHud"'));
  assert.ok(html.includes('id="liveSkyToggle"'));
});
test('living city streetlights and fountains only',()=>{
  const start=js.indexOf('const WATER_ANCHORS');
  const end=js.indexOf('\nlet livingCityEnabled',start);
  assert.ok(start>=0&&end>start,'living city helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({livingCityKinds,fountainHeight})');
  assert.deepEqual([...helpers.livingCityKinds('bellagio',-115.176,36.1127)].sort(),['fountains','streetlights']);
  assert.ok(!helpers.livingCityKinds('sfbay',-122.42,37.81).includes('boats'));
  assert.ok(!helpers.livingCityKinds('phoenix',-112.07,33.45).includes('boats'));
  assert.ok(helpers.fountainHeight(.5)>40);
  assert.equal(helpers.fountainHeight(0),0);
  assert.ok(html.includes('id="livingCityToggle"'));
  assert.ok(!js.includes('wireTraffic(viewer)'));
});
test('Roosevelt Island Tramway route and ambient cabins are modelled',()=>{
  const start=js.indexOf('const TRAM_ROUTE');
  const end=js.indexOf('\nlet tramViewer',start);
  assert.ok(start>=0&&end>start,'tramway helpers should be present');
  const helpers=vm.runInNewContext('let tramGroundOffset=0;'+js.slice(start,end)+';({TRAM_ROUTE,tramPointAt,tramDistanceMeters})');
  assert.equal(helpers.TRAM_ROUTE.length,4);
  assert.ok(helpers.tramDistanceMeters()>880&&helpers.tramDistanceMeters()<1020);
  const startPoint=helpers.tramPointAt(0),mid=helpers.tramPointAt(.5),endPoint=helpers.tramPointAt(1);
  assert.ok(mid.height>startPoint.height&&mid.height>endPoint.height);
  assert.ok(html.includes('id="tramView"'));
  assert.ok(!html.includes('id="tramHud"'));
  assert.ok(!js.includes('startTramTour'));
  assert.ok(js.includes('viewTramway'));
  assert.ok(js.includes('tramAmbientT'));assert.ok(js.includes('sampleTramGround'));assert.ok(js.includes('distance<14000'));
  assert.ok(js.includes('tourDetailBoost=1.6'));
  assert.ok(!js.includes('tourDetailBoost=2.2'));
  assert.ok(js.includes('beginPriorityFlight'));assert.ok(js.includes('tramFocusUntil'));
  assert.ok(js.includes('updateTramway();\n beginPriorityFlight')||js.includes('tramFocusUntil=performance.now()+90000;updateTramway();'));
  assert.ok(!js.includes('tramEntities=[];tramCabins=[];tramViewer=null;installTramway(v);'),'no tram rebuild');
  assert.ok(js.includes('priorityFlightActive()'));
});
test('photorealistic Cesium ion is the only visible mode',()=>{
  assert.ok(!html.includes('id="aerialMode"'));
  assert.ok(!html.includes('id="photorealMode"'));
  assert.ok(!html.includes('MAP VIEW'));
  assert.ok(!js.includes('Showing standard map'));
  assert.ok(!js.includes('Standard map remains available'));
  assert.ok(js.includes('Connecting to photorealistic Cesium ion'));
});

test('configured Cesium env token is used without manual entry',()=>{
  const api=require('fs').readFileSync('api/cesium-config.js','utf8');
  assert.ok(api.includes('CESIUM_ION_TOKEN'));
  assert.ok(api.includes('CESIUM_ION_ACCESS_TOKEN'));
  assert.ok(js.includes('Retry with configured token'));
  assert.ok(js.includes('let tourDetailBoost=1;'));
  assert.ok(js.includes('Math.min(1.8,skylineTargetMagnification)'));
  assert.ok(js.includes('No Cesium ion token was returned'));
});

test('helicopter song video is hidden',()=>{const css=require('fs').readFileSync('style.css','utf8');assert.ok(css.includes('#skylineMusicPlayer{position:absolute;width:1px;height:1px'));assert.ok(js.includes('playSkylineSong'));assert.ok(js.includes('unMute'));assert.ok(js.includes('youtube.com/iframe_api'));assert.ok(!css.includes('drop-shadow(0 0 18px'));});
test('coastal waves enabled, distance-scaled, no cloud billboards',()=>{
  assert.ok(!js.includes('wireCoastalWaves(viewer)'));
  assert.ok(js.includes('wireShorelineFoam(viewer)'));
  assert.ok(js.includes('natural=coastline'));
  assert.ok(js.includes('material.uniforms.strength'));
  assert.ok(!js.includes('cloudBillboards'));
});
test('Day only lighting, no Night or Stars Map, Stargazing destination kept',()=>{
  assert.ok(html.includes('data-lighting="day"'),'Day option present');
  assert.ok(!html.includes('data-lighting="night3d"'),'no Night option');
  assert.ok(!html.includes('data-lighting="stargaze"'),'no Stars Map option');
  assert.ok(!html.includes('STAR MAP')&&!html.includes('3D Night'));
  assert.ok(!js.includes('night3d')&&!js.includes('simulatedNightShader'),'night simulation removed end to end');
  assert.ok(html.includes('id="stargaze"')&&html.includes('Stargazing'),'Stargazing destination kept');
  assert.ok(js.includes('buildStarCatalog();'),'stargazing catalog kept');
  assert.ok(js.includes('fog.enabled=false'));assert.ok(!js.includes('fog.minimumBrightness'));
});
test('always starts Downtown Los Angeles and drag has no GPU pick',()=>{
  assert.ok(js.includes("const START_PLACE='downtown'"));
  assert.ok(js.includes('active=START_PLACE'));
  assert.ok(js.includes('setStartupCamera(viewer);wirePhotoLabels'),'camera set to Downtown LA before tiles load, not Cesium default elsewhere');
  assert.ok(js.includes("if(automatic&&!recovery){active=START_PLACE;viewLighting='day';"),'fresh startup forces Downtown LA + Day');
  assert.ok(!js.includes('scene.pickPosition'),'no GPU depth readback in drag/wheel input path');
  assert.ok(js.includes('cachedAnchor'),'touch anchor cached per gesture');
  assert.ok(!js.includes('photoWarming?30:frameTarget'),'warming must not cap drag at 30 FPS');
});

test('capable devices start HD with guarded adaptive ramp',()=>{
  const start=js.indexOf('function deviceCapability');
  const end=js.indexOf('function isCapableDevice',start);
  assert.ok(start>=0&&end>start);
  const deviceCapability=vm.runInNewContext(js.slice(start,end)+';deviceCapability');
  assert.equal(deviceCapability(6,undefined,false,false),true);
  assert.equal(deviceCapability(4,undefined,false,true),true);
  assert.equal(deviceCapability(8,4,false,false),false);
  assert.equal(deviceCapability(8,8,true,false),false);
  assert.ok(js.includes("return isCapableDevice()?'hd'"));
  assert.ok(js.includes("effectiveQuality=qualityChoice==='auto'?initialQuality():qualityChoice"));
  assert.ok(!js.includes("if(qualityChoice==='auto'){effectiveQuality='performance';adaptiveRenderer.reset();}"));
  assert.ok(js.includes('photoWarming?Math.max(16,p.sse)'));
  assert.ok(js.includes('isCapableDevice()?12000000:8000000'));
  assert.ok(js.includes('if(slow>=3)'));
  assert.ok(js.includes('else if(fast>=2'));
});

test('fresh OSM buildings layer is default on worldwide and distance limited',()=>{
  assert.ok(js.includes('Cesium.createOsmBuildingsAsync'));
  assert.ok(js.includes('let freshBuildingsEnabled=true'));
  assert.ok(js.includes('height<14000'));
  assert.ok(!js.includes('rgba(236,226,208'),'no near-white snow shell');
  assert.ok(js.includes('rgba(140,118,94,0.90)'));
  assert.ok(js.includes('showOutline:false'));
  assert.ok(html.includes('id="freshBuildingsToggle"'));
  assert.ok(html.includes('Fresh buildings (OSM 2026)'));
  assert.ok(html.includes('On by default worldwide'));
  assert.ok(html.includes('class="toggle on" id="freshBuildingsToggle"'));
  assert.ok(html.includes('aria-checked="true" aria-label="Toggle fresh OSM buildings"'));
});

test('refresh rate matches display (ProMotion tolerant)',()=>{
  assert.ok(js.includes('windows.length>=3'));
  assert.ok(js.includes('samples[Math.floor(samples.length*.1)]'));
  assert.ok(js.includes("frameTarget=refreshCap;if(viewer)viewer.targetFrameRate"));
  assert.ok(js.includes("'Display '+(measuredHz?"));
  assert.ok(js.includes("addEventListener('visibilitychange',()=>{if(!document.hidden)probeRefresh();})"));
  const start=js.indexOf('function refreshTier');const end=js.indexOf('\nfunction probeRefresh',start);
  const refreshTier=vm.runInNewContext('const frameRates=[30,60,90,120,144,165,180,240,360,480];'+js.slice(start,end)+';refreshTier');
  assert.equal(refreshTier(120),120);assert.equal(refreshTier(60),60);assert.equal(refreshTier(90),90);
});


test('India destinations removed, fresh buildings worldwide kept',()=>{
  for(const key of ['chennai','marinabeach','hyderabad','charminar','hitechcity','bengaluru','cubbonpark','ubcity','mumbai','bandraworlisealink','delhi','indiagate']){
    assert.ok(!js.includes('"'+key+'":['),key+' not in places');
    assert.ok(!html.includes('data-place="'+key+'"'),key+' not in dock');
  }
  assert.ok(!js.includes('"India":['),'no India destination group');
  assert.ok(!html.includes('<option>India</option>'),'no India region option');
  assert.ok(!js.includes("bangalore:'bengaluru'")&&!js.includes("newdelhi:'delhi'"),'no India search aliases');
  assert.ok(js.includes('createOsmBuildingsAsync'),'fresh buildings layer kept worldwide');
});

test('performance budget preload and country hierarchy',()=>{
  assert.ok(js.includes('function tileBudget()'));
  assert.ok(js.includes('tileBudgetPressure++'),'fresh buildings lighten first under FPS pressure');
  assert.ok(js.includes('tileBudgetPressure--'),'fresh buildings restore first');
  assert.ok(js.includes('preloadAncestors=true')&&js.includes('preloadSiblings=true'),'neighbour preload');
  assert.ok(js.includes('beginPriorityFlight(8000)'),'destination-first priority flight');
  assert.ok(js.includes('const catalogHierarchy={'));
  assert.ok(js.includes("USA:{'East Coast / New York'"));
  assert.ok(js.includes('Midwest:catalogGroups.Midwest'),'Midwest inside USA');
  assert.ok(js.includes('section.append(catalogNodes.skyline,catalogNodes.tram)'),'tram+helicopter under USA East Coast / New York');
  assert.ok(js.includes('countrySection.append(catalogNodes.stargaze)'),'Stargazing inside USA');
  assert.ok(html.includes('<option>USA</option>'));
  assert.ok(html.includes('>Country</label>'));
});

test('buildStarCatalog is defined and called',()=>{
  assert.ok(js.includes('function buildStarCatalog(){'),'buildStarCatalog function should be defined');
  assert.ok(js.includes('buildStarCatalog();'),'buildStarCatalog should be called');
});


const edge=require('../edge-experience.js');
test('Edge walking is bounded, heading-relative and frame-rate independent',()=>{
  assert.ok(edge.contains(edge.DECK.start));
  assert.equal(edge.DECK.aboveStreet,335);
  const first=edge.walk(edge.DECK.start,0,0,1,.1);
  assert.ok(first.y>edge.DECK.start.y);
  const east=edge.walk(edge.DECK.start,Math.PI/2,0,1,.1);
  assert.ok(east.x>edge.DECK.start.x);
  assert.ok(Math.abs(east.y-edge.DECK.start.y)<1e-9);
  const diagonal=edge.walk(edge.DECK.start,0,1,1,.1);
  assert.ok(Math.hypot(diagonal.x-edge.DECK.start.x,diagonal.y-edge.DECK.start.y)<=.2200001);
  for(const heading of [0,Math.PI/2,Math.PI,Math.PI*1.5,2.28]){
    let p={...edge.DECK.start};
    for(let i=0;i<500;i++){p=edge.walk(p,heading,0,1,.05);assert.ok(edge.contains(p),'inside virtual railing');}
    assert.ok(Math.hypot(p.x-edge.DECK.start.x,p.y-edge.DECK.start.y)>2,'can reach deck boundary');
  }
  assert.ok(edge.contains(edge.bound({x:1e6,y:-1e6})));
  assert.deepEqual(edge.bound({x:NaN,y:0}),edge.DECK.start);
  assert.deepEqual(edge.joystick(0,-400,50),{right:0,forward:1});
  assert.deepEqual(edge.joystick(1,1,50),{right:0,forward:0});
  assert.equal(edge.look(edge.DECK.heading,0,0,1000).pitch,edge.VIEW.minPitch);
  const path=steps=>{let p={...edge.DECK.start};for(let i=0;i<steps;i++)p=edge.walk(p,2.28,0,1,1/steps);return p;};
  assert.ok(Math.hypot(path(30).x-path(60).x,path(30).y-path(60).y)<1e-9);
});
test('Edge height calibration rejects implausible and inconsistent samples',()=>{
  assert.equal(edge.calibratedHeight([NaN,900,-20]),edge.DECK.fallbackHeight);
  assert.equal(edge.calibratedHeight([291,344,310]),edge.DECK.fallbackHeight);
  assert.equal(edge.calibratedHeight([314,315,316]),315.3);
});
test('Edge uses fixed broad daylight independently of local device time',()=>{
  for(const date of [new Date('2026-06-21T05:00:00Z'),new Date('2026-12-21T18:00:00Z'),new Date('2026-01-01T01:00:00Z')]){
    const localDay=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric'});
    assert.equal(localDay.format(edge.daylightTime(date)),localDay.format(date));
    assert.equal(edge.daylightTime(date).getUTCHours(),17);
  }
});
test('Edge experience navigation and lighting are isolated from global day-only settings',()=>{
  const module=fs.readFileSync('edge-experience.js','utf8');
  new vm.Script(module);
  for(const id of ['edgeExperience','edgeHud','edgeJoystick','edgeKnob','edgeExit','edgeReset','edgeMotion','edgeHint'])assert.ok(html.includes('id="'+id+'"'));
  assert.ok(!html.includes('data-edge-lighting'));
  assert.ok(html.indexOf('src="./edge-experience.js')<html.indexOf('src="./app.js'));
  assert.ok(js.includes('section.append(catalogNodes.edge)'));
  assert.ok(js.includes('if(edgeActive()){stopEdgeExperience();return;}'));
  assert.ok(js.includes("if(edgeActive())return;const picked=v.scene.pick"));
  assert.ok(module.includes('tiles.customShader=saved.shader'));
  assert.ok(module.includes('screenSpaceCameraController.enableInputs=saved.inputs'));
  assert.ok(module.includes('this.tiles.customShader=undefined'));
  assert.ok(!module.includes('CustomShader')&&!module.includes('setLighting('));
  assert.ok(!js.includes('loadEdgeStreetlights'));
});

test('Edge refinements prioritize coarse loading, smooth controls and unobstructed standing POV',()=>{
 const module=fs.readFileSync('edge-experience.js','utf8');
 assert.ok(edge.DECK.eyeHeight>=2&&edge.DECK.eyeHeight<=2.15);
 assert.ok(!module.includes('sampleHeightMostDetailed('));
 assert.ok(!module.includes('PolygonHierarchy')&&!module.includes('this.add({wall'));
 assert.ok(edge.streamingProfile({sse:4},false,true).sse>=20);
 assert.ok(edge.streamingProfile({sse:4},true,false).sse>edge.streamingProfile({sse:4},false,false).sse);
 assert.equal(edge.streamingProfile({sse:4},true,false).cull,false);
 assert.equal(edge.streamingProfile({sse:4},true,true).delay,0);
 const step=edge.approach(0,1,.016,.085);assert.ok(step>0&&step<.3);
 const settle=n=>{let v=0;for(let i=0;i<n;i++)v=edge.approach(v,1,1/n,.085);return v;};
 assert.ok(Math.abs(settle(30)-settle(60))<1e-10);
 assert.ok(edge.approach(1,0,.1,.038)<.08);
 assert.ok(edge.smoothAngle(6.27,.02,.016)>6.27,'take shortest turn across heading zero');
 assert.ok(js.includes('AtlasEdge.streamingProfile'));
 assert.ok(html.includes('id="edgeLoading"'));
});

test('Edge keeps outward-facing standing panorama bounded on all input paths',()=>{
  const {heading,pitch}=edge.DECK,{yaw,minPitch,maxPitch}=edge.VIEW;
  assert.equal(edge.look(heading,pitch,100000,100000).heading,heading+yaw);
  assert.equal(edge.look(heading,pitch,-100000,-100000).heading,heading-yaw);
  assert.equal(edge.look(heading,pitch,0,100000).pitch,minPitch);
  assert.equal(edge.look(heading,pitch,0,-100000).pitch,maxPitch);
  assert.deepEqual(edge.limitLook(heading+9,-2),{heading:heading+yaw,pitch:minPitch});
  assert.ok(edge.panoramaFov(2)>Math.PI/2-.1);
  assert.ok(edge.panoramaFov(.45)>edge.panoramaFov(2));
  assert.ok(Math.abs(pitch)<.1&&edge.DECK.start.x>0);
  const module=fs.readFileSync('edge-experience.js','utf8');
  assert.ok(module.includes('v.camera.frustum.near=3')&&module.includes('v.camera.frustum.near=saved.near'));
  assert.ok(module.includes('this.world(this.position,DECK.eyeHeight)'));
});

test('primary desktop pointers use the coalesced pan path without overriding modified mouse controls',()=>{
 assert.ok(js.includes("const primaryMouse=e.pointerType==='mouse'&&e.button===0&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!e.metaKey"));
 assert.ok(js.includes("if(e.pointerType!=='touch'&&!primaryMouse)"));
});
const Bus=require('../bus-tour');
test('four bus tours have named road stops and daylight upper-deck controls',()=>{
 assert.deepEqual(Object.keys(Bus.TOURS),['nyc','london','sf','dubai']);
 for(const [key,t] of Object.entries(Bus.TOURS)){assert.ok(t.stops.length>=5);assert.ok(html.includes('data-bus="'+key+'"'));}
 assert.ok(html.includes('Upper deck · Daylight'));assert.ok(html.includes('© OpenStreetMap contributors'));
});
test('bus route rejects gaps, missing road stops and malformed responses',()=>{
 const tour={stops:[['Start',0,0],['End',.002,0]]};
 const data={code:'Ok',routes:[{geometry:{coordinates:[[0,0],[.001,0],[.002,0]]}}],waypoints:[{location:[0,0]},{location:[.002,0]}]};
 const r=Bus.buildRoute(data,tour);assert.ok(r.total>220&&r.total<223);
 assert.deepEqual(Bus.sample(r,r.total/2),[.001,0]);assert.ok(Math.abs(Bus.heading(r,50)-Math.PI/2)<.001);
 assert.throws(()=>Bus.buildRoute({...data,code:'NoRoute'},tour));
 assert.throws(()=>Bus.buildRoute({...data,waypoints:[{location:[1,0]},{location:[.002,0]}]},tour));
 assert.throws(()=>Bus.buildRoute({...data,routes:[{geometry:{coordinates:[[0,0],[.5,0]]}}]},tour));
});
test('bus motion accelerates, brakes and slows as the route ends',()=>{
 const route=Bus.buildRoute({code:'Ok',routes:[{geometry:{coordinates:[[0,0],[.002,0]]}}],waypoints:[{location:[0,0]},{location:[.002,0]}]},{stops:[['Start',0,0],['End',.002,0]]});
 assert.ok(Bus.speedTarget(route,0,1)>Bus.speedTarget(route,route.total-1,1));
 assert.ok(Bus.speedStep(0,8,.1)<.2);assert.ok(Bus.speedStep(8,0,.1)>7.7);
});
test('original glTF has open deck seats, materials and four independent wheels',()=>{
 const gltf=JSON.parse(fs.readFileSync('assets/open-top-bus.gltf','utf8'));assert.equal(gltf.asset.version,'2.0');
 assert.equal(gltf.nodes.filter(n=>n.name.startsWith('wheel-')).length,4);assert.ok(gltf.materials.some(m=>m.name==='Seat'));
 const bytes=Buffer.from(gltf.buffers[0].uri.split(',')[1],'base64');assert.equal(bytes.length,gltf.buffers[0].byteLength);
 for(const v of gltf.bufferViews)assert.ok(v.byteOffset+v.byteLength<=bytes.length);
});
