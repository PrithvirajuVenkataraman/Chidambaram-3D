const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const app=fs.readFileSync('app.js','utf8');
const navigation=app.slice(app.indexOf('function startsNearCentre'),app.indexOf('\nlet aerialEnabled'));
const live=Boolean(process.env.ATLAS_URL);

async function createOfflineCamera(page,baseURL){
 // Load the same pinned Cesium version as production, locally. The ellipsoid
 // needs no API token, imagery or internet, so the actual camera can be tested.
 await page.route('**/app.js?*',r=>r.fulfill({body:'',contentType:'application/javascript'}));
 await page.route(url=>['https:','http:'].includes(url.protocol)&&url.origin!==new URL(baseURL).origin,r=>r.abort());
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.setContent('<style>html,body,#viewport{width:100%;height:100%;margin:0;overflow:hidden}</style><div id="viewport"></div><div id="locationPill"></div>');
 await page.addScriptTag({content:'window.CESIUM_BASE_URL="/node_modules/cesium/Build/Cesium/";'});
 await page.addScriptTag({url:new URL('/node_modules/cesium/Build/Cesium/Cesium.js',baseURL).href});
 await page.addScriptTag({content:`const mode='photo',edgeActive=()=>false,busActive=()=>false,$=id=>document.getElementById(id); \n${navigation}\nwindow.testViewer=new Cesium.Viewer('viewport',{baseLayer:false,baseLayerPicker:false,animation:false,timeline:false,geocoder:false,homeButton:false,sceneModePicker:false,navigationHelpButton:false,infoBox:false,selectionIndicator:false,fullscreenButton:false});configureCamera(window.testViewer);window.testViewer.camera.setView({destination:Cesium.Cartesian3.fromDegrees(-118.25,34.05,18000),orientation:{heading:0,pitch:-1.25,roll:0}});`});
 await expect(page.locator('#viewport canvas')).toBeVisible();
 return page.locator('#viewport canvas').first();
}
async function drag(page,canvas,isMobile){
 const b=await canvas.boundingBox();
 const x=b.x+b.width*.55,y=b.y+b.height*.45,dx=b.width*.15,dy=b.height*.05;
 if(!isMobile){
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:15});await page.mouse.up();
 }else{
  const p=(i,buttons)=>({pointerId:7,pointerType:'touch',isPrimary:true,button:0,buttons,clientX:x+dx*i/15,clientY:y+dy*i/15,bubbles:true,cancelable:true});
  await canvas.dispatchEvent('pointerdown',p(0,1));
  for(let i=1;i<=15;i++)await canvas.dispatchEvent('pointermove',p(i,1));
  await canvas.dispatchEvent('pointerup',p(15,0));
 }
}

test('mouse or touch drag pans the actual Cesium camera without rotation',async({page,isMobile,baseURL})=>{
 let canvas;
 if(live){
  await page.goto('/',{waitUntil:'domcontentloaded'});
  canvas=page.locator('#cesium canvas').first();
  await expect(canvas).toBeVisible({timeout:45000});await expect(page.locator('#map')).toBeHidden({timeout:45000});
  await expect(page.locator('#modalBackdrop')).toBeHidden();
  const pill=page.locator('#locationPill'),before=await pill.textContent();
  await drag(page,canvas,isMobile);
  await expect(pill).not.toHaveText(before,{timeout:15000});
 }else{
  canvas=await createOfflineCamera(page,baseURL);
  const get=()=>page.evaluate(()=>{const c=window.testViewer.camera;return {x:c.positionWC.x,y:c.positionWC.y,z:c.positionWC.z,heading:c.heading,pitch:c.pitch}});
  const before=await get();await drag(page,canvas,isMobile);
  await expect.poll(async()=>{const p=await get();return Math.hypot(p.x-before.x,p.y-before.y,p.z-before.z)}).toBeGreaterThan(10);
  const after=await get();expect(Math.abs(Math.atan2(Math.sin(after.heading-before.heading),Math.cos(after.heading-before.heading)))).toBeLessThan(.01);expect(Math.abs(after.pitch-before.pitch)).toBeLessThan(.01);
  expect(await page.evaluate(()=>window.testViewer.scene.screenSpaceCameraController.enableInputs)).toBe(true);
 }
});
