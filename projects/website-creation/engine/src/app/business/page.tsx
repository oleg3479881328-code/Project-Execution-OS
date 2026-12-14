import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
export const dynamic = 'force-dynamic'
type Row = {id:number|string; trackId:string; camera:string; label:string; observedAt:string; confidence?:number; updates?:number; origin:string}
export default async function BusinessPilotPage() {
  if(process.env.SMART_BUSINESS_PILOT!=='1') notFound()
  const p=await getPayload({config})
  const {user}=await p.auth({headers:new Headers(await headers())})
  if(!user) notFound()
  const result=await p.find({collection:'vision-events' as any,user,overrideAccess:false,depth:0,limit:50,sort:'-observedAt'})
  const rows=result.docs as unknown as Row[]
  return <main style={{maxWidth:960,margin:'48px auto',padding:24,fontFamily:'system-ui,sans-serif'}}>
    <h1>Business activity</h1>
    <p>Private test data · recorded event replay, not live occupancy.</p>
    {rows.map(row=><article key={row.id} data-testid="vision-event" style={{border:'1px solid #aaa',borderRadius:12,padding:20,marginTop:16}}>
      <h2>{row.camera} · {row.label}</h2>
      <p>{row.origin}</p><p>{row.trackId}</p>
      <p>{row.observedAt}</p><p>Tracking updates: {row.updates}</p>
      <p>Model confidence: {typeof row.confidence==='number'?(row.confidence*100).toFixed(1)+'%':'n/a'}</p>
    </article>)}
  </main>
}
