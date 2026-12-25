/* Public registration only; independent client does not touch staff/admin auth. */
(()=>{
 'use strict';
 const link=document.getElementById('saParentSportsLink'),form=document.getElementById('saParentSportsForm');
 if(!link||!form)return;
 const button=document.getElementById('saParentSportsSubmit'),notice=document.getElementById('saParentSportsStatus');
 let client,checking=false,saving=false,enabled=false;
 const display=(message,kind='')=>{notice.textContent=message;notice.dataset.kind=kind;};
 const update=()=>{button.disabled=checking||saving||!enabled;button.textContent=saving?'पठाउँदै छ...':'नाम दर्ता गर्नुहोस्';};
 const db=()=>client||(client=window.supabase.createClient(STUDENT_STORAGE_CONFIG.url,STUDENT_STORAGE_CONFIG.anonKey,{
  auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'sa-parents-sports-public'}
 }));
 const rpc=async(name,args={})=>{const {data,error}=await db().rpc('sa_sports_parent_'+name+'_v1',args);if(error)throw Error(error.message);return data;};
 const normalizePhone=value=>value.trim().replace(/[०-९]/g,d=>String('०१२३४५६७८९'.indexOf(d))).replace(/[\s-]/g,'').replace(/^\+977/,'');
 async function check(){
  if(saving||checking)return;checking=true;enabled=false;display('दर्ताको अवस्था जाँच हुँदै छ...');update();
  try{
   enabled=(await rpc('status'))===true;
   display(enabled?'':'हाल नाम दर्ता बन्द छ।','');
  }catch(e){display('फाराम हाल उपलब्ध छैन। कृपया पछि पुनः प्रयास गर्नुहोस्।','error');}
  finally{checking=false;update();}
 }
 link.addEventListener('click',check);
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(saving||checking||!enabled)return;
  const parent=form.elements.parent_name.value.trim(),student=form.elements.student_name.value.trim(),phone=normalizePhone(form.elements.phone.value);
  const volleyball=form.elements.volleyball.checked,musical=form.elements.musical_chair.checked;
  if(!parent||!student){display('कृपया अभिभावक र विद्यार्थीको नाम लेख्नुहोस्।','error');return;}
  if(!/^[0-9]{10}$/.test(phone)){display('कृपया १० अङ्कको सम्पर्क नम्बर लेख्नुहोस्।','error');form.elements.phone.focus();return;}
  if(!volleyball&&!musical){display('कृपया कम्तीमा एउटा खेल छान्नुहोस्।','error');return;}
  saving=true;update();display('');
  try{
   const number=await rpc('numbered_submit',{p_parent:parent,p_student:student,p_phone:phone,p_volleyball:volleyball,p_musical:musical});
   if(typeof number!=='string'||!/^ST[.]SPORTS83[0-9]{3,}$/.test(number))throw Error('Unexpected receipt');
   form.reset();
   display('','success');
   const card=document.createElement('div');
   card.lang='en';
   for(const [tag,value] of [['strong','✓ Registration Successful!'],['div','Your entry form has been submitted successfully.'],['div','Your Registration No.'],['b',number],['div','Please keep your registration number for future reference.'],['div','Thank you for your participation!']]){
    const line=document.createElement(tag);
    line.textContent=value;
    card.append(line);
   }
   notice.append(card);
   notice.scrollIntoView({block:'nearest'});
  }catch(e){
   if(/registration closed/i.test(e.message)){enabled=false;display('नाम दर्ता बन्द भइसकेको छ।','error');}
   else display('दर्ता पुष्टि हुन सकेन। फेरि फाराम पठाउनुअघि विद्यालयमा सम्पर्क गर्नुहोस्।','error');
  }finally{saving=false;update();}
 });
 update();
})();
