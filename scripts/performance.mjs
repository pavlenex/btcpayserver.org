import lighthouse from 'lighthouse'
import desktop from 'lighthouse/core/config/desktop-config.js'
import {launch} from 'chrome-launcher'
import {preview} from 'astro'
const server=await preview({server:{port:4371,host:'127.0.0.1'}})
try{
const chrome=await launch({chromeFlags:['--headless','--disable-extensions','--no-first-run']})
try{
for(const form of ['mobile','desktop']){
 const {lhr}=await lighthouse('http://127.0.0.1:'+server.port+'/',{port:chrome.port,onlyCategories:['performance','accessibility'],logLevel:'error'},form==='desktop'?desktop:undefined)
 const perf=Math.round(lhr.categories.performance.score*100)
 const a11y=Math.round(lhr.categories.accessibility.score*100)
 const lcp=lhr.audits['largest-contentful-paint'].numericValue
 const cls=lhr.audits['cumulative-layout-shift'].numericValue
 console.log({form,perf,a11y,lcp,cls})
 for(const {id} of lhr.categories.accessibility.auditRefs)if(lhr.audits[id].score===0)console.log(id,lhr.audits[id].details?.items?.[0]?.node?.selector)
 if(perf<(form==='desktop'?98:95)||a11y<95||lcp>2500||cls>.1)process.exitCode=1
}
}finally{await chrome.kill()}
}finally{await server.stop()}

