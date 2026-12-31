const {test,expect}=require('@playwright/test');
test('upper deck bus loads real glTF, follows the road and restores camera',async({page,baseURL})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/app.js?*',r=>r.fulfill({body:'',contentType:'application/javascript'}));
 await page.route(url=>['https:','http:'].includes(url.protocol)&&url.origin!==new URL(baseURL).origin,r=>r.abort());
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.addScriptTag({content:'window.CESIUM_BASE_URL="/node_modules/cesium/Build/Cesium/";'});
 await page.addScriptTag({url:new URL('/node_modules/cesium/Build/Cesium/Cesium.js',baseURL).href});
 await page.evaluate(()=>{
  const $=id=>document.getElementById(id);$('map').hidden=true;$('cesium').hidden=false;
  const viewer=new Cesium.Viewer('cesium',{baseLayer:false,baseLayerPicker:false,animation:false,timeline:false,geocoder:false,homeButton:false,sceneModePicker:false,navigationHelpButton:false,infoBox:false,selectionIndicator:false,fullscreenButton:false});
  viewer.camera.setView({destination:Cesium.Cartesian3.fromDegrees(-118.25,34.05,1000),orientation:{heading:0,pitch:-1.25,roll:0}});
  const before=Cesium.Cartesian3.clone(viewer.camera.positionWC);
  const ui={hud:$('busHud'),title:$('busTitle'),subtitle:$('busSubtitle'),exit:$('busExit'),toggle:$('busToggle'),rate:$('busRate'),view:$('busView'),reset:$('busReset'),hint:$('busHint'),progress:$('busProgress'),stop:$('busStop'),speed:$('busSpeed')};
  const route=AtlasBus.buildRoute({code:'Ok',routes:[{geometry:{coordinates:[[-73.98,40.75],[-73.978,40.75],[-73.976,40.75]]}}],waypoints:[{location:[-73.98,40.75]},{location:[-73.976,40.75]}]},{stops:[['Start',-73.98,40.75],['End',-73.976,40.75]]});
  const bus=new AtlasBus.Experience({viewer,C:Cesium,ui,key:'nyc',onExit:()=>bus.destroy(),routeProvider:async()=>route,heightProvider:async samples=>samples.map(p=>{p.height=12;return p;})});
  window.busRender={viewer,bus,before};document.body.classList.add('bus-touring');bus.start();
 });
 await expect.poll(()=>page.evaluate(()=>!!window.busRender.bus.model?.ready),{timeout:30000}).toBe(true);
 await expect.poll(()=>page.evaluate(()=>window.busRender.bus.s),{timeout:15000}).toBeGreaterThan(.1);
 const before=await page.evaluate(()=>({height:busRender.viewer.camera.positionCartographic.height,heading:busRender.viewer.camera.heading,day:busRender.viewer.clock.shouldAnimate}));
 expect(before.height).toBeCloseTo(16.01,0);expect(before.heading).toBeCloseTo(Math.PI/2,1);expect(before.day).toBe(false);
 await page.locator('#busView').click();await expect.poll(()=>page.evaluate(()=>busRender.viewer.camera.positionCartographic.height)).toBeGreaterThan(18);
 await page.locator('#busToggle').click();await expect.poll(()=>page.evaluate(()=>busRender.bus.speed),{timeout:10000}).toBeLessThan(.05);
 await page.locator('#busExit').click();await expect(page.locator('#busHud')).toBeHidden();
 expect(await page.evaluate(()=>Cesium.Cartesian3.distance(busRender.viewer.camera.positionWC,busRender.before))).toBeLessThan(.01);
 expect(errors).toEqual([]);
});
