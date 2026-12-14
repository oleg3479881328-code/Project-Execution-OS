import { getPayload } from 'payload'
import config from '../src/payload.config'
import assert from 'node:assert/strict'
const p=await getPayload({config})
try {
  const pw=process.env.PILOT_PASSWORD
  assert(pw)
  const create=(collection:string,data:any)=>p.create({collection:collection as any,data,overrideAccess:true})
  const a=await create('tenants',{name:'Test Business A'}), b=await create('tenants',{name:'Test Business B'})
  await create('users',{email:'operator@pilot.invalid',password:pw,platformAdmin:true,tenants:[]})
  await create('users',{email:'a@pilot.invalid',password:pw,platformAdmin:false,tenants:[{tenant:a.id}]})
  await create('users',{email:'b@pilot.invalid',password:pw,platformAdmin:false,tenants:[{tenant:b.id}]})
  await create('users',{email:'unassigned@pilot.invalid',password:pw,platformAdmin:false,tenants:[]})
  // Recorded native MQTT message fixture, run 49322667149, archive SHA256
  // e9861cfa8d1eac781a5b9ff1930c075e227f99e3087fc977b61d78b0c8884a0c.
  // Three updates correspond to one track ID, not three vehicles.
  await create('vision-events',{tenant:a.id,trackId:'1797262415.650497-2svfyq',camera:'bay_a',label:'car',observedAt:new Date(1797262439.308088*1000).toISOString(),confidence:0.80859375,updates:3,origin:'recorded-frigate-fixture'})
  await create('vision-events',{tenant:b.id,trackId:'synthetic-control-b',camera:'control_b',label:'control',observedAt:'2026-12-14T15:34:00.000Z',updates:1,origin:'synthetic-control'})
  console.log('PILOT_FIXTURE_SEEDED',2)
} finally {await p.destroy()}
