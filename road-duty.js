/* ST. AUGUSTINE ROAD DUTY v10 — persistent event-driven rotation, English-only UI.
   All writes are validated by the rd_action Supabase RPC and RLS.
   Staff directory is merged with current Supabase staff records. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let context=null, busy=false, currentStaff=[],state={members:[],duties:[],delegates:[],rotation:[]};
function validStaffId(){
  if(typeof loggedInStaff==='undefined'||typeof staffAuthSession==='undefined'||!loggedInStaff?.username||!staffAuthSession?.access_token)return null;
  const user=String(loggedInStaff.username).trim().toLowerCase();
  return String(staffAuthSession.user?.email||'').toLowerCase()===`${user}@staff.staugustine.edu.np`?user:null;
}
function validAdmin(){
  return !!(typeof studentAdminSession!=='undefined'&&studentAdminSession?.access_token&&
    String(studentAdminSession.user?.email||'').toLowerCase()==='sagar.godak1@gmail.com');
}
function allowed(){return context==='admin'?validAdmin():context==='staff'&&!!validStaffId();}
function isAdminView(){return context==='admin'&&validAdmin();}
function manager(){return allowed()&&(isAdminView()||(context==='staff'&&state.delegates.some(d=>d.staff_id===validStaffId())));}
function dbClient(){return context==='admin'?(typeof studentSupabase!=='undefined'?studentSupabase:null):(typeof initStaffSupabase==='function'?initStaffSupabase():null);}
function notify(text,error=false){if($('rdMessage')){$('rdMessage').textContent=error?text:'';$('rdMessage').style.color=error?'#b91c1c':'#166534';}}
function label(status){return ({scheduled:'Scheduled',submitted:'Awaiting Verification',verified:'Verified',rejected:'Rejected — Resubmit Required',skipped:'Not Done — Closed'})[status]||status;}
function actionButton(text,action,data,cls=''){return `<button type="button" class="rd-btn ${cls}" data-rd-action="${escapeHTML(action)}" data-rd-data="${escapeHTML(JSON.stringify(data))}">${escapeHTML(text)}</button>`;}
// New selections use the central active directory, never the legacy fallback.
// Existing participants/delegates remain removable, without changing rotation history.
let directoryReady=false;
function staffRoster(kind='member'){
 const existing=kind==='delegate'?state.delegates:state.members.filter(r=>r.active);
 const byId=new Map();
 if(directoryReady){
  for(const r of currentStaff){
   const internal=String(r.internal_id||'').trim().toLowerCase();
   const key=String(r.staff_key||'').trim().toLowerCase();
   if(!internal||!r.name)continue;
   // Preserve an existing legacy identifier rather than creating a second assignment.
   const prior=existing.find(x=>x.staff_id===internal||x.staff_id===key);
   const id=prior?.staff_id||internal;
   byId.set(id,{id,name:r.name,available:true});
  }
 }
 for(const r of existing){
  if(!byId.has(r.staff_id))byId.set(r.staff_id,{id:r.staff_id,name:r.staff_name||r.staff_id,available:false});
 }
 return [...byId.values()].sort((a,b)=>a.name.localeCompare(b.name));
}
async function getCurrentStaff(client){
 currentStaff=[];directoryReady=false;
 try{
  const {data,error}=await client.rpc('central_staff_directory_v1');
  if(error)throw error;
  if(!Array.isArray(data))throw Error('Invalid staff directory response.');
  currentStaff=data;directoryReady=true;
 }catch(error){console.warn('Road Duty staff directory unavailable:',error?.message||String(error));}
}
function mount(){
 if($('roadDutyPopup'))return $('roadDutyPopup');
 const tpl=$('rdSecureTemplate');if(!tpl)return null;
 const node=tpl.content.firstElementChild.cloneNode(true);document.body.appendChild(node);
 $('rdManage').hidden=true; $('rdAdminOnly').hidden=true;
 $('rdRefresh').addEventListener('click',()=>load(true));
 $('rdStartNow').addEventListener('click',()=>{if(manager()&&confirm('Start continuous Road Duty rotation now?'))perform('start',{});});
 return node;
}
async function read(table,client){const {data,error}=await client.from(table).select('*');if(error)throw error;return data||[];}
async function rpc(operation,data){const client=dbClient();if(!client)throw Error('Secure login is unavailable.');const {error}=operation==='manual_done'||operation==='manual_not_done' ? await client.rpc('rd_manual_mark_v1',{p_duty_id:data.id,p_done:operation==='manual_done',p_reason:data.reason||null}) : await client.rpc('rd_action',{p_action:operation,p_data:data||{}});if(error)throw error;}
function render(){
 if(!allowed()){window.closeRoadDuty();return;}
 const ownId=context==='staff'?validStaffId():null;
 $('rdManage').hidden=true;$('rdAdminOnly').hidden=true;
 const openDuty=state.duties.filter(x=>['scheduled','submitted','rejected'].includes(x.status)).sort((a,b)=>Number(a.id)-Number(b.id))[0]||null;
 const participants=state.members.filter(m=>m.active).sort((a,b)=>a.sequence_no-b.sequence_no||a.staff_id.localeCompare(b.staff_id));
 const rotation=state.rotation[0]||{},round=Number(rotation.current_round||1);
 const selfAssigned=!!(openDuty&&ownId===openDuty.staff_id);
 const alert=$('rdDutyAlert');alert.hidden=!selfAssigned||!['scheduled','rejected'].includes(openDuty.status);
 if(!alert.hidden)$('rdDutyAlertDetail').textContent=openDuty.staff_name;
 $('rdOwnAction').innerHTML=selfAssigned&&['scheduled','rejected'].includes(openDuty.status)
  ?actionButton('Mark My Duty Completed','submit',{id:openDuty.id},'rd-self-submit')
  :selfAssigned&&openDuty.status==='submitted'?'<p class="rd-muted">Awaiting manager verification.</p>':'';
 const myIndex=participants.findIndex(x=>x.staff_id===ownId);
 const activeIndex=participants.findIndex(x=>x.staff_id===openDuty?.staff_id);
 const nextInfo=$('rdNextTurn');nextInfo.hidden=!(myIndex>=0&&activeIndex>=0);
 if(!nextInfo.hidden){const turns=(myIndex-activeIndex+participants.length)%participants.length;
  nextInfo.textContent=turns===0?'Your Road Duty is active.':`My next turn: ${turns} teacher turn${turns===1?'':'s'} away (not calendar days).`;
 }
 updateDashboardReminder(ownId,openDuty);
 $('rdRoster').innerHTML=participants.length?participants.map((m,i)=>{
  const records=state.duties.filter(d=>d.staff_id===m.staff_id);
  const verified=records.filter(d=>d.status==='verified').length;
  const latest=records.filter(d=>Number(d.round_no)===round).sort((a,b)=>Number(b.id)-Number(a.id))[0];
  const status=openDuty?.staff_id===m.staff_id?label(openDuty.status):latest?label(latest.status):'Upcoming';
  const statusColor=latest?.status==='verified'?'#166534':latest?.status==='skipped'?'#b91c1c':'';
  const cls=openDuty?.staff_id===m.staff_id?'rd-active-line':'';
  const nameClass=openDuty?.staff_id===m.staff_id?' class="rd-current-teacher-name"':'';
  return `<div class="rd-line ${cls}"><span><strong${nameClass}>${i+1}. ${escapeHTML(m.staff_name)}</strong>${ownId===m.staff_id?' <small>(You)</small>':''}</span><span style="${statusColor?`color:${statusColor};font-weight:700`:``}">${escapeHTML(status)}${manager()?` · ${verified} Verified`:``}</span></div>`;
 }).join(''):'No participating teachers selected yet.';
 if(!manager())return;
 $('rdManage').hidden=false;$('rdAdminOnly').hidden=!isAdminView();
 $('rdStartBlock').hidden=!!rotation.started;
 const selected=new Set(participants.map(m=>m.staff_id));
 $('rdCandidates').innerHTML=(!directoryReady?'<p class="rd-muted">Staff directory unavailable. New selections are disabled; refresh to retry.</p>':'')+ (staffRoster().map(s=>`<label class="rd-line"><span>${escapeHTML(s.name)} <small>(${escapeHTML(s.id)})</small>${!s.available?' <small>(Existing selection)</small>':''}</span><input type="checkbox" data-rd-member="${escapeHTML(s.id)}" ${selected.has(s.id)?'checked':''}></label>`).join('')||'No teacher records available.');
 $('rdOrder').innerHTML=participants.map((m,i)=>`<label class="rd-line"><span>${escapeHTML(m.staff_name)}</span><input class="rd-sequence-number" type="number" min="1" max="${participants.length}" step="1" value="${i+1}" aria-label="Sequence number for ${escapeHTML(m.staff_name)}" data-rd-position="${escapeHTML(m.staff_id)}"></label>`).join('')||'Select teachers to set their order.';
 $('rdActiveManage').innerHTML=openDuty?`<div class="rd-line"><span>${escapeHTML(openDuty.staff_name)} · ${escapeHTML(label(openDuty.status))}</span><span>${actionButton('Mark Done','manual_done',{id:openDuty.id},'rd-green')} ${actionButton('Mark Not Done','manual_not_done',{id:openDuty.id},'rd-red')}</span></div>`:'No duty awaiting resolution.';
 $('rdReviews').innerHTML=state.duties.filter(x=>x.status==='submitted').sort((a,b)=>Number(b.id)-Number(a.id)).map(x=>`<div class="rd-line"><span>${escapeHTML(x.staff_name)} · Awaiting Verification</span><span>${actionButton('Verify','review',{id:x.id,status:'verified'},'rd-green')}${actionButton('Reject','review',{id:x.id,status:'rejected'},'rd-red')}</span></div>`).join('')||'No pending submissions.';
 if(isAdminView())$('rdDelegates').innerHTML=staffRoster('delegate').map(s=>`<label class="rd-line"><span>${escapeHTML(s.name)}</span><input type="checkbox" data-rd-delegate="${escapeHTML(s.id)}" ${state.delegates.some(d=>d.staff_id===s.id)?'checked':''}></label>`).join('');
}
async function load(generate=false){
 if(!allowed())return;
 try{
  const client=dbClient();if(!client)throw Error('Please sign in again.');
  if(generate)await rpc('generate',{});
  const [members,duties,delegates,rotation]=await Promise.all(['rd_members','rd_duties','rd_delegates','rd_rotation'].map(t=>read(t,client)));
  if(!allowed())return;
  state={members,duties,delegates,rotation};
  if(manager())await getCurrentStaff(client);
  if(!allowed())return;
  render();notify('');
 }catch(error){if($('rdManage'))$('rdManage').hidden=true;if($('rdAdminOnly'))$('rdAdminOnly').hidden=true;notify(error?.message||String(error),true);}
}
async function perform(operation,data){
 if(busy||!allowed())return;busy=true;
 try{
  if(operation!=='submit'&&!manager())throw Error('Manager permission required.');
  if(operation==='review'&&data.status==='rejected'){
    const reason=prompt('Reason for rejection:');if(reason===null)return;
    data={...data,reason};
  }
  if(operation==='manual_done'&&!confirm('Mark this duty Done and move to the next teacher?'))return;
  if(operation==='skip'||operation==='manual_not_done'){
    const reason=prompt('Reason for Not Done / Skip:');if(reason===null)return;
    if(reason.trim().length<3)throw Error('Please enter a reason (at least 3 characters).');
    data={...data,reason:reason.trim()};
  }
  await rpc(operation,data);await load(false);
 }catch(error){notify(error?.message||String(error),true);}
 finally{busy=false;}
}
window.openRoadDuty=async function(requested='staff'){
 const next=requested==='admin'?'admin':'staff';
 if(next==='admin'&&!validAdmin()){alert('Website Admin login is required.');return;}
 if(next==='staff'&&!validStaffId()){alert('Staff login is required.');return;}
 context=next;
 const modal=mount();if(!modal){alert('Road Duty interface is unavailable.');return;}
 modal.hidden=false;modal.classList.add('rd-open');modal.classList.toggle('rd-admin-view',next==='admin');document.body.style.overflow='hidden';
 await load(false);
 if(state.members.some(x=>x.active))await load(true);
};
window.closeRoadDuty=function(){const modal=$('roadDutyPopup');if(modal)modal.remove();context=null;document.body.style.overflow='auto';};
function updateDashboardReminder(id,openDuty){
 const button=$('staffDashboardRoadDutyAction');if(!button)return;
 const active=!!id&&!!openDuty&&openDuty.staff_id===id&&
   ['scheduled','rejected'].includes(openDuty.status);
 button.classList.toggle('rd-your-turn',active);
 const note=button.querySelector('.rd-duty-reminder');if(note)note.remove();
 if(active){
   const badge=document.createElement('span');badge.className='rd-duty-reminder';
   badge.textContent="YOUR TURN! DON'T FORGET.";
   button.querySelector('.staff-dashboard-action-copy')?.appendChild(badge);
 }
}
async function refreshPrivateReminder(){
 const id=validStaffId();if(!id){updateDashboardReminder(null,null);return;}
 try{
   const client=typeof initStaffSupabase==='function'?initStaffSupabase():null;if(!client)return;
   const {data,error}=await client.from('rd_duties').select('id,staff_id,status').in('status',['scheduled','submitted','rejected']).order('id',{ascending:true}).limit(1);
   if(!validStaffId()||error)return;
   updateDashboardReminder(id,data?.[0]||null);
 }catch(_){}
}
window.rdSyncLoginUI=function(){
 const button=$('staffDashboardRoadDutyAction');if(button)button.hidden=!validStaffId();
 if(context&&!allowed())window.closeRoadDuty();
 if(validStaffId())refreshPrivateReminder();else updateDashboardReminder(null,null);
};
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-rd-action]');if(!b||!$('roadDutyPopup')?.contains(b))return;
 try{perform(b.dataset.rdAction,JSON.parse(b.dataset.rdData||'{}'));}catch(_){notify('Invalid action.',true);}
});
document.addEventListener('change',event=>{
 const e=event.target;if(!$('roadDutyPopup')?.contains(e))return;
 if(e.matches('[data-rd-member]')&&manager()){
  const staff=staffRoster().find(s=>s.id===e.dataset.rdMember);
  if(staff&&(!e.checked||staff.available))perform('member',{staff_id:staff.id,staff_name:staff.name,active:e.checked});
  else {e.checked=false;notify('Select an active staff member from the central directory.',true);}
 }else if(e.matches('[data-rd-position]')&&manager())perform('position',{staff_id:e.dataset.rdPosition,position:Number(e.value)});
 else if(e.matches('[data-rd-delegate]')&&isAdminView()){
  const staff=staffRoster('delegate').find(s=>s.id===e.dataset.rdDelegate);
  if(staff&&(!e.checked||staff.available))perform('delegate',{staff_id:e.dataset.rdDelegate,enabled:e.checked});
  else {e.checked=false;notify('Select an active staff member from the central directory.',true);}
 }
});
document.addEventListener('DOMContentLoaded',()=>{const button=$('staffDashboardRoadDutyAction');if(button)button.hidden=true;});
(function(){
 const old=window.updateStaffLoginUI;
 if(typeof old==='function')window.updateStaffLoginUI=function(...args){const value=old.apply(this,args);window.rdSyncLoginUI();return value;};
 const oldDashboard=window.openStaffDashboard;
 if(typeof oldDashboard==='function')window.openStaffDashboard=async function(...args){
   const result=await oldDashboard.apply(this,args);await refreshPrivateReminder();return result;
 };
 const oldAdmin=window.setStudentAdminUI;
 if(typeof oldAdmin==='function')window.setStudentAdminUI=function(...args){const value=oldAdmin.apply(this,args);window.rdSyncLoginUI();return value;};
})();
})();
