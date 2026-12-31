const {test,expect}=require('@playwright/test');

test('Edge uses a real Cesium standing camera with fixed daylight and no orbit',async({page,baseURL})=>{
 await page.route('**/app.js?*',r=>r.fulfill({body:'',contentType:'application/javascript'}));
 await page.route(url=>['https:','http:'].includes(url.protocol)&&url.origin!==new URL(baseURL).origin,r=>r.abort());
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.addScriptTag({content:'window.CESIUM_BASE_URL="/node_modules/cesium/Build/Cesium/";'});
 await page.addScriptTag({url:new URL('/node_modules/cesium/Build/Cesium/Cesium.js',baseURL).href});
 await page.evaluate(()=>{
  const $=id=>document.getElementById(id);
  $('map').hidden=true;$('cesium').hidden=false;
  const viewer=new Cesium.Viewer('cesium',{baseLayer:false,baseLayerPicker:false,animation:false,timeline:false,geocoder:false,homeButton:false,sceneModePicker:false,navigationHelpButton:false,infoBox:false,selectionIndicator:false,fullscreenButton:false});
  viewer.camera.setView({destination:Cesium.Cartesian3.fromDegrees(-118.25,34.05,18000),orientation:{heading:0,pitch:-1.25,roll:0}});
  const originalShader={},tiles={customShader:originalShader,tilesLoaded:false,isDestroyed:()=>false};
  const ui={hud:$('edgeHud'),joystick:$('edgeJoystick'),knob:$('edgeKnob'),hint:$('edgeHint'),loading:$('edgeLoading'),exit:$('edgeExit'),reset:$('edgeReset'),motion:$('edgeMotion')};
  const edge=new AtlasEdge.Experience({viewer,tiles,C:Cesium,ui,onExit:()=>edge.destroy(),onWarning:()=>{}});
  window.edgeRender={viewer,edge,tiles,originalShader,frames:0};
  viewer.scene.postRender.addEventListener(()=>window.edgeRender.frames++);
  document.body.classList.add('edge-walking');edge.start();
 });
 await expect.poll(()=>page.evaluate(()=>window.edgeRender.frames),{timeout:15000}).toBeGreaterThan(1);
 const snapshot=()=>page.evaluate(()=>{
  const {viewer,edge,tiles}=window.edgeRender,c=viewer.camera,p=c.positionCartographic;
  return {height:p.height,position:[c.positionWC.x,c.positionWC.y,c.positionWC.z],pitch:c.pitch,heading:c.heading,fov:c.frustum.fov,near:c.frustum.near,expectedFov:AtlasEdge.panoramaFov(viewer.scene.canvas.clientWidth/Math.max(1,viewer.scene.canvas.clientHeight)),expectedHeight:edge.height+AtlasEdge.DECK.eyeHeight,expectedHeading:AtlasEdge.DECK.heading,day:Cesium.JulianDate.toDate(viewer.clock.currentTime).getUTCHours(),animate:viewer.clock.shouldAnimate,shader:tiles.customShader===undefined,webgl2:!!viewer.scene.canvas.getContext('webgl2')};
 });
 const before=await snapshot();
 expect(before.webgl2).toBe(true);expect(before.day).toBe(17);expect(before.animate).toBe(false);expect(before.shader).toBe(true);
 expect(before.height).toBeCloseTo(before.expectedHeight,1);expect(before.heading).toBeCloseTo(before.expectedHeading,3);expect(Math.abs(before.pitch)).toBeLessThan(.1);
 expect(before.fov).toBeCloseTo(before.expectedFov,4);expect(before.near).toBe(3);
 await page.waitForTimeout(350);
 expect((await snapshot()).position).toEqual(before.position);
 await page.evaluate(()=>window.edgeRender.edge.keys.add('w'));
 await expect.poll(async()=>{const p=(await snapshot()).position;return Math.hypot(...p.map((v,i)=>v-before.position[i]));}).toBeGreaterThan(.15);
 await page.evaluate(()=>window.edgeRender.edge.keys.clear());
 const after=await snapshot();expect(after.height).toBeCloseTo(before.height,1);
 await page.evaluate(()=>{window.edgeRender.edge.destroy();});
 expect(await page.evaluate(()=>window.edgeRender.tiles.customShader===window.edgeRender.originalShader)).toBe(true);
});
