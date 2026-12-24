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
  }
});
test('two-finger diagonal drag pans and only centre-start vertical drag tilts',()=>{
  const start=js.indexOf('function startsNearCentre');
  const end=js.indexOf('\nfunction configureCamera',start);
  assert.ok(start>=0&&end>start,'touch gesture helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({startsNearCentre,classifyTwoFingerGesture})');
  assert.equal(helpers.startsNearCentre(500,400,1000,800),true);
  assert.equal(helpers.startsNearCentre(100,400,1000,800),false);
  assert.equal(helpers.classifyTwoFingerGesture(40,40,true),'pan');
  assert.equal(helpers.classifyTwoFingerGesture(10,40,true),'tilt');
  assert.equal(helpers.classifyTwoFingerGesture(10,40,false),'pan');
  assert.equal(helpers.classifyTwoFingerGesture(4,8,true),null);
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
  assert.ok(js.includes('youtube-nocookie.com/embed/'));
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
test('live sky maps weather codes to fog and precipitation',()=>{
  const start=js.indexOf('function weatherDescription');
  const end=js.indexOf('\nlet liveSkyEnabled',start);
  assert.ok(start>=0&&end>start,'weather helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({weatherDescription,fogDensityForWeather,precipitationKind})');
  assert.equal(helpers.weatherDescription(0),'Clear');
  assert.equal(helpers.weatherDescription(61),'Rain');
  assert.equal(helpers.weatherDescription(71),'Snow');
  assert.ok(helpers.fogDensityForWeather(45,90)>helpers.fogDensityForWeather(0,0));
  assert.equal(helpers.precipitationKind(63),'rain');
  assert.equal(helpers.precipitationKind(73),'snow');
  assert.equal(helpers.precipitationKind(0),null);
  assert.ok(js.includes('api.open-meteo.com/v1/forecast'));
  assert.ok(html.includes('id="weatherHud"'));
  assert.ok(html.includes('id="liveSkyToggle"'));
});
test('living city chooses planes boats birds and fountains by place',()=>{
  const start=js.indexOf('const WATER_ANCHORS');
  const end=js.indexOf('\nlet livingCityEnabled',start);
  assert.ok(start>=0&&end>start,'living city helpers should be present');
  const helpers=vm.runInNewContext(js.slice(start,end)+';({livingCityKinds,fountainHeight})');
  assert.deepEqual([...helpers.livingCityKinds('bellagio',-115.176,36.1127)].sort(),['birds','fountains','planes','streetlights']);
  assert.ok(helpers.livingCityKinds('sfbay',-122.42,37.81).includes('boats'));
  assert.ok(!helpers.livingCityKinds('phoenix',-112.07,33.45).includes('boats'));
  assert.ok(helpers.fountainHeight(.5)>40);
  assert.equal(helpers.fountainHeight(0),0);
  assert.ok(html.includes('id="livingCityToggle"'));
  assert.ok(js.includes('updateTrafficLights'));
});