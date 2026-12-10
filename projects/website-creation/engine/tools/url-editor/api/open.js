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

export function digestHtml(html){return createHash('sha256').update(html).digest('hex');}
export function sourceBinding(url, registry=snapshots){
 const snapshot=registry[url];
 if(snapshot) return {kind:'static-snapshot',revision:snapshot.deployment,digest:digestHtml(snapshot.html)};
 return {kind:'unbound-html',revision:null,digest:null};
}
async function fetchHtml(url,fetcher=fetch){
 const r=await fetcher(url,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(12000),headers:{accept:'text/html'}});
 if(!r.ok || !r.headers.get('content-type')?.includes('text/html')) throw Error('Page unavailable or protected. No authentication bypass.');
 const reader=r.body.getReader();const chunks=[];let total=0;
 for(;;){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>3000000){await reader.cancel();throw Error('Page exceeds 3 MB limit.');}chunks.push(Buffer.from(value));}
 const html=Buffer.concat(chunks).toString('utf8');
 if(!/<html[\s>]/i.test(html)||!/<\/html>/i.test(html)) throw Error('Incomplete HTML document.');
 return html;
}
// This checks page content only. Publishing still requires authenticated provider
// verification of the current deployment ID and the complete source inventory.
export async function verifySource(url,revision,baseDigest,registry=snapshots,fetcher=fetch){
 const binding=sourceBinding(url,registry);
 if(binding.kind!=='static-snapshot')return {status:'unbound',eligible:false,message:'No verified source binding. Use the existing source-native editor.'};
 if(binding.revision!==revision||binding.digest!==baseDigest)return {status:'stale',eligible:false,message:'Editor snapshot changed. Reopen the page before preparing a preview.'};
 try{
  const actualDigest=digestHtml(await fetchHtml(url,fetcher));
  if(actualDigest!==baseDigest)return {status:'stale',eligible:false,message:'Live page differs from the editing baseline. Refresh the source before publishing.'};
  return {status:'content-match',eligible:false,message:'Page content matches. Authenticated deployment ID and complete file inventory must still be verified by the preview executor.'};
 }catch{return {status:'unverified',eligible:false,message:'Live source cannot be verified without the authenticated provider. No preview authorization granted.'};}
}

export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='GET') return res.status(405).json({error:'GET only'});
 try{
  const url=approvedUrl(req.query.url);
  if(req.query.check==='source') return res.status(200).json(await verifySource(url,req.query.revision,req.query.digest));
  let html,mode='live',sourceRevision=null;
  // Explicit pinned private source, never a pretend live fetch.
  if(snapshots[url]){html=snapshots[url].html;sourceRevision=snapshots[url].deployment;mode='snapshot';}
  else {
   try{html=await fetchHtml(url);}catch(e){return res.status(422).json({error:e.message+' Import a verified authorized snapshot for this URL.'});}
  }
  if(typeof html!=='string'||html.length>3000000||!/<html[\s>]/i.test(html)||!/<\/html>/i.test(html)) throw Error('Incomplete HTML document.');
  return res.status(200).json({url,html,mode,sourceRevision,availablePages:pagesForOrigin(url),digest:digestHtml(html),sourceBinding:sourceBinding(url)});
 }catch(e){return res.status(400).json({error:e.message||'Open failed'});}
}
