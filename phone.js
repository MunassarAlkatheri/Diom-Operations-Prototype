/* Employee mobile app screens */
const IC={
home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
id:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M14 10h4M14 14h4M6 16c.5-1.5 1.7-2 3-2s2.5.5 3 2"/>',
clip:'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 11l2 2 4-4M9 17h6"/>',
box:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
cup:'<path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M7 2v3M11 2v3"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7M12 17h.01"/>',
hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
cam:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
check:'<path d="M4 12l5 5L20 6"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
pin:'<path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
face:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="9" cy="10" r=".8"/><circle cx="15" cy="10" r=".8"/><path d="M9 15c1.5 1.3 4.5 1.3 6 0"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
move:'<path d="M5 12h14M13 6l6 6-6 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5"/><circle cx="17" cy="7" r="2.5"/><path d="M17 12.5c2.5 0 4.3 1.3 5 4"/>',
sos:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>',
cloud:'<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
cloudoff:'<path d="M3 3l18 18M8 8.1A5 5 0 0 0 7 18h11"/><path d="M12 6.5A6 6 0 0 1 19.5 10a4 4 0 0 1 2 6"/>'};
const ic=(n,c)=>`<svg class="i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const chip=(txt,c)=>`<span class="chip ${c||''}">${txt}</span>`;
const stc=s=>({Scheduled:'g',Ready:'b',InProgress:'b',Submitted:'a',Verified:'ok',Rejected:'bad',Recleaning:'bad'}[s]||'g');
function avatar(name,sz,cls){const ini=name.replace(/^Md\. /,'').split(' ').map(w=>w[0]).slice(0,2).join('');const h=[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%360;return `<span class="av ${cls||''}" style="--h:${h};width:${sz}px;height:${sz}px;font-size:${sz*.38}px">${ini}</span>`}
function qr(seed,size){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;const n=21,cell=size/n;let r='';const rnd=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)%100};
 const fin=(x,y)=>`<rect x="${x*cell}" y="${y*cell}" width="${7*cell}" height="${7*cell}" fill="#111"/><rect x="${(x+1)*cell}" y="${(y+1)*cell}" width="${5*cell}" height="${5*cell}" fill="#fff"/><rect x="${(x+2)*cell}" y="${(y+2)*cell}" width="${3*cell}" height="${3*cell}" fill="#111"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if(rnd()<48)r+=`<rect x="${x*cell}" y="${y*cell}" width="${cell+.3}" height="${cell+.3}" fill="#111"/>`}
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#fff"/>${r}${fin(0,0)}${fin(14,0)}${fin(0,14)}</svg>`}
const tn=x=>t(x.k);

/* ---------- screens ---------- */
const SCR={
splash(){return `<div class="splash" data-a="go-lang"><div class="logo">${logoMark(64)}</div><div class="sp-n">DIOM Operations</div><div class="sp-t">Facilities Management · إدارة المرافق</div><div class="sp-tap">Tap to continue · اضغط للمتابعة</div><div class="demo-b">DEMO</div></div>`},
lang(){return `<div class="pad"><div class="logo sm">${logoMark(40)}</div><h1 class="ttl">Choose your language</h1><p class="mut">اختر لغتك · আপনার ভাষা নির্বাচন করুন · اپنی زبان منتخب کریں · Piliin ang iyong wika</p>
 <div class="langs">${LANGS.map(l=>`<button class="lng ${S.lang===l.c?'on':''}" data-a="lang" data-v="${l.c}" dir="${l.rtl?'rtl':'ltr'}"><b>${l.n}</b><span>${l.e}</span>${S.lang===l.c?ic('check'):''}</button>`).join('')}</div>
 <button class="btn pri big" data-a="lang-go" ${S.lang?'':'disabled'}>${S.lang?t('continue'):'Continue'}</button></div>`},
login(){return `<div class="pad"><div class="logo sm">${logoMark(40)}</div><h1 class="ttl">${t('login')}</h1>
 <label class="fl">${t('empId')}<input class="inp" id="lg-id" value="${ME.id}" inputmode="text"></label>
 <label class="fl">${t('pin')}<input class="inp" id="lg-pin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></label>
 <p class="hint">${t('loginHint')}</p><div id="lg-err" class="err"></div>
 <button class="btn pri big" data-a="login">${t('login')}</button>
 <button class="lnk" data-a="go" data-v="lang">${ic('globe')} ${LANGS.find(l=>l.c===S.lang).n}</button></div>`},
home(){
 const c=curTask(),sc=shiftCalc(),b=onBreak(),ad=activeDisp(),pd=pendingDisp(),done=S.tasks.filter(x=>['Submitted','Verified'].includes(x.st)).length;
 let hero;
 if(!S.att.in)hero=`<button class="hero" data-a="ci"><span class="h-ic">${ic('face')}</span><span><b>${t('checkIn')}</b><small>${t('faceVerify')} · ${t('gpsCheck')}</small></span>${ic('chev','fl')}</button>`;
 else if(S.att.out)hero=`<div class="hero done"><span class="h-ic">${ic('check')}</span><span><b>${t('checkedOut')} ${fmt(S.att.out)}</b><small>${t('shiftStatus')}: ${t('ss_'+sc.status)}</small></span></div>`;
 else if(b)hero=`<div class="hero brk"><span class="h-ic">${ic('cup')}</span><span><b>${t('onBreak')}</b><small>${t('breakEnds',{t:fmt(b.end)})}</small></span><button class="btn sm wh" data-a="brk-end">${t('endBreak')}</button></div>`;
 else if(ad)hero=`<button class="hero dsp" data-a="go" data-v="dispatch"><span class="h-ic">${ic('move')}</span><span><b>${t('dispatchActive')}</b><small>${t(ad.type)} · ${esc(ad.dest)}</small></span>${ic('chev','fl')}</button>`;
 else if(c)hero=`<button class="hero" data-a="task" data-v="${c.id}"><span class="h-ic">${ic('clip')}</span><span><small>${t('current')} · ${fmt(st(c))}–${fmt(en(c))}</small><b>${tn(c)}</b><small>${chip(t('st_'+c.st),stc(c.st))}</small></span>${ic('chev','fl')}</button>`;
 else hero=`<button class="hero done" data-a="go" data-v="checkout"><span class="h-ic">${ic('check')}</span><span><b>${t('allDone')}</b><small>${t('endShiftSteps')}</small></span>${ic('chev','fl')}</button>`;
 const q=[['id','myId','idcard'],['clip','inspection','insp'],['box','matReceipt','receipt'],['drop','consumption','cons'],['cup','breakReq','break'],['help','assist','assist'],['hist','history','history'],['out',S.att.in&&!S.att.out?'checkOut':'attendance',S.att.in&&!S.att.out?'checkout':'history']];
 return `<div class="hdr">${avatar(ME.name,44)}<div><small>${t('hello')}</small><b>${esc(ME.name)}</b><small>${t('cleaner')} · RBC · ${t('zone')} ${ME.zone}</small></div></div>
 ${S.outside&&tracking()&&!activeMove()?`<div class="ban bad">${ic('alert')} ${t('geoWarn')}</div>`:''}
 ${pd?`<button class="ban dsp" data-a="go" data-v="dispatch">${ic('bell')} ${t('newRequest')} — ${t(pd.type)}</button>`:''}
 <div class="pad2">${hero}
 <div class="shift"><div><small>${t('shift')}</small><b>07:00 – 15:00</b></div><div><small>${t('attendance')}</small><b>${S.att.in?fmt(S.att.in):'—'}</b></div><div><small>${t('tasksDone')}</small><b>${done}/${S.tasks.length}</b></div></div>
 <div class="bar"><i style="width:${done/S.tasks.length*100}%"></i></div>
 <h3 class="sh">${t('quick')}</h3><div class="grid">${q.map(([i,k,s])=>`<button class="qa" data-a="go" data-v="${s}">${ic(i)}<span>${t(k)}</span>${badgeFor(s)}</button>`).join('')}</div>
 <p class="sync">${S.offline?ic('cloudoff')+' '+t('syncPending'):ic('cloud')+' '+t('synced')}</p></div>`},
idcard(){return `${topbar(t('myId'))}<div class="pad2"><div class="idc"><div class="idc-h">${logoMark(26,'#fff')}<b>DIOM</b><span>${t('tagline')}</span></div>
 <div class="idc-b">${avatar(ME.name,88,'ring')}<h2>${esc(ME.name)}</h2><p class="idn">${ME.id}</p><p>${t('cleaner')}</p>
 <dl><dt>${t('building')}</dt><dd>RBC</dd><dt>${t('zone')}</dt><dd>${t('floor')} 2 · ${ME.zone}</dd><dt>${t('dept')}</dt><dd>${t('deptName')}</dd><dt>${t('status')}</dt><dd>${chip(t('active'),'ok')}</dd></dl>
 <div class="qr">${qr(ME.id,128)}</div><p class="hint c">${t('qrNote')}</p></div></div><div class="demo-n">${t('demo')} · ${t('simulated')}</div></div>`},
checkin(){const f=S.flow||{step:'face'},out=f.mode==='out';
 if(f.step==='face')return `${topbar(t('faceVerify'))}<div class="pad2 c"><div class="cam"><div class="oval ${f.scan?'scan':''}"></div><div class="cam-l">${f.scan?'…':ic('face')}</div></div><p class="big-t">${t('lookCamera')}</p><p class="simtag">${t('simulated')} — no camera or biometric processing</p><button class="btn pri big" data-a="ci-face">${t('verifyBtn')}</button></div>`;
 return `${topbar(t('gpsCheck'))}<div class="pad2 c"><div class="ok-c">${ic('check')}</div><p><b>${t('faceVerify')}: ${t('verified')}</b></p>
 <div class="gps ${S.outside?'bad':'ok'}">${ic('pin')}<div><b>${S.outside?t('outsideZone'):t('insideZone')}</b><small>RBC · ${t('simulated')}</small></div></div>
 <div class="kv"><span>${t('serverTime')}</span><b>${fmt(S.now)}</b></div>
 ${S.outside?`<p class="err">${t('v_loc')}</p><button class="btn big" data-a="back">${t('back')}</button>`:`<button class="btn pri big" data-a="ci-ok">${out?t('checkOut'):t('checkIn')}</button>`}</div>`},
checkout(){const endI=!!S.insp.end,cons=!!S.consSaved;return `${topbar(t('checkOut'))}<div class="pad2"><p class="mut">${t('endShiftSteps')}</p>
 <button class="row-b" data-a="insp-end">${ic(endI?'check':'clip',endI?'okc':'')}<span>${t('inspection')} · ${t('inspEnd')}</span>${ic('chev','fl')}</button>
 <button class="row-b" data-a="go" data-v="cons">${ic(cons?'check':'drop',cons?'okc':'')}<span>${t('consumption')}</span>${ic('chev','fl')}</button>
 ${(!endI||!cons)?`<div class="ban warn">${ic('alert')} ${t('coWarn')}</div>`:''}
 <button class="btn ${(!endI||!cons)?'':'pri'} big" data-a="co-start">${(!endI||!cons)?t('coAnyway'):t('checkOut')}</button></div>`},
tasks(){const pol=S.policy[ME.b];return `${topbar(t('todayTasks'),1)}<div class="pad2"><p class="hint">${ic('lock')} ${t('scheduleLocked')}</p>
 ${S.tasks.map((x,i)=>{const lk=x.st==='Scheduled'&&!prevOk(i),early=x.st==='Scheduled'&&prevOk(i);return `<button class="tk ${lk?'lk':''} ${['Ready','InProgress','Rejected','Recleaning'].includes(x.st)?'cur':''}" data-a="task" data-v="${x.id}">
 <span class="tk-t">${fmt(st(x))}<small>${fmt(en(x))}</small></span><span class="tk-b"><b>${tn(x)}</b><small>${lk?ic('lock')+' '+(pol==='verification'?t('lockedWhyV'):t('lockedWhy')):early?t('opensAt',{a:fmt(st(x))}):''}${x.delay?' · '+t('delayed'):''}</small></span>${chip(t('st_'+x.st),stc(x.st))}</button>`}).join('')}</div>`},
task(){const x=S.tasks.find(z=>z.id===S.sel.task);if(!x)return SCR.tasks();const i=S.tasks.indexOf(x),lk=x.st==='Scheduled'&&!prevOk(i);
 const need=x.ph.filter(p=>!x.shots[p]).length,canEdit=['InProgress','Recleaning'].includes(x.st);
 let act='';
 if(lk)act=`<button class="btn big" disabled>${ic('lock')} ${t('locked')}</button>`;
 else if(x.st==='Scheduled')act=`<button class="btn big" disabled>${t('opensAt',{a:fmt(st(x))})}</button>`;
 else if(x.st==='Ready')act=`<button class="btn pri big" data-a="t-start">${t('startTask')}</button>`;
 else if(x.st==='Rejected')act=`<button class="btn bad big" data-a="t-reclean">${t('reclean')}</button>`;
 else if(canEdit)act=`<button class="btn pri big" data-a="t-submit">${t('submit')}</button>`;
 else act=`<div class="ban ${x.st==='Verified'?'ok':'info'}">${ic('check')} ${x.st==='Verified'?t('n_taskVerified'):t('submittedMsg')}</div>`;
 return `${topbar(tn(x))}<div class="pad2 scr-b">
 <div class="chips">${chip(t('st_'+x.st),stc(x.st))}${chip(t('pr_'+x.pr),x.pr==='High'?'bad':'g')}${chip('RBC · '+t('floor')+' 2 · '+ME.zone,'g')}</div>
 <div class="kv"><span>${ic('clock')} ${t('window')}</span><b>${fmt(st(x))} – ${fmt(en(x))}${x.adj?` <small>(+${x.adj})</small>`:''}</b></div>
 ${x.rej?`<div class="ban bad"><b>${t('supNote')}:</b> ${esc(x.rej)}</div>`:''}
 <h3 class="sh">${t('instructions')}</h3><p class="instr">${t(x.k+'i')}</p>
 <h3 class="sh">${t('checklist')} <small>${Object.values(x.done).filter(Boolean).length}/${x.ck.length}</small></h3>
 ${x.ck.map(k=>`<button class="ck ${x.done[k]?'on':''}" data-a="ck" data-v="${k}" ${canEdit?'':'disabled'}><span class="box">${x.done[k]?ic('check'):''}</span>${t(k)}</button>`).join('')}
 <h3 class="sh">${t('photos')} <small>${x.ph.length-need}/${x.ph.length} ${t('required')}</small></h3>
 <div class="thumbs">${x.ph.map(p=>`<div class="th">${x.shots[p]?`<img src="${x.shots[p]}" alt="">`:ic('cam')}<span>${t(p)}</span></div>`).join('')}</div>
 ${canEdit?`<button class="btn" data-a="go" data-v="photo">${ic('cam')} ${t('addPhotos')}</button>`:''}
 <h3 class="sh">${t('equipment')}</h3><p class="tags">${x.eq.map(e=>`<span>${t(e)}</span>`).join('')}</p>
 <h3 class="sh">${t('materials')}</h3><p class="tags">${x.mt.map(c=>`<span>${PRODUCTS.find(p=>p.code===c).name}</span>`).join('')}</p>
 </div><div class="foot">${act}</div>`},
photo(){const x=S.tasks.find(z=>z.id===S.sel.task);return `${topbar(t('photos'))}<div class="pad2"><p class="mut">${tn(x)}</p>
 ${x.ph.map(p=>`<div class="slot"><div class="slot-i">${x.shots[p]?`<img src="${x.shots[p]}" alt="">`:ic('cam')}</div><div class="slot-r"><b>${t(p)}</b>${chip(t('required'),x.shots[p]?'ok':'a')}
 <label class="btn sm pri">${ic('cam')} ${x.shots[p]?t('retake'):t('takePhoto')}<input type="file" accept="image/*" capture="environment" data-shot="${p}" hidden></label>
 <button class="btn sm" data-a="shot" data-v="${p}">${t('demoPhoto')}</button></div></div>`).join('')}
 <p class="hint">Photos are kept in this page only. Production: compressed, geotagged with server time, uploaded to secure storage and linked to the Odoo task.</p>
 <button class="btn pri big" data-a="back">${t('confirm')}</button></div>`},
insp(){const which=S.draft.which=(S.draft.which||(S.insp.start?'end':'start')),saved=S.insp[which],items=INSP[S.tpl],d=S.draft[which]||(S.draft[which]={s:{},photo:null,notes:''});
 const opts=[['good','ok'],['damaged','bad'],['missing','bad'],['notClean','a']];
 return `${topbar(t('inspection'))}<div class="seg">${['start','end'].map(w=>`<button class="${which===w?'on':''}" data-a="insp-w" data-v="${w}">${t(w==='start'?'inspStart':'inspEnd')}${S.insp[w]?' ✓':''}</button>`).join('')}</div>
 <div class="pad2 scr-b">${saved?`<div class="ban ok">${ic('check')} ${t('inspDone')} · ${fmt(saved.at)}</div>`:''}
 <p class="hint">${S.tpl==='barista'?t('barista'):t('cleaner')} · ${t('inspAll')}</p>
 ${items.map(k=>{const v=(saved?saved.s:d.s)[k];return `<div class="ir"><b>${t(k)}</b><div class="opt">${opts.map(([o,c])=>`<button class="${v===o?'on '+c:''}" data-a="insp-s" data-v="${k}|${o}" ${saved?'disabled':''}>${t(o)}</button>`).join('')}</div></div>`}).join('')}
 <div class="slot"><div class="slot-i">${(saved?saved.photo:d.photo)?`<img src="${saved?saved.photo:d.photo}" alt="">`:ic('cam')}</div><div class="slot-r"><b>${S.tpl==='barista'?t('inspPhotoB'):t('inspPhoto')}</b>${saved?'':`<label class="btn sm pri">${ic('cam')} ${t('takePhoto')}<input type="file" accept="image/*" capture="environment" data-insp="1" hidden></label><button class="btn sm" data-a="insp-ph">${t('demoPhoto')}</button>`}</div></div>
 <label class="fl">${t('notes')}<textarea class="inp" id="insp-n" rows="2" ${saved?'disabled':''}>${esc(saved?saved.notes:d.notes)}</textarea></label>
 <p class="hint">${ic('alert')} ${t('ticketAuto')}</p></div>${saved?'':`<div class="foot"><button class="btn pri big" data-a="insp-save">${t('saveInsp')}</button></div>`}`},
receipt(){return `${topbar(t('matReceipt'))}<div class="pad2">${S.issues.length?S.issues.map(i=>`<div class="card"><div class="card-h"><b>${i.id}</b><small>${t('issuedBy')}: ${esc(i.by)} · ${fmt(i.at)}</small></div>
 <table class="mt"><tr><th>${t('materials')}</th><th>${t('qty')}</th></tr>${i.items.map(([c,q])=>{const p=PRODUCTS.find(x=>x.code===c);return `<tr><td>${p.name}<small>${c}</small></td><td><b>${q}</b> ${p.uom}</td></tr>`}).join('')}</table>
 ${i.conf?`<div class="ban ok">${ic('check')} ${t('received')} · ${fmt(i.conf)}</div>`:`<button class="btn pri big" data-a="rcv" data-v="${i.id}">${t('confirmReceipt')}</button>`}</div>`).join(''):`<p class="empty">${t('noIssue')}</p>`}</div>`},
cons(){const codes=consCodes().filter(c=>issuedQty(c)>0),opts=['c_full','c_part','c_remain','c_waste','c_unused'];
 return `${topbar(t('consumption'))}<div class="pad2 scr-b"><div class="ban info">${t('consNote')}</div>
 ${codes.length?codes.map(c=>{const p=PRODUCTS.find(x=>x.code===c),v=S.cons[c]||(S.cons[c]={s:null,r:'',why:''}),iq=issuedQty(c);return `<div class="card"><div class="card-h"><b>${p.name}</b><small>${c} · ${t('issued')} ${iq} ${p.uom}</small></div>
 <div class="opt col">${opts.map(o=>`<button class="${v.s===o?'on b':''}" data-a="cons-s" data-v="${c}|${o}">${t(o)}</button>`).join('')}</div>
 ${v.s&&v.s!=='c_full'?`<label class="fl">${t('remainingQty')} (${p.uom})<input class="inp" type="number" min="0" max="${iq}" step="0.1" data-cons="${c}|r" value="${v.s==='c_unused'&&v.r===''?iq:esc(v.r)}"></label>`:''}
 ${['c_waste','c_part'].includes(v.s)?`<label class="fl">${t('reason')}<input class="inp" data-cons="${c}|why" value="${esc(v.why)}"></label>`:''}</div>`}).join(''):`<p class="empty">${t('noIssue')}</p>`}
 ${S.consSaved?`<div class="ban ok">${ic('check')} ${t('saved')} · ${fmt(S.consSaved)}</div>`:''}<div id="cons-err" class="err"></div></div>${codes.length?`<div class="foot"><button class="btn pri big" data-a="cons-save">${t('save')}</button></div>`:''}`},
break(){const b=onBreak(),p=S.breaks.find(x=>x.st==='Pending'),last=S.breaks[S.breaks.length-1];
 return `${topbar(t('breakReq'))}<div class="pad2"><p class="hint">${t('breakRule')}</p>
 ${b?`<div class="big-c brk">${ic('cup')}<b>${t('onBreak')}</b><span>${t('breakEnds',{t:fmt(b.end)})}</span></div><button class="btn big" data-a="brk-end">${t('endBreak')}</button>`:
 p?`<div class="big-c pend">${ic('clock')}<b>${t('pending')}</b><span>${p.dur} ${t('min')} · ${t('sentTo')}: ${esc(p.to)}</span></div>`:
 `<h3 class="sh">${t('breakDur')}</h3><div class="durs">${[10,15,20,30].map(d=>`<button class="${S.breakDur===d?'on':''}" data-a="brk-d" data-v="${d}"><b>${d}</b>${t('min')}</button>`).join('')}</div>
 <div class="kv"><span>${t('sentTo')}</span><b>Imran Khan · ${t('supervisor')}</b></div>
 <button class="btn pri big" data-a="brk-send" ${S.att.in&&!S.att.out?'':'disabled'}>${t('sendReq')}</button>${S.att.in?'':`<p class="err">${t('v_checkin')}</p>`}`}
 ${last&&last.st!=='Pending'&&!b?`<div class="ban ${last.st==='Approved'?'ok':'bad'}">${t('breakTaken')} ${last.dur} ${t('min')}: ${last.st==='Approved'?t('approved')+' · '+fmt(last.start)+'–'+fmt(last.ended||last.end):t('rejected')}</div>`:''}</div>`},
assist(){const ty=[['a_support','users'],['a_more','users'],['a_move','box'],['a_cover','pin'],['a_emerg','sos'],['a_other','help']];
 return `${topbar(t('assist'))}<div class="pad2 scr-b"><div class="grid g2">${ty.map(([k,i])=>`<button class="qa ${S.helpType===k?'on':''} ${k==='a_emerg'?'em':''}" data-a="as-t" data-v="${k}">${ic(i)}<span>${t(k)}</span></button>`).join('')}</div>
 ${S.helpType==='a_emerg'?`<div class="ban bad">${t('emergNote')}</div>`:''}
 <label class="fl">${t('details')}<textarea class="inp" id="as-d" rows="3"></textarea></label>
 <button class="btn ${S.helpType==='a_emerg'?'bad':'pri'} big" data-a="as-send" ${S.helpType&&S.att.in?'':'disabled'}>${t('sendReq')}</button>
 ${S.assists.slice().reverse().map(a=>`<div class="card"><div class="card-h"><b>${t(a.type)}</b><small>${a.id} · ${fmt(a.at)}</small></div><p>${chip(a.st==='Pending'?t('pending'):a.st==='Approved'||a.st==='Closed'?t('approved'):t('rejected'),a.st==='Pending'?'a':a.st==='Rejected'?'bad':'ok')} ${t('sentTo')}: ${esc(a.to)}</p>${a.helper?`<p>${t('helper')}: <b>${esc(a.helper)}</b></p>`:''}</div>`).join('')}</div>`},
alerts(){S.notifs.forEach(n=>n.read=true);return `${topbar(t('notifs'),1)}<div class="pad2">${S.notifs.length?S.notifs.map(n=>`<button class="nt" data-a="${n.link?'go':'noop'}" data-v="${n.link||''}">${ic(n.k==='n_geo'?'alert':n.k.includes('Rejected')||n.k.includes('Returned')?'x':'bell')}<span><b>${t(n.k,n.p)}</b><small>${fmt(n.t)}</small></span></button>`).join(''):`<p class="empty">${t('noNotifs')}</p>`}</div>`},
dispatch(){const d=pendingDisp()||activeDisp();if(!d)return `${topbar(t('newRequest'))}<p class="empty">${t('noRecords')}</p>`;
 const mv=S.moves.find(m=>m.id===d.mv);
 return `<div class="dsp-s"><div class="dsp-h">${ic('bell')}<b>${t('newRequest')}</b><small>${d.id} · ${fmt(d.at)}</small></div>
 <div class="pad2"><h2 class="dsp-t">${t(d.type)}</h2>
 <div class="kv"><span>${t('from')}</span><b>${esc(d.by)}</b></div><div class="kv"><span>${t('destination')}</span><b>${esc(d.dest)}</b></div><div class="kv"><span>${t('priority')}</span><b>${chip(t('pr_'+d.pr),d.pr==='Urgent'?'bad':'g')}</b></div>
 ${d.instr?`<p class="instr">${esc(d.instr)}</p><p class="hint">${ic('globe')} Original instruction text shown; production adds a validated translation for "${LANGS.find(l=>l.c===S.lang).e}".</p>`:''}
 ${d.st==='Sent'?`<button class="btn pri big" data-a="dp-acc">${t('accept')}</button><label class="fl">${t('reason')}<input class="inp" id="dp-why"></label><button class="btn big" data-a="dp-no">${t('cantDo')}</button>`:
 `<div class="ban ok">${ic('move')} ${t('movementAuth',{t:fmt(mv?mv.exp:0)})}</div>
 <div class="slot"><div class="slot-i">${d.photo?`<img src="${d.photo}" alt="">`:ic('cam')}</div><div class="slot-r"><b>${t('completionPhoto')}</b><label class="btn sm pri">${ic('cam')} ${t('takePhoto')}<input type="file" accept="image/*" capture="environment" data-disp="1" hidden></label><button class="btn sm" data-a="dp-ph">${t('demoPhoto')}</button></div></div>
 <button class="btn pri big" data-a="dp-done" ${d.photo?'':'disabled'}>${t('completeReq')}</button>`}
 <button class="lnk" data-a="go-home">${t('back')}</button></div></div>`},
history(){const days=[['15 Dec','06:56','15:04','6/6'],['14 Dec','06:58','15:01','6/6'],['13 Dec','07:02','15:00','5/6']];
 return `${topbar(t('history'))}<div class="pad2"><h3 class="sh">${t('attendance')}</h3>
 <table class="mt"><tr><th></th><th>${t('checkIn')}</th><th>${t('checkOut')}</th><th>${t('tasksDone')}</th></tr>
 <tr><td><b>${t('today')}</b></td><td>${fmt(S.att.in)}</td><td>${fmt(S.att.out)}</td><td>${S.tasks.filter(x=>['Submitted','Verified'].includes(x.st)).length}/${S.tasks.length}</td></tr>
 ${days.map(d=>`<tr><td>${d[0]}</td><td>${d[1]}</td><td>${d[2]}</td><td>${d[3]}</td></tr>`).join('')}</table><p class="hint">${t('demo')}</p>
 <h3 class="sh">${t('todayTasks')}</h3>${S.tasks.map(x=>`<div class="hr"><span>${fmt(st(x))}</span><b>${tn(x)}</b>${chip(t('st_'+x.st),stc(x.st))}</div>`).join('')}
 <h3 class="sh">${t('breakTaken')}</h3>${S.breaks.length?S.breaks.map(b=>`<div class="hr"><span>${fmt(b.at)}</span><b>${b.dur} ${t('min')}</b>${chip(b.st==='Pending'?t('pending'):b.st==='Approved'?t('approved'):t('rejected'),b.st==='Approved'?'ok':b.st==='Pending'?'a':'bad')}</div>`).join(''):`<p class="empty">${t('noRecords')}</p>`}</div>`},
profile(){return `${topbar(t('profile'),1)}<div class="pad2"><div class="pr-c">${avatar(ME.name,56)}<div><b>${esc(ME.name)}</b><small>${ME.id} · ${t('cleaner')}</small></div><button class="btn sm" data-a="go" data-v="idcard">${ic('id')}</button></div>
 <h3 class="sh">${t('language')}</h3>${LANGS.map(l=>`<button class="lng sm ${S.lang===l.c?'on':''}" data-a="lang" data-v="${l.c}" dir="${l.rtl?'rtl':'ltr'}"><b>${l.n}</b><span>${l.e}</span>${S.lang===l.c?ic('check'):''}</button>`).join('')}
 <p class="hint">${t('transNote')}</p>
 <h3 class="sh">${t('settings')}</h3><div class="kv"><span>${t('building')}</span><b>RBC ${ic('lock')}</b></div><div class="kv"><span>${t('zone')}</span><b>${ME.zone} ${ic('lock')}</b></div>
 <button class="btn big" data-a="logout">${ic('out')} ${t('logout')}</button></div>`}
};
function badgeFor(s){if(s==='receipt'&&S.issues.some(i=>!i.conf))return '<i class="dot"></i>';if(s==='insp'&&S.att.in&&!S.insp.start)return '<i class="dot"></i>';return ''}
function topbar(title,tab){return `<div class="top">${tab?'':`<button class="ib" data-a="back" aria-label="${t('back')}">${ic('back')}</button>`}<b>${title}</b></div>`}
function logoMark(s,c){c=c||'#0B5D57';return `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="${c}"/><path d="M11 10h9a10 10 0 0 1 0 20h-9z" fill="none" stroke="${c==='#fff'?'#0B5D57':'#fff'}" stroke-width="3.5"/><circle cx="29" cy="11" r="3" fill="#F2B544"/></svg>`}

const TABS=['home','tasks','alerts','profile'];
function renderPhone(){
 const el=document.getElementById('phone');const rtl=S.lang&&isRtl(S.lang);
 const sc=SCR[S.screen]?S.screen:'home';const unread=S.notifs.filter(n=>!n.read).length;
 const nav=S.in&&!['dispatch','checkin'].includes(sc)?`<nav class="nav">${[['home','home'],['tasks','list'],['alerts','bell'],['profile','user']].map(([k,i])=>`<button class="${(sc===k||(!TABS.includes(sc)&&k==='home'&&false))?'on':''}" data-a="tab" data-v="${k}">${ic(i)}<span>${t(k)}</span>${k==='alerts'&&unread?`<i class="cnt">${unread}</i>`:''}</button>`).join('')}</nav>`:'';
 const toast=S.toast&&S.in?`<div class="toast" data-a="go" data-v="alerts">${ic('bell')}<span>${t(S.toast.k,S.toast.p)}</span></div>`:'';
 const modal=S.modal?`<div class="mod"><div class="mod-c">${S.modal}</div></div>`:'';
 el.dir=rtl?'rtl':'ltr';el.lang=S.lang||'en';
 el.innerHTML=`<div class="sb"><b>${fmt(S.now)}</b><span>${S.offline?'offline':'4G'} ▮▮▮ ${S.att.in&&!S.att.out?ic('pin'):''}</span></div><div class="scr">${SCR[sc]()}</div>${nav}${toast}${modal}`;
 if(S.toast){clearTimeout(window._tt);window._tt=setTimeout(()=>{S.toast=null;const x=el.querySelector('.toast');if(x)x.remove()},3200)}
 if(sc==='splash'){clearTimeout(window._sp);window._sp=setTimeout(()=>{if(S.screen==='splash'){S.screen='lang';render()}},1600)}
}
function go(s){if(S.screen!==s){S.stack.push(S.screen);S.screen=s}}
