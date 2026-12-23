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