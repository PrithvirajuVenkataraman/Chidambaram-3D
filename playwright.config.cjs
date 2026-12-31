const {defineConfig,devices}=require('@playwright/test');
const live=process.env.ATLAS_URL;
const software=process.env.ATLAS_SOFTWARE_GL==='1';
const chromiumOptions=software?{args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']}:{};
const firefoxOptions=software?{firefoxUserPrefs:{'webgl.force-enabled':true,'gfx.webrender.software':true}}:{};
module.exports=defineConfig({
 testDir:'./tests/browser',timeout:60000,
 reporter:process.env.CI?[['github'],['list']]:'list',
 use:{baseURL:live||'http://127.0.0.1:8765/',trace:'retain-on-failure',headless:!software},
 projects:[{name:'chromium',use:{...devices['Desktop Chrome'],launchOptions:chromiumOptions}},{name:'firefox',use:{...devices['Desktop Firefox'],launchOptions:firefoxOptions}},{name:'webkit',use:{...devices['Desktop Safari']}},{name:'android-emulated',use:{...devices['Pixel 7'],launchOptions:chromiumOptions}},{name:'ios-emulated',use:{...devices['iPhone 13']}}],
 webServer:live?undefined:{command:'python3 -m http.server 8765',url:'http://127.0.0.1:8765/',reuseExistingServer:true}
});
