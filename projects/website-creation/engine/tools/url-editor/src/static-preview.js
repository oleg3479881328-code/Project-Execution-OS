// View-only normalization of Showit runtime placeholders, never exported.
export function installStaticPreview(editor) {
 const iframe=editor.iframe;
 function refresh() {
  const doc=iframe.contentDocument, marker=doc?.querySelector('script#init_data[type="application/json"]');
  if(!marker||!doc.querySelector('link[href*="lib.showit.co/engine/"]'))return false;
  let data;try{data=JSON.parse(marker.textContent);}catch{return false;}
  if(!Array.isArray(data.blockData)||!data.desktop||!data.mobile)return false;
  const mobile=iframe.clientWidth<(Number(data.break)||768), mode=mobile?'m':'d', root=doc.documentElement;
  root.classList.toggle('m',mobile);root.classList.toggle('d',!mobile);
  root.classList.toggle('mobile',mobile);root.classList.toggle('desktop',!mobile);
  const rules=[];
  for(const block of data.blockData){
   const el=doc.getElementById(block.slug), def=block[mode];
   if(!el||!def||!Number.isFinite(def.h)||!Number.isFinite(def.w)||def.h<0||def.w<=0||def.w>4000)continue;
   if(el.style.position==='fixed'||def.locking?.side==='t'||el.style.display==='none')continue;
   const id='#'+CSS.escape(block.slug), full=def.nature==='wH';
   rules.push(id+'{height:'+(full?'100vh':def.h+'px')+'!important;}');
   rules.push(id+' > .ss > .sc,'+id+' > .ss-s > .sc{width:'+def.w+'px!important;height:'+def.h+'px!important;margin-top:'+(full?'max(0px,calc((100vh - '+def.h+'px)/2))':'0px')+'!important;}');
   if(full||parseFloat(el.style.height)>10000){
    const pos=block.states?.[0]?.[mode]?.bgPos||'cm', y=pos.endsWith('b')?'bottom':pos.endsWith('t')?'top':'center';
    rules.push(id+' > .ss > .sb-m{inset:0!important;width:100%!important;height:100%!important;}');
    rules.push(id+' > .ss > .sb-m > img.sbg-i{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center '+y+'!important;}');
   }
  }
  // Captured Showit animation wrappers need the same positioning context
  // before and after transitions. Freeze only the view, not the source.
  rules.push('.str-id[data-tran]{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;animation:none!important;visibility:visible!important;pointer-events:none!important;}');
  rules.push('.str-id[data-tran] > [data-sid]{pointer-events:auto!important;}');
  // A hydrated graphic is already painted as a background. When scripts are
  // disabled its adjacent noscript image is also parsed, producing a duplicate.
  // Keep standalone noscript fallbacks and do not remove anything from source.
  rules.push('[data-img].se-img + noscript{display:none!important;}');
  let style=doc.getElementById('wc-preview-only-layout');
  if(!style){style=doc.createElement('style');style.id='wc-preview-only-layout';doc.head.append(style);}
  style.textContent=rules.join('\n');return true;
 }
 const onload=()=>refresh();iframe.addEventListener('load',onload);
 const observer=new ResizeObserver(refresh);observer.observe(iframe);refresh();
 return {refresh,destroy(){iframe.removeEventListener('load',onload);observer.disconnect();}};
}
