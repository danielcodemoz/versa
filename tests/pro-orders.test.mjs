import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const js = readFileSync('dist/assets/pro-orders.js','utf8').replace(/^import.*\n/, '')
function setup(override=s=>s){
  const panel={querySelector:()=>null},events={}
  const app={querySelector:q=>q==='[data-order]'?panel:null,addEventListener:(name,cb)=>events[name]=cb}
  const ctx={location:{pathname:'/pro'},document:{querySelector:q=>q==='#pro-app'?app:null,documentElement:{dataset:{}}},matchMedia:()=>({matches:false}),icon:()=>'',logoDark:'',logoLight:'',t:(l,p)=>p[l==='pt'?0:1],loadLicense:()=>({then(){}})}
  vm.runInNewContext(override(js),ctx)
  return {app,panel,change:(name,value)=>events.change({target:{name,value}}),click:k=>events.click({target:{closest:()=>({dataset:{[k]:''}})}})}
}
test('annual amounts and manual payment instructions survive language and theme changes',()=>{
 const {app,panel,change,click}=setup()
 assert.ok(panel.innerHTML.includes('1.200 MT') && panel.innerHTML.includes('vp-qr'))
 change('plan','1')
 assert.ok(panel.innerHTML.includes('6.000 MT'))
 change('method','bank')
 assert.ok(decodeURIComponent(panel.innerHTML).includes('Escola · BCI'))
 assert.ok(panel.innerHTML.includes('data-copy') && !panel.innerHTML.includes('vp-qr'))
 assert.ok(/<code>0008\d{17}<\/code>/.test(panel.innerHTML))
 click('language');click('theme')
 assert.ok(decodeURIComponent(panel.innerHTML).includes('School · BCI'))
 assert.ok(app.innerHTML.includes('up to 10 computers'))
 change('method','mobile')
 assert.ok(panel.innerHTML.includes('6,000 MT') && panel.innerHTML.includes('vp-qr') && !panel.innerHTML.includes('data-copy'))
})
test('only a verified, price-matched EscalePay plan replaces QR',()=>{
 const {panel,change}=setup(s=>s.replace("checkout: ''","checkout: 'https://checkout.escalepay.com/1234567'"))
 assert.ok(panel.innerHTML.includes('href="https://checkout.escalepay.com/1234567"'))
 change('plan','1')
 assert.ok(!panel.innerHTML.includes('href="https:'))
 for(const invalid of [s=>s.replace('open: true','open: false'),s=>s.replace('price: 1200','price: 1111')]){
   const p=setup(invalid)
   assert.ok(!p.panel.innerHTML.includes('vp-qr'))
   p.change('method','bank')
   assert.ok(!p.panel.innerHTML.includes('data-copy'))
 }
})
