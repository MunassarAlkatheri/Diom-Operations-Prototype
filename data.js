/* DIOM Operations prototype — demo data, shared state and workflow logic.
   ALL DATA IS DEMO DATA. Nothing here talks to Odoo, GPS, cameras, biometrics or push services. */
const pad=n=>String(n).padStart(2,'0');
const fmt=m=>m==null?'—':pad(Math.floor(m/60)%24)+':'+pad(m%60);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function t(k,p){const r=T[k];let s=r?(r[LI[S.lang||'en']]||r[0]):k;if(p)for(const x in p)s=s.split('{'+x+'}').join(p[x]);return s}
function M(en,ar){return S.mlang==='ar'?ar:en}
const isRtl=l=>l==='ar'||l==='ur';

const BUILDINGS=[
 {id:'RBC',ar:'RBC',sup:'Imran Khan',floors:3,x:170,y:150,r:92},
 {id:'Century Corner',ar:'سنشري كورنر',sup:null,floors:2,x:470,y:120,r:72},
 {id:'Diom1',ar:'ديوم 1',sup:'Tariq Mehmood',floors:2,x:720,y:200,r:70},
 {id:'Al Nakhla',ar:'النخلة',sup:null,floors:2,x:420,y:360,r:76}];
const BN=b=>{const x=BUILDINGS.find(z=>z.id===b);return x?M(x.id,x.ar):b};
const PEOPLE={cx:'Sara Al-Otaibi',sup:'Imran Khan',tl:'Team Leader (demo)',admin:'System Admin (demo)'};
const ROLES={CX:{en:'CX Employee',ar:'موظف تجربة العملاء',who:PEOPLE.cx},SUP:{en:'Labor Supervisor · RBC',ar:'مشرف العمالة · RBC',who:PEOPLE.sup},TL:{en:'Team Leader',ar:'قائد الفريق',who:PEOPLE.tl},ADMIN:{en:'System Administrator',ar:'مدير النظام',who:PEOPLE.admin}};
const PERM={verify:['CX','SUP'],break:['SUP','CX'],assist:['SUP','CX'],dispatch:['CX','SUP'],move:['SUP','CX'],issue:['CX'],schedule:['CX','SUP','TL'],final:['CX','SUP'],geo:['CX','SUP','TL'],settings:['ADMIN'],assign:['CX','TL']};
const can=a=>PERM[a].includes(S.role);

const ME={id:'DIOM-E-1042',name:'Md. Rahim Uddin',nameAr:'محمد رحيم الدين',b:'RBC',zone:'2B',floor:'2',lang:'bn',shift:[420,900]};
const EMP=[
 {id:'DIOM-E-1017',name:'Asif Mahmood',title:'cleaner',b:'RBC',zone:'1A',lang:'ur',st:'working',task:'Lobby G — mop & glass',x:120,y:120},
 {id:'DIOM-E-1023',name:'Jomar Reyes',title:'cleaner',b:'RBC',zone:'3C',lang:'fil',st:'break',task:'—',x:205,y:105},
 {id:'DIOM-E-1051',name:'Kamal Hossain',title:'cleaner',b:'RBC',zone:'2A',lang:'bn',st:'available',task:'Corridor 2A — waiting',x:125,y:190},
 {id:'DIOM-E-1090',name:'Rowena Cruz',title:'barista',b:'RBC',zone:'G-Coffee',lang:'fil',st:'working',task:'Coffee point — service',x:215,y:185},
 {id:'DIOM-E-1060',name:'Maria Santos',title:'barista',b:'Century Corner',zone:'1-Coffee',lang:'fil',st:'working',task:'Coffee bar — opening',x:450,y:100},
 {id:'DIOM-E-1033',name:'Bilal Ahmed',title:'cleaner',b:'Century Corner',zone:'1A',lang:'ur',st:'working',task:'Restrooms 1A',x:500,y:140},
 {id:'DIOM-E-1071',name:'Nur Alam',title:'cleaner',b:'Diom1',zone:'GA',lang:'bn',st:'off',task:'Shift starts 15:00',x:735,y:180},
 {id:'DIOM-E-1080',name:'Ahmed Saleh',title:'cleaner',b:'Al Nakhla',zone:'1B',lang:'ar',st:'working',task:'Entrance — sweep',x:400,y:345},
 {id:'DIOM-E-1085',name:'Arnel Bautista',title:'cleaner',b:'Al Nakhla',zone:'2A',lang:'fil',st:'available',task:'Between tasks',x:445,y:385}];
const PRODUCTS=[
 {code:'CHM-FLR-005',name:'Neutral floor cleaner',ar:'منظف أرضيات متعادل',uom:'L'},
 {code:'CHM-WC-002',name:'Toilet bowl cleaner',ar:'منظف مراحيض',uom:'L'},
 {code:'CHM-GLS-001',name:'Glass cleaner',ar:'منظف زجاج',uom:'L'},
 {code:'CHM-DIS-004',name:'Food-safe disinfectant',ar:'مطهر آمن للأغذية',uom:'L'},
 {code:'CON-BAG-60',name:'Garbage bags 60 L',ar:'أكياس نفايات 60 لتر',uom:'pcs'},
 {code:'CON-TP-12',name:'Toilet paper roll',ar:'ورق حمام',uom:'roll'},
 {code:'CON-SOAP-1',name:'Hand soap refill',ar:'عبوة صابون يدين',uom:'L'}];
const PN=c=>{const p=PRODUCTS.find(x=>x.code===c);return p?M(p.name,p.ar):c};
const TASKDEF=[
 {k:'t1',s:420,e:460,pr:'High',ph:['before','after'],ck:['ck_bins','ck_wc','ck_mirror','ck_refill','ck_mop'],eq:['eq_trolley','eq_cloth','eq_mop'],mt:['CHM-WC-002','CON-TP-12','CON-SOAP-1','CON-BAG-60']},
 {k:'t2',s:465,e:510,pr:'Normal',ph:['after'],ck:['ck_sign','ck_dust','ck_mop'],eq:['eq_mop','eq_sign'],mt:['CHM-FLR-005']},
 {k:'t3',s:525,e:570,pr:'Normal',ph:['before','after'],ck:['ck_tables','ck_chairs','ck_glass','ck_bins'],eq:['eq_cloth','eq_vac'],mt:['CHM-GLS-001','CON-BAG-60']},
 {k:'t4',s:600,e:630,pr:'High',ph:['before','after'],ck:['ck_fridge','ck_counter','ck_bins','ck_mop'],eq:['eq_cloth','eq_mop'],mt:['CHM-DIS-004','CON-BAG-60']},
 {k:'t5',s:690,e:735,pr:'High',ph:['after'],ck:['ck_refill','ck_mirror','ck_mop'],eq:['eq_trolley','eq_cloth','eq_mop'],mt:['CON-TP-12','CON-SOAP-1']},
 {k:'t6',s:810,e:855,pr:'Normal',ph:['after'],ck:['ck_bins','ck_desks'],eq:['eq_trolley','eq_cloth'],mt:['CON-BAG-60']}];
const INSP={cleaner:['in_trolley','in_mop','in_bucket','in_tools','in_chem','in_ppe','in_cond'],barista:['ba_machine','ba_grinder','ba_brew','ba_tools','ba_beans','ba_milk','ba_water','ba_cups','ba_station']};
const ZONES=['1A','1B','1C','2A','2B','2C','3A','3B','3C','G-Lobby','G-Coffee','B1-Loading'];

let S;
function mkTask(d,i){return {id:'TSK-'+(1601+i),k:d.k,s:d.s,e:d.e,adj:0,pr:d.pr,ph:d.ph.slice(),ck:d.ck.slice(),eq:d.eq.slice(),mt:d.mt.slice(),st:'Scheduled',done:{},shots:{},sub:null,ver:null,by:null,rej:null,delay:0,delayWhy:'',rounds:0}}
function initState(){
 S={now:410,lang:null,mlang:'en',role:'CX',screen:'splash',stack:[],in:false,offline:false,outside:false,outSince:null,tpl:'cleaner',
  policy:{RBC:'submission','Century Corner':'submission',Diom1:'verification','Al Nakhla':'submission'},
  att:{in:null,out:null,face:null,gps:null},flow:null,breaks:[],disp:[],assists:[],moves:[],geo:[],notifs:[],audit:[],
  insp:{start:null,end:null},draft:{},
  issues:[{id:'MI-0311',at:405,by:PEOPLE.cx,items:[['CHM-FLR-005',2],['CHM-WC-002',1],['CHM-GLS-001',0.5],['CHM-DIS-004',0.5],['CON-BAG-60',20],['CON-TP-12',12],['CON-SOAP-1',2]],conf:null}],
  cons:{},consSaved:null,tasks:TASKDEF.map(mkTask),final:{st:null,by:null,at:null,note:'',exc:''},returned:false,idSeen:false,seq:0,
  sel:{task:null,emp:ME.id},ms:'dashboard',fb:'all',open:{s1:1},toast:null,modal:null,mview:'both',tab:'proto',bdg:{},
  helpType:null,breakDur:15,schedSel:'TSK-1602',mapB:'RBC',mapF:'2'};
 log('System','Shift record created: DIOM – Daily Employee Shift Checklist · '+ME.name+' · 16 Dec 2026 · 07:00–15:00','SHIFT-'+ME.id.slice(-4)+'-1216');
 log(PEOPLE.cx+' (CX)','Material issuance MI-0311 created (7 lines) — awaiting employee receipt','MI-0311');
}
function log(actor,action,rec){
 const emp=actor===ME.name;
 S.audit.unshift({txn:'TXN-1216-'+pad(++S.seq).padStart(4,'0'),t:S.now,actor,action,rec:rec||'',sync:emp&&S.offline?'queued':(emp?'device→API':'console')});
}
function notify(k,p,link){S.notifs.unshift({k,p:p||{},t:S.now,read:false,link:link||null});S.toast={k,p:p||{}};}

/* derived */
const st=x=>x.s+x.adj, en=x=>x.e+x.adj;
const isDoneRule=x=>S.policy[ME.b]==='verification'?x.st==='Verified':(x.st==='Submitted'||x.st==='Verified');
function prevOk(i){for(let j=0;j<i;j++)if(!isDoneRule(S.tasks[j]))return false;return true}
function curTask(){return S.tasks.find((x,i)=>['Ready','InProgress','Rejected','Recleaning'].includes(x.st))||S.tasks.find((x,i)=>x.st==='Scheduled'&&prevOk(i))}
function onBreak(){return S.breaks.find(b=>b.st==='Approved'&&!b.ended)}
function activeDisp(){return S.disp.find(d=>d.to===ME.id&&d.st==='Accepted')}
function pendingDisp(){return S.disp.find(d=>d.to===ME.id&&d.st==='Sent')}
function activeMove(){return S.moves.find(m=>m.st==='Active'&&S.now<m.exp)}
function meStatus(){if(!S.att.in||S.att.out)return 'off';if(onBreak())return 'break';if(activeDisp())return 'dispatch';return 'working'}
function tracking(){return !!S.att.in&&!S.att.out}
function openGeo(){return S.geo.filter(g=>g.st==='Open')}
function photoOk(x){return x.ph.every(p=>x.shots[p])}

/* clock */
function advance(n){for(let i=0;i<n;i++){S.now++;tick()}}
function tick(){
 S.tasks.forEach((x,i)=>{if(x.st==='Scheduled'&&prevOk(i)&&S.now>=st(x))x.st='Ready'});
 S.breaks.forEach(b=>{if(b.st==='Approved'&&!b.ended&&S.now>=b.end){b.ended=b.end;log('System','Break '+b.id+' ended automatically at approved end time',b.id)}});
 S.moves.forEach(m=>{if(m.st==='Active'&&S.now>=m.exp){m.st='Expired';log('System','Movement authorization '+m.id+' expired',m.id)}});
 if(tracking()&&S.outside&&!activeMove()){
  if(S.outSince==null)S.outSince=S.now;
  const g=S.geo.find(g=>g.end==null);
  if(!g&&S.now-S.outSince>=5){const id='GEO-'+(301+S.geo.length);S.geo.push({id,start:S.outSince,end:null,st:'Open',note:'',by:null});
   notify('n_geo');log('System','Geofence exception '+id+': outside RBC zone 2B for 5 min without authorization — sent to Labor Supervisor for review (no automatic penalty)',id)}
 } else if(!S.outside||activeMove()){S.outSince=null;const g=S.geo.find(g=>g.end==null);if(g){g.end=S.now;log('System','Employee returned inside zone; exception '+g.id+' duration '+(g.end-g.start)+' min',g.id)}}
}
function geoDur(g){return (g.end==null?S.now:g.end)-g.start}

/* shift checklist computation */
function shiftCalc(){
 const tk=S.tasks, sub=tk.filter(x=>['Submitted','Verified'].includes(x.st)).length, ver=tk.filter(x=>x.st==='Verified').length;
 const brk=S.breaks.filter(b=>b.st==='Approved'),brkMin=brk.reduce((a,b)=>a+((b.ended||Math.min(S.now,b.end))-b.start),0);
 const shotsNeeded=tk.reduce((a,x)=>a+x.ph.length,0),shotsHave=tk.reduce((a,x)=>a+x.ph.filter(p=>x.shots[p]).length,0);
 const allConf=S.issues.every(i=>i.conf), codes=consCodes(), consDone=S.consSaved&&codes.every(c=>S.cons[c]&&S.cons[c].s);
 const sec=[
  {k:'s1',ok:true},
  {k:'s2',ok:!!(S.att.in&&S.att.out)&&!S.breaks.some(b=>b.st==='Pending')},
  {k:'s3',ok:openGeo().length===0},
  {k:'s4',ok:!!(S.insp.start&&S.insp.end)&&shotsHave===shotsNeeded},
  {k:'s5',ok:allConf},
  {k:'s6',ok:!!consDone},
  {k:'s7',ok:ver===tk.length&&!S.disp.some(d=>d.to===ME.id&&['Sent','Accepted','Completed'].includes(d.st))&&!S.assists.some(a=>a.st==='Pending')}];
 const mand=sec.slice(1,7).every(s=>s.ok)&&sub===tk.length;
 let status;
 if(S.final.st==='Approved')status='Approved';
 else if(S.returned)status='Returned';
 else if(!S.att.out)status='InProgress';
 else if(openGeo().length)status='Exception';
 else if(!mand)status='Incomplete';
 else status='PendingReview';
 return {sec,sub,ver,brk,brkMin,shotsNeeded,shotsHave,allConf,consDone,status,mand,ready:sec.every(s=>s.ok)};
}
function consCodes(){const s=new Set();S.issues.forEach(i=>i.items.forEach(([c])=>s.add(c)));return [...s]}
function issuedQty(c){return S.issues.filter(i=>i.conf).reduce((a,i)=>a+i.items.filter(x=>x[0]===c).reduce((b,x)=>b+x[1],0),0)}
function issuedAll(c){return S.issues.reduce((a,i)=>a+i.items.filter(x=>x[0]===c).reduce((b,x)=>b+x[1],0),0)}
const SS_EN={InProgress:['In Progress','قيد التنفيذ'],PendingReview:['Pending Review','بانتظار المراجعة'],Incomplete:['Incomplete','غير مكتملة'],Returned:['Returned for Correction','معادة للتصحيح'],Approved:['Approved','معتمدة'],Exception:['Exception Review','مراجعة استثناء']};

/* demo photo generator */
function demoShot(label,hue){
 const h=hue==null?Math.floor(Math.random()*360):hue;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},35%,78%)"/><stop offset="1" stop-color="hsl(${(h+40)%360},40%,58%)"/></linearGradient></defs><rect width="320" height="240" fill="url(#g)"/><rect x="30" y="150" width="260" height="60" fill="rgba(255,255,255,.35)"/><rect x="60" y="60" width="70" height="90" rx="6" fill="rgba(255,255,255,.5)"/><circle cx="220" cy="95" r="34" fill="rgba(255,255,255,.45)"/><rect x="0" y="0" width="320" height="30" fill="rgba(0,0,0,.45)"/><text x="10" y="20" font-family="Arial" font-size="13" fill="#fff">DEMO PHOTO · ${label} · ${fmt(S.now)}</text></svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
