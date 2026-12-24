(()=>{
'use strict'
if(document.getElementById('saSportsAdminEntry'))return
const logo=new URL('logo.jpeg',document.currentScript.src).href
function sportsWorkspace(){

'use strict';
/* Sports Week 2083 | existing session, scoped RPCs */
const CLASSES=['Nursery','LKG','UKG',...Array.from({length:10},(_,i)=>'Class '+(i+1))];
const HOUSES=[{id:'Red',color:'#c83f4c'},{id:'Green',color:'#19835b'},{id:'Blue',color:'#3271c9'},{id:'Yellow',color:'#d5a11f'}];
const houseColor=h=>HOUSES.find(x=>x.id===h)?.color||'#8798a7';
const POINTS=[15,10,5];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const classIndex=c=>CLASSES.indexOf(c);
const isHouseClass=c=>classIndex(c)>=classIndex('Class 2');
const status=(label,color='')=>`<span class="status ${color}">${esc(label)}</span>`;
const houseTag=h=>h?`<span class="house-name" style="--hc:${houseColor(h)}"><span class="house-dot"></span> ${esc(h)} House</span>`:'<span class="muted">No House</span>';
const eventIcon=e=>e.type==='team'?'⚽':e.type==='class'?'🏃':'🏅';
function eventClasses(e){return CLASSES.slice(classIndex(e.from),classIndex(e.to)+1);}
function toast(message){const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3200);}
function rankOf(rows,i){const x=rows[i],first=rows.findIndex(r=>r.points===x.points&&r.gold===x.gold&&r.silver===x.silver&&r.bronze===x.bronze);return first+1;}
function button(label,action,extra={},cls=''){return `<button type="button" class="btn ${cls}" data-action="${esc(action)}" ${Object.entries(extra).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ')}>${esc(label)}</button>`;}
function title(heading,sub='',action=''){return `<div class="page-title"><div><h1>${esc(heading)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${action}</div>`;}
function section(heading,body,sub='',action=''){return `<section class="section"><div class="section-head"><div><h2>${esc(heading)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>${action}</div>${body}</section>`;}
function options(list,value,placeholder=''){return (placeholder?`<option value="">${esc(placeholder)}</option>`:'')+list.map(([v,l])=>`<option value="${esc(v)}" ${v===value?'selected':''}>${esc(l)}</option>`).join('');}
function field(label,inner,full=false){return `<label class="field${full?' full':''}"><span>${esc(label)}</span>${inner}</label>`;}
function showEmpty(text){return `<div class="empty">${esc(text)}</div>`;}
function houseCards(){
 const rows=scoreboard().rows,max=Math.max(1,...rows.map(r=>r.points));
 return `<div class="house-grid">${rows.map((r,i)=>`<div class="house-card" style="--hc:${houseColor(r.house)}"><div class="house-name"><span class="house-dot"></span>${esc(r.house)} House</div><strong>${r.points}<small> pts</small></strong><small>Rank ${r.rank??'—'} · ${r.gold} first places</small><div class="bar"><span style="width:${r.points/max*100}%"></span></div></div>`).join('')}</div>`;
}
const certificateCss=`
@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{margin:0;background:#e8edf2;font-family:Georgia,'Times New Roman',serif}
.certificate{position:relative;width:297mm;height:210mm;margin:8px auto;background:radial-gradient(ellipse at center,#193b58,#0a1d33 85%);color:#f4dfab;text-align:center;padding:12mm 18mm;overflow:hidden;break-after:page;page-break-after:always;border:2mm solid #b88c42;box-shadow:inset 0 0 0 2mm #10263e,inset 0 0 0 2.5mm #e2bd70;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm}
.certificate:last-child{break-after:auto;page-break-after:auto}.cert-frame{position:absolute;inset:5mm;border:1mm double #d5ad61;pointer-events:none}.corner{position:absolute;color:#d9b46a;font-size:37pt;line-height:1;z-index:1}.tl{top:3mm;left:4mm}.tr{top:3mm;right:4mm;transform:rotate(90deg)}.bl{bottom:3mm;left:4mm;transform:rotate(-90deg)}.br{bottom:3mm;right:4mm;transform:rotate(180deg)}
.cert-logo{width:20mm;height:20mm;object-fit:contain;border-radius:50%;background:#fff;border:1mm solid #d9b46a}.cert-school{font:bold 21pt Georgia;margin:0;text-transform:uppercase;letter-spacing:.4px}.cert-sub{font:12pt Georgia;margin:0}.cert-rule{color:#d9b46a;font-size:17pt;line-height:1}.cert-title{font:bold 31pt Georgia;margin:0;line-height:1.05}.cert-label{font:12pt Georgia;letter-spacing:2px;margin:0}.cert-name{width:85%;background:linear-gradient(100deg,#aa7931,#ffe6a1,#c69a49);color:#122a43;border:1mm double #f7dc96;font:bold 27pt Georgia;line-height:1.1;padding:2mm 4mm;overflow-wrap:anywhere}.cert-text{font:15pt Georgia;line-height:1.25;margin:0;max-width:245mm}.cert-position{display:flex;align-items:center;justify-content:center;gap:4mm;font:bold 20pt Georgia;color:var(--medal);margin:0}.cert-medal{width:19mm;height:19mm;border-radius:50%;background:var(--medal);color:#172b42;border:1.5mm double #fff1cc;display:grid;place-items:center;font:bold 23pt Georgia;box-shadow:0 2mm 0 #0004}.cert-praise{font:12pt Georgia;line-height:1.3;margin:0;max-width:220mm}.cert-signs{display:grid;grid-template-columns:repeat(4,1fr);gap:7mm;width:100%;margin:6mm 0 0;font:10pt Georgia}.cert-line{border-top:.4mm solid #d9b46a;padding-top:2mm}.cert-date{font:10pt Georgia;align-self:end;padding-bottom:1mm}.cert-seal{font:10pt Georgia;letter-spacing:2px;color:#d9b46a;margin:0}
@media screen{.certificate{max-width:100%;height:auto;min-height:185mm}.cert-school{font-size:clamp(12pt,2.7vw,21pt)}.cert-title{font-size:clamp(18pt,4vw,31pt)}.cert-name{font-size:clamp(17pt,3vw,27pt)}.cert-signs{gap:3mm}}@media print{body{background:#fff}.certificate{margin:0;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
`;
function certificateDoc(records){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>St. Augustine Sports Certificates</title><style>${certificateCss}</style></head><body>${records.map(c=>{const p=String(c.position||'');const n=/second|2nd|^2$/i.test(p)?2:/third|3rd|^3$/i.test(p)?3:1;const medal=['','#e9bd60','#c8d5df','#d69b70'][n];return `<article class="certificate" style="--medal:${medal}"><div class="cert-frame"></div><span class="corner tl">❦</span><span class="corner tr">❦</span><span class="corner bl">❦</span><span class="corner br">❦</span><img class="cert-logo" alt="St. Augustine" src="${esc(schoolLogo)}"><p class="cert-school">St. Augustine Academic Foundation</p><p class="cert-sub">Suryodaya - 11, Ilam, Nepal</p><div class="cert-rule">━━━━ ❦ ━━━━</div><h1 class="cert-title">CERTIFICATE OF ACHIEVEMENT</h1><p class="cert-label">PROUDLY PRESENTED TO</p><div class="cert-name">${esc(c.student)}</div><p class="cert-text">of <b>${esc(c.className)}</b>${c.house?', '+esc(c.house)+' House':''}, for outstanding performance in <b>${esc(c.event)}</b></p><div class="cert-position">SECURING <span class="cert-medal">${n}</span> ${esc(p.toUpperCase())}</div><p class="cert-praise">Your dedication, determination, teamwork and exceptional sportsmanship have brought pride and honour to our institution.</p><div class="cert-signs"><div class="cert-date">Date: ${c.date?esc(fmtDate(c.date)):'____________'}</div><div class="cert-line">PRINCIPAL</div><div class="cert-line">CEO</div><div class="cert-line">SPORTS COORDINATOR</div></div><p class="cert-seal">✦ ANNUAL SPORTS WEEK 2083 ✦</p></article>`}).join('')}</body></html>`;
}
function certPage(){
 if(role!=='admin')return showEmpty('Only Administrator can print certificates.');
 const list=certificates();
 certSelected=new Set([...certSelected].filter(id=>list.some(c=>c.key===id)));
 return title('Winner Certificates','Preview and print A4 landscape certificates individually or in bulk.')+
 section('Eligible Winners',`<div class="note info">First, second and third places · All registered players of each placed team.</div>
 ${list.length?`<div class="toolbar">${button('Select all','select-certs',{},'sm')}${button('Clear selection','clear-certs',{},'sm')}<button class="btn primary" type="button" data-action="print-certs" ${certSelected.size?'':'disabled'}>Print selected (${certSelected.size})</button></div><div class="table-wrap"><table><thead><tr><th>Select</th><th>Student</th><th>Event</th><th>Position</th><th>Action</th></tr></thead><tbody>${list.map(c=>`<tr><td><input class="check cert-check" aria-label="Select certificate for ${esc(c.student)}" type="checkbox" value="${esc(c.key)}" ${certSelected.has(c.key)?'checked':''}></td><td><strong>${esc(c.student)}</strong><small>${esc(c.className)}${c.house?' · '+esc(c.house):''}</small></td><td>${esc(c.event)}</td><td>${esc(c.position)}</td><td>${button('Preview','preview-cert',{id:c.key},'sm')}</td></tr>`).join('')}</tbody></table></div>`:showEmpty('Certificates appear after results are saved.')}`);
}
async function printCertificates(records){
 if(role!=='admin'||!records.length)return toast('Select a certificate first.');
 const win=window.open('','_blank','width=1150,height=780');
 if(!win)return toast('Allow pop-ups to print or save as PDF.');
 try{
 const latest=await callSchool('certificates',season)
 const valid=latest.certificates.filter(x=>x.ready)
 if(records.some(c=>!valid.some(x=>x.certificate_key===c.key&&x.student_name===c.student&&x.event_name===c.event&&x.class_name===c.className&&x.date_bs===c.date)))throw Error('Certificate data changed. Refresh before printing.')
 }catch(e){win.close();closeCertificate();alert(e.message);return}
 win.document.open();win.document.write(certificateDoc(records));win.document.close();
 Promise.all([...win.document.images].map(im=>im.decode())).then(()=>{if(!win.closed){win.focus();win.print()}}).catch(()=>{alert('School logo could not load. Check logo.jpeg before printing.')})
}
const houses=HOUSES.map(h=>h.id), types={class:'Class-wise',team:'House team',single:'House individual'}, groups=['Nursery – 1','Classes 2 – 5','Classes 6 – 10'],group=c=>classIndex(c)<4?0:classIndex(c)<8?1:2
// BS 2083, midnight in Asia/Kathmandu. Calendar arithmetic never uses the device timezone.
const months='बैशाख जेठ असार साउन भदौ असोज कात्तिक मंसिर पुस माघ फागुन चैत'.split(' ')
const npDigits=n=>String(n).replace(/[0-9]/g,c=>'०१२३४५६७८९'[c])
const pad=n=>String(n).padStart(2,'0'),bsStart=Date.parse('2026-04-14T00:00:00+05:45'),dayMs=86400000
const calendar=[31,31,32,31,31,31,30,29,30,29,30,30].flatMap((n,i)=>Array.from({length:n},(_,j)=>['2083-'+pad(i+1)+'-'+pad(j+1),npDigits(j+1)+' '+months[i]+' २०८३']))
const bsLabels=new Map(calendar)
const fmtDate=d=>bsLabels.get(d)||npDigits(d)
const fmtTime=t=>npDigits(t.slice(0,5))+' NPT'
const when=e=>fmtDate(e.day)+' · '+fmtTime(e.time)
function parts(ms){
 const offset=ms-bsStart,idx=Math.floor(offset/dayMs)
 const time=new Date(offset).toISOString().slice(11,19)
 return [calendar[idx]?.[0]||'',time]
}
function stamp(ms){
 if(!ms)return 'Not set'
 const [date,time]=parts(ms)
 return fmtDate(date)+' · '+npDigits(time)+' NPT'
}
let gate=null,syncedAt=0,gateSeq=0,formRevision,reading=false
const serverTime=()=>gate.now+performance.now()-syncedAt
const canEnter=()=>gate&&String(gate.event_id)===active&&gate.enabled&&serverTime()>=gate.start&&serverTime()<gate.end
function rememberGate(data){
 gate=data;syncedAt=performance.now();tick()
}
async function syncGate(){
 const seq=++gateSeq
 const id=active
  if(!id){gate=null;return}
  const data=await callSchool('event_window',{p_event_id:+id})
  if(seq===gateSeq&&active===id)rememberGate(data)
}
function tick(){
 const node=$('#regStatus')
 if(!node)return
  if(!gate||String(gate.event_id)!==active){node.textContent='Registration status unavailable.';if(page==='players'&&!admin())document.querySelectorAll('.player,[data-action="remove"],[data-action="submit"]').forEach(b=>b.disabled=true);return}
 const now=serverTime(),open=canEnter(),future=gate.enabled&&now<gate.start
 const left=Math.max(0,Math.ceil(((future?gate.start:gate.end)-now)/1000))
 const duration=npDigits(Math.floor(left/86400)+' दिन '+[Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map(pad).join(':'))
 const statusText=open?'OPEN':future?'SCHEDULED':'CLOSED'
 const timer=open?'Closes in ':future?'Opens in ':''
 const shade=open?'#08654a':future?'#155b87':'#983a28'
 node.innerHTML='<strong style="color:'+shade+'">Registration · '+statusText+'</strong><div style="font-weight:700;font-size:1.16rem;font-variant-numeric:tabular-nums">'+(timer?timer+duration:'')+'</div>'+
 '<div>Opening · '+stamp(gate.start)+'</div><div>'+(gate.enabled?'Closing':'Scheduled end')+' · '+stamp(gate.end)+'</div>'+
 (page==='control'&&formRevision!==gate.revision?'<b>Settings changed. Click Refresh before editing.</b>':'')+
 (admin()&&!open&&page==='players'?'Admin corrections are still available.':'')
 if(page==='players'&&!admin()){
  document.querySelectorAll('.player,[data-action="remove"],[data-action="submit"]').forEach(b=>b.disabled=!open)
 }
}
const banner=()=>'<div class="note info" id="regStatus" style="display:block;line-height:1.75;margin-bottom:16px"></div>'
setInterval(tick,1000)
async function pollGate(){
 if(busy||reading||document.hidden||!$('#regStatus')||!callSchool)return
 reading=true
 try{await syncGate()}catch{
  const el=$('#regStatus')
  if(el){gate=null;el.textContent='Registration status unavailable. Retrying…'
   if(!admin())document.querySelectorAll('.player,[data-action="remove"],[data-action="submit"]').forEach(b=>b.disabled=true)}
 }finally{reading=false}
}
setInterval(pollGate,15000)
document.addEventListener('visibilitychange',pollGate)
// Uses the same per-event permissions and optimistic revision as individual control.
let windows=new Map(),chosen=new Set(),bulkEvents=[],counts=null,notes=new Map()
const clockOf=w=>w.now+(performance.now()-w.at)
function gateState(w){
 if(!w)return 'Unknown'
 const n=clockOf(w)
 return !w.enabled||n>=w.end?'Closed':n<w.start?'Scheduled':'Open'
}
async function pool(list,fn){
 let next=0
 await Promise.all(Array.from({length:Math.min(4,list.length)},async()=>{
  while(next<list.length)await fn(list[next++])
 }))
}
async function readWindow(e){
 const w=await callSchool('event_window',{p_event_id:+e.id})
 if(String(w.event_id)!==e.id||w.revision==null||!Number.isFinite(w.now)||typeof w.enabled!=='boolean'||(w.enabled&&!(w.start<w.end)))throw Error('Check registration status')
 windows.set(e.id,{...w,at:performance.now()})
}
const rangeOf=e=>grade(e.from)+'–'+grade(e.to)
const choices=arr=>[...new Set(arr)].sort().map(v=>[v,v])
async function bulk(){
 if(!admin())return ''
 bulkEvents=state.events.filter(e=>e.type!=='class')
 windows.clear();chosen.clear();notes.clear();counts=null
 if(!bulkEvents.length)return showEmpty('No registration events available.')
 $('#content').innerHTML=info('Checking registration times…')
 await Promise.all([pool(bulkEvents,async e=>{try{await readWindow(e)}catch{}}),
 callSchool('review',season).then(rows=>{
 const map=new Map()
 for(const s of rows)for(const id of new Set(s.entries.map(x=>String(x.event_id))))map.set(id,(map.get(id)||0)+1)
 counts=map
 }).catch(()=>{})])
 const w=windows.values().next().value
 const now=w?clockOf(w):Date.now(),a=parts(now),b=parts(now+3600000)
 const dates=(id,l,v)=>sel(id+'Day',l+' date · BS',calendar,v[0])+field(l+' time · NPT','<input type="time" required id="'+id+'Time" value="'+v[1].slice(0,5)+'">')
 const filter=(id,l,arr)=>sel(id,l,[['','All'],...choices(arr)],'')
 return title('Registration control','Select events below. Refresh to check changes by other managers.',button('Individual control','nav',{page:'control'}))+
 '<div id="gateSummary" class="gateSummary"></div>'+
 section('Registration period',bar(dates('bulkStart','Opening',a),dates('bulkEnd','Closing',b))+
 bar('<label><input type="checkbox" id="immediate" checked> Start now</label>',primary('Open selected','batch',{s:'open'}),button('Extend time','batch',{s:'extend'}),button('Close selected','batch',{s:'close'},'danger'))+
 '<div id="progressZone" role="status"></div>','Open replaces the selected schedules. Extend keeps the opening time of open or scheduled events.')+
 section('Events', '<div id="bulkFilters">'+bar(field('Search','<input type="search" id="bName" placeholder="Event name">'),filter('bGrade','Classes',bulkEvents.map(rangeOf)),filter('bKind','Discipline',bulkEvents.map(e=>e.kind)),filter('bCat','Category',bulkEvents.map(e=>e.category)),filter('bStatus','Status',['Open','Closed','Scheduled','Unknown']))+'</div>'+
 bar(button('Select all shown','choose'),button('Clear','clear-batch'),'<strong id="selectedCount"></strong>',button('Registered players','nav',{page:'forms'}))+
 '<div id="bulkTable"></div>','Select a player count to see names. Changing filters clears selection.')
}
function shownEvents(){
 const is=(id,v)=>!$(id).value||$(id).value===v
 return bulkEvents.filter(e=>e.name.toLowerCase().includes($('#bName').value.trim().toLowerCase())&&is('#bGrade',rangeOf(e))&&is('#bKind',e.kind)&&is('#bCat',e.category)&&is('#bStatus',gateState(windows.get(e.id))))
}
function selectionInfo(){
 $('#selectedCount').textContent=chosen.size+' selected · '+shownEvents().length+' shown'
 document.querySelectorAll('[data-action="batch"]').forEach(b=>b.disabled=!chosen.size)
}
function updateClock(){
 if(!$('#gateSummary'))return
 const totals={Open:0,Scheduled:0,Closed:0,Unknown:0}
 for(const e of bulkEvents){
  const w=windows.get(e.id),st=gateState(w);totals[st]++
  const node=document.getElementById('when-'+e.id)
  if(!node)continue
  let timer=''
  if(st==='Scheduled'||st==='Open'){
   const future=st==='Scheduled',left=Math.max(0,Math.ceil(((future?w.start:w.end)-clockOf(w))/1000))
   timer='<small>'+(future?'Opens in ':'Closes in ')+Math.floor(left/86400)+'d '+[Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map(pad).join(':')+'</small>'
  }
  node.innerHTML='<b class="g'+st+'">'+st+'</b>'+timer
 }
 $('#gateSummary').innerHTML=Object.entries({Total:bulkEvents.length,...totals}).map(([k,n])=>'<div class="g'+k+'">'+k+'<strong>'+n+'</strong></div>').join('')
}
setInterval(()=>{
 if(page!=='bulk'||document.hidden||busy||!$('#bulkTable'))return
 if($('#bStatus').value){
  const ids=shownEvents().map(e=>e.id)
  if(JSON.stringify(ids)!==JSON.stringify(Array.from(document.querySelectorAll('.gatePick'),n=>n.value))){
   for(const id of chosen)if(!ids.includes(id))chosen.delete(id)
   drawBulk();return
  }
 }
 updateClock()
},1000)
function drawBulk(){
 const rows=shownEvents()
 $('#bulkTable').innerHTML=table(['Pick','Event','Status','Opens / closes · NPT','Players','Last action'],rows.map(e=>{
 const w=windows.get(e.id)
 return ['<input type="checkbox" class="gatePick" aria-label="'+esc(label(e))+'" value="'+esc(e.id)+'" '+(!w?'disabled':chosen.has(e.id)?'checked':'')+'>',
 esc(e.name)+'<small>Class '+rangeOf(e)+' · '+esc(e.category)+' · '+esc(e.kind)+'</small>',
 '<div id="when-'+esc(e.id)+'"></div>',w?stamp(w.start)+'<br>'+stamp(w.end):'Refresh to retry',
 small(counts?String(counts.get(e.id)||0):'View','see-players',{id:e.id}),esc(notes.get(e.id)||(!w?'Unavailable':'—'))]
 }))
 selectionInfo();updateClock()
}
function toggleStart(){
 const now=$('#immediate').checked
 $('#bulkStartDay').disabled=$('#bulkStartTime').disabled=now
 $('[data-action="batch"][data-s="open"]').textContent=now?'Open selected':'Schedule selected'
}
async function applyBatch(mode){
 if(page!=='bulk'||!admin()||!chosen.size)return
 const list=bulkEvents.filter(e=>chosen.has(e.id))
 const close=mode==='close',extend=mode==='extend',instant=$('#immediate').checked
 const end=close?null:readTime('bulkEnd')
 const start=close||extend||instant?null:readTime('bulkStart')
 if(!close&&list.some(e=>{
  const w=windows.get(e.id)
  return end<=clockOf(w)||(extend?(gateState(w)==='Closed'||end<=w.end):start!==null&&start>=end)
 }))throw Error(extend?'Select open or scheduled events and choose a later closing time. Use Open for closed events.':'Closing must be in the future and after opening.')
 if($('#bStatus').value&&list.some(e=>gateState(windows.get(e.id))!==$('#bStatus').value)){chosen.clear();drawBulk();throw Error('Status changed. Select the events again.')}
 const msg=close?'Close now':extend?'Extend until '+stamp(end):(instant?'Open now':'Open '+stamp(start))+' until '+stamp(end)
 if(!confirm(msg+' · '+list.length+' events?\n'+list.map(label).join('\n')))return
 let done=0,ok=0
 const progress=$('#progressZone')
 notes.clear()
 await pool(list,async e=>{
 const w=windows.get(e.id)
 const params={p_event_id:+e.id,p_revision:w.revision,p_mode:close?'off':'schedule'}
 if(!close){params.p_start=extend?w.start:start??Math.floor(clockOf(w));params.p_end=end}
 let error=''
 try{await callSchool('event_window_save',params)}catch(err){error=err.message||'Save failed'}
 try{
  await readWindow(e)
  const r=windows.get(e.id)
  if(close?!r.enabled:r.enabled&&r.start===params.p_start&&r.end===end){
   notes.set(e.id,'Verified');chosen.delete(e.id);ok++
  }else notes.set(e.id,error||'Changed · review')
 }catch{windows.delete(e.id);chosen.delete(e.id);notes.set(e.id,'Unverified · refresh')}
 progress.textContent='Checked '+(++done)+' / '+list.length
 })
 $('#bStatus').value=''
 drawBulk()
 progress.textContent=ok+' verified · '+(list.length-ok)+' need review. See Last action below.'
}

function control(){
  const list=state.events.filter(e=>e.type!=='class'),e=lookup()
  if(!e||!gate)return showEmpty('No registration events available.')
  formRevision=gate.revision
 const now=serverTime(),a=parts(gate.start||now),b=parts(gate.end||now+3600000)
 const fields=(id,l,v)=>sel(id+'Day',l+' date · BS',calendar,v[0])+field(l+' time · NPT','<input type="time" required id="'+id+'Time" value="'+v[1].slice(0,5)+'">')
 return title('Registration control','Independent registration for each event. Class-wise results stay available.')+
  section('Select event',picker(list)+info(esc(when(e))))+
 section('Open or close now',bar(field('Minutes','<input type="number" id="minutes" min="1" max="10080" value="30">'),primary('ON · Open now','gate',{s:'timer'}),button('OFF · Close now','gate',{s:'off'}))+
 info('Open now replaces the schedule. The timer starts immediately and closes automatically. Saved lists remain visible.'))+
 section('Set opening and closing times','<div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))">'+fields('open','Opening',a)+fields('close','Closing',b)+'</div>'+bar(primary('Save & enable schedule','gate',{s:'schedule'}))+
 info('All times use Nepal time (NPT). Set the closing time later than the opening time.'))
}
function readTime(id){
 const day=calendar.findIndex(x=>x[0]===$('#'+id+'Day').value),t=$('#'+id+'Time')
 if(day<0||!t.reportValidity())throw Error('Check registration date and time')
 return bsStart+day*dayMs+t.valueAsNumber
}
async function changeGate(mode){
 if(!admin()||!gate||page!=='control')return
 const params={p_event_id:+active,p_mode:mode,p_revision:formRevision}
 let msg='Stop registration for this event only?'
 if(mode==='timer'){
  const m=+$('#minutes').value
  if(!Number.isInteger(m)||m<1||m>10080)throw Error('Choose 1 to 10080 minutes.')
  params.p_minutes=m;msg='Replace the current schedule and open now for '+m+' minutes?'
 }
 if(mode==='schedule'){
  params.p_start=readTime('open');params.p_end=readTime('close')
  if(params.p_start>=params.p_end||params.p_end<=serverTime())throw Error('Choose a future closing time later than opening.')
  msg='Enable registration from '+stamp(params.p_start)+' to '+stamp(params.p_end)+'?'
 }
 if(!confirm(msg))return
 const result=await callSchool('event_window_save',params)
 ++gateSeq;rememberGate(result);reset();await load();toast('Registration settings saved')
}
async function deleteEvent(id){
 if(!admin()||page!=='events')return
 if(dirty&&!confirm('Discard unsaved event changes?'))return
 const params={...season,p_event_id:+id},r=await callSchool('event_delete',params)
 if(!confirm('Delete “'+r.title+'”?\nThis removes '+r.entries+' registrations, '+r.matches+' fixtures and '+r.results+' result rows from Sports Zone. Points and certificates will change. A database backup will be kept.'))return
 await callSchool('event_delete',{...params,p_confirm:r.token})
 await navigate('events');toast('Event deleted')
}

const pages={dashboard:'Overview',events:'Events',players:'Player registration',monitor:'Review entries',draw:'Lucky draw',results:'Results',schedule:'Schedule',points:'House points',certificates:'Certificates',staff:'In-charges',forms:'Registered players',rosters:'My House Registration',bulk:'Registration control',parents:'Parents Form',control:'Individual control'}
const sel=(id,label,arr,v,ph='')=>field(label,`<select id="${id}" name="${id}" required>${options(arr.map(x=>Array.isArray(x)?x:[x,x]),v,ph)}</select>`)
const table=(cols,rows)=>rows.length?`<div class="table-wrap"><table><thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`:showEmpty('No entries yet.')
const primary=(label,a,data={})=>button(label,a,data,'primary'), small=(label,a,data={})=>button(label,a,data,'sm')
const info=t=>'<div class="note info">'+t+'</div>', bar=(...x)=>'<div class="toolbar">'+x.join('')+'</div>'
const lookup=()=>state.events.find(e=>e.id===active),label=e=>e.name+' · '+e.from+' – '+e.to+' · '+e.category
function pick(list){let e=list.find(x=>x.id===active)||list[0];active=e?.id;return e}
function picker(list){return sel('event','Event',list.map(e=>[e.id,label(e)+' · '+types[e.type]+' · '+when(e)+' · #'+e.id]),active)}
function pairs(e){let [a,b]=e.wins;return [e.draw.slice(0,2),e.draw.slice(2),a&&b?[a,b]:[],a&&b?e.draw.filter(h=>h!==a&&h!==b):[]]}
const rounds=['Semi-final 1','Semi-final 2','Final','Third place']
function schedule(){
 return section('Event schedule',table(['Date & time','Event','Classes','Fixtures / winners'],[...state.events].sort((a,b)=>a.day.localeCompare(b.day)||a.time.localeCompare(b.time)).map(e=>[when(e),'<strong>'+esc(e.name)+'</strong><small>'+types[e.type]+' · '+e.category+'</small>',e.from+' – '+e.to,e.draw.length?pairs(e).map((p,i)=>rounds[i]+' · '+(p.join(' vs ')||'Pending')+(e.wins[i]?' → '+e.wins[i]:'')).join('<br>'):e.mode==='Knockout'?'Awaiting draw':'Direct event'])), 'Sports Week 2083 · Poush')
}
function dashboard(){return `<div class="hero"><div class="hero-content"><div class="eyebrow">२० पुस २०८३ · SPORTS ZONE</div><h1>Sports Week</h1><p>${state.events.length} events · 4 houses</p><div class="hero-actions">${button('+ Create event','new',{},'gold')}${button('Registration control','nav',{page:'bulk'},'ghost')+button('Review entries','nav',{page:'monitor'},'ghost')}</div></div><div class="hero-visual"><span>🏆</span></div></div>`+houseCards()+schedule()}
function events(){
 const e=state.events.find(x=>x.id===editing)||{from:'Class 4',to:'Class 5',type:'class',time:'10:00',day:'2083-09-20'}
 let input=(id,l,attr)=>field(l,`<input required name="${id}" value="${esc(e[id]??'')}" ${attr}>`)
 return title('Events','Set the date and time once. All teachers see the schedule.')+section(editing?'Edit event':'Create event',`<form id="create" class="form-grid three">
 ${input('name','Event name','maxlength="50" placeholder="e.g. Musical Chairs"')}${sel('type','Competition',Object.entries(types),e.type)}${sel('category','Category',['Mixed','Girls','Boys'],e.category)}
 ${sel('from','From',CLASSES,e.from)}${sel('to','To',CLASSES,e.to)}${sel('day','Event date · BS',calendar.filter(x=>x[0]>='2083-09-20'),e.day)}
 ${input('time','Start time · NPT','type="time"')}${sel('kind','Discipline',['Field','Track'],e.kind)}${sel('mode','Format',['Direct','Knockout'],e.mode)}
 ${input('size','Players per house','type="number" min="1" max="50"')}${input('subs','Substitutes per house','type="number" min="0" max="20"')}
 <div class="full">${info('Class-wise events need no registration. For House teams use Direct for relay or Knockout for matches. Keep each House event within one age group.')}</div>
 <div class="form-actions full"><button class="btn primary">${editing?'Save changes':'Create event'}</button>${editing?button('Cancel','new'):''}</div></form>`)+section('Programme',table(['Event','Format','Start',''],state.events.map(x=>[esc(label(x)),types[x.type],when(x),bar(small('Edit','edit',{id:x.id}),small('Delete','delete-event',{id:x.id}))])))
}
function adjust(){
 let t=$('#type').value
 for(let k of ['size','subs','mode','kind']){
 let el=$('#create').elements[k],hide=t!=='team'&&(k!=='kind'||t==='class')
 el.disabled=hide;el.parentElement.style.display=hide?'none':''
 if(k==='subs'&&!el.value)el.value='0'
 if(k==='size'&&!+el.value)el.value='5'
 }
}
function draw(){
 let list=state.events.filter(e=>e.mode==='Knockout'),e=pick(list)
 return title('Lucky draw','Sports management · Draw at any time. Fixtures appear on the schedule.')+section('Knockout',picker(list)+(e?info(when(e))+(e.draw.length?matches(e,false):primary('Generate lucky draw','generate')):''))
}
function matches(e,editable){
 return pairs(e).map((p,i)=>section(rounds[i],p.length?bar(p.map(houseTag).join(' vs '),editable?sel('win'+i,'Winner',p,e.wins[i],'Select winner')+small('Save winner','win',{i}):esc(e.wins[i]||'Pending')):'Waiting for semi-finals')).join('')
}
function closeCertificate(){$('#certificateModal').hidden=true;$('#certificatePreview').replaceChildren();previewCert=null;}
$('#closeCert').addEventListener('click',closeCertificate);
$('#printOneCert').addEventListener('click',()=>{if(role==='admin'&&previewCert)printCertificates([previewCert]);});
$('#menuButton').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
let schoolLogo,callSchool,exit,access,role,page='',active='',editing='',house='',cls='',draft=null,busy=false,toastTimer,previewCert,certSelected=new Set(),state={events:[]},board,staffData,certs=[],optionsData,playerData,version,issuesOnly=false,dirty=false
const season={p_season:1}, grade=c=>classIndex(c)-2, cname=n=>CLASSES[n+2],admin=()=>access.manager
const slots=['junior_a','junior_b','middle_a','middle_b','senior_a','senior_b',...houses]
const slotLabel=s=>houses.includes(s)?s+' House':groups[Math.floor(slots.indexOf(s)/2)]+' · '+s.slice(-1).toUpperCase()
const myHouses=()=>houses.filter(h=>admin()||access.slots.includes(h))
const permits=c=>admin()||access.slots.some(s=>slots.slice(2*group(c),2*group(c)+2).includes(s))
const allowed=()=>Object.keys(pages).filter(k=>k==='parents'?access.owner===true:admin()||['schedule','points'].includes(k)||['players','rosters'].includes(k)&&myHouses().length||k==='results'&&CLASSES.some(permits))
const scoreboard=()=>({rows:board.standings}), certificates=()=>certs, fixtures=['semi1','semi2','final','third']
function eventRow(x){
 const m=fixtures.map(k=>x.matches.find(a=>a.fixture===k))
 return {id:String(x.id),name:x.title,type:x.event_type,from:cname(x.grade_from),to:cname(x.grade_to),category:x.category,day:x.date_bs,time:x.start_time.slice(0,5),kind:x.discipline||'Field',size:x.players,subs:x.substitutes,mode:x.knockout?'Knockout':'Direct',matches:x.matches,draw:m.slice(0,2).flatMap(a=>a?[a.side_a,a.side_b]:[]),wins:m.map(a=>a?.winner)}
}
function points(){
 return title('House standings','First +15 · Second +10 · Third +5')+houseCards()+section('Points by event',table(['Event','Group','House','Place','Points'],board.awards.map(x=>[esc(x.title),x.grade==null?cname(x.grade_from)+' – '+cname(x.grade_to):cname(x.grade),houseTag(x.house),x.position_no,x.points])))
}
function staff(){
 const row=(s,v,isMain=false)=>bar(sel('staff'+s,slotLabelSafe(s),[...(isMain?[['','No main in-charge']]:[]),...staffData.staff.map(x=>[String(x.id),x.name])],String(v??''),isMain?'':'Choose staff'),primary('Save','assign',{s}))
 const slotLabelSafe=s=>s==='main'?'Main Sports In-charge':slotLabel(s)
 return title('In-charges','Appointments apply only to Sports Week 2083.')+(access.owner?section('Main Sports In-charge',info('Full Sports Zone access. Only the school Admin can change this appointment. Select No main in-charge to clear it.')+row('main',access.main_staff_id,true)+(access.main_staff_id&&!staffData.staff.some(x=>x.id===access.main_staff_id)?info('Previously assigned staff member is no longer eligible. Choose a replacement or clear.'):'')):'')+section('Sports & House duties',slots.map(s=>row(s,staffData.assignments.find(x=>x.slot===s)?.staff_id)).join(''))
}
async function assign(s){
 let v=$('#staff'+s).value
 if(!v&&s!=='main')throw Error('Choose a staff member')
 if(!confirm('Save '+(s==='main'?'Main Sports In-charge':slotLabel(s))+' — '+(v?staffData.staff.find(x=>x.id===+v).name:'remove appointment')+'?'))return
 if(s==='main')await callSchool('main_set',{...season,p_staff:v?+v:null,p_expected:access.main_staff_id})
 else await callSchool('assign',{...season,p_slot:s,p_staff:+v})
 await load();toast('Appointment saved')
}
async function create(form){
 let x=Object.fromEntries(new FormData(form))
 await callSchool('event_save',{...season,p_title:x.name,p_type:x.type,p_from:grade(x.from),p_to:grade(x.to),p_date_bs:x.day,p_time:x.time,p_category:x.category,p_discipline:x.kind||null,p_players:+x.size||null,p_subs:+x.subs||0,p_knockout:x.mode==='Knockout',p_event_id:editing?+editing:null})
 editing='';dirty=false;await load();toast('Schedule saved')
}
const same=(a,b)=>a.student_key===b.student_key&&a.source_table===b.source_table
function players(){
 const list=state.events.filter(e=>e.type!=='class'),e=lookup()
 if(!e)return showEmpty('No House events scheduled.')
 return title('Player registration','Tick players across classes and submit once.',button(admin()?'Registration control':'My House Registration','nav',{page:admin()?'control':'rosters'}))+section(house+' House · '+e.kind,bar(picker(list),sel('house','House',myHouses(),house),sel('cls','Class',eventClasses(e),cls))+info((e.size?e.size+' starters + up to '+e.subs+' substitutes in selection order':'Individual event')+' · '+e.category+' · '+when(e)+(e.category!=='Mixed'?' · Check eligibility manually.':'')))+
 '<div class="two-col">'+section(cls+' students','<div class="person-grid">'+playerData.students.map((s,i)=>`<label class="person"><input class="check player" type="checkbox" value="${i}" ${draft.some(x=>same(s,x))?'checked':''}><div>${esc(s.student_name)}<small>${esc(s.student_key)}</small></div></label>`).join('')+'</div>')+
 section('Selected · '+draft.length,draft.map((s,i)=>bar(esc(s.student_name||s.student_key)+' · '+cname(s.grade)+(e.size&&i>=e.size?' (sub)':''),small('Remove','remove',{i}))).join('')+bar(primary('Submit registration','submit'),button('Discard','refresh'),admin()?button('Player forms','nav',{page:'forms'}):''),'Saved: '+playerData.saved.length)+'</div>'
}
// Registration forms use the manager's existing review and schedule permissions.
let formRows=[],visibleRows=[]
function formList(){
 const term=$('#formSearch').value.trim().toLowerCase(),gradeFilter=$('#formGrade').value
 const eventId=$('#formEvent').value,h=$('#formHouse').value
 const matches=x=>(!eventId||String(x.event_id)===eventId)&&(!h||x.house===h)
 const warning=s=>s.over_limit||s.duplicate_event||s.multiple_houses||s.missing_student
 visibleRows=formRows.filter(s=>(!eventId&&!h||s.entries.some(matches))&&(!$('#formFlag').value||warning(s))).filter(s=>(!gradeFilter||String(s.grade)===gradeFilter)&&[s.student_name,s.student_key,...s.entries.map(x=>x.title+' '+x.house)].join(' ').toLowerCase().includes(term))
 $('#formTotals').textContent=visibleRows.length+' of '+formRows.length+' students · '+visibleRows.reduce((n,s)=>n+s.entries.filter(matches).length,0)+' matching entries · '+visibleRows.filter(warning).length+' to review'
 $('#formTable').innerHTML=table(['Student','Class','Registered events','Review','Action'],visibleRows.map((s,i)=>[esc(s.student_name||'Missing student')+'<small>'+esc(s.student_key)+'</small>',esc(cname(s.grade)),s.entries.map(x=>{const e=state.events.find(e=>e.id===String(x.event_id));const line=esc(x.title)+' · '+esc(e?.category)+' · '+esc(x.house);return matches(x)?'<strong>'+line+'</strong>':line}).join('<br>'),[s.over_limit&&'Over limit',s.duplicate_event&&'Duplicate',s.multiple_houses&&'Multiple houses',s.missing_student&&'Missing student'].filter(Boolean).join('<br>')||'OK',s.missing_student||!s.student_name?'Review student':small('Print form','one-form',{i})]))
 const b=$('[data-action="all-forms"]')
 b.disabled=!visibleRows.length
 b.textContent='Print visible ('+visibleRows.length+')'
}
async function forms(){
 formRows=(await callSchool('review',season)).sort((a,b)=>a.grade-b.grade||String(a.student_name).localeCompare(String(b.student_name)))
 return title('Player forms','One consent form per student, including every saved House event.')+
 section('Registered students',bar(field('Find player, ID, event or House','<input id="formSearch" type="search" placeholder="Search registrations">'),sel('formGrade','Class',[['','All classes'],...CLASSES.slice(4).map(c=>[String(grade(c)),c])],''),sel('formEvent','Event',[['','All events'],...state.events.filter(e=>e.type!=='class').map(e=>[e.id,label(e)])],''),sel('formHouse','House',[['','All houses'],...houses.map(h=>[h,h])],''),sel('formFlag','Review',[['','All players'],['issues','Warnings only']],''),primary('Print visible','all-forms'))+'<strong id="formTotals"></strong>'+info('Filters select students. Each printed consent form includes all their events.')+
 info('Check registration warnings before signing. Preview opens in a new tab. Choose A4 portrait and turn off browser headers and footers.')+'<div id="formTable"></div>')
}
const formKey=s=>JSON.stringify([s.source_table,s.student_key])
async function openForms(selected){
 if(!admin()||!selected.length)return
 const win=window.open('','_blank')
 if(!win)throw Error('Allow pop-ups for this website and try again.')
 try{
 win.document.body.textContent='Checking saved registrations…'
 const [rows,events]=await Promise.all([callSchool('review',season),callSchool('schedule',season)])
 const roster=new Map(rows.map(r=>[formKey(r),r])),calendar=new Map(events.map(e=>[String(e.id),e]))
 const pages=selected.map(prev=>{
 const s=roster.get(formKey(prev))
 if(!s||!s.student_name||s.missing_student||s.grade!==prev.grade||JSON.stringify(s.entries)!==JSON.stringify(prev.entries))throw Error('A registration is missing or changed. Refresh Player forms and review before printing.')
 const games=s.entries.map(x=>{
 const e=calendar.get(String(x.event_id))
 if(!e||x.grade!==s.grade)throw Error('Check class and schedule for '+s.student_name+' before printing.')
 return {...x,e}
 }).sort((a,b)=>(a.e.date_bs+a.e.start_time).localeCompare(b.e.date_bs+b.e.start_time))
 return consentSheet(s,games)
 }).join('')
 if(win.closed)return
 win.document.open()
 win.document.write(consentDocument(pages,selected.length))
 win.document.close()
 const doc=win.document
 doc.querySelector('#printForms').onclick=()=>win.print()
 doc.querySelector('#closeForms').onclick=()=>win.close()
 await Promise.race([Promise.all([...doc.images].map(im=>im.decode().catch(()=>im.remove()))),new Promise(resolve=>setTimeout(resolve,1600))])
 for(const im of [...doc.images])if(!im.naturalWidth)im.remove()
 await doc.fonts.ready
 for(const sheet of doc.querySelectorAll('.sheet')){
   if(sheet.offsetHeight>1050)sheet.classList.add('compact')
 }
 doc.querySelector('#printForms').disabled=false
 }catch(err){if(!win.closed)win.close();throw err}
}
function consentSheet(s,games){
 const rows=games.map(({e,house,is_substitute},i)=>`<tr><td>${i+1}</td><td><b>${esc(e.title)}</b><small>${e.event_type==='team'?'Team':'Individual'} · ${esc(e.category)}${is_substitute?' · Substitute':''}</small></td><td>${esc(house)}</td><td>${npDigits(e.date_bs)}</td><td>${esc(fmtTime(e.start_time.slice(0,5)))}</td></tr>`).join('')
 return `<article class="sheet"><header><div class="seal">SA<img src="${esc(schoolLogo)}" alt=""></div><div><h1>St. Augustine Academic Foundation</h1><div class="kicker">ANNUAL SPORTS WEEK &nbsp; / &nbsp; 2083 B.S.</div></div></header>
 <h2>Player Registration &amp; Parental Consent</h2>
 <div class="identity"><div><small>Student name</small><strong>${esc(s.student_name)}</strong></div><div><small>Class</small><strong>${esc(cname(s.grade))}</strong></div><div><small>Student ID</small><strong>${esc(s.student_key)}</strong></div></div>
 <h3>Registered events <em>${games.length} total</em></h3>
 <table><thead><tr><th style="width:8%">No.</th><th style="width:36%">Event</th><th style="width:16%">House</th><th style="width:22%">Date (B.S.)</th><th style="width:18%">Time (NPT)</th></tr></thead><tbody>${rows}</tbody></table>
 <section lang="ne"><h3>अभिभावकको मञ्जुरीनामा</h3>
 <p>म आफ्नो छोरा/छोरीलाई यस खेलकुद प्रतियोगितामा सहभागी गराउन पूर्ण सहमत छु। मेरो छोरा/छोरी यस प्रतियोगितामा सहभागी हुन योग्य रहेको र खेलकुद गतिविधिमा सहभागी हुँदा हुन सक्ने सामान्य जोखिमप्रति जानकार रही उहाँको सहभागिताका लागि मेरो पूर्ण मञ्जुरी रहेको व्यहोरा अनुरोध गर्दछु। साथै, प्रतियोगिताका नियम तथा अनुशासन पालना गर्ने प्रतिबद्धता व्यक्त गर्दछु।</p>
 <div class="pair"><div>अभिभावकको नाम: <i></i></div><div>सम्पर्क नं.: <i></i></div></div>
 <div class="pair"><div>अभिभावकको हस्ताक्षर: <i></i></div><div>मिति: <i></i></div></div>
 <div class="sigs"><div>विद्यार्थीको हस्ताक्षर<small>Student</small></div><div>इन्चार्जको हस्ताक्षर<small>In-charge</small></div><div>प्रधानाध्यापकको हस्ताक्षर<small>Principal</small></div></div></section></article>`
}
function consentDocument(pages,count){
 return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sports Week 2083 • Player consent</title><style>
 @page{size:A4 portrait;margin:12mm 15mm}*{box-sizing:border-box}body{margin:0;background:#e8eef4;color:#17304b;font:11pt Arial,sans-serif}
 nav{position:sticky;top:0;z-index:3;padding:12px;background:#13385b;color:white;display:flex;align-items:center;gap:12px;justify-content:center}button{border:0;border-radius:6px;padding:10px 16px;font-weight:bold;cursor:pointer}#printForms{background:#ffda8b;color:#152d4d}
 .sheet{background:white;width:210mm;margin:6mm auto;padding:12mm 15mm;break-after:page}.sheet:last-child{break-after:auto}
 header{display:flex;align-items:center;gap:5mm;border-bottom:1mm solid #183d60;padding-bottom:5mm}.seal{position:relative;display:grid;place-items:center;height:19mm;width:19mm;flex:none;color:#896322;border:1px solid #c19c57;border-radius:50%;font:bold 19pt Georgia}.seal img{position:absolute;inset:-1px;width:20mm;height:20mm;object-fit:contain;background:white}
 h1{font:bold 19pt Georgia,serif;margin:0 0 2mm}.kicker{font-size:10pt;letter-spacing:1.6px;color:#866021;font-weight:bold}h2{font-size:16pt;margin:6mm 0 5mm}
 .identity{display:grid;grid-template-columns:2fr .85fr 1fr;padding:4mm 3mm;background:#f1f5f9;border-block:1px solid #bbcbd7;gap:4mm;overflow-wrap:anywhere}
 small{display:block;font:9pt Arial;color:#496078;margin:1.2mm 0}.identity small{margin:0 0 2mm;text-transform:uppercase;font-size:8pt;letter-spacing:.7px}.identity strong{font-size:12pt}
 h3{margin:6mm 0 3mm;font-size:12pt}em{float:right;font:10pt Arial;color:#50667c}
 table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:10.5pt}td,th{padding:2.1mm;border:1px solid #b7c5d0;text-align:left;overflow-wrap:anywhere}td:first-child{text-align:center}th{background:#1c405f;color:white;font-size:10pt}tr,section{break-inside:avoid}
 section{font:12pt/1.7 'Noto Sans Devanagari','Nirmala UI','Mangal',sans-serif;margin-top:6mm;border-top:.6mm solid #b99045;color:#182e43}
 section h3{text-align:center;font-size:15pt;margin:4mm 0 1mm}p{margin:0 0 5mm;text-align:justify}
 .pair{display:grid;grid-template-columns:1.25fr 1fr;gap:8mm;margin-top:7mm}.pair div{display:flex;font-weight:600;align-items:baseline}i{flex:1;border-bottom:1px dotted #354d63;margin-left:2mm}
 .sigs{display:flex;justify-content:space-between;margin-top:21mm;text-align:center;font-weight:600;font-size:11pt}.sigs div{width:30%;border-top:1px solid #38536c;padding-top:2mm}
 .compact td{padding:1mm 2mm}.compact .sigs{margin-top:14mm}.compact section{font-size:11pt;line-height:1.55}
 @media print{nav{display:none}body{background:white;print-color-adjust:exact;-webkit-print-color-adjust:exact}.sheet{padding:0;margin:0;width:100%}}
 </style></head><body><nav><b>${count} form${count===1?'':'s'}</b><button id="printForms" disabled>Print / Save PDF</button><button id="closeForms">Close</button></nav>${pages}</body></html>`
}

let reportRows=[]
function rosterTable(r){
 return table(['No.','Student','Class','Role'],r.saved.map((s,i)=>[i+1,esc(s.student_name||s.student_key),esc(cname(s.grade)),r.e.type==='single'?'Individual':s.is_substitute?'Substitute':'Starter']))
}
async function rosters(){
 const manager=admin(),list=state.events.filter(e=>e.type!=='class'),assigned=myHouses()
 reportRows=[]
 if(!assigned.length||!list.length)return showEmpty('No House events scheduled.')
 if(!assigned.includes(house))house=assigned[0]
 const event=pick(list)
 const rows=manager?assigned.map(h=>({e:event,h})):list.map(e=>({e,h:house}))
 // Only request authorized rosters. Keep the saved players, not the class directory.
 for(let i=0;i<rows.length;i+=4){
  await Promise.all(rows.slice(i,i+4).map(async r=>{
   const data=await callSchool('players',{p_event_id:+r.e.id,p_house:r.h,p_grade:grade(r.e.from)})
   r.saved=data.saved
  }))
 }
 reportRows=rows
 if(manager){
  const count=rows.reduce((n,r)=>n+r.saved.length,0)
  return title('Event player lists','Choose a House event to view all four Houses.')+
   section(event.name,bar(picker(list),count?primary('Print event list','print-event'):'')+info(when(event)+' · '+count+' registered players'))+
   rows.map(r=>section(r.h+' House · '+r.saved.length,r.saved.length?rosterTable(r):info('Pending'))).join('')
 }
 return title('My House Registration','Saved registrations only. Refresh to check for updates.')+
  section(house+' House',(assigned.length>1?sel('house','House',assigned,house):'')+
   table(['Event','Classes','Players','Status','Details'],rows.map(({e,saved},i)=>[
    '<strong>'+esc(e.name)+'</strong><small>'+esc(e.category+' · '+when(e))+'</small>',esc(e.from+' – '+e.to),saved.length,
    saved.length?'Submitted':'Pending',saved.length?small('View Details','roster-detail',{i}):'—'
   ])))+'<div id="rosterDetails"></div>'
}
function printEvent(){
 if(!admin()||page!=='rosters'||!reportRows.length||reportRows.some(r=>r.e.id!==active))return
 const e=reportRows[0].e
 const win=window.open('','_blank')
 if(!win)throw Error('Allow pop-ups for this website and try again.')
 win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(e.name)} - Player list</title>
 <style>@page{size:A4 portrait;margin:14mm}body{font:11pt Arial,sans-serif;color:#18314b;max-width:185mm;margin:auto}header{text-align:center;border-bottom:2px solid;padding:12px}h1{font-size:17pt;margin:6px}h2{font-size:13pt;margin:16px 0 5px;break-after:avoid}section{break-inside:avoid}table{border-collapse:collapse;width:100%}td,th{border:1px solid #8091a2;text-align:left;padding:5px;overflow-wrap:anywhere}td:first-child{width:7%}td:nth-child(2){width:46%}tr{break-inside:avoid}button{padding:9px 20px;margin:12px auto;display:block}@media print{button{display:none}}</style></head><body>
 <button>Print / Save PDF</button><header>St. Augustine Academic Foundation · Sports Week 2083<h1>${esc(e.name)} · Player list</h1>${esc(e.from+' – '+e.to+' · '+e.category+' · '+when(e))}</header>
 ${reportRows.map(r=>'<section><h2>'+esc(r.h)+' House · '+r.saved.length+'</h2>'+(r.saved.length?rosterTable(r):'Pending')+'</section>').join('')}</body></html>`)
 win.document.close()
 win.document.querySelector('button').onclick=()=>win.print()
}

async function monitor(){
 let rows=await callSchool('review',season)
 return title('Registration review','Warnings do not block registration. Select an entry to edit its roster.',bar(button(issuesOnly?'Show all':'Issues only','filter'),primary('Player forms','nav',{page:'forms'})))+section('Players',table(['Name','Field','Track','Total','Review','Edit roster'],rows.filter(x=>!issuesOnly||x.over_limit||x.duplicate_event||x.multiple_houses||x.missing_student).map(x=>[esc(x.student_name||x.student_key)+'<small>'+esc(cname(x.grade))+'</small>',x.field_count,x.track_count,x.total,[x.over_limit&&'Over limit',x.multiple_houses&&'Multiple houses',x.duplicate_event&&'Duplicate event',x.missing_student&&'Missing student'].filter(Boolean).map(m=>status(m,'warn')).join(' ')||'OK',x.entries.map(a=>small(a.title+' · '+a.house,'review',{id:a.event_id,h:a.house,c:cname(a.grade)})).join(' ')])))
}
async function results(){
 const list=state.events.filter(x=>eventClasses(x).some(permits)),e=pick(list)
 if(!e)return showEmpty('No events for this group.')
 let cs=eventClasses(e).filter(permits);if(!cs.includes(cls))cls=cs[0]
 const team=e.type==='team'
 let head=title('Results',types[e.type]+' · '+when(e))+section('Competition',bar(picker(list),team?'':sel('cls','Class',cs,cls)))
 if(e.mode==='Knockout')return head+(e.draw.length?matches(e,true):info('Waiting for the lucky draw.'))
 optionsData=await callSchool('result_options',{p_event_id:+active,p_grade:team?11:grade(cls)})
 const arr=optionsData.options.map((o,i)=>[String(i),o.label+(o.house&&!team?' · '+o.house:'')+(!team?' · '+o.key[1]:'')])
 return head+section('Podium',info(e.type==='class'?'Class list · No registration or House points.':'Registered competitors · 15 / 10 / 5 points.')+'<div class="form-grid three">'+['First','Second','Third'].map((n,i)=>sel('place'+i,n,arr,String(optionsData.options.findIndex(o=>JSON.stringify(o.key)===JSON.stringify(optionsData.saved[i]))),'Choose')).join('')+'</div>'+bar(primary('Save result','result'))+(arr.length<3?info('Three eligible competitors are required.'):''))
}
// Parent participation is completely separate from student events and results.
async function parentsPage(){
 if(access.owner!==true)return showEmpty('Only School Admin can view parent contact information.');
 const response=await callSchool('parent_list',{});
 if(!response||!Array.isArray(response.rows))throw Error('Parent registration unavailable.');
 const list=(key)=>{const rows=response.rows.filter(r=>r[key]===true);return table(['SN','Parent Name','Student Name','Phone Number'],rows.map((r,i)=>[i+1,esc(r.parent_name),esc(r.student_name),esc(r.phone)]))};
 const volleyball=response.rows.filter(r=>r.volleyball===true).length,musical=response.rows.filter(r=>r.musical_chair===true).length;
 return title('Parents Form','Sports Week 2083 · Parent participation')+
 section('Registration',bar(status(response.enabled?'OPEN':'CLOSED',response.enabled?'green':'red'),button(response.enabled?'Close registration':'Open registration','parent-gate',{s:response.enabled?'off':'on'},'primary')), 'Unique registrations: '+response.rows.length)+
 section('🏐 Volleyball ('+volleyball+')',list('volleyball'))+
 section('🪑 Musical Chair ('+musical+')',list('musical_chair'));
}
async function load(){
 access=await callSchool('access',season);role=admin()?'admin':'staff'
 if(!allowed().includes(page))page=allowed()[0]
 $('#who').textContent=(access.owner?'School Admin':admin()?'Main Sports In-charge':access.slots.map(slotLabel).join(' · ')||'Staff')
 $('#nav').innerHTML=allowed().map(k=>`<button class="nav-btn ${page===k?'active':''}" data-action="nav" data-page="${k}"><span>${['▦','◈','＋','◎','⚄','✓','◷','★','▤','♙','✎','☷','◷','♧','◷'][Object.keys(pages).indexOf(k)]}</span><span>${k==='rosters'&&admin()?'Event player lists':pages[k]}</span></button>`).join('')
 if(['schedule','dashboard','players','rosters','events','draw','results','control','bulk','forms'].includes(page))state.events=(await callSchool('schedule',season)).map(eventRow)
 if(['points','dashboard'].includes(page))board=await callSchool('leaderboard',season)
 if(page==='staff')staffData=await callSchool('staff',season)
 let extra=''
 if(page==='certificates'){
 const response=await callSchool('certificates',season)
 certs=response.certificates.filter(x=>x.ready).map(x=>({key:x.certificate_key,event:x.event_name,student:x.student_name,className:x.class_name,position:x.position_label,house:x.house,date:x.date_bs}))
 if(response.review_count)extra=section('Review before printing',table(['Event','Student','Issue'],response.certificates.filter(x=>!x.ready).map(x=>[esc(x.event_name),esc(x.student_name||x.house),esc(x.issue)])))
 }
 if(page==='players'){
 let e=pick(state.events.filter(x=>x.type!=='class'))
 if(e){
 if(!myHouses().includes(house))house=myHouses()[0]
 if(!eventClasses(e).includes(cls))cls=e.from
 let data=await callSchool('players',{p_event_id:+active,p_house:house,p_grade:grade(cls)})
 if(draft===null){draft=data.saved.slice();version=data.version}
 playerData=data
 }
 }
 if(page==='control')pick(state.events.filter(e=>e.type!=='class'))
 const showGate=['control','players'].includes(page)&&!!active
 gate=null; ++gateSeq
 if(showGate)await syncGate()
 const body=await ({bulk,control,dashboard,points,schedule,events,staff,monitor,forms,rosters,players,results,draw,parents:parentsPage,certificates:certPage})[page]()
 $('#content').innerHTML=(showGate?banner():'')+extra+body;tick()
 if(page==='bulk'){if($('#bulkTable')){toggleStart();drawBulk()}}
 if(page==='events')adjust();if(page==='forms')formList()
}
window.zoneCanLeave=()=>!busy&&(!dirty||confirm('Discard unsaved changes?'))
async function work(fn){
 if(busy)return
 busy=true;$('#content').inert=true;$('#content').setAttribute('aria-busy','true')
 try{await fn()}catch(err){
 const msg=err.message||'Unable to load Sports Zone.'
 if(!$('#content').innerHTML.trim()||/denied|only|session|access|sign in|unavailable/i.test(msg))$('#content').innerHTML=showEmpty(msg)
 else alert(msg)
 }finally{busy=false;$('#content').inert=false;$('#content').removeAttribute('aria-busy')}
}
function reset(){dirty=false;draft=null;certSelected.clear();editing=''}
async function navigate(k,id='',h='',c=''){
 reset();page=k;active=id;house=h;cls=c;$('.sidebar').classList.remove('open');$('#content').innerHTML='';scrollTo(0,0);await load()
}
async function handle(b){
 const {action:a,page:k,id,h,c,s,i}=b.dataset,e=lookup()
 if(['nav','refresh','edit','new','review'].includes(a)&&dirty&&!confirm('Discard unsaved changes?'))return
 switch(a){
 case 'choose':chosen=new Set(shownEvents().filter(e=>windows.has(e.id)).map(e=>e.id));return drawBulk()
 case 'clear-batch':chosen.clear();return drawBulk()
 case 'batch':return applyBatch(s)
 case 'see-players':await navigate('forms');$('#formEvent').value=id;return formList()
 case 'parent-gate':{
  if(!access.owner||page!=='parents')return;
  if(!confirm(s==='on'?'Open parent registration?':'Close parent registration? Existing names remain saved.'))return;
  await callSchool('parent_gate',{p_enabled:s==='on'});await load();toast('Parent registration updated');return
 }
 case 'refresh':return navigate(page,active,house,cls)
 case 'nav':return navigate(k)
 case 'new':return navigate('events')
 case 'gate':return changeGate(s)
 case 'delete-event':return deleteEvent(id)
 case 'edit':reset();editing=id;await load();scrollTo(0,0);return
 case 'assign':return assign(s)
 case 'print-event':return printEvent()
 case 'roster-detail':{
  const r=reportRows[+i]
  if(page!=='rosters'||!r||!myHouses().includes(r.h))return
  const panel=$('#rosterDetails')
  panel.innerHTML=section(r.e.name+' · '+r.h+' House',rosterTable(r),r.e.category+' · '+when(r.e))
  panel.scrollIntoView({block:'nearest'});return
 }
 case 'one-form':return openForms([visibleRows[+i]])
 case 'all-forms':return openForms(visibleRows)
 case 'filter':issuesOnly=!issuesOnly;return load()
 case 'review':return navigate('players',id,h,c)
 case 'remove':draft.splice(+i,1);dirty=true;$('#content').innerHTML=banner()+players();tick();return
 case 'submit':
 if(!admin()&&!canEnter())throw Error('Registration is closed.')
 if(!confirm('Save '+draft.length+' players for '+house+' House in '+e.name+'? This replaces the saved list for this entry.'))return
 await callSchool('register',{p_event_id:+active,p_house:house,p_version:version,p_players:draft.map(({source_table,student_key})=>({source_table,student_key}))})
 reset();await load();toast('Registration saved');return
 case 'generate':
 if(!confirm('Publish the draw for '+e.name+'?'))return
 await callSchool('draw',{p_event_id:+active});await load();toast('Draw published');return
 case 'win':{
 const winner=$('#win'+i).value,change=!!e.wins[i]&&e.wins[i]!==winner
 if(!winner)throw Error('Choose a winner')
 const clear=change&&+i<2&&!!(e.wins[2]||e.wins[3])
 if(clear&&!admin())throw Error('Ask a Sports manager to correct this semi-final.')
 if(!confirm(clear?'Changing this semi-final clears BOTH medal matches and the saved podium. Continue?':'Save '+winner+' House as '+rounds[i]+' winner?'))return
 await callSchool('match_save',{p_event_id:+active,p_fixture:fixtures[i],p_winner:winner,p_expected:e.matches,p_confirm_change:change,p_confirm_reset:clear})
 break}
 case 'result':{
 const p=[0,1,2].map(n=>optionsData.options[$('#place'+n).value]?.key)
 if(p.some(x=>!x))throw Error('Select all three places.')
 if(optionsData.saved.length&&!confirm('Replace the saved podium for this competition?'))return
 await callSchool('result_save',{p_event_id:+active,p_grade:optionsData.grade,p_places:p,p_expected:optionsData.saved,p_confirm_change:!!optionsData.saved.length})
 break}
 case 'select-certs':certSelected=new Set(certs.map(x=>x.key));return renderCerts()
 case 'clear-certs':certSelected.clear();return renderCerts()
 case 'print-certs':return printCertificates(certs.filter(x=>certSelected.has(x.key)))
 case 'preview-cert':{
 previewCert=certs.find(x=>x.key===id)
 let frame=document.createElement('iframe');frame.title='Certificate';frame.srcdoc=certificateDoc([previewCert]);$('#certificatePreview').replaceChildren(frame);$('#certificateModal').hidden=false;return}
 default:return
 }
 dirty=false;await load();toast('Result saved')
}
function renderCerts(){
 document.querySelectorAll('.cert-check').forEach(x=>x.checked=certSelected.has(x.value))
 const btn=$('[data-action="print-certs"]');btn.textContent='Print selected ('+certSelected.size+')';btn.disabled=!certSelected.size
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('[data-action]');if(!b||busy)return
 if(b.dataset.action==='exit'){if(window.zoneCanLeave())exit();return}
 work(()=>handle(b))
})
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.id==='create')work(()=>create(ev.target))})
document.addEventListener('input',ev=>{if(ev.target.closest('#bulkFilters')){chosen.clear();drawBulk();return}if(ev.target.id==='formSearch')formList();if(ev.target.closest('#create')||(page==='control'&&ev.target.id!=='event'))dirty=true})
document.addEventListener('change',ev=>{
 let t=ev.target,v=t.value
 if(page==='control'&&t.id!=='event')dirty=true
 if(t.id==='immediate')return toggleStart()
 if(t.matches('.gatePick')){if(t.checked)chosen.add(v);else chosen.delete(v);return selectionInfo()}
 if(['formGrade','formEvent','formHouse','formFlag'].includes(t.id))return formList()
 if(t.id==='type')return adjust()
 if(t.matches('.cert-check')){if(t.checked)certSelected.add(v);else certSelected.delete(v);return renderCerts()}
 if(t.matches('.player')){
 let y=$('.person-grid').scrollTop,s=playerData.students[+v]
 if(t.checked)draft.push(s);else draft=draft.filter(x=>!same(s,x))
 dirty=true;$('#content').innerHTML=banner()+players();tick();$('.person-grid').scrollTop=y;return
 }
 if(['event','cls','house'].includes(t.id)){
 const keep=t.id==='cls'&&page==='players'
 if(!keep&&!window.zoneCanLeave()){t.value=t.id==='event'?active:t.id==='cls'?cls:house;return}
 if(!keep)reset()
 if(t.id==='event'){active=v;cls=''}else if(t.id==='house')house=v;else cls=v
 $('#content').innerHTML='';work(load)
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCertificate();$('.sidebar').classList.remove('open')}})

document.getElementById('app').inert=true
window.startZone=(call,close,logo)=>{
 if(typeof call!=='function'||typeof close!=='function') return
 if(callSchool)return
 callSchool=call
 exit=close
 schoolLogo=logo
 document.getElementById('app').inert=false
 work(load)
}


}
const markup="<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>St. Augustine Sports Zone</title>\n<link rel=\"stylesheet\" href=\"sports.css?v=2083-bulk1\">\n</head>\n<body>\n<div id=\"app\">\n  <aside class=\"sidebar\">\n    <div class=\"brand\"><div class=\"brand-mark\">SA</div><div><strong>SPORTS ZONE</strong><small>ST. AUGUSTINE</small></div></div>\n    <div class=\"nav-label\">WORKSPACE</div><nav id=\"nav\"></nav>\n    <div class=\"side-bottom\"><div class=\"local-indicator\"><span></span> Sports Week \u00b7 2083</div><small>St. Augustine Academic Foundation</small></div>\n  </aside>\n  <main class=\"main\">\n    <header class=\"topbar\"><div><button class=\"mobile-menu\" id=\"menuButton\" type=\"button\" aria-label=\"Open menu\">\u2630</button><span class=\"school-name\">St. Augustine Academic Foundation</span></div>\n    <div class=\"role-picker\"><strong id=\"who\"></strong><button class=\"btn sm\" data-action=\"refresh\">Refresh</button><button class=\"btn sm\" data-action=\"exit\">Close</button></div></header>\n    <div id=\"content\" class=\"content\"></div>\n  </main>\n</div>\n<div id=\"toast\" class=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"certificateModal\" class=\"modal\" hidden>\n <div class=\"modal-panel\"><div class=\"modal-head\"><h2>Certificate preview</h2><button class=\"icon-btn\" id=\"closeCert\" type=\"button\" aria-label=\"Close\">\u00d7</button></div><div id=\"certificatePreview\"></div><div class=\"modal-actions\"><button class=\"btn primary\" id=\"printOneCert\" type=\"button\">Print certificate / PDF</button></div></div>\n</div>\n<script>" + "(" + sportsWorkspace.toString() + ")()" + "</script>\n</body>\n</html>\n"
let modal
function add(anchor,staff){
 const node=document.getElementById(anchor)
 if(!node)return
 const button=document.createElement('button')
 button.id=staff?'saSportsStaffEntry':'saSportsAdminEntry'
 button.type='button';button.className=node.className
 button.innerHTML=staff?'<span class="staff-dashboard-action-icon">\uD83C\uDFC6</span><span class="staff-dashboard-action-copy"><strong>Sports Zone</strong><small>Schedule &amp; house points</small></span><span class="staff-dashboard-action-arrow">\u2192</span>':'\uD83C\uDFC6 Sports Zone'
 if(staff)button.style.setProperty('background','linear-gradient(135deg,#0b4f82,#1976b8)','important')
 node.after(button)
 button.onclick=async()=>{
 if(modal)return
 try{
 const client=staff?initStaffSupabase():initStudentSupabase()
 if(!client||typeof client.rpc!=='function'||!client.auth)throw Error('School login connection unavailable. Reload the school dashboard and sign in again.')
 const uid=(await client.auth.getSession()).data.session?.user?.id
 if(!uid)throw Error('Sign in again to open Sports Zone.')
 if(modal)return
 const dialog=document.createElement('dialog'),frame=document.createElement('iframe')
 modal=dialog;dialog.style.cssText='border:0;margin:0;padding:0;width:100%;height:100%;max-height:none;max-width:none;background:white'
 frame.title='Sports Zone';frame.style.cssText='width:100%;height:100%;border:0;display:block'
 const prev=document.body.style.overflow

 let sub,disposed=false
 const cleanup=()=>{if(disposed)return;disposed=true;sub?.unsubscribe();dialog.remove();document.body.style.overflow=prev;if(modal===dialog)modal=null;button.focus()}
 const close=()=>{dialog.close();cleanup()}
 sub=client.auth.onAuthStateChange((event,session)=>{if(session?.user?.id!==uid)close()}).data.subscription
 dialog.onclose=cleanup
 dialog.oncancel=e=>{e.preventDefault();if(!frame.contentWindow.zoneCanLeave||frame.contentWindow.zoneCanLeave())close()}
 frame.onload=()=>{if(!dialog.open)return;if(typeof frame.contentWindow.startZone!=='function'){close();alert('Sports Zone files missing. Check sports.js and sports.css beside index.html.');return}
 frame.contentWindow.startZone(async(name,params)=>{
 if(!dialog.open||(await client.auth.getSession()).data.session?.user?.id!==uid)throw Error('Please sign in again.')
 const {data,error}=await client.rpc('sa_sports_'+name+'_v1',params)
 if(error)throw Error(error.message)
 return data
 },close,logo)}
 frame.srcdoc=markup;dialog.append(frame);document.body.append(dialog);dialog.showModal();document.body.style.overflow='hidden'
 }catch(e){if(modal)modal.close();modal=null;alert(e.message)}
 }
}
add('saRewardsAdminEntry',false);add('saRewardsStaffEntry',true)
})()
