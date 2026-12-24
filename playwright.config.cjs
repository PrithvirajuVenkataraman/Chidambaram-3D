const {defineConfig,devices}=require('@playwright/test');
const live=process.env.ATLAS_URL;
module.exports=defineConfig({
 testDir:'./tests/browser',timeout:60000,
 reporter:process.env.CI?[['github'],['list']]:'list',
 use:{baseURL:live||'http://127.0.0.1:8765/',trace:'retain-on-failure'},
 projects:[{name:'chromium',use:{...devices['Desktop Chrome']}},{name:'firefox',use:{...devices['Desktop Firefox']}},{name:'webkit',use:{...devices['Desktop Safari']}},{name:'android-emulated',use:{...devices['Pixel 7']}},{name:'ios-emulated',use:{...devices['iPhone 13']}}],
 webServer:live?undefined:{command:'python3 -m http.server 8765',url:'http://127.0.0.1:8765/',reuseExistingServer:true}
});
