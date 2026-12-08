import { createHash } from 'node:crypto';
import primarySnapshots from '../data/snapshots.js';
import additionalSnapshots from '../data/additional-snapshots.js';
const snapshots = {...primarySnapshots,...additionalSnapshots};
const allowed = new Set(['vesper-donor-preview-261207.vercel.app','vesper-donor-preview-261207-oleg3479881328-codes-projects.vercel.app','olgapoloverceltestv1.vercel.app','olga-polo.vercel.app','olga-polo-fine-art-portrait.vercel.app','olgapolophotografy.vercel.app','car-service-garage-ohio.vercel.app','olga-polo-weddings-web.vercel.app','venues.olgapoloweddings.com','pump-curve-simulator.vercel.app','tasha-hurley-weddings-preview.vercel.app']);
export function approvedUrl(input){
 const u=new URL(String(input));if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||!allowed.has(u.hostname)||/^\/(api|admin|editor)(\/|$)/i.test(u.pathname)) throw Error('Use an approved HTTPS site page URL without credentials, query, or fragment.');
 return u.href;
}
export function pagesForOrigin(url, registry=snapshots){
 return Object.keys(registry).filter(p=>new URL(p).origin===new URL(url).origin).sort();
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='GET') return res.status(405).json({error:'GET only'});
 try{
  const url=approvedUrl(req.query.url);
  let html,mode='live',sourceRevision=null;
  // Explicit pinned private source, never a pretend live fetch.
  if(snapshots[url]){html=snapshots[url].html;sourceRevision=snapshots[url].deployment;mode='snapshot';}
  else {
   const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000),headers:{accept:'text/html'}});
   if(!r.ok || !r.headers.get('content-type')?.includes('text/html')) return res.status(422).json({error:'Page unavailable or protected. No authentication bypass. Import a verified authorized snapshot for this URL.'});
   const reader=r.body.getReader();const chunks=[];let total=0;
   for(;;){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>3000000){await reader.cancel();throw Error('Page exceeds 3 MB limit.');}chunks.push(Buffer.from(value));}
   html=Buffer.concat(chunks).toString('utf8');
  }
  if(typeof html!=='string'||html.length>3000000||!/<html[\s>]/i.test(html)||!/<\/html>/i.test(html)) throw Error('Incomplete HTML document.');
  return res.status(200).json({url,html,mode,sourceRevision,availablePages:pagesForOrigin(url),digest:createHash('sha256').update(html).digest('hex')});
 }catch(e){return res.status(400).json({error:e.message||'Open failed'});}
}
