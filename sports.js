(()=>{
'use strict'
function runSports(){
(function sportsWorkspace(){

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
 ${input('time','Start time · NPT','type="time"')}${sel('kind','Discipline',['Field','Track','Open'],e.kind)}${sel('mode','Format',['Direct','Knockout'],e.mode)}
 ${input('size','Players per house','type="number" min="1" max="50"')}${input('subs','Substitutes per house','type="number" min="0" max="20"')}
 <div class="full">${info('Class-wise events need no registration. For House teams use Direct for relay or Knockout for matches. Open events do not count toward the Track and Field limit. Keep each House event within one age group.')}</div>
 <div class="form-actions full"><button class="btn primary">${editing?'Save changes':'Create event'}</button>${editing?button('Cancel','new'):''}</div></form>`)+section('Programme',table(['Event','Format','Start',''],state.events.map(x=>[esc(label(x)),types[x.type]+(x.type==='class'?'':' · '+esc(x.kind)),when(x),bar(small('Edit','edit',{id:x.id}),small('Delete','delete-event',{id:x.id}))])))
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
let readPortrait,schoolLogo,callSchool,exit,access,role,page='',active='',editing='',house='',cls='',draft=null,busy=false,toastTimer,previewCert,certSelected=new Set(),state={events:[]},board,staffData,certs=[],optionsData,playerData,version,issuesOnly=false,dirty=false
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
 return title('Player registration','Tick players across classes and submit once.',button(admin()?'Registration control':'My House Registration','nav',{page:admin()?'control':'rosters'}))+section(house+' House · '+e.kind,bar(picker(list),sel('house','House',myHouses(),house),sel('cls','Class',eventClasses(e),cls))+info((e.size?e.size+' starters + up to '+e.subs+' substitutes in selection order':'Individual event')+' · '+e.category+' · '+when(e)+(e.kind==='Open'?' · Excluded from the Track and Field limit.':'')+(e.category!=='Mixed'?' · Check eligibility manually.':'')))+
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
 $('#formTable').innerHTML=table(['Student','Class','Registered events','Review','Action'],visibleRows.map((s,i)=>[esc(s.student_name||'Missing student')+'<small>'+esc(s.student_key)+'</small>',esc(cname(s.grade)),s.entries.map(x=>{const e=state.events.find(e=>e.id===String(x.event_id));const line=esc(x.title)+(x.discipline==='Open'?' (Open)':'')+' · '+esc(e?.category)+' · '+esc(x.house);return matches(x)?'<strong>'+line+'</strong>':line}).join('<br>'),[s.over_limit&&'Over limit',s.duplicate_event&&'Duplicate',s.multiple_houses&&'Multiple houses',s.missing_student&&'Missing student'].filter(Boolean).join('<br>')||'OK',s.missing_student||!s.student_name?'Review student':small('Print form','one-form',{i})]))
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
 const people=[]
 const pages=selected.map(prev=>{
 const s=roster.get(formKey(prev))
 if(!s||!s.student_name||s.missing_student||s.grade!==prev.grade||JSON.stringify(s.entries)!==JSON.stringify(prev.entries))throw Error('A registration is missing or changed. Refresh Player forms and review before printing.')
 const games=s.entries.map(x=>{
 const e=calendar.get(String(x.event_id))
 if(!e||x.grade!==s.grade)throw Error('Check class and schedule for '+s.student_name+' before printing.')
 return {...x,e}
 }).sort((a,b)=>(a.e.date_bs+a.e.start_time).localeCompare(b.e.date_bs+b.e.start_time))
 people.push(s)
 return consentSheet(s,games)
 }).join('')
 if(win.closed)return
 win.document.open()
 win.document.write(consentDocument(pages,selected.length))
 win.document.close()
 const doc=win.document
 doc.querySelector('#printForms').onclick=()=>win.print()
 doc.querySelector('#closeForms').onclick=()=>win.close()
 const boxes=[...doc.querySelectorAll('.portrait')]
 const meter=doc.createElement('span')
 doc.querySelector('nav').append(meter)
 let loaded=0,done=0
 meter.textContent='Loading photos…'
 await pool(people.map((s,i)=>({s,i})),async({s,i})=>{
  if(win.closed)return
  const id=String(s.student_key??'').trim()
  let url,timer,expired=false
  try{
   const img=await Promise.race([(async()=>{
    const blob=await readPortrait(id)
    if(!blob||expired||win.closed)return
    url=win.URL.createObjectURL(blob)
    const image=doc.createElement('img')
    image.alt='Student photograph'
    image.src=url
    await image.decode()
    return image
   })(),new Promise(resolve=>{timer=setTimeout(resolve,12000)})])
   if(img&&img.naturalWidth&&!win.closed){
    boxes[i].replaceChildren(img);boxes[i].classList.add('loaded');loaded++
   }
  }catch{}finally{
   expired=true;clearTimeout(timer)
   if(url)URL.revokeObjectURL(url)
   meter.textContent='Checked '+(++done)+' / '+people.length
  }
 })
 if(win.closed)return
 meter.textContent=loaded+' photos · '+(people.length-loaded)+' paste boxes'
 await Promise.race([Promise.all([...doc.querySelectorAll('.seal img')].map(im=>im.decode().catch(()=>im.remove()))),new Promise(resolve=>setTimeout(resolve,1600))])
 for(const im of [...doc.querySelectorAll(".seal img")])if(!im.naturalWidth)im.remove()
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
 <div class="studentHead"><div><h2>Player Registration &amp; Parental Consent</h2>
 <div class="identity"><div><small>Student name</small><strong>${esc(s.student_name)}</strong></div><div><small>Class</small><strong>${esc(cname(s.grade))}</strong></div><div><small>Student ID</small><strong>${esc(s.student_key)}</strong></div></div>
 </div><div class="portrait"><span>Paste passport-size<br>photo here<br><br>35 × 45 mm</span></div></div>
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
 .studentHead{display:grid;grid-template-columns:minmax(0,1fr) 35mm;gap:5mm;align-items:center;margin-top:4mm}
 .portrait{display:grid;place-items:center;border:1px dashed #486581;width:35mm;height:45mm;color:#486581;text-align:center;font:10pt/1.35 Arial;overflow:hidden}
 .portrait img{width:100%;height:100%;object-fit:contain;min-height:0;min-width:0}
 .portrait.loaded{border-style:solid;display:block}
 .studentHead h2{font-size:15pt;margin:0 0 4mm}
 .identity>div:first-child{grid-column:1/-1}
 .identity{display:grid;grid-template-columns:1fr 2fr;padding:4mm 3mm;background:#f1f5f9;border-block:1px solid #bbcbd7;gap:4mm;overflow-wrap:anywhere}
 small{display:block;font:9pt Arial;color:#496078;margin:1.2mm 0}.identity small{margin:0 0 2mm;text-transform:uppercase;font-size:8pt;letter-spacing:.7px}.identity strong{font-size:12pt}
 h3{margin:6mm 0 3mm;font-size:12pt}em{float:right;font:10pt Arial;color:#50667c}
 table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:10.5pt}td,th{padding:2.1mm;border:1px solid #b7c5d0;text-align:left;overflow-wrap:anywhere}td:first-child{text-align:center}th{background:#1c405f;color:white;font-size:10pt}tr,section{break-inside:avoid}
 section{font:12pt/1.7 'Noto Sans Devanagari','Nirmala UI','Mangal',sans-serif;margin-top:6mm;border-top:.6mm solid #b99045;color:#182e43}
 section h3{text-align:center;font-size:15pt;margin:4mm 0 1mm}p{margin:0 0 5mm;text-align:justify}
 .pair{display:grid;grid-template-columns:1.25fr 1fr;gap:8mm;margin-top:7mm}.pair div{display:flex;font-weight:600;align-items:baseline}i{flex:1;border-bottom:1px dotted #354d63;margin-left:2mm}
 .sigs{display:flex;justify-content:space-between;margin-top:21mm;text-align:center;font-weight:600;font-size:11pt}.sigs div{width:30%;border-top:1px solid #38536c;padding-top:2mm}
 .compact header{padding-bottom:2mm}.compact h3{margin-top:3mm}.compact section{margin-top:3mm}.compact .pair{margin-top:5mm}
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
  return title('Event player lists','Tick events to print, or choose one below to view all four Houses.')+rosterOptions(list)+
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
const rosterChecks=new Set()
function rosterOptions(list){
 const ids=new Set(list.map(e=>e.id))
 for(const id of rosterChecks)if(!ids.has(id))rosterChecks.delete(id)
 return section('Print multiple events',
 '<div class="toolbar">'+button('Select all','roster-all')+button('Clear selection','roster-none')+
 '<button class="btn primary" data-action="roster-print" '+(rosterChecks.size?'':'disabled')+'>Print selected ('+rosterChecks.size+')</button></div>'+
 '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:7px;max-height:310px;overflow:auto;margin:12px 0">'+
 list.map(e=>`<label style="display:flex;align-items:center;gap:10px;border:1px solid #dbe5ed;border-radius:9px;padding:10px;cursor:pointer"><input type="checkbox" style="width:18px;height:18px;flex:none;accent-color:#08776c" class="roster-check" value="${esc(e.id)}" ${rosterChecks.has(e.id)?'checked':''}><span><strong>${esc(e.name)} · ${esc(e.category)}</strong><br><small>${esc(e.from+' – '+e.to)} · #${esc(e.id)}</small></span></label>`).join('')+'</div>',
 'One A4 page per event. Cricket uses two pages, with two Houses on each.')
}
function rosterSelection(all){
 if(!admin()||page!=='rosters')return
 document.querySelectorAll('.roster-check').forEach(el=>{
  if(typeof all==='boolean')el.checked=all
  if(el.checked)rosterChecks.add(el.value);else rosterChecks.delete(el.value)
 })
 const b=$('[data-action="roster-print"]')
 b.disabled=!rosterChecks.size
 b.textContent='Print selected ('+rosterChecks.size+')'
}
function rosterSheets(e,rows){
 const cricket=/\bcricket\b/i.test(e.name)
 const groups=cricket?[rows.slice(0,2),rows.slice(2)]:[rows]
 return groups.map((part,i)=>`<article><div class="inner"><header><b>ST. AUGUSTINE ACADEMIC FOUNDATION</b><p>Sports Week 2083 · Event #${esc(e.id)} · Player list${cricket?' · '+(i+1)+' / 2':''}</p>
 <h1>${esc(e.name)} · ${esc(e.category)}</h1>${esc(e.from+' – '+e.to+' · '+when(e))}</header>
 ${part.map(r=>'<section><h2 style="border-left:5px solid '+HOUSES.find(x=>x.id===r.h).color+'">'+esc(r.h)+' House · '+r.saved.length+'</h2>'+(r.saved.length?rosterTable(r):'<p>Pending</p>')+'</section>').join('')}
 </div></article>`).join('')
}
async function printEvent(batch=false){
 if(!admin()||page!=='rosters')return
 const list=state.events.filter(e=>e.type!=='class'&&(batch?rosterChecks.has(e.id):e.id===active))
 if(!list.length)return
 const win=window.open('','_blank')
 if(!win)throw Error('Allow pop-ups for this website and try again.')
 try{
 const doc=win.document
 doc.write(`<!doctype html><html><head><meta charset="utf-8"><title>Sports Week 2083 - Player lists</title><style>
 @page{size:A4 portrait;margin:10mm}
 *{box-sizing:border-box}body{margin:0;background:#eaf0f4;color:#142f49;font:11pt Arial,sans-serif}
 nav{text-align:center;position:sticky;top:0;padding:12px;background:#14344e;color:white;z-index:1}
 button{padding:9px 18px;margin-left:12px;cursor:pointer}
 article{width:189mm;height:275mm;background:white;margin:14px auto;outline:1px solid #cad6df;break-after:page;break-inside:avoid}
 article:last-child{break-after:auto}
 .inner{padding:3mm 2mm;overflow-wrap:anywhere}
 header{text-align:center;border-bottom:2px solid;padding-bottom:3mm}h1{font-size:17pt;margin:5px 0}
 p{margin:5px 0}h2{font-size:12pt;margin:0 0 4px;padding:4px 7px;background:#edf3f8}
 section{margin-top:4mm}table{border-collapse:collapse;width:100%;table-layout:fixed}
 td,th{text-align:left;border:1px solid #94a5b4;padding:4px 6px;line-height:1.25}
 td:first-child,th:first-child{width:8%}td:nth-child(2),th:nth-child(2){width:56%}
 @media print{nav{display:none}body{background:white;print-color-adjust:exact}article{margin:0;outline:none}}
 </style></head><body><nav>Loading player lists…</nav><main></main></body></html>`)
 doc.close()
 const nav=doc.querySelector('nav'),sheets=[]
 for(const e of list){
  if(win.closed)return
  nav.textContent='Loading '+(sheets.length+1)+' of '+list.length+' · '+e.name
  const rows=await Promise.all(myHouses().map(async h=>{
   const data=await callSchool('players',{p_event_id:+e.id,p_house:h,p_grade:grade(e.from)})
   if(!Array.isArray(data.saved))throw Error('Incomplete player list. Please retry.')
   return {e,h,saved:data.saved}
  }))
  sheets.push(rosterSheets(e,rows))
 }
 if(win.closed)return
 doc.querySelector('main').innerHTML=sheets.join('')
 await doc.fonts.ready
 const pages=doc.querySelectorAll('article')
 function fit(){
  for(const sheet of pages){
   const inner=sheet.firstElementChild
   inner.style.zoom=1
   for(let i=0;i<8;i++){
    const ratio=(sheet.getBoundingClientRect().height-5)/inner.getBoundingClientRect().height
    if(ratio>=1)break
    inner.style.zoom=Number(inner.style.zoom)*ratio*.99
   }
  }
 }
 fit()
 win.onbeforeprint=fit
 nav.innerHTML=list.length+' event(s) · '+pages.length+' A4 page(s)<button>Print / Save PDF</button>'
 nav.querySelector('button').onclick=()=>win.print()
 }catch(err){if(!win.closed)win.close();throw err}
}
async function monitor(){
 let rows=await callSchool('review',season)
 return title('Registration review','Open events count toward Total only. The limit is 3 Track and Field entries combined, at most 2 of either. Warnings do not block registration.',bar(button(issuesOnly?'Show all':'Issues only','filter'),primary('Player forms','nav',{page:'forms'})))+section('Players',table(['Name','Field','Track','Open','Total','Review','Edit roster'],rows.filter(x=>!issuesOnly||x.over_limit||x.duplicate_event||x.multiple_houses||x.missing_student).map(x=>[esc(x.student_name||x.student_key)+'<small>'+esc(cname(x.grade))+'</small>',x.field_count,x.track_count,x.entries.filter(a=>a.discipline==='Open').length,x.total,[x.over_limit&&'Over limit',x.multiple_houses&&'Multiple houses',x.duplicate_event&&'Duplicate event',x.missing_student&&'Missing student'].filter(Boolean).map(m=>status(m,'warn')).join(' ')||'OK',x.entries.map(a=>small(a.title+' · '+a.house,'review',{id:a.event_id,h:a.house,c:cname(a.grade)})).join(' ')])))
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
 const response=await callSchool('parent_numbered_list',{});
 if(!response||!Array.isArray(response.rows))throw Error('Parent registration unavailable.');
 const list=(key)=>{const rows=response.rows.filter(r=>r[key]===true);return table(['SN','Registration No.','Parent Name','Student Name','Phone Number'],rows.map((r,i)=>[i+1,esc(r.registration_no||'—'),esc(r.parent_name),esc(r.student_name),esc(r.phone)]))};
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
 case 'roster-all':return rosterSelection(true)
 case 'roster-none':return rosterSelection(false)
 case 'roster-print':return printEvent(true)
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
 if(t.matches('.roster-check'))return rosterSelection()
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
window.startZone=(call,close,logo,portrait)=>{
 readPortrait=portrait
 if(typeof call!=='function'||typeof close!=='function') return
 if(callSchool)return
 callSchool=call
 exit=close
 schoolLogo=logo
 document.getElementById('app').inert=false
 work(load)
}


})()
if(window.self===window.top){
 const message=document.createElement('p')
 message.style.cssText='max-width:440px;margin:15vh auto;padding:24px;background:white;border-radius:12px'
 message.textContent='Please sign in to the school dashboard and open Sports Zone. '
 const link=document.createElement('a')
 link.href='index.html'
 link.textContent='School dashboard'
 message.append(link)
 document.body.replaceChildren(message)
}

}
if(document.documentElement.dataset.sportsPage==='2083'){runSports();return}
if(document.getElementById('saSportsAdminEntry')||window.self!==window.top)return
const logo=new URL('logo.jpeg',document.currentScript.src).href
const zoneURL=new URL('sports.html',document.currentScript.src)
const recoveryPage="<!doctype html>\n<html lang=\"en\" data-sports-page=\"2083\">\n<head>\n<meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>St. Augustine Sports Zone</title>\n<style>:root{--navy:#102a43;--navy2:#163b56;--ink:#17324a;--muted:#64778a;--line:#dbe5ec;--surface:#f3f6f8;--white:#fff;--teal:#087e72;--gold:#f0bd55;--shadow:0 7px 24px #102a4310}\n*{box-sizing:border-box}body{margin:0;background:var(--surface);color:var(--ink);font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14px}button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.52}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #36b7a8;outline-offset:2px}button[hidden],[hidden]{display:none!important}#app{display:grid;grid-template-columns:248px minmax(0,1fr);min-height:100vh}.sidebar{background:linear-gradient(160deg,#0c263e,#174259);color:#d2e4ee;position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:24px 16px;gap:22px}.brand{display:flex;align-items:center;gap:10px;padding:0 7px}.brand-mark{width:48px;height:48px;border-radius:14px;background:#f6c867;color:#102a43;display:grid;place-items:center;font-size:19px;font-weight:950;letter-spacing:-1px;box-shadow:inset 0 0 0 3px #ffecbf}.brand strong{display:block;font-size:17px;letter-spacing:.2px;color:#fff}.brand small{font-size:10px;letter-spacing:1.5px;color:#a6c8da}.nav-label{font-size:10px;font-weight:800;letter-spacing:1.6px;margin:7px 12px -10px;color:#8eb6cd}nav{display:grid;gap:5px}.nav-btn{border:0;background:transparent;color:#d5e7f0;display:flex;align-items:center;gap:11px;min-height:46px;padding:11px 12px;text-align:left;font-weight:650;border-radius:10px;width:100%}.nav-btn span:first-child{display:grid;place-items:center;width:27px;font-size:18px}.nav-btn.active{background:#ffffff18;color:#fff;box-shadow:inset 3px 0 #f0bd55}.nav-btn:hover{background:#ffffff12}.side-bottom{margin-top:auto;padding:15px 9px;border-top:1px solid #ffffff20}.local-indicator{font-weight:750;color:#e6f7ef;margin-bottom:7px}.local-indicator span{width:8px;height:8px;background:#62dcb5;display:inline-block;border-radius:50%;margin-right:5px}.side-bottom small{font-size:11px;color:#9eb9ca}.main{min-width:0}.topbar{height:76px;background:white;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;padding:0 30px;gap:15px;position:sticky;top:0;z-index:2}.topbar>div{display:flex;align-items:center;gap:8px}.school-name{font-weight:750;color:#25425a}.role-picker label{font-size:11px;font-weight:700;color:var(--muted);white-space:nowrap}.role-picker select{min-width:180px;padding:10px 12px;border-radius:9px;border:1px solid #c4d5df;background:#f9fbfd;color:var(--navy);font-weight:700}.mobile-menu{display:none;background:#eef4f7;border:1px solid var(--line);border-radius:9px;width:37px;height:37px}.content{padding:27px 30px 54px;max-width:1460px;margin:0 auto}.page-title{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 19px;flex-wrap:wrap}.page-title h1{font-size:26px;margin:0;color:var(--navy);letter-spacing:-.7px}.page-title p{margin:5px 0 0;color:var(--muted);font-size:13px}.hero{position:relative;overflow:hidden;border-radius:21px;background:radial-gradient(ellipse at 90% 15%,#2a8e8b75,transparent 54%),linear-gradient(115deg,#102a43,#17516c);color:white;min-height:210px;padding:30px 36px;display:flex;align-items:center;justify-content:space-between;gap:20px;box-shadow:0 11px 27px #102a4328;margin-bottom:20px}.hero:after,.hero:before{content:\"\";position:absolute;right:-30px;bottom:-100px;width:340px;height:340px;border:1px solid #ffffff31;border-radius:50%;pointer-events:none}.hero:before{right:40px;bottom:-150px;width:370px;height:370px}.hero-content{position:relative;z-index:1;max-width:675px}.hero .eyebrow{color:#f8cf80;font-size:11px;letter-spacing:2px;font-weight:900}.hero h1{margin:9px 0;font-size:clamp(27px,4vw,43px);line-height:1.1;letter-spacing:-1px}.hero p{color:#daeaf2;margin:0;line-height:1.6;font-size:14px}.hero-visual{position:relative;z-index:1;width:124px;height:124px;border:1px solid #ffffff50;background:#ffffff13;border-radius:50%;display:grid;place-items:center;font-size:60px;flex:none}.hero-visual span{filter:drop-shadow(0 9px 16px #051e37aa)}.hero-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:20px}.btn{border:1px solid #c9d8e3;background:#fff;color:var(--navy);border-radius:9px;padding:10px 15px;min-height:39px;font-weight:750;display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.2;text-decoration:none}.btn:hover{filter:brightness(.96)}.btn.primary{background:var(--teal);border-color:var(--teal);color:#fff}.btn.gold{background:#f6c45f;border-color:#f6c45f;color:#172b3e}.btn.ghost{background:#ffffff14;color:#fff;border-color:#ffffff55}.btn.sm{padding:7px 10px;min-height:33px;font-size:12px}.btn.danger{color:#a32337;border-color:#edcbd1;background:#fff4f5}.btn.block{width:100%}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin-bottom:22px}.metric{border:1px solid var(--line);background:#fff;padding:17px 16px;border-radius:14px;box-shadow:var(--shadow);display:flex;align-items:center;gap:12px;min-width:0}.metric-icon{width:43px;height:43px;display:grid;place-items:center;background:#e6f4f1;border-radius:12px;font-size:20px;flex:none}.metric strong{display:block;font-size:25px;color:var(--navy);line-height:1.1}.metric small{display:block;color:var(--muted);font-size:11px;margin-top:5px;line-height:1.25}.section{background:#fff;border:1px solid var(--line);border-radius:16px;padding:19px;box-shadow:var(--shadow);margin-bottom:18px;min-width:0}.section-head{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:15px;flex-wrap:wrap}.section-head h2{font-size:17px;margin:0;color:#17364e}.section-head p{margin:4px 0 0;color:var(--muted);font-size:12px}.two-col{display:grid;grid-template-columns:1.15fr .85fr;gap:18px;align-items:start}.house-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.house-card{background:#fff;border:1px solid #dbe5ec;border-top:4px solid var(--hc);padding:15px;border-radius:12px;min-width:0;box-shadow:0 4px 15px #102a4309}.house-card .house-name{font-size:12px;font-weight:800;display:flex;align-items:center;gap:6px}.house-dot{width:10px;height:10px;border-radius:50%;display:inline-block;background:var(--hc);flex:none}.house-card strong{display:block;font-size:29px;letter-spacing:-.9px;color:#18354c;margin:8px 0 5px}.house-card small{color:var(--muted);font-size:11px}.bar{height:6px;background:#edf1f4;border-radius:9px;overflow:hidden;margin:10px 0 0}.bar span{display:block;height:100%;background:var(--hc);border-radius:9px}.muted{color:var(--muted)}.note{border-radius:10px;padding:12px 14px;border:1px solid #c9e3e0;background:#effaf7;color:#225c56;line-height:1.55;font-size:12px;margin-bottom:16px}.note.warn{border-color:#f1d5a5;background:#fff8e9;color:#735014}.note.info{border-color:#d1e0eb;background:#f1f7fb;color:#365f7d}.status{display:inline-flex;align-items:center;border-radius:30px;padding:5px 9px;font-size:11px;font-weight:800;white-space:nowrap;background:#eaf2f7;color:#345e7a}.status.good{background:#e4f7ec;color:#176643}.status.warn{background:#fff1d8;color:#885500}.status.live{background:#e4f2fa;color:#165a87}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left;min-width:530px}th{background:#f0f5f8;color:#4e697c;font-size:11px;text-transform:uppercase;letter-spacing:.3px;padding:12px 10px;white-space:nowrap}td{padding:12px 10px;border-bottom:1px solid #e6edf2;vertical-align:middle}tbody tr:last-child td{border-bottom:none}td strong{color:var(--navy)}td small{display:block;color:var(--muted);font-size:11px;margin-top:3px}.row-actions{display:flex;gap:6px;flex-wrap:wrap}.empty{border:1px dashed #cddce6;border-radius:11px;text-align:center;color:#6a8092;padding:24px;line-height:1.5}.event-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.event-card{border:1px solid #dbe5ec;border-radius:13px;padding:15px;display:flex;flex-direction:column;gap:10px;min-width:0}.event-card h3{font-size:16px;margin:0;overflow-wrap:anywhere}.event-card p{font-size:12px;margin:0;color:var(--muted)}.event-card .row-actions{margin-top:auto}.event-top{display:flex;justify-content:space-between;gap:8px;align-items:start}.event-icon{width:37px;height:37px;border-radius:11px;background:#edf4f8;display:grid;place-items:center;font-size:20px;flex:none}.event-identity{display:flex;gap:8px;align-items:center;min-width:0}.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.form-grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}.field{display:flex;flex-direction:column;gap:6px;min-width:0}.field.full{grid-column:1/-1}.field label,.field>span{font-size:12px;font-weight:750;color:#476176}input:not([type=checkbox]),select,textarea{border:1px solid #cddbe5;color:var(--ink);padding:10px 11px;border-radius:9px;background:#fff;min-height:41px;width:100%;min-width:0}textarea{resize:vertical}.form-actions{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:4px}.toolbar{display:flex;align-items:end;gap:10px;flex-wrap:wrap;margin-bottom:15px}.toolbar .field{min-width:170px;flex:1}.toolbar .field.compact{max-width:200px}.person-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:430px;overflow:auto;padding:2px}.person{border:1px solid #dce5ed;border-radius:10px;padding:10px;display:flex;gap:9px;align-items:center;cursor:pointer;min-width:0}.person:has(input:checked){background:#eef9f6;border-color:#79baa9}.person input{accent-color:var(--teal);width:17px;height:17px;flex:none}.person strong{display:block;font-size:13px;overflow-wrap:anywhere}.person small{display:block;font-size:11px;color:var(--muted)}.house-reg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-bottom:12px}.house-reg-item{padding:11px;border:1px solid var(--line);border-radius:11px;background:#f9fbfc}.house-reg-item b{display:block;margin:6px 0 0;font-size:17px}.match-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.match{border:1px solid #dbe5ec;border-radius:13px;padding:14px;min-width:0}.match .match-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap}.match h3{font-size:15px;margin:0}.versus{display:grid;grid-template-columns:1fr auto 1fr;gap:7px;align-items:center;text-align:center;padding:11px 5px;background:#f2f6f9;border-radius:11px;margin-bottom:11px}.team{font-size:13px;font-weight:800;overflow-wrap:anywhere}.versus>span{font-size:10px;color:#75899a;font-weight:800}.winner{font-weight:800;color:#13664a;margin:9px 0;font-size:12px}.schedule-fields{display:grid;grid-template-columns:1fr 1fr;gap:8px}.schedule-fields input{font-size:12px}.match-form{margin-top:12px;border-top:1px solid #e1eaf0;padding-top:11px}.standings{display:grid;gap:8px}.rank-row{display:grid;grid-template-columns:35px 1fr auto;align-items:center;padding:12px 10px;border:1px solid #e0e9ef;border-radius:10px;gap:8px}.rank-row .rank{font-size:13px;color:#728697;font-weight:850}.rank-row strong{font-size:13px}.rank-row b{color:var(--navy)}.activity{display:grid;gap:8px}.activity-row{padding:11px 0;border-bottom:1px solid #e5edf2;display:flex;gap:11px;align-items:center;justify-content:space-between}.activity-row:last-child{border-bottom:0}.activity-row strong{font-size:13px}.activity-row small{display:block;color:var(--muted);font-size:11px;margin-top:4px}.quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.quick-card{background:#f6f9fb;border:1px solid #dbe6ee;border-radius:11px;text-align:left;padding:13px;color:var(--navy);font-weight:780;display:flex;align-items:center;gap:9px;min-height:61px}.quick-card span{font-size:20px}.quick-card:hover{background:#eaf5f3;border-color:#b3dcca}.check{accent-color:var(--teal);width:17px;height:17px}.toast{position:fixed;bottom:22px;right:22px;background:#143b52;color:#fff;border-radius:12px;padding:13px 18px;box-shadow:0 10px 25px #102a4330;max-width:min(430px,calc(100vw - 44px));z-index:10;opacity:0;pointer-events:none;transform:translateY(6px);transition:.18s;line-height:1.4}.toast.show{opacity:1;transform:translateY(0)}.modal{position:fixed;inset:0;background:#071e35b0;display:grid;place-items:center;padding:15px;z-index:8}.modal-panel{background:#fff;width:min(100%,1000px);max-height:92vh;overflow:auto;border-radius:18px;padding:18px}.modal-head,.modal-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.modal-head h2{font-size:18px;margin:0 0 12px}.modal-actions{justify-content:flex-end;margin-top:12px}.icon-btn{background:#edf3f6;border:0;border-radius:9px;font-size:25px;width:38px;height:38px;color:var(--navy)}#certificatePreview iframe{height:570px;width:100%;border:1px solid var(--line);display:block}\n@media(max-width:1150px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.house-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.event-cards{grid-template-columns:1fr}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:850px){#app{grid-template-columns:1fr}.sidebar{position:fixed;inset:0 auto 0 0;width:242px;z-index:6;transform:translateX(-105%);transition:.18s}.sidebar.open{transform:translateX(0);box-shadow:10px 0 50px #102a4355}.mobile-menu{display:grid;place-items:center}.topbar{padding:0 14px;height:64px}.content{padding:17px 14px 42px}.two-col{grid-template-columns:1fr}.hero{padding:24px}.school-name{font-size:12px}.role-picker label{display:none}.role-picker select{min-width:0;max-width:165px;font-size:12px}.hero-visual{width:85px;height:85px;font-size:40px}.section{padding:15px}}\n@media(max-width:530px){.hero{padding:20px;min-height:0}.hero-visual{display:none}.cards{gap:8px}.metric{padding:11px 9px;gap:8px}.metric-icon{width:34px;height:34px;font-size:16px}.metric strong{font-size:21px}.metric small{font-size:10px}.school-name{display:none}.form-grid,.form-grid.three,.match-grid,.person-grid{grid-template-columns:1fr}.house-reg{grid-template-columns:repeat(2,minmax(0,1fr))}.house-grid{gap:8px}.house-card{padding:12px}.section{padding:12px}.page-title h1{font-size:23px}.quick-card{font-size:12px}}\n.sidebar{overflow-y:auto}.nav-btn{padding:10px 12px}.house-grid{margin:18px 0}.person:has(:checked){background:#e3f6f2;border-color:#24988a}.person small,td small{display:block;color:#647c8f}.toolbar{margin:12px 0}.toolbar .field{flex:1;min-width:145px}.field select,.role-picker select{max-width:100%}.field,.main,.section,.toolbar,.two-col>*{min-width:0}#certificatePreview iframe{width:100%;height:65vh;border:0}td button{margin:2px}.role-picker select{max-width:275px}.section .section{box-shadow:none;border:1px solid #dde8ed}.sidebar .side-bottom{position:static}.person-grid{grid-template-columns:repeat(auto-fit,minmax(165px,1fr))}\n@media(max-width:650px){.role-picker select{max-width:56vw}.toolbar .field{width:100%}.two-col{grid-template-columns:1fr}.role-picker{min-width:0}.section{padding:14px}.nav-btn{min-height:42px}}\n\n#content[aria-busy=true]{opacity:.64;pointer-events:none}#who{font-size:12px} #busy{padding:20px}\n@media(max-width:720px){.school-name{display:none}#who{max-width:120px;font-size:11px}}\n@media(max-width:400px){#who{max-width:78px}}\n\n.gateSummary{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px;margin-bottom:18px}\n.gateSummary>div{background:white;padding:12px;border:1px solid var(--line);border-radius:12px;font-weight:650}\n.gateSummary strong{display:block;font-size:24px}\n.gOpen,#formTotals{color:#066753}.gClosed,.gUnknown{color:#973522}.gScheduled{color:#215b91}\n#bulkTable small{display:block;font-variant-numeric:tabular-nums;white-space:nowrap}\n#bulkTable input,#immediate{width:18px;height:18px;accent-color:var(--teal);vertical-align:middle}\n#bulkTable td{overflow-wrap:anywhere;min-width:82px}\n#bulkTable td:first-child{min-width:42px}\n#bulkTable td:nth-child(4){min-width:185px}\n#bulkTable .table-wrap{max-height:62vh;overflow:auto}\n#bulkTable th{position:sticky;top:0;background:var(--navy);color:white}\n#progressZone{font-weight:700;color:var(--navy)}\n[data-action=\"batch\"]:disabled{opacity:.55;cursor:default}\n</style>\n</head>\n<body>\n<div id=\"app\">\n  <aside class=\"sidebar\">\n    <div class=\"brand\"><div class=\"brand-mark\">SA</div><div><strong>SPORTS ZONE</strong><small>ST. AUGUSTINE</small></div></div>\n    <div class=\"nav-label\">WORKSPACE</div><nav id=\"nav\"></nav>\n    <div class=\"side-bottom\"><div class=\"local-indicator\"><span></span> Sports Week \u00b7 2083</div><small>St. Augustine Academic Foundation</small></div>\n  </aside>\n  <main class=\"main\">\n    <header class=\"topbar\"><div><button class=\"mobile-menu\" id=\"menuButton\" type=\"button\" aria-label=\"Open menu\">\u2630</button><span class=\"school-name\">St. Augustine Academic Foundation</span></div>\n    <div class=\"role-picker\"><strong id=\"who\"></strong><button class=\"btn sm\" data-action=\"refresh\">Refresh</button><button class=\"btn sm\" data-action=\"exit\">Close</button></div></header>\n    <div id=\"content\" class=\"content\"></div>\n  </main>\n</div>\n<div id=\"toast\" class=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"certificateModal\" class=\"modal\" hidden>\n <div class=\"modal-panel\"><div class=\"modal-head\"><h2>Certificate preview</h2><button class=\"icon-btn\" id=\"closeCert\" type=\"button\" aria-label=\"Close\">\u00d7</button></div><div id=\"certificatePreview\"></div><div class=\"modal-actions\"><button class=\"btn primary\" id=\"printOneCert\" type=\"button\">Print certificate / PDF</button></div></div>\n</div>\n"+"<script>("+runSports.toString()+")()</script>"+"\n</body>\n</html>\n"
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
 let retry=false,started=false
 const recover=reason=>{
  if(!dialog.open||started)return
  if(retry){close();alert('Sports Zone could not start. Reload the school dashboard. '+reason);return}
  retry=true
  console.warn('Sports Zone loading packaged copy:',reason)
  frame.srcdoc=recoveryPage
 }
 frame.onload=()=>{
  if(!dialog.open||started)return
  const doc=frame.contentDocument
  if(!doc||!doc.getElementById('app')||!doc.getElementById('nav'))return recover('sports.html missing or incorrect')
  if(typeof frame.contentWindow.startZone!=='function')return recover('sports.js did not start')
  if(!retry&&!doc.querySelector('link[rel="stylesheet"]')?.sheet)return recover('sports.css unavailable')
  started=true
 frame.contentWindow.startZone(async(name,params)=>{
 if(!dialog.open||(await client.auth.getSession()).data.session?.user?.id!==uid)throw Error('Please sign in again.')
 const {data,error}=await client.rpc('sa_sports_'+name+'_v1',params)
 if(error)throw Error(error.message)
 return data
 },close,logo,async id=>{
  if(!dialog.open||!id||/[\\/\x00-\x1f]/.test(id)||id==='.'||id==='..')return
  if((await client.auth.getSession()).data.session?.user?.id!==uid)return
  const path=typeof cloudPath==='function'?cloudPath(id,'profile'):'students/'+id+'/profile.jpg'
  const bucket=client.storage.from(typeof STUDENT_STORAGE_CONFIG!=='undefined'?STUDENT_STORAGE_CONFIG.bucket:'student-reports')
  const {data,error}=await bucket.download(path)
  if(error||!data||!dialog.open||(await client.auth.getSession()).data.session?.user?.id!==uid)return
  return data
 })}
 const target=new URL(zoneURL);target.searchParams.set('load',String(Date.now()));if(location.protocol==='file:'){retry=true;frame.srcdoc=recoveryPage}else frame.src=target.href;dialog.append(frame);document.body.append(dialog);dialog.showModal();document.body.style.overflow='hidden'
 }catch(e){if(modal)modal.close();modal=null;alert(e.message)}
 }
}
add('saRewardsAdminEntry',false);add('saRewardsStaffEntry',true)
})()
