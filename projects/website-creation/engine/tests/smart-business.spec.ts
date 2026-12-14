import { test, expect } from '@playwright/test'
import fs from 'node:fs'
test('private business page and native REST tenant boundaries',async({browser})=>{
  const root='http://127.0.0.1:3000'
  const a=await browser.newContext({baseURL:root}), b=await browser.newContext({baseURL:root}), n=await browser.newContext({baseURL:root}), u=await browser.newContext({baseURL:root})
  let checks=0
  const login=async(ctx:any,email:string)=>{
    const r=await ctx.request.post('/api/users/login',{data:{email,password:process.env.PILOT_PASSWORD}})
    expect(r.status()).toBe(200)
    const token=(await r.json()).token
    expect(token).toBeTruthy()
    await ctx.setExtraHTTPHeaders({Authorization:'JWT '+token})
  }
  try{
    await login(a,'a@pilot.invalid');await login(b,'b@pilot.invalid');await login(u,'unassigned@pilot.invalid')
    const read=async(ctx:any)=>{
      const r=await ctx.request.get('/api/vision-events?depth=0&limit=50')
      expect(r.status()).toBe(200);return (await r.json()).docs
    }
    const ra=await read(a),rb=await read(b)
    expect(ra.map((x:any)=>x.trackId)).toEqual(['1797262415.650497-2svfyq'])
    expect(rb.map((x:any)=>x.trackId)).toEqual(['synthetic-control-b'])
    const deny=async(r:any)=>{expect([401,403,404]).toContain(r.status());checks++}
    await deny(await n.request.get('/api/vision-events'))
    for(const [ctx,other,own] of [[a,rb[0],ra[0]],[b,ra[0],rb[0]]] as const){
      await deny(await ctx.request.get('/api/vision-events/'+other.id))
      await deny(await ctx.request.patch('/api/vision-events/'+other.id,{data:{label:'invalid'}}))
      await deny(await ctx.request.delete('/api/vision-events/'+other.id))
      await deny(await ctx.request.patch('/api/vision-events/'+own.id,{data:{label:'invalid'}}))
      await deny(await ctx.request.post('/api/vision-events',{data:{...own,tenant:other.tenant}}))
      await deny(await ctx.request.post('/api/pages',{data:{title:'forbidden',slug:'forbidden'}}))
    }
    const ru=await u.request.get('/api/vision-events')
    if(ru.status()===200)expect((await ru.json()).docs).toHaveLength(0);else expect([401,403,404]).toContain(ru.status())
    checks++
    await deny(await n.request.get('/business'))
    const pa=await a.newPage(),pb=await b.newPage()
    await pa.goto('/business');await pb.goto('/business')
    await expect(pa.getByTestId('vision-event')).toHaveCount(1)
    await expect(pb.getByTestId('vision-event')).toHaveCount(1)
    await expect(pa.getByText('bay_a · car')).toBeVisible()
    await expect(pa.getByText('synthetic-control-b')).toHaveCount(0)
    await expect(pb.getByText('control_b · control')).toBeVisible()
    await expect(pb.getByText('1797262415.650497-2svfyq')).toHaveCount(0)
    fs.mkdirSync('pilot-evidence',{recursive:true})
    await pa.screenshot({path:'pilot-evidence/business-a.png',fullPage:true})
    await pb.screenshot({path:'pilot-evidence/business-b.png',fullPage:true})
    fs.writeFileSync('pilot-evidence/private-event-result.json',JSON.stringify({ownLists:2,browserViews:2,denials:checks,origin:'recorded Frigate fixture plus synthetic control',liveIngestion:false},null,2))
    console.log('NATIVE_PRIVATE_EVENT_PORTAL_PASS',checks)
  } finally {await a.close();await b.close();await n.close();await u.close()}
})
