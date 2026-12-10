import { mountHtmlEditor } from '@deckflow/html-editor/ui';
import './style.css';
import { installStaticPreview } from './static-preview.js';
const $ = id => document.getElementById(id);
const status = message => { $('status').textContent = message; };
let preview = null;
let editor = null, current = null, dirty = false, loading = false;
function controls() {
  for (const id of ['save','restore','download','changes']) $(id).disabled = !editor;
  $('verify-source').disabled = !editor || loading || !current?.sourceRevision;
  $('undo').disabled = !editor?.canUndo; $('redo').disabled = !editor?.canRedo;
}
function storageKey(){return 'wc-url-draft-v1:'+current.url+':'+current.digest;}
function describe(){return (current.mode==='snapshot'?'Pinned authenticated snapshot (not live)':'Fetched live HTML')+' · '+current.url+' · '+current.digest.slice(0,12)+' · static editing view; no motion or automatic publishing';}
function showSelection(selection){
 const dl=$('selection-details');dl.replaceChildren();
 $('selection-empty').hidden=!!selection;dl.hidden=!selection;
 if(!selection?.element)return;
 const el=selection.element, style=el.ownerDocument.defaultView.getComputedStyle(el), rect=el.getBoundingClientRect();
 const values=[['Element',el.tagName.toLowerCase()],['Selector',selection.selector||el.id||''],['Font',style.fontFamily],['Font size',style.fontSize],['Color',style.color],['Width',Math.round(rect.width)+' px'],['Height',Math.round(rect.height)+' px']];
 if(el.tagName==='IMG')values.push(['Image',el.getAttribute('src')||''],['Alt',el.getAttribute('alt')||'']);
 else if(style.backgroundImage!=='none')values.push(['Background image',style.backgroundImage]);
 for(const [label,value] of values){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;dl.append(dt,dd);}
}
function showPages(payload){
 const list=$('pages');list.replaceChildren();
 for(const url of payload.availablePages||[]){const o=document.createElement('option');o.value=url;o.textContent=new URL(url).pathname;list.append(o);}
 list.value=payload.url;$('toggle-pages').disabled=!list.options.length;$('pages-panel').hidden=true;
}
function downloadFile(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function sha256(text){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');}
async function openPage() {
  if(loading) return;
  if(dirty && !window.confirm('Discard unsaved changes?')) return;
  loading=true; $('open').disabled=true; status('Opening page…');
  try {
    const response=await fetch('/api/open?url='+encodeURIComponent($('url').value),{cache:'no-store'});
    const payload=await response.json();
    if(!response.ok) throw Error(payload.error || 'Unable to load page');
    preview?.destroy();preview=null;editor?.destroy(); editor=null; controls(); $('canvas').replaceChildren();
    current=payload; dirty=false;showPages(payload);$('inspector').hidden=true;$('toggle-inspector').disabled=false;showSelection(null);
    editor=mountHtmlEditor({container:$('canvas'),html:payload.html,baseUrl:payload.url,allowScripts:false,fit:'none',showScaleToggle:false,title:'Website visual canvas',onSelectionChange:showSelection,onChange(){dirty=true;controls();status('Unsaved changes · '+describe());},onError(e){status(e.message||String(e));}});
    await editor.ready;
    preview=installStaticPreview(editor);
    $('original').href=payload.url; $('original').hidden=false; controls(); status(describe());
  } catch(e){status(e.message||String(e));} finally {loading=false;$('open').disabled=false;controls();}
}
$('open-form').addEventListener('submit',e=>{e.preventDefault();void openPage();});
$('sample').onclick=()=>{$('url').value='https://vesper-donor-preview-261207.vercel.app/';void openPage();};
$('toggle-pages').onclick=()=>{$('pages-panel').hidden=!$('pages-panel').hidden;};
$('toggle-inspector').onclick=()=>{$('inspector').hidden=!$('inspector').hidden;};
$('page-open').onclick=()=>{if($('pages').value){$('url').value=$('pages').value;void openPage();}};
$('changes').onclick=async()=>{try{
 const html=await editor.flush();const editedDigest=await sha256(html);
 const packet={format:'website-creator-html-change-v1',url:current.url,sourceRevision:current.sourceRevision||null,baseDigest:current.digest,editedDigest,mode:current.mode,html};
 downloadFile(new URL(current.url).hostname+'-changes.json',JSON.stringify(packet,null,2),'application/json');
 status('Exported revision-bound change package · not published');
 }catch(e){status(e.message);}};
$('verify-source').onclick=async()=>{const bound=current; if(!bound?.sourceRevision)return; $('verify-source').disabled=true;status('Checking current source…');try{
 const params=new URLSearchParams({url:bound.url,check:'source',revision:bound.sourceRevision,digest:bound.digest});
 const response=await fetch('/api/open?'+params,{cache:'no-store'});const result=await response.json();
 if(current!==bound)return;
 if(!response.ok)throw Error(result.error||'Source check failed');
 status(result.message);
 }catch(e){if(current===bound)status(e.message||String(e));}finally{controls();}};
$('undo').onclick=async()=>{await editor?.undo();controls();};
$('redo').onclick=async()=>{await editor?.redo();controls();};
$('save').onclick=async()=>{try{const html=await editor.flush();localStorage.setItem(storageKey(),JSON.stringify({html,url:current.url,digest:current.digest}));dirty=false;status('Saved in this browser only · '+describe());}catch(e){status('Local save failed: '+e.message);}};
$('restore').onclick=async()=>{try{const raw=localStorage.getItem(storageKey());if(!raw){status('No draft for this exact page revision.');return;}if(dirty&&!window.confirm('Replace unsaved changes with saved local draft?'))return;const d=JSON.parse(raw);await editor.setHtml(d.html,{baseUrl:current.url});dirty=false;controls();status('Local draft restored · '+describe());}catch(e){status(e.message);}};
$('download').onclick=async()=>{try{const html=await editor.flush();const link=document.createElement('a');const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));link.href=url;link.download=new URL(current.url).hostname+'-'+(new URL(current.url).pathname.replace(/[^a-zA-Z0-9_-]+/g,'-')||'index')+'.html';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){status(e.message);}};
document.querySelectorAll('[data-width]').forEach(b=>b.onclick=()=>{$('canvas').style.width=b.dataset.width;preview?.refresh();editor?.refreshFit();});
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
