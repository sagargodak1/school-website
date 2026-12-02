/* Mandatory staff release acknowledgement. No database or authentication writes. */
(()=>{
  'use strict';
  const build=document.querySelector('meta[name="sa-staff-release"]')?.content;
  if(!build)return;
  const key='sa.staff.release.accepted.v1', pendingKey='sa.staff.release.pending.v1';
  const base=new URL('./',location.href), manifest=new URL('staff-release.json',base);
  let checkedAt=0, latest=null, checking=null, updating=false, overlay=null, deferred=null;
  const frozen=new Map();
  const signed=()=>typeof loggedInStaff!=='undefined'&&!!loggedInStaff&&typeof staffAuthSession!=='undefined'&&!!staffAuthSession;
  const read=(store,k)=>{try{return window[store].getItem(k)}catch(_){return null}};
  const write=(store,k,v)=>{try{window[store].setItem(k,v);return window[store].getItem(k)===v}catch(_){return false}};
  const remove=(store,k)=>{try{window[store].removeItem(k)}catch(_){}};
  const accepted=()=>read('localStorage',key)||read('sessionStorage',key);
  const node=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
  let title, detail, bar, percent, button;
  function lock(){
    if(overlay)return;
    overlay=node('div');overlay.id='saMandatoryUpdate';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','saUpdateTitle');
    const card=node('section');card.className='sa-update-card';
    const school=node('div','ST. AUGUSTINE');school.className='sa-update-school';
    const symbol=node('div','↓');symbol.className='sa-update-symbol';symbol.setAttribute('aria-hidden','true');
    title=node('h2','Checking for updates…');title.id='saUpdateTitle';detail=node('p','Please wait.');detail.setAttribute('role','status');
    const track=node('div');track.className='sa-update-track';track.setAttribute('role','progressbar');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');track.setAttribute('aria-valuenow','0');bar=node('div');track.append(bar);
    percent=node('div','0%');percent.className='sa-update-percent';
    button=node('button','Update Now');button.type='button';button.disabled=true;button.onclick=()=>{if(!latest)check(true);else install()};
    const foot=node('small','Update is required to continue.');card.append(school,symbol,title,detail,track,percent,button,foot);overlay.append(card);document.body.append(overlay);
    for(const el of document.body.children){if(el===overlay||['SCRIPT','STYLE','LINK','TEMPLATE'].includes(el.tagName))continue;frozen.set(el,el.inert);el.inert=true;}
    document.documentElement.classList.add('sa-update-locked');overlay.tabIndex=-1;overlay.focus();
  }
  function unlock(){if(!overlay)return;for(const [el,value] of frozen)el.inert=value;frozen.clear();overlay.remove();overlay=null;document.documentElement.classList.remove('sa-update-locked');}
  function progress(n){if(!overlay)return;const p=Math.max(0,Math.min(100,Math.round(n)));bar.style.width=p+'%';percent.textContent=p+'%';bar.parentElement.setAttribute('aria-valuenow',String(p));}
  function message(h,d,label,disabled=false){lock();title.textContent=h;detail.textContent=d;button.textContent=label;button.disabled=disabled;if(!disabled)button.focus();}
  document.addEventListener('keydown',e=>{if(!overlay)return;if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();if(!button.disabled)button.focus();}},true);
  document.addEventListener('click',e=>{if(overlay&&!overlay.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);
  async function get(url,cache='no-store'){const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),30000);try{const r=await fetch(url,{cache,credentials:'same-origin',signal:ctrl.signal});if(!r.ok)throw Error('HTTP '+r.status);return {body:await r.text(),type:r.headers.get('content-type')||''};}finally{clearTimeout(timer)}}
  function version(v){return typeof v==='string'&&/^[0-9]{8}-[0-9]{2,6}$/.test(v)}
  async function check(force=false){
    if(updating)return false;
    if(checking)return checking;
    if(!force&&latest&&latest.version===build&&accepted()===build&&!window.__saReleaseAssetError&&Date.now()-checkedAt<60000){unlock();return true;}
    lock();message('Checking for updates…','Checking the current school software version.','Update Now',true);
    checking=(async()=>{
      try{
        const u=new URL(manifest);u.searchParams.set('_',String(Date.now()));
        const raw=JSON.parse((await get(u)).body);
        if(!version(raw.version))throw Error('Invalid release version');
        latest=raw;checkedAt=Date.now();
        if(latest.version===build&&accepted()===build&&!window.__saReleaseAssetError){unlock();return true;}
        progress(0);message('Software Update Required','A new version is available. Please update to continue.','Update Now');return false;
      }catch(e){latest=null;message('Update check failed','Check your internet connection and try again.','Retry');return false;}
      finally{checking=null;}
    })();return checking;
  }
  async function install(){
    if(updating||!latest)return;
    updating=true;const target=latest.version;
    progress(0);message('Updating software…','Downloading the latest website files.','Updating…',true);
    try{
      const destination=new URL('./',base);destination.searchParams.set('sa-release',target);
      const checkUrl=new URL(destination);checkUrl.searchParams.set('_',String(Date.now()));
      const html=(await get(checkUrl)).body;
      const parsed=new DOMParser().parseFromString(html,'text/html');
      if(parsed.querySelector('meta[name="sa-staff-release"]')?.content!==target)throw Error('Release is not yet deployed');
      const urls=new Set();
      for(const el of parsed.querySelectorAll('script[src],link[rel="stylesheet"][href],link[rel="manifest"][href]')){
        const u=new URL(el.getAttribute('src')||el.getAttribute('href'),destination);
        if(u.origin===location.origin)urls.add(u.href);
      }
      if(!urls.size)throw Error('Release assets not found');
      let complete=0;progress(5);
      const list=[...urls];
      // Count completed real requests, not a simulated timer.
      for(let i=0;i<list.length;i+=4){await Promise.all(list.slice(i,i+4).map(async url=>{
        const asset=await get(url,'reload');if(!asset.body.trim()||/text\/html/i.test(asset.type)||/^\s*<!doctype html/i.test(asset.body))throw Error('Invalid software asset');
        complete++;progress(5+90*complete/list.length);
      }));}
      if(!write('sessionStorage',pendingKey,target)&&!write('localStorage',pendingKey,target))throw Error('Browser storage unavailable');
      progress(100);message('Download Complete','Opening the updated staff workspace…','Update Complete',true);
      // Keep staff PWA launch parameters and use a fresh navigation URL.
      const current=new URL(location.href);for(const [k,v] of current.searchParams)if(k!=='sa-release'&&k!=='_')destination.searchParams.set(k,v);
      destination.searchParams.set('sa-update-resume','1');
      setTimeout(()=>location.replace(destination.href),650);
    }catch(e){updating=false;progress(0);message('Update failed','The update could not be completed. Check your connection and try again.','Retry Update');console.warn('Staff release update:',e.message);}
  }
  function run(next){deferred=next;return check().then(ok=>{if(ok&&deferred){const fn=deferred;deferred=null;return fn();}});}
  function dashboard(){if((window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true||new URLSearchParams(location.search).get('staffapp')==='1')&&typeof window.staffAppOpenWorkspace==='function')return window.staffAppOpenWorkspace();return window.openStaffDashboard?.();}
  function start(){
    let resume=new URLSearchParams(location.search).get('sa-update-resume')==='1';
    const pending=read('sessionStorage',pendingKey)||read('localStorage',pendingKey);
    if(resume&&pending===build&&!window.__saReleaseAssetError){
      // The new HTML has actually loaded; only now mark this release accepted.
      if(write('localStorage',key,build)||write('sessionStorage',key,build)){
        remove('sessionStorage',pendingKey);remove('localStorage',pendingKey);
        const u=new URL(location.href);u.searchParams.delete('sa-update-resume');history.replaceState(null,'',u.href);
        message('Update Successfully Completed','Your application is up to date.','Completed',true);progress(100);
      }
    }
    for(const name of ['showStaffDashboardWelcome','openStaffDashboard','staffAppOpenWorkspace','enterStaffDashboard']){
      const original=window[name];if(typeof original!=='function')continue;
      window[name]=function(...args){if(!signed())return original.apply(this,args);return run(()=>original.apply(this,args));};
    }
    let wasSigned=signed();
    const old=window.updateStaffLoginUI;
    if(typeof old==='function')window.updateStaffLoginUI=function(...args){const result=old.apply(this,args);const now=signed();if(now&&!wasSigned&&!resume){checkedAt=0;check(true);}wasSigned=now;return result;};
    // Installed-app auto-launch may retain direct references to older functions.
    // The overlay still blocks the dashboard as soon as its session is restored.
    if(signed()&&!resume)check();
    if(resume){
      let attempts=0;const timer=setInterval(()=>{if((signed()&&++attempts>=8)||attempts>=80){clearInterval(timer);resume=false;if(signed()){run(dashboard);}else{unlock();window.openStaffLogin?.();}}else if(!signed())attempts++;},125);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
