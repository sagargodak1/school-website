/* V4: non-blocking update notice. No automatic reload or mandatory overlay. */
(()=>{'use strict';
const build=document.querySelector('meta[name="sa-staff-release"]')?.content;
if(!build)return;
const valid=v=>typeof v==='string'&&/^\d{8}-\d{2,6}$/.test(v);
const newer=(a,b)=>{const [ad,an]=a.split('-').map(Number),[bd,bn]=b.split('-').map(Number);return ad>bd||(ad===bd&&an>bn);};
const signed=()=>typeof loggedInStaff!=='undefined'&&!!loggedInStaff&&typeof staffAuthSession!=='undefined'&&!!staffAuthSession;
let last=0,busy=false,notice=null,dismissed='',target='';
function clear(){notice?.remove();notice=null;}
function show(v){if(v===dismissed||!signed())return;if(notice&&target===v)return;clear();target=v;
 const n=document.createElement('aside');n.setAttribute('role','status');n.style.cssText='position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));left:12px;right:12px;max-width:440px;margin:auto;z-index:999999;background:#123c69;color:white;padding:12px;border-radius:12px;box-shadow:0 4px 18px #0004;font:14px Arial,sans-serif';
 const t=document.createElement('div');t.textContent='A new school software version is available.';n.append(t);
 const make=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='margin:8px 8px 0 0;padding:8px 12px;border:0;border-radius:6px;background:white;color:#123c69;cursor:pointer';b.onclick=fn;return b;};
 n.append(make('Update now',()=>{const u=new URL(location.href);u.searchParams.delete('sa-update-resume');u.searchParams.set('sa-release',v);u.searchParams.set('_',String(Date.now()));location.replace(u.href);}),make('Later',()=>{dismissed=v;clear();}));document.body.append(n);notice=n;
}
async function check(){if(!signed()){clear();return;}if(busy||Date.now()-last<60000)return;last=Date.now();busy=true;try{const u=new URL('staff-release.json',location.href);u.searchParams.set('_',String(Date.now()));const r=await fetch(u,{cache:'no-store'});if(!r.ok)return;const {version:v}=await r.json();if(!valid(v)||!valid(build))return;if(!newer(v,build)){clear();return;}
 // Ensure the new HTML actually exists before offering a manual update.
 const h=new URL(location.href);h.searchParams.set('_',String(Date.now()));const rr=await fetch(h,{cache:'no-store'});if(!rr.ok)return;const doc=new DOMParser().parseFromString(await rr.text(),'text/html');if(doc.querySelector('meta[name="sa-staff-release"]')?.content===v)show(v);
}catch(e){/* Network failures must not block the staff workspace. */}finally{busy=false;}}
function start(){try{localStorage.setItem('sa.staff.release.accepted.v1',build);sessionStorage.removeItem('sa.staff.release.pending.v1');localStorage.removeItem('sa.staff.release.pending.v1');const u=new URL(location.href);if(u.searchParams.has('sa-update-resume')){u.searchParams.delete('sa-update-resume');history.replaceState(null,'',u.href);}}catch(e){}check();setInterval(check,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
