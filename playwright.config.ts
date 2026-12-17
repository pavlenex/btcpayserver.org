import { defineConfig } from '@playwright/test'
export default defineConfig({
 testDir:'tests',workers:2,timeout:30000,
 use:{baseURL:'http://127.0.0.1:4367',reducedMotion:'reduce',actionTimeout:4500},
 webServer:{command:'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4367',url:'http://127.0.0.1:4367',reuseExistingServer:!process.env.CI},
 projects:[{name:'desktop',use:{browserName:'chromium',viewport:{width:1440,height:900}}},{name:'mobile',use:{browserName:'webkit',viewport:{width:375,height:812}}}]
})
