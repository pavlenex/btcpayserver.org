import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('checkout supports repeated payments',async({page})=>{
 await page.goto('/')
 const invoice=page.locator('.invoice')
 await invoice.locator('summary').click()
 await expect(invoice.locator('details')).toContainText('DEMO-104')
 for(let i=0;i<2;i++){
 await invoice.getByText('Simulate payment').click()
 await expect(invoice.locator('#rail')).toHaveText('Bitcoin')
 await expect(invoice.locator('.success')).toBeVisible()
 await invoice.getByText('Start again').click()
 }
})
test('hosting, keyboard, copy and setup',async({page},testInfo)=>{
 await page.goto('/')
 const start=page.locator('.pitch [data-start]')
 await start.focus()
 await page.keyboard.press('Enter')
 const dialog=page.locator('#start')
 await expect(dialog).toBeVisible()
 await dialog.locator('[data-filter=price]').getByRole('button',{name:'Free'}).click()
 await expect(dialog.locator('#hosted details:visible')).toHaveCount(5)
 await dialog.locator('[data-filter=price]').getByRole('button',{name:'All'}).click()
 await expect(dialog.locator('#hosted details:visible')).toHaveCount(10)
 await dialog.locator('summary').getByText('EXITPay').click()
 await expect(dialog.getByText('Visit exitpay.org')).toBeVisible()
 await expect(dialog.getByText('List your host')).toHaveAttribute('href',/issues\/new\?title=.*body=/)
 await dialog.getByText('Self-host',{exact:true}).click()
 for(const choice of ['Install on my server','Install on my Bitcoin node','Deploy with AI']){
 await dialog.locator('.choices').getByText(choice).click()
 await expect(dialog.getByRole('heading',{name:choice,exact:true})).toBeVisible()
 if(choice!=='Deploy with AI' && testInfo.project.name==='mobile')await dialog.locator('#back').click()
 }
 const copy=dialog.getByText('Copy agent prompt')
 await dialog.locator('#domain').fill('bad.invalid; unsafe')
 await expect(copy).toBeDisabled()
 await dialog.locator('#domain').fill('pay.shop.example')
 await dialog.locator('#methods').selectOption({index:1})
 await dialog.getByText('Review prompt').click()
 await expect(dialog.locator('#agent-prompt')).toContainText('Bitcoin only on a dedicated Linux server at pay.shop.example')
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(Error())}}))
 await copy.click()
 await expect(dialog.getByText('Selected. Copy manually.')).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(dialog).not.toBeVisible()
 await expect(start).toBeFocused()
})
test('online integrations show all platforms and custom API link',async({page})=>{
 await page.goto('/#online')
 const cards=page.locator('#online .int-card')
 await expect(cards).toHaveCount(24)
 await expect(page.locator('#online')).toContainText('WooCommerce')
 await expect(page.locator('#online')).toContainText('Zapier')
 await expect(page.locator('#online .api-card')).toHaveAttribute('href','/developers/#api')
})
test('manual sales with receipt and new sale',async({page})=>{
 await page.goto('/#in-person')
 const terminal=page.locator('.terminal')
 for(const amount of ['1250','65']){
 for(const key of amount)await terminal.locator('[data-key="'+key+'"]').click()
 const price='$'+(Number(amount)/100).toFixed(2)
 await expect(terminal.locator('output')).toHaveText(price)
 await terminal.locator('.charge').click()
 await terminal.locator('.receive').click()
 await expect(terminal.locator('.paper')).toContainText(price)
 await expect(terminal).toHaveClass(/printed/)
 await terminal.getByText('New sale').click()
 await expect(terminal.locator('.charge')).toBeDisabled()
 }
})
test('auto demo waits for viewport and prints',async({page},info)=>{
 test.skip(info.project.name!=='desktop')
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.goto('/')
 await page.waitForTimeout(1860)
 await expect(page.locator('output')).toHaveText('$0.00')
 await page.locator('#in-person').scrollIntoViewIfNeeded()
 await expect(page.locator('.terminal')).toHaveClass(/printed/,{timeout:8500})
 await expect(page.locator('.paper')).toContainText('$4.50')
})
test('developer input stays plain text and generates a brief',async({page})=>{
 await page.goto('/developers/#build')
 await page.fill('#idea','<b>Weekly export</b>')
 await page.getByLabel('Invoice events').check()
 await page.click('#generate')
 const output=page.locator('#prompt')
 await expect(output).toContainText('<b>Weekly export</b>')
 await expect(output.locator('b')).toHaveCount(0)
 await expect(output).toContainText('Invoice events')
 await expect(output).toContainText('btcpayserver-plugin-template')
 await page.locator('[data-copy=prompt]').click()
 await expect(page.locator('[data-copy=prompt]')).toHaveText(/Copied|Selected/)
})
test('no third-party requests before video consent, no CSP violations',async({page})=>{
 const requests:string[]=[]
 const errors:string[]=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.route('https://**/*',async route=>{
 requests.push(route.request().url())
 await route.fulfill({contentType:'text/html',body:'<p>Video frame</p>'})
 })
 for(const path of ['/','/about/','/developers/']){
 await page.goto(path)
 await page.locator('img').evaluateAll(async images=>{for(const img of images){img.loading='eager';await img.decode()}})
 expect(requests).toEqual([])
 for(const link of await page.locator('[data-video]').all()){
 await link.click()
 await expect(page.locator('iframe')).toHaveAttribute('src',/^https:\/\/www.youtube-nocookie.com\/embed\//)
 await expect.poll(()=>requests.length).toBe(1)
 requests.length=0
 await page.locator('#video .dismiss').click()
 await expect(page.locator('iframe')).toHaveCount(0)
 }
 }
 expect(errors).toEqual([])
})
test('navigation and responsive page width',async({page})=>{
 for(const width of [320,375,430,768,1024,1440]){
 await page.setViewportSize({width,height:820})
 for(const path of ['/','/developers/','/about/']){
 await page.goto(path)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+' '+width).toBeLessThanOrEqual(width)
 await page.locator('.bar [data-start]').click()
 expect(await page.locator('#start').evaluate(e=>e.scrollWidth-e.clientWidth)).toBeLessThanOrEqual(1)
 await page.keyboard.press('Escape')
 }
 }
 await page.setViewportSize({width:375,height:812})
 await page.locator('#menu').click()
 await page.locator('nav').getByText('Online').click()
 await expect(page).toHaveURL(/\/#online$/)
})
test('theme toggle switches and persists dark and light modes',async({page})=>{
 await page.emulateMedia({colorScheme:'light'})
 await page.goto('/')
 await expect(page.locator('html')).toHaveAttribute('data-theme','light')
 await page.locator('#theme').click()
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
 await page.reload()
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
 await page.locator('#theme').click()
 await expect(page.locator('html')).toHaveAttribute('data-theme','light')
})
test('accessible landmarks, labels and contrast',async({page},info)=>{
 test.skip(info.project.name!=='desktop')
 for(const scheme of ['light','dark'] as const){
 await page.emulateMedia({colorScheme:scheme})
 for(const path of ['/','/about/','/developers/']){
 await page.goto(path)
 await expect(page.locator('html')).toHaveAttribute('data-theme',scheme)
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
 expect.soft(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),path+' ('+scheme+')').toEqual([])
 }
 }
})
