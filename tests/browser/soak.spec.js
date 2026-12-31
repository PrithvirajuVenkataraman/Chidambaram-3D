const {test,expect}=require('@playwright/test');
const full=process.env.ATLAS_SOAK==='1';
test(full?'60-minute sustained session':'sustained session regression (15 seconds)',async({page},info)=>{
 const interval=full?60000:1000,count=full?60:15;
 test.setTimeout(full?3700000:60000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 if(!process.env.ATLAS_URL){
  await page.route('**/api/cesium-config',r=>r.fulfill({status:503,body:'unavailable'}));
 }
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#atlasShell')).toBeVisible();
 const samples=[];
 for(let i=0;i<count;i++){
  await page.waitForTimeout(interval);
  await expect(page.locator('#atlasShell')).toBeVisible();
  samples.push(await page.locator('#renderDiagnostics').textContent());
 }
 await info.attach('render-samples',{body:JSON.stringify(samples),contentType:'application/json'});
 expect(samples).toHaveLength(count);expect(errors).toEqual([]);
});
