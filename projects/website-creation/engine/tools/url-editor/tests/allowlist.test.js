import {test} from 'node:test';import assert from 'node:assert/strict';import {approvedUrl,pagesForOrigin,sourceBinding,verifySource,digestHtml} from '../api/open.js';
test('approved own page',()=>assert.equal(approvedUrl('https://vesper-donor-preview-261207.vercel.app/'),'https://vesper-donor-preview-261207.vercel.app/'));
test('reject unrelated domains, credentials, API paths, query tokens',()=>{for(const url of ['http://olga-polo.vercel.app/','https://olga-polo.vercel.app.evil.example/','https://user:pass@olga-polo.vercel.app/','https://olga-polo.vercel.app/api/secret','https://olga-polo.vercel.app/?token=secret','https://127.0.0.1/'])assert.throws(()=>approvedUrl(url));});

test('page catalog isolates sites in one shared registry',()=>{const a='https://vesper-donor-preview-261207.vercel.app/',b='https://olgapoloverceltestv1.vercel.app/';const registry={[a]:{},[a+'about']:{},[b]:{},[b+'pricing']:{}};assert.deepEqual(pagesForOrigin(a,registry),[a,a+'about']);assert.deepEqual(pagesForOrigin(b+'pricing',registry),[b,b+'pricing']);assert.deepEqual(pagesForOrigin('https://olga-polo.vercel.app/',registry),[]);});

test('source guard refuses stale, unbound, and inaccessible pages; content match never authorizes deployment',async()=>{
 const url='https://vesper-donor-preview-261207.vercel.app/',html='<html><body>Original</body></html>',revision='dpl_test',digest=digestHtml(html);
 const registry={[url]:{html,deployment:revision}};let calls=0;
 const ok=async()=>{calls++;return new Response(html,{headers:{'content-type':'text/html'}})};
 assert.deepEqual(sourceBinding(url,registry),{kind:'static-snapshot',revision,digest});
 const unbound=await verifySource('https://olga-polo.vercel.app/',null,digest,registry,ok);
 assert.equal(unbound.status,'unbound');assert.equal(unbound.eligible,false);
 assert.equal((await verifySource(url,'dpl_old',digest,registry,ok)).status,'stale');
 assert.equal((await verifySource(url,revision,'bad',registry,ok)).status,'stale');
 assert.equal(calls,0);
 const changed=await verifySource(url,revision,digest,registry,async()=>new Response('<html>Changed</html>',{headers:{'content-type':'text/html'}}));
 assert.equal(changed.status,'stale');assert.equal(changed.eligible,false);
 const protectedPage=await verifySource(url,revision,digest,registry,async()=>new Response('Protected',{status:401}));
 assert.equal(protectedPage.status,'unverified');assert.equal(protectedPage.eligible,false);
 const match=await verifySource(url,revision,digest,registry,ok);
 assert.equal(match.status,'content-match');assert.equal(match.eligible,false);
});
