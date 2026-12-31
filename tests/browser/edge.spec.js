const {test,expect}=require('@playwright/test');

// The deployed Atlas needs a scoped Cesium token. These deterministic browser
// tests exercise the real controls with an isolated camera/scene test double.
test('Edge is discoverable and gives a useful message when photo 3D is unavailable',async({page,baseURL})=>{
 await page.route('**/api/cesium-config',r=>r.fulfill({status:503,body:'unavailable'}));
 await page.route(url=>['https:','http:'].includes(url.protocol)&&url.origin!==new URL(baseURL).origin,r=>r.abort());
 await page.goto('/',{waitUntil:'domcontentloaded'});
 // Finish automatic config retries and dismiss the setup dialog before searching.
 await expect(page.locator('#modalStatus')).toContainText('No Cesium ion token',{timeout:20000});
 await page.locator('#modalClose').click();
 await expect(page.locator('#modalBackdrop')).toBeHidden();
 await page.locator('#openPanel').click();
 await page.locator('#search').fill('Edge NYC');
 await expect(page.locator('#searchResults').getByRole('button',{name:'Edge NYC experience',exact:true})).toBeVisible();
 await page.locator('#searchResults').getByRole('button',{name:'Edge NYC experience',exact:true}).click();
 await expect(page.locator('#modalStatus')).toContainText('Edge requires the existing Cesium photorealistic map');
 await expect(page.locator('#edgeHud')).toBeHidden();
});

test('Edge joystick, keyboard, looking, fixed daylight and exit restore camera state',async({page,baseURL})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Use the actual HTML and CSS, loading only the experience (no provider/token).
 await page.route('**/app.js?*',r=>r.fulfill({body:'',contentType:'application/javascript'}));
 await page.route(url=>['https:','http:'].includes(url.protocol)&&url.origin!==new URL(baseURL).origin,r=>r.abort());
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{
  const $=id=>document.getElementById(id);
  class V{constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z});}static fromDegrees(x,y,z){return new V(x,y,z)}static fromElements(x,y,z){return new V(x,y,z)}static clone(v){return new V(v.x,v.y,v.z)}}
  class Color{constructor(...v){this.v=v;}static clone(c){return new Color(...c.v)}static fromCssColorString(c){return new Color(c)}}
  class Frustum{constructor(){this.fov=1;this.near=1;}}
  class Shader{constructor(options){this.options=options;this.uniforms={};}setUniform(n,v){this.uniforms[n]=v;}destroy(){this.destroyed=true;}}
  const C={Cartesian3:V,Cartographic:{fromCartesian:v=>({height:v.z})},
   Matrix4:{IDENTITY:{},clone:v=>v,multiplyByPoint:(m,p)=>new V(m.origin.x+p.x,m.origin.y+p.y,m.origin.z+p.z)},
   Transforms:{eastNorthUpToFixedFrame:origin=>Object.assign([1,0,0,0,0,1,0,0,0,0,1,0],{origin})},
   Color,PerspectiveFrustum:Frustum,Math:{toRadians:n=>n*Math.PI/180},
   JulianDate:{clone:d=>new Date(d),fromDate:d=>new Date(d)},
   CustomShader:Shader,UniformType:{FLOAT:0,VEC3:1},LightingModel:{UNLIT:0},
   PolygonHierarchy:class{constructor(positions,holes){Object.assign(this,{positions,holes});}}
  };
  const canvas=document.createElement('canvas');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none';
  $('cesium').hidden=false;$('cesium').append(canvas);
  const previous=new V(100,200,300);
  const camera={positionWC:previous,heading:.4,pitch:-.8,roll:0,transform:C.Matrix4.IDENTITY,frustum:new Frustum(),
   cancelFlight(){},lookAtTransform(){},setView({destination,orientation}){this.positionWC=destination;Object.assign(this,orientation);}};
  const entities=new Set(),scene={canvas,sampleHeightSupported:false,screenSpaceCameraController:{enableInputs:true},
   skyAtmosphere:{show:false,brightnessShift:.1,saturationShift:.2,hueShift:.03},skyBox:{show:true},sun:{show:true},moon:{show:false},fog:{enabled:false},backgroundColor:new Color('day'),requestRender(){}};
  const originalShader={},tiles={customShader:originalShader,tilesLoaded:false,isDestroyed:()=>false};
  const viewer={camera,scene,clock:{currentTime:new Date(),shouldAnimate:true,multiplier:1},isDestroyed:()=>false,entities:{add:o=>(entities.add(o),o),remove:o=>entities.delete(o)}};
  const ui={hud:$('edgeHud'),joystick:$('edgeJoystick'),knob:$('edgeKnob'),hint:$('edgeHint'),loading:$('edgeLoading'),exit:$('edgeExit'),reset:$('edgeReset'),motion:$('edgeMotion')};
  document.body.classList.add('edge-walking');
  const edge=new AtlasEdge.Experience({viewer,tiles,C,ui,onExit:()=>{edge.destroy();document.body.classList.remove('edge-walking');},onWarning:()=>{}});
  window.edgeTest={edge,viewer,tiles,originalShader,entities,previous};
  edge.start();
 });
 await page.bringToFront();
 await expect(page.locator('#edgeHud')).toBeVisible();
 await expect(page.locator('#edgeHint')).toContainText('Walk with');
 await expect(page.locator('#edgeLoading')).toBeVisible();
 await page.evaluate(()=>{window.edgeTest.edge.startedAt=performance.now()-3800;});
 await expect(page.locator('#edgeLoading')).toHaveText('Skyline detail is still loading…');
 expect(await page.evaluate(()=>window.edgeTest.edge.loading)).toBe(true);
 await page.evaluate(()=>{window.edgeTest.tiles.tilesLoaded=true;});
 await expect(page.locator('#edgeLoading')).toBeHidden();
 expect(await page.evaluate(()=>({height:AtlasEdge.DECK.eyeHeight,count:window.edgeTest.entities.size}))).toEqual({height:2.05,count:0});
 const start=await page.evaluate(()=>({...window.edgeTest.edge.position}));
 const joystick=page.locator('#edgeJoystick'),rect=await joystick.boundingBox();
 await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height*.20);
 await page.mouse.down();
 await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height*.12,{steps:3});
 await expect.poll(()=>page.evaluate(()=>window.edgeTest.edge.stick.forward),{timeout:3000}).toBeGreaterThan(.25);
 await expect.poll(()=>page.evaluate(p=>Math.hypot(window.edgeTest.edge.position.x-p.x,window.edgeTest.edge.position.y-p.y),start),{timeout:5000}).toBeGreaterThan(.15);
 await page.mouse.up();
 const moved=await page.evaluate(()=>({...window.edgeTest.edge.position}));
 expect(Math.hypot(moved.x-start.x,moved.y-start.y)).toBeGreaterThan(.15);
 await page.waitForTimeout(150);
 const released=await page.evaluate(()=>({...window.edgeTest.edge.position}));
 expect(Math.hypot(released.x-moved.x,released.y-moved.y)).toBeLessThan(.2);
 await joystick.focus();await page.keyboard.down('w');
 await expect.poll(()=>page.evaluate(p=>Math.hypot(window.edgeTest.edge.position.x-p.x,window.edgeTest.edge.position.y-p.y),released),{timeout:5000}).toBeGreaterThan(.1);
 await page.keyboard.up('w');
 const walked=await page.evaluate(()=>({...window.edgeTest.edge.position}));
 expect(Math.hypot(walked.x-released.x,walked.y-released.y)).toBeGreaterThan(.1);
 const heading=await page.evaluate(()=>window.edgeTest.edge.heading);
 const viewport=page.viewportSize();await page.mouse.move(viewport.width*.5,viewport.height*.45);await page.mouse.down();await page.mouse.move(viewport.width*.68,viewport.height*.5,{steps:4});await page.mouse.up();
 await expect.poll(()=>page.evaluate(()=>window.edgeTest.edge.heading)).not.toBe(heading);
 await expect(page.locator('.edge-daylight')).toHaveText('Daylight');
 await expect(page.locator('#edgeHud [data-edge-lighting]')).toHaveCount(0);
 expect(await page.evaluate(()=>{const t=window.edgeTest;return {clear:t.tiles.customShader===undefined,sky:t.viewer.scene.skyAtmosphere.brightnessShift,day:t.viewer.clock.currentTime.getUTCHours(),animate:t.viewer.clock.shouldAnimate,near:t.viewer.camera.frustum.near};})).toEqual({clear:true,sky:0,day:17,animate:false,near:3});
 await page.evaluate(()=>{const e=window.edgeTest.edge;const t=AtlasEdge.look(e.lookHeading,e.lookPitch,100000,100000);e.lookHeading=t.heading;e.lookPitch=t.pitch;});
 await expect.poll(()=>page.evaluate(()=>Math.abs(window.edgeTest.edge.heading-(AtlasEdge.DECK.heading+AtlasEdge.VIEW.yaw)))).toBeLessThan(.005);
 expect(await page.evaluate(()=>window.edgeTest.edge.pitch>=AtlasEdge.VIEW.minPitch)).toBe(true);
 await page.getByRole('button',{name:'Reset view'}).click();
 expect(await page.evaluate(()=>window.edgeTest.edge.position)).toEqual(start);
 await page.getByRole('button',{name:'Exit',exact:true}).click();
 await expect(page.locator('#edgeHud')).toBeHidden();
 expect(await page.evaluate(()=>window.edgeTest.viewer.scene.skyAtmosphere.brightnessShift)).toBe(.1);
 expect(await page.evaluate(()=>window.edgeTest.viewer.camera.frustum.near)).toBe(1);
 expect(await page.evaluate(()=>{const t=window.edgeTest;return t.viewer.scene.screenSpaceCameraController.enableInputs&&t.tiles.customShader===t.originalShader&&t.entities.size===0&&t.viewer.camera.positionWC.x===t.previous.x;})).toBe(true);
 expect(errors).toEqual([]);
});
