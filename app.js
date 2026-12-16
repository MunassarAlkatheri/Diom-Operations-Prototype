/* Actions, journey guide, demo controls, render loop */
const $=id=>document.getElementById(id);
const val=id=>{const e=$(id);return e?e.value.trim():''};
const parseT=s=>{const [h,m]=s.split(':').map(Number);return h*60+m};
const who=()=>ROLES[S.role].who+' ('+S.role+')';
const curT=()=>S.tasks.find(z=>z.id===S.sel.task);
const flash=m=>{S.cflash=m};
const modal=(title,body,btns)=>{S.modal=`<h3>${title}</h3>${body}<div class="mod-b">${btns}</div>`};

const A={
'go-lang'(){S.screen='lang'},
lang(v){const was=S.lang;S.lang=v;if(S.in&&was!==v)log(ME.name,'App language changed to '+LANGS.find(l=>l.c===v).e+' — saved to employee profile',ME.id)},
'lang-go'(){if(S.lang){S.stack=[];S.screen='login'}},
login(){const p=val('lg-pin');if(!/^\d{4}$/.test(p)){$('lg-err').textContent=t('pinErr');return false}
 S.in=true;S.stack=[];S.screen='home';log(ME.name,'Signed in on mobile app · language '+LANGS.find(l=>l.c===S.lang).e+' (demo PIN; production: SSO/OTP + device binding)',ME.id)},
go(v){if(v==='idcard')S.idSeen=true;if(v==='insp')S.draft.which=S.insp.start?'end':'start';go(v)},
'insp-end'(){S.draft.which='end';go('insp')},
back(){S.modal=null;S.screen=S.stack.pop()||'home'},
'go-home'(){S.stack=[];S.screen='home'},
tab(v){S.stack=[];S.screen=v},
noop(){},
'modal-x'(){S.modal=null},
ci(){S.flow={step:'face',mode:'in'};go('checkin')},
'co-start'(){S.flow={step:'face',mode:'out'};go('checkin')},
'ci-face'(){S.flow.scan=1;render();setTimeout(()=>{if(S.flow){S.flow.step='gps';S.flow.scan=0;render()}},1100);return false},
'ci-ok'(){if(S.flow.mode==='in'){S.att.in=S.now;S.att.face='pass';S.att.gps='inside';
  log(ME.name,'Check-in at server time '+fmt(S.now)+' · face + liveness: PASS (simulated, no biometric data stored) · GPS: inside RBC geofence (simulated) · location tracking ON for shift','HR-ATT-1042');tick()}
 else{S.att.out=S.now;S.returned=false;log(ME.name,'Check-out at server time '+fmt(S.now)+' · face: PASS (simulated) · location tracking OFF','HR-ATT-1042')}
 S.stack=[];S.screen='home';S.flow=null},
task(v){S.sel.task=v;go('task')},
't-start'(){const x=curT();x.st='InProgress';log(ME.name,'Task '+x.id+' started',x.id)},
't-reclean'(){const x=curT();x.st='Recleaning';x.shots={};x.done={};log(ME.name,'Re-cleaning started for '+x.id,x.id)},
ck(v){const x=curT();x.done[v]=!x.done[v]},
shot(v){const x=curT();x.shots[v]=demoShot(v+' · '+x.id)},
't-submit'(){const x=curT(),er=[];
 if(!S.att.in)er.push(t('v_checkin'));if(onBreak())er.push(t('v_break'));
 if(S.now<st(x))er.push(t('v_early',{a:fmt(st(x))}));
 if(S.outside||activeDisp())er.push(t('v_loc'));
 const miss=x.ph.filter(p=>!x.shots[p]).length;if(miss)er.push(t('v_photo',{n:miss}));
 if(!x.ck.every(k=>x.done[k]))er.push(t('v_check'));if(!S.insp.start)er.push(t('v_insp'));
 if(er.length){log('System','Submission blocked for '+x.id+': '+er.length+' validation rule(s) failed (shown to employee in '+LANGS.find(l=>l.c===S.lang).e+')',x.id);modal(t('v_title'),`<ul class="errs">${er.map(e=>`<li>${ic('x')}${e}</li>`).join('')}</ul>`,`<button class="btn pri big" data-a="modal-x">${t('ok')}</button>`);return}
 if(S.now>en(x)+10){modal(t('delayTitle'),`<p class="mut">${fmt(st(x))}–${fmt(en(x))} · ${t('delayNote')}</p><label class="fl">${t('delayReason')}<textarea class="inp" id="dl-r" rows="3"></textarea></label><div id="dl-e" class="err"></div>`,`<button class="btn big" data-a="modal-x">${t('cancel')}</button><button class="btn pri big" data-a="t-late">${t('submit')}</button>`);return}
 doSubmit(x)},
't-late'(){const r=val('dl-r');if(!r){$('dl-e').textContent=t('delayReason');return false}const x=curT();x.delay=S.now-en(x);x.delayWhy=r;doSubmit(x)},
'insp-w'(v){S.draft.which=v},
'insp-s'(v){const [k,o]=v.split('|'),w=S.draft.which;S.draft[w].s[k]=o},
'insp-ph'(){S.draft[S.draft.which].photo=demoShot('Inspection '+S.draft.which)},
'insp-save'(){const w=S.draft.which,d=S.draft[w],items=INSP[S.tpl];
 if(!items.every(k=>d.s[k])||!d.photo){modal(t('inspection'),`<p>${t('inspAll')}</p>`,`<button class="btn pri big" data-a="modal-x">${t('ok')}</button>`);return}
 const tickets=items.filter(k=>['damaged','missing'].includes(d.s[k])).map((k,i)=>'MT-'+(2240+S.seq+i));
 S.insp[w]={at:S.now,s:{...d.s},photo:d.photo,notes:d.notes,tickets,tpl:S.tpl};S.returned=false;
 log(ME.name,(w==='start'?'Start':'End')+'-of-shift '+S.tpl+' inspection saved · '+items.length+' items · 1 photo',ME.id);
 tickets.forEach((tk,i)=>log('System','Maintenance ticket '+tk+' created (mock maintenance.request) for item: '+T[items.filter(k=>['damaged','missing'].includes(d.s[k]))[i]][0],tk));
 S.toast={k:'inspDone'}},
rcv(v){const i=S.issues.find(x=>x.id===v);i.conf=S.now;S.returned=false;log(ME.name,'Material receipt confirmed for '+v+' ('+i.items.length+' lines)',v)},
'cons-s'(v){const [c,o]=v.split('|');S.cons[c].s=o;if(o==='c_unused')S.cons[c].r=issuedQty(c);if(o==='c_full')S.cons[c].r=0},
'cons-save'(){const codes=consCodes().filter(c=>issuedQty(c)>0);
 for(const c of codes){const v=S.cons[c];if(!v||!v.s){$('cons-err').textContent=t('consAll');return false}
  if(v.s!=='c_full'){if(v.r===''||isNaN(+v.r)||+v.r<0||+v.r>issuedQty(c)){$('cons-err').textContent=t('remainingQty')+': '+PRODUCTS.find(p=>p.code===c).name;return false}}}
 S.consSaved=S.now;S.returned=false;log(ME.name,'Material consumption reported for '+codes.length+' products ('+codes.map(c=>c+' '+(S.cons[c].s==='c_full'?0:S.cons[c].r)+' left').join(', ')+')',ME.id);S.toast={k:'saved'}},
'brk-d'(v){S.breakDur=+v},
'brk-send'(){const sup=BUILDINGS.find(b=>b.id===ME.b).sup,id='BRK-'+(301+S.breaks.length),to=sup?sup+' (Labor Supervisor)':'CX — '+PEOPLE.cx;
 S.breaks.push({id,dur:S.breakDur,at:S.now,st:'Pending',to});log(ME.name,'Break request '+id+' · '+S.breakDur+' min → routed to '+to,id)},
'brk-end'(){const b=onBreak();b.ended=S.now;log(ME.name,'Break '+b.id+' ended early at '+fmt(S.now),b.id)},
'as-t'(v){S.helpType=v},
'as-send'(){const em=S.helpType==='a_emerg',sup=BUILDINGS.find(b=>b.id===ME.b).sup,id='AST-'+(121+S.assists.length);
 const to=em?sup+' (Labor Supervisor) + CX '+PEOPLE.cx:sup?sup+' (Labor Supervisor)':'CX — '+PEOPLE.cx;
 S.assists.push({id,type:S.helpType,det:val('as-d'),lang:S.lang,at:S.now,st:'Pending',to,em});
 log(ME.name,'Assistance request '+id+' ('+T[S.helpType][0]+')'+(em?' — EMERGENCY, escalated to supervisor and CX simultaneously':'')+' → '+to,id);S.helpType=null;S.toast={k:'helpSent'}},
'dp-acc'(){const d=pendingDisp();d.st='Accepted';d.acc=S.now;const mv={id:'MOV-'+(51+S.moves.length),by:d.by,from:'RBC 2B',to:d.dest,why:'Dispatch '+d.id+' · '+T[d.type][0],start:S.now,exp:S.now+30,st:'Active',ret:null};
 S.moves.push(mv);d.mv=mv.id;log(ME.name,'Dispatch '+d.id+' accepted',d.id);log('System','Movement authorization '+mv.id+' issued: RBC 2B → '+d.dest+' until '+fmt(mv.exp)+' · unauthorized-exit alerts suspended',mv.id)},
'dp-no'(){const d=pendingDisp();d.st='Declined';d.why=val('dp-why')||'—';log(ME.name,'Dispatch '+d.id+' declined: '+d.why,d.id);S.stack=[];S.screen='home'},
'dp-ph'(){activeDisp().photo=demoShot('Dispatch done')},
'dp-done'(){const d=activeDisp(),mv=S.moves.find(m=>m.id===d.mv),dur=Math.max(1,S.now-d.acc);d.st='Completed';d.doneAt=S.now;if(mv){mv.st='Completed';mv.ret=S.now}
 S.tasks.forEach(x=>{if(['Scheduled','Ready','InProgress'].includes(x.st))x.adj+=dur});
 log(ME.name,'Dispatch '+d.id+' completed with photo · returned to RBC 2B',d.id);log('System','Remaining schedule shifted +'+dur+' min (authorized dispatch time is not counted as delay)',ME.id);
 notify('n_extended',{n:dur},'tasks');S.stack=[];S.screen='home'},
logout(){log(ME.name,'Signed out',ME.id);S.in=false;S.stack=[];S.screen='login'},
/* console */
m(v){S.ms=v},mlang(v){S.mlang=v},emp(v){S.sel.emp=v},acc(v){S.open[v]=!S.open[v]},sch(v){S.schedSel=v},mapF(v){S.mapF=v},
'sch-save'(){const x=S.tasks.find(z=>z.id===S.schedSel),r=val('sc-r'),s=parseT(val('sc-s')),e=parseT(val('sc-e'));
 if(!r){flash(M('A reason is required to change a schedule.','السبب إلزامي لتعديل الجدول.'));return}if(!(e>s)){flash(M('End must be after start.','يجب أن تكون النهاية بعد البداية.'));return}
 log(who(),'Schedule changed for '+x.id+': '+fmt(st(x))+'–'+fmt(en(x))+' → '+fmt(s)+'–'+fmt(e)+' · reason: '+r,x.id);x.s=s;x.e=e;x.adj=0;notify('n_schedule',{},'tasks');tick();flash(M('Schedule updated and sent to the employee.','تم تحديث الجدول وإرساله للموظف.'))},
assign(){const k=val('as-k'),s=parseT(val('as-s')),e=parseT(val('as-en')),n=+val('as-ph');if(!(e>s)){flash(M('End must be after start.','يجب أن تكون النهاية بعد البداية.'));return}
 const base=TASKDEF.find(d=>d.k===k)||{ck:['ck_glass','ck_mop'],eq:['eq_cloth','eq_mop'],mt:['CHM-GLS-001','CHM-FLR-005']};
 const x=mkTask({k,s,e,pr:val('as-p'),ph:n===2?['before','after']:['after'],ck:base.ck,eq:base.eq,mt:base.mt},9+S.tasks.length);
 S.tasks.push(x);S.tasks.sort((a,b)=>a.s-b.s);log(who(),'Task '+x.id+' ('+T[k][0]+') assigned '+fmt(s)+'–'+fmt(e),x.id);notify('n_newTask',{},'tasks');tick();flash(M('Task assigned.','تم إسناد المهمة.'))},
'dp-send'(v){const e=allEmp().find(z=>z.id===v),id='DSP-'+(401+S.disp.length);
 const d={id,to:v,toName:e.name,type:val('dp-t'),dest:val('dp-d'),instr:val('dp-i'),pr:val('dp-p'),by:who(),at:S.now,st:v===ME.id?'Sent':'Delivered (demo — no device)'};
 S.disp.push(d);log(who(),'Dispatch '+id+' sent to '+e.name+': '+T[d.type][0]+' → '+d.dest+' ['+d.pr+']',id);
 if(v===ME.id){notify('newRequest',{},'dispatch');flash(M('Sent. The request is now on Rahim’s phone.','تم الإرسال. الطلب الآن على جوال رحيم.'))}else flash(M('Recorded. Only the demo employee (Rahim) has an interactive phone.','تم التسجيل. الموظف التجريبي رحيم فقط لديه جوال تفاعلي.'))},
'dp-close'(v){const d=S.disp.find(z=>z.id===v);d.st='Closed';log(who(),'Dispatch '+v+' reviewed and closed',v)},
'mv-ext'(v){const m=S.moves.find(z=>z.id===v);m.exp+=15;log(who(),'Movement authorization '+v+' extended to '+fmt(m.exp),v);notify('n_moveExt')},
'brk-ok'(v){const b=S.breaks.find(z=>z.id===v);Object.assign(b,{st:'Approved',by:who(),dec:S.now,start:S.now,end:S.now+b.dur});log(who(),'Break '+v+' approved · '+fmt(b.start)+'–'+fmt(b.end)+' · availability set to On break',v);notify('n_breakApproved')},
'brk-no'(v){const b=S.breaks.find(z=>z.id===v);Object.assign(b,{st:'Rejected',by:who(),dec:S.now});log(who(),'Break '+v+' rejected',v);notify('n_breakRejected')},
'as-ok'(v){const a=S.assists.find(z=>z.id===v),h=EMP.find(z=>z.id===val('ah-'+v));if(!h||['break','off'].includes(h.st)){flash(M('Pick an available employee.','اختر موظفًا متاحًا.'));return}
 Object.assign(a,{st:'Approved',helper:h.name,s:S.now,e:S.now+30,by:who(),out:'Helper on the way'});log(who(),'Assistance '+v+' approved · '+h.name+' assigned '+fmt(a.s)+'–'+fmt(a.e)+' (notified)',v);notify('n_helpApproved')},
'as-no'(v){const a=S.assists.find(z=>z.id===v);Object.assign(a,{st:'Rejected',by:who()});log(who(),'Assistance '+v+' rejected',v);notify('n_helpRejected')},
'as-close'(v){const a=S.assists.find(z=>z.id===v);Object.assign(a,{st:'Closed',e:S.now,out:'Resolved'});log(who(),'Assistance '+v+' closed — resolved at '+fmt(S.now),v)},
ver(v){const x=S.tasks.find(z=>z.id===v);Object.assign(x,{st:'Verified',ver:S.now,by:who()});log(who(),'Task '+v+' verified (photos + checklist reviewed)',v);notify('n_taskVerified');tick()},
rej(v){const x=S.tasks.find(z=>z.id===v),r=val('rj-'+v)||'Mirror streaks and wet patch near sink — please redo.';Object.assign(x,{st:'Rejected',rej:r});x.rounds++;log(who(),'Task '+v+' rejected → re-cleaning requested: '+r,v);notify('n_taskRejected',{},'tasks')},
fieldv(v){log(who(),'Field verification visit logged at RBC 2B for '+v,v);flash(M('Field visit logged.','تم تسجيل الزيارة الميدانية.'))},
mi(){const c=val('mi-p'),q=+val('mi-q');if(!(q>0)){flash(M('Enter a quantity.','أدخل الكمية.'));return}const id='MI-'+(312+S.issues.length-1);
 S.issues.push({id,at:S.now,by:ROLES[S.role].who,items:[[c,q]],conf:null});S.consSaved=null;log(who(),'Material issuance '+id+': '+c+' × '+q+' (mock stock move CX store → '+ME.name+')',id);notify('n_material',{},'receipt');flash(M('Issued. Waiting for the employee to confirm.','تم الصرف. بانتظار تأكيد الموظف.'))},
'geo-ok'(v){const g=S.geo.find(z=>z.id===v);Object.assign(g,{st:'Reviewed — justified',note:val('gn-'+v)||'Justified',by:who()});log(who(),'Geofence exception '+v+' reviewed: justified',v)},
'geo-no'(v){const g=S.geo.find(z=>z.id===v);Object.assign(g,{st:'Reviewed — not justified',note:val('gn-'+v)||'Not justified — discussed with employee',by:who()});log(who(),'Geofence exception '+v+' reviewed: not justified (noted; no automatic deduction)',v)},
pol(v){const [b,p]=v.split('|');S.policy[b]=p;log(who(),'Next-task unlock rule for '+b+' set to: '+p,b);tick()},
'fin-ok'(){S.final={st:'Approved',by:who(),at:S.now,note:val('fn'),exc:''};log(who(),'FINAL SHIFT APPROVAL — SHIFT-1042-1216 approved','SHIFT-1042-1216');notify('n_shiftApproved')},
'fin-ret'(){S.returned=true;S.final.note=val('fn')||'Please complete the missing items';log(who(),'Shift returned for correction: '+S.final.note,'SHIFT-1042-1216');notify('n_shiftReturned')},
'fin-exc'(){const r=val('fn');if(!r){flash(M('Write the exception reason first.','اكتب سبب الاستثناء أولًا.'));return}S.final={st:'Approved',by:who(),at:S.now,note:'',exc:r};log(who(),'Shift approved WITH AUTHORIZED EXCEPTION: '+r,'SHIFT-1042-1216');notify('n_shiftApproved')},
/* demo controls */
clk(v){advance(+v)},
jump(){const x=S.tasks.find(z=>!['Submitted','Verified'].includes(z.st)&&st(z)>S.now);if(x)advance(st(x)-S.now);else advance(15)},
out(){S.outside=!S.outside;log('Demo control','Simulated position: '+(S.outside?'OUTSIDE':'inside')+' RBC geofence','demo');tick()},
offline(){S.offline=!S.offline;if(!S.offline){const q=S.audit.filter(a=>a.sync==='queued');q.forEach(a=>a.sync='device→API');if(q.length)log('System',q.length+' record(s) queued offline were synced; duplicates rejected by transaction ID (simulated)','sync')}},
tpl(){S.tpl=S.tpl==='cleaner'?'barista':'cleaner';S.draft={which:S.draft.which}},
auto(){if(!S.att.in||!S.insp.start){flash(M('Check in and complete the start inspection on the phone first.','سجّل الحضور وأكمل فحص البداية على الجوال أولًا.'));return}
 if(onBreak())onBreak().ended=S.now;S.outside=false;
 S.tasks.forEach(x=>{if(['Submitted','Verified'].includes(x.st))return;if(st(x)>S.now)advance(st(x)-S.now);x.ck.forEach(k=>x.done[k]=true);x.ph.forEach(p=>x.shots[p]=demoShot(p+' · '+x.id));x.st='Submitted';x.sub=S.now;log(ME.name,'Task '+x.id+' submitted (demo auto-fill)',x.id);advance(Math.min(20,Math.max(5,en(x)-S.now-5)))});
 flash(M('Remaining tasks submitted with demo photos.','تم تسليم المهام المتبقية بصور تجريبية.'))},
verall(){S.tasks.filter(x=>x.st==='Submitted').forEach(x=>{Object.assign(x,{st:'Verified',ver:S.now,by:PEOPLE.cx+' (CX)'});log(PEOPLE.cx+' (CX)','Task '+x.id+' verified (demo bulk)',x.id)});tick()},
reset(){initState()},
view(v){S.mview=v},tabsel(v){S.tab=v}
};
function doSubmit(x){x.st='Submitted';x.sub=S.now;S.modal=null;S.returned=false;
 log(ME.name,'Task '+x.id+' submitted · '+x.ph.length+' photo(s) · checklist '+x.ck.length+'/'+x.ck.length+' · location in zone (simulated)'+(x.delay?' · DELAYED '+x.delay+' min: '+x.delayWhy:''),x.id);tick();S.toast={k:'submittedMsg'}}

const STEPS=[
 ['Choose language','اختيار اللغة',()=>S.lang,'p','lang'],['Sign in','تسجيل الدخول',()=>S.in,'p','login'],['Digital ID','البطاقة الرقمية',()=>S.idSeen,'p','idcard'],
 ['Check in · face + GPS','الحضور · الوجه والموقع',()=>S.att.in,'p','home'],['Start inspection','فحص البداية',()=>S.insp.start,'p','insp'],['Confirm materials','تأكيد المواد',()=>S.issues[0].conf,'p','receipt'],
 ['Submit task 1 with photos','تسليم المهمة 1 بالصور',()=>S.tasks[0].sub,'p','tasks'],['Verify or reject task','اعتماد أو رفض المهمة',()=>S.tasks[0].ver||S.tasks[0].rounds,'c','review'],
 ['Request break','طلب استراحة',()=>S.breaks.length,'p','break'],['Approve break','الموافقة على الاستراحة',()=>S.breaks.some(b=>b.st!=='Pending'),'c','breaks'],
 ['Dispatch from map','توجيه من الخريطة',()=>S.disp.some(d=>d.to===ME.id),'c','map'],['Accept & finish dispatch','قبول وإنجاز المهمة الإضافية',()=>S.disp.some(d=>d.to===ME.id&&['Completed','Closed'].includes(d.st)),'p','dispatch'],
 ['Request & approve help','طلب ومنح المساعدة',()=>S.assists.some(a=>a.st!=='Pending'),'p','assist'],['Geofence exception (optional)','استثناء النطاق (اختياري)',()=>S.geo.some(g=>g.st!=='Open'),'c','geo'],
 ['Finish remaining tasks','إنهاء المهام المتبقية',()=>S.tasks.every(x=>['Submitted','Verified'].includes(x.st)),'p','tasks'],['End inspection + consumption','فحص النهاية والاستهلاك',()=>S.insp.end&&S.consSaved,'p','checkout'],
 ['Check out','الانصراف',()=>S.att.out,'p','checkout'],['Final shift approval','الاعتماد النهائي للوردية',()=>S.final.st==='Approved','c','checklist']];
function renderJourney(){const el=$('journey');const di=STEPS.findIndex(s=>!s[2]());
 el.innerHTML=STEPS.map((s,i)=>`<button class="js ${s[2]()?'ok':''} ${i===di?'nx':''}" data-a="step" data-v="${i}"><i>${s[2]()?'✓':i+1}</i><span>${M(s[0],s[1])}</span><small>${s[3]==='p'?M('Phone','الجوال'):M('Odoo','أودو')}</small></button>`).join('');
 const nx=el.querySelector('.nx');if(nx&&S._lastNx!==di){S._lastNx=di;nx.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}}
A.step=v=>{const s=STEPS[+v];if(s[3]==='p'){if(!S.lang)S.screen='lang';else if(!S.in&&s[4]!=='lang')S.screen='login';else{if(s[4]==='dispatch'&&!pendingDisp()&&!activeDisp()){S.ms='map';S.mview='console';return}S.stack=['home'];if(s[4]==='insp')S.draft.which=S.insp.start?'end':'start';if(s[4]==='idcard')S.idSeen=true;S.screen=s[4];if(s[4]==='home')S.stack=[]}S.mview='phone'}else{S.ms=s[4];S.mview='console';if(s[4]==='checklist')S.open={s1:1,s7:1}}};
function renderControls(){$('clock').textContent=fmt(S.now);
 $('c-out').classList.toggle('on',S.outside);$('c-off').classList.toggle('on',S.offline);$('c-tpl').textContent=M('Inspection: ','الفحص: ')+(S.tpl==='cleaner'?M('Cleaner','عامل نظافة'):M('Barista','باريستا'));
 document.querySelectorAll('[data-a=view]').forEach(b=>b.classList.toggle('on',b.dataset.v===S.mview));$('stage').dataset.view=S.mview;
 document.querySelectorAll('[data-a=tabsel]').forEach(b=>b.classList.toggle('on',b.dataset.v===S.tab));$('proto').hidden=S.tab!=='proto';$('arch').hidden=S.tab!=='arch';
 $('plang').innerHTML=LANGS.map(l=>`<button class="${S.lang===l.c?'on':''}" data-a="lang" data-v="${l.c}" ${l.rtl?'dir="rtl"':''}>${l.n}</button>`).join('');}
let lastPS=null,lastMS=null;
function render(){const ps=document.querySelector('#phone .scr'),mm=document.querySelector('#console .o-main');
 const pTop=ps&&lastPS===S.screen?ps.scrollTop:0,mTop=mm&&lastMS===S.ms?mm.scrollTop:0;
 renderPhone();renderConsole();renderJourney();renderControls();
 if(S.cflash){const f=document.createElement('div');f.className='o-flash';f.textContent=S.cflash;document.querySelector('#console .o-main').prepend(f)}
 const ps2=document.querySelector('#phone .scr'),mm2=document.querySelector('#console .o-main');if(ps2)ps2.scrollTop=pTop;if(mm2)mm2.scrollTop=mTop;lastPS=S.screen;lastMS=S.ms}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=A[b.dataset.a];if(!a)return;e.preventDefault();
 S.cflash=null;const r=a(b.dataset.v);if(r!==false)render()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.f){if(el.dataset.f==='role'){S.role=el.value;if(S.role==='SUP'&&!allEmp().some(z=>z.id===S.sel.emp))S.sel.emp=ME.id}else if(el.dataset.f==='mapB'){S.mapB=el.value;S.mapF='G'}else S[el.dataset.f]=el.value;render();return}
 if(el.type==='file'&&el.files[0]){const rd=new FileReader();rd.onload=()=>{const u=rd.result;
  if(el.dataset.shot)curT().shots[el.dataset.shot]=u;else if(el.dataset.insp)S.draft[S.draft.which].photo=u;else if(el.dataset.disp)activeDisp().photo=u;render()};rd.readAsDataURL(el.files[0])}});
document.addEventListener('input',e=>{const el=e.target;if(el.id==='insp-n'&&S.draft[S.draft.which])S.draft[S.draft.which].notes=el.value;
 if(el.dataset.cons){const [c,f]=el.dataset.cons.split('|');S.cons[c][f]=el.value}});
initState();render();
