const {test,expect}=require('@playwright/test');
test('startup, nested destinations, panels and scroll containment',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/api/cesium-config',route=>route.fulfill({status:200,contentType:'application/json',body:'{}'}));
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.locator('#openPanel').click();
 await expect(page.locator('#placesPane')).toBeVisible();
 await page.locator('#stargaze > summary').click();
 await page.locator('#starDestinations summary').click();
 await expect(page.locator('#starDestinations button')).toHaveCount(7);
 await expect(page.locator('#destinations summary').filter({hasText:'Joshua Tree landmarks'})).toHaveCount(0);
 const scroll=await page.locator('#placesPane').evaluate(e=>{e.scrollTop=e.scrollHeight;return {top:e.scrollTop,height:e.scrollHeight,client:e.clientHeight}});
 if(scroll.height>scroll.client)expect(scroll.top).toBeGreaterThan(0);
 await page.locator('#settingsTab').click();
 await expect(page.locator('#settingsPane')).toBeVisible();
 await page.locator('#placesTab').click();
 await page.locator('#closePanel').click();
 await expect(page.locator('#openPanel')).toHaveAttribute('aria-expanded','false');
 const dock=await page.locator('#quickLinks').evaluate(e=>{e.scrollLeft=e.scrollWidth;return {left:e.scrollLeft,width:e.scrollWidth,client:e.clientWidth}});
 if(dock.width>dock.client)expect(dock.left).toBeGreaterThan(0);
 expect(errors).toEqual([]);
});

test('live photorealistic stargazing at every Joshua Tree spot',async({page},testInfo)=>{
 test.setTimeout(240000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('https://aerialview.vercel.app/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#cesium canvas').first()).toBeVisible({timeout:60000});
 for(const name of ['Hidden Valley','Skull Rock','Arch Rock','Cholla Cactus Garden','Keys View','Jumbo Rocks','Barker Dam']){
  await page.locator('#openPanel').click();
  const outer=page.locator('#stargaze');if(!(await outer.getAttribute('open')!==null))await outer.locator(':scope > summary').click();
  const inner=page.locator('#starDestinations details');if(await inner.getAttribute('open')===null)await inner.locator('summary').click();
  await inner.getByRole('button',{name:new RegExp(name)}).click();
  await page.waitForTimeout(6500);
  await expect(page.locator('#cesium canvas').first()).toBeVisible();
  await expect(page.locator('[data-lighting="stargaze"]')).toHaveAttribute('aria-pressed','true');
  await testInfo.attach(name,{body:await page.screenshot(),contentType:'image/png'});
  expect(errors).toEqual([]);
 }
});
