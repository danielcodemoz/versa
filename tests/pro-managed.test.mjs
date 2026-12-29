import test from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {isPro, activateLicense, loadLicense, removeLicense} from '../packages/engine/license.ts'

test('managed licence uses only activation data and fails closed',async()=>{
  const values=new Map(), savedFetch=globalThis.fetch
  const code=randomBytes(10).toString('hex')+'.'+randomBytes(24).toString('hex')
  const requests=[]
  let response={active:true,app:'versa',until:'2099-12-31'}
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>values.get(k)??null, setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)
  }})
  globalThis.fetch=async(url,opts)=>{
    requests.push({url,opts})
    return Response.json(response)
  }
  try {
    assert.equal((await activateLicense('invalid')).problem,'format')
    assert.equal(requests.length,0)
    assert.ok((await activateLicense(code)).ok)
    assert.ok(isPro())
    assert.ok((await loadLicense()).ok)
    const [a,b]=requests
    assert.equal(a.url,'https://danielpro.dev/licence.php')
    assert.equal(a.opts.credentials,'omit')
    assert.deepEqual(Object.keys(JSON.parse(a.opts.body)).sort(),['action','app','code','device'])
    assert.equal(JSON.parse(a.opts.body).action,'activate')
    assert.equal(JSON.parse(b.opts.body).action,'check')
    assert.equal(JSON.parse(a.opts.body).device,JSON.parse(b.opts.body).device)
    response.until='2000-01-01'
    assert.equal((await loadLicense()).problem,'expired')
    assert.equal(isPro(),false)
    response.app='other'
    assert.equal((await loadLicense()).problem,'inactive')
    globalThis.fetch=async()=>{throw new Error('offline')}
    assert.equal((await loadLicense()).problem,'network')
    assert.equal(isPro(),false)
    removeLicense()
    assert.equal(await loadLicense(),undefined)
  } finally { globalThis.fetch=savedFetch;delete globalThis.localStorage }
})
