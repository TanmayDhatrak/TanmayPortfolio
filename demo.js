'use strict';
const catalog = [
  [
    "cloud",
    "Cloud Identity Audit",
    "Non-Human Identity Security",
    "Review permissions for an application, a workload and an AI agent using activity logs and exceptions.",
    []
  ],
  [
    "access",
    "Who Still Has Access?",
    "Access governance",
    "Reconcile staff permissions with changing job roles and retest the decisions.",
    []
  ],
  [
    "detection",
    "Detection Engineering Test Suite",
    "Detection engineering",
    "Tune a sign-in rule and run it against six scenarios to see what it misses.",
    []
  ],
  [
    "soc",
    "AlertLantern",
    "Security operations",
    "Group related alerts into cases, inspect the evidence and decide what to escalate.",
    [["Source on GitHub","opensoc-ai-community"]]
  ],
  [
    "hunt",
    "Incident Response and Threat Hunting",
    "Digital forensics",
    "Follow a session across systems, isolate relevant events and check containment.",
    []
  ],
  [
    "notes",
    "AI Incident Note Review",
    "Evidence review",
    "Check six claims in two simulated AI drafts against timestamped records.",
    []
  ],
  [
    "records",
    "Health Records",
    "Health informatics",
    "Explore fictional records and see how patient, clinician and reception roles change access.",
    [
      [
        "PHP",
        "Health-Record-Management-System"
      ],
      [
        "FastAPI",
        "HRMS-API"
      ],
      [
        "Spring Boot",
        "HRMS-API-JAVASPRINGBOOT"
      ]
    ]
  ],
  [
    "android",
    "Android Projects",
    "Mobile interfaces",
    "Try a phone calculator and browse a scrolling gallery of illustrated landscapes.",
    [
      [
        "Gallery",
        "InfinityScroll"
      ],
      [
        "Calculator",
        "Simple-Calculator"
      ]
    ]
  ],
  [
    "retail",
    "Business and Retail",
    "Inventory",
    "Record sales by box, check expiry dates and build a reorder list.",
    [
      [
        "Storefront",
        "Business-Website"
      ],
      [
        "Product page",
        "E-commerce-Product-Page"
      ]
    ]
  ],
  [
    "marie",
    "Marie",
    "Offline assistant",
    "Search a local notebook and turn a project brief into a checklist with a rule-based assistant.",
    []
  ]
];

const $=s=>document.querySelector(s);
const key=new URLSearchParams(location.search).get('project');
const ix=catalog.findIndex(p=>p[0]===key);
const lab=$('#lab');
const url=p=>'demo.html?project='+p[0];
const box=(t,s)=>`<section class="box"><h2>${t}</h2>${s}</section>`;
const pair=(a,b)=>`<div class="two">${a}${b}</div>`;
const stats=(...rows)=>`<div class="stats">${rows.map(([value,name])=>`<div class="stat"><b>${value}</b><small>${name}</small></div>`).join('')}</div>`;
const note=(title,copy='')=>`<div class="note" role="status"><strong>${title}</strong>${copy?'<p>'+copy+'</p>':''}</div>`;
const line=(title,sub,control='')=>`<div class="line"><div><strong>${title}</strong><small>${sub}</small></div>${control}</div>`;
const legend=s=>`<p>${s}</p>`;
const time=rows=>`<div class="time">${rows.map(([t,s])=>`<div class="event"><div class="stamp">${t}</div>${s}</div>`).join('')}</div>`;
const btn=(text,cmd,i='',active=null,cl='',disabled=false)=>`<button type="button" data-cmd="${cmd}" data-id="${i}" class="${cl}" ${active===null?'':'aria-pressed="'+active+'"'} ${disabled?'disabled':''}>${text}</button>`;
const tabs=(labels,cmd,current)=>`<div class="chips">${labels.map((a,i)=>btn(a,cmd,i,i===current)).join('')}</div>`;
const pick=(rows,current,cmd='pick')=>rows.map(([name,sub],i)=>btn(name+'<small>'+sub+'</small>',cmd,i,i===current,'pick')).join('');
const options=(label,labels,cmd,index)=>`<label>${label}<select data-cmd="${cmd}">${labels.map((a,i)=>`<option value="${i}" ${index===i?'selected':''}>${a}</option>`).join('')}</select></label>`;
let state={};
const views={};
views.soc=(s,c,i)=>{
 const events=[
 ['Billing export','High','svc-ledger', [['08:00','Export approval ended.'],['08:03','Access token renewed.'],['08:06','Export completed. No extension on file.']], 'The export finished six minutes after approval ended. Confirm the owner and preserve the audit trail.',1],
 ['Remote sign-in','Medium','user-042',[['08:14','Sign-in from the office laptop.'],['08:15','Managed VPN connected on the same device.'],['08:16','Same session seen at the assigned VPN exit.']], 'An approved VPN explains the location change. No other activity triggered a rule.',0],
 ['Service change','Medium','svc-search',[['09:04','Search index role changed.'],['09:05','Approval registry unavailable.']], 'The change succeeded. Approval is unknown until the register is restored.',2]];
 const decisions=['Close','Escalate','Request evidence'];
 s.done??={};s.n??=0;
 if(c==='pick')s.n=i;
 if(c==='decide')s.done[s.n]=i;
 const [name,level,who,rows,reason,answer]=events[s.n],chosen=s.done[s.n];
 return stats([events.reduce((a,x)=>a+x[3].length,0),'Events'],[events.length,'Related groups'],[3-Object.keys(s.done).length,'Awaiting triage'])+
 pair(box('Case queue',pick(events.map(([n,l,u],j)=>[n,(decisions[s.done[j]]||l)+' · '+u]),s.n)),
 box(name,legend(level+' priority · '+who+' · UTC')+time(rows)+tabs(decisions,'decide',chosen)+(chosen!=null?note(chosen===answer?'Evidence supports this decision':'Review the decision',reason):legend('Choose an action to compare it with the case rationale.'))));
};
views.records=(s,c,i)=>{
 const people=[['Avery Vale','HR-021','09:30','Annual review','Visit summary available'],['River Lake','HR-037','10:10','Follow-up','Report pending'],['Robin North','HR-080','11:45','Intake','Intake received']];
 const roles=['Reception','Clinician','Patient'];
 s.n??=0;s.role??=0;s.checked??=[];s.log??=[];
 if(c==='role'){s.role=i;s.n=0;s.log=[roles[i]+' view selected']}
 if(c==='pick'&&s.role!==2)s.n=i;
 const [name,id,slot,type,record]=people[s.n];
 if(c==='arrival'&&s.role===0&&!s.checked.includes(id)){s.checked.push(id);s.log.unshift(id+' · Arrival recorded')}
 if(c==='test'){s.log.unshift(id+' · Summary '+(s.role===0?'blocked':'opened')+' for '+roles[s.role].toLowerCase())}
 const visible=s.role!==0;
 return tabs(roles,'role',s.role)+pair(box(s.role===2?'My record':'Appointment register',pick(people.slice(0,s.role===2?1:3).map(([n,num,t])=>[n,t+' · '+num]),s.n)+legend(s.role===2?'Signed in as Avery. Only this profile is available.':'Select an appointment to review its details.')),
 box(name,line('Appointment',slot+' · '+id+' · '+(s.checked.includes(id)?'Checked in':'Scheduled'),!visible?btn('Check in','arrival','',null,'action',s.checked.includes(id)):'')+
 line('Visit summary',visible?type+' · '+record:'Hidden from reception')+
 btn('Test summary access','test')+(s.log.length?note('Activity log',s.log.slice(0,4).join('<br>')):'')))+
 legend('This browser simulation illustrates role-based views. All records are invented. The original server applications are linked below.');
};
views.retail=(s,c,i)=>{
 const products=[['Cocoa bars','Candy',3,5,12,3],['Dried mango','Snacks',7,3,10,42],['Sparkling water','Drinks',1,4,8,120],['Mint drops','Candy',4,4,9,6]];
 s.stock??=products.map(p=>p[2]);s.filter??=0;
 if(c==='sell'&&s.stock[i]>0)s.stock[i]--;
 if(c==='add')s.stock[i]++;
 if(c==='filter')s.filter=i;
 if(c==='order')s.order=true;
 const low=products.map((p,j)=>s.stock[j]<p[3]),soon=products.map((p,j)=>p[5]<=7&&s.stock[j]>0);
 const showing=products.map(([n,cat,q,min,target,days],j)=>s.filter===1&&!low[j]||s.filter===2&&!soon[j]?'':line(n+' · '+s.stock[j]+' boxes',cat+' · Min '+min+' · '+(soon[j]?'<span class="warn">':'<span>')+days+' days to expiry</span>',`<div class="step">${btn('−<span class="sr"> Sell '+n+'</span>','sell',j,null,'',!s.stock[j])}${btn('+<span class="sr"> Receive '+n+'</span>','add',j)}</div>`)).join('');
 return stats([s.stock.reduce((a,b)=>a+b),'Boxes in stock'],[low.filter(Boolean).length,'Below minimum'],[soon.filter(Boolean).length,'Expire in 7 days'])+
 pair(box('Reorder list',legend('Restock items below minimum to their target counts.')+btn('Build reorder list','order','',null,'action')+(s.order?note('Live order draft',products.map(([n,cat,q,min,target],j)=>low[j]?n+' · '+(target-s.stock[j])+' boxes':'').filter(Boolean).join('<br>')||'Stock meets every minimum.'):'')+legend('No orders leave this demo.')),
 box('Stockroom',tabs(['All','Low stock','Expiring'],'filter',s.filter)+legend('Use − to sell a box or + to receive one.')+(showing||'No matching products.')));
};
views.access=(s,c,i)=>{
 const accounts=[['Arin','Transferred to design','Payroll','Transfer effective Nov 3. Payroll approval ended Nov 3.',false],['Jo','Finance analyst','Invoices','Manager approved this role through Dec 31.',true],['Kim','Contractor','Build server','Contract ended Nov 21. Exception expired Nov 26.',false],['Lee','Support lead','Case reports','Approved escalation duty through Dec 3.',true]];
 s.choice??={};s.applied??=false;
 if(c==='choose'){s.choice[Math.floor(i/2)]=i%2;s.applied=false}
 if(c==='apply')s.applied=true;
 const count=Object.keys(s.choice).length;
 const pending=accounts.filter((a,j)=>Boolean(s.choice[j])!==a[4]).length;
 return stats([4,'Current grants'],[count,'Reviewed'],[s.applied?pending:'—','Retest mismatches'])+
 box('Access review · November 30, 2026',legend('Each account can currently open its assigned resource. Keep access only where approval is still active.')+
 accounts.map(([n,job,resource,approval,allowed],j)=>line(n+' · '+resource,job+'<br>'+approval+(s.applied?`<br><span class="${!!s.choice[j]===allowed?'ok':'warn'}">Retest · ${s.choice[j]?'Allowed':'Denied'} · ${!!s.choice[j]===allowed?'Matches policy':'Review again'}</span>`:''),'<div class="chips">'+['Remove','Keep'].map((x,k)=>btn(x,'choose',2*j+k,s.choice[j]===k)).join('')+'</div>')).join('')+
 btn('Apply and retest','apply','',null,'action',count<4)+(s.applied?note(pending?'Check flagged grants':'All four grants match policy','A simulated access request was checked for each grant.'):legend('Review all four grants to enable the retest.')));
};
views.detection=(s,c,i)=>{
 const tests=[['Typing correction',1,true,false],['Password reset',3,true,false],['Background retries',6,false,false],['Confirmed incident A',3,true,true],['Confirmed incident B',5,true,true],['Confirmed incident C',8,true,true]];
 s.n??=4;s.success??=true;
 if(c==='threshold'){s.n=i+2;s.ran=false}
 if(c==='success'){s.success=!i;s.ran=false}
 if(c==='run')s.ran=true;
 let tp=0,fp=0,fn=0;
 const rows=tests.map(([n,f,ok,real])=>{
 const fired=f>=s.n&&(!s.success||ok);
 if(real&&fired)tp++;if(!real&&fired)fp++;if(real&&!fired)fn++;
 return line(n,f+' failures · '+(ok?'then success':'no success'),s.ran?`<span class="${real===fired?'ok':'warn'}">${fired?real?'Detected':'False alarm':real?'Missed':'Quiet'}</span>`:'');
 }).join('');
 return stats([s.ran?tp+' / 3':'—','Incidents found'],[s.ran?fp:'—','False alarms'],[s.ran?fn:'—','Misses'])+
 pair(box('Sign-in rule',options('Minimum failures in ten minutes',[2,3,4,5,6,7,8],'threshold',s.n-2)+options('Subsequent sign-in',['Require success','Any outcome'],'success',+!s.success)+btn('Run six tests','run','',null,'action')+(s.ran?note('Test result','Precision '+Math.round(100*tp/(tp+fp))+'% · Recall '+Math.round(100*tp/3)+'%. Change the rule and run again.') :'')),box('Scenario results',rows));
};

views.cloud=(s,c,i)=>{
 const ids=[
 ['ledgerbridge-app','Application · Finance Platform','Finance database write','4,210 reads · 31 exports · No database writes','Complete','EX-114 authorizes quarter-end reconciliation through January 15, 2027. The next close is in December.',0,'The approved quarterly task falls outside the observation window. Retain through the exception and review before it expires.'],
 ['batch-thumbnailer','Workload · Media Engineering','Delegate a service role','Daily media reads and writes · No delegation observed','Complete','The owner confirms that image processing needs only media storage and one media key. No delegated roles or exceptions.',1,'Remove the delegation grant in a staged change. Check that the image job still completes.'],
 ['triage-assist-agent','AI agent · Security Operations','Query security logs','1,104 tickets read · 238 updated · No queries recorded','Missing Nov 12–30','A collector stopped reporting security queries. Ticket logs continued independently.',2,'Restore collection and observe a complete window before deciding. A gap in the log cannot establish inactivity.']];
 s.n??=0;s.verdict??={};
 if(c==='pick')s.n=i;
 if(c==='verdict')s.verdict[s.n]=i;
 let [name,type,grant,used,logs,context,correct,why]=ids[s.n];
 const choices=['Retain','Remove','Defer'],v=s.verdict[s.n],count=Object.keys(s.verdict).length;
 return pair(box('Service identities',legend('November 1–30, 2026 · UTC')+pick(ids.map(([n,t],j)=>[n,t+(s.verdict[j]!=null?' · '+choices[s.verdict[j]]:'')]),s.n)+legend(count+' of 3 reviewed')),
 box(grant,line('Activity',used)+line('Log coverage',logs)+line('Owner review',context)+tabs(choices,'verdict',v)+(v!=null?note(v===correct?'Decision supported':'Suggested decision · '+choices[correct],why):'')))+
 (count===3?note('Audit complete',ids.filter((x,j)=>x[6]===s.verdict[j]).length+' of 3 decisions match the review key. '+Object.values(s.verdict).filter(n=>n===1).length+' grant(s) marked for removal.'):'');
};
views.notes=(s,c,i)=>{
 const exercises=[
 ['Service sign-in','Nov 14',[['01:58:00','Pipeline rotates the svc-reporting secret.'],['02:11:05','svc-reporting signs in from 203.0.113.45.'],['02:13:40','Bucket listing completed. Objects downloaded in this operation · 0.']],
 [['The service signed in at 02:11 UTC from 203.0.113.45.',0,'E2 confirms the account, minute and address.'],['This bucket listing downloaded financial exports.',2,'E3 explicitly records zero downloads for that operation.'],['A known threat actor owns this address.',1,'E2 records an address. No attribution evidence is present.']]],
 ['Endpoint alert','Nov 20',[['08:59:58','WS-0417 sends 2.1 KB to 198.51.100.7 over port 443.'],['09:02:10','Endpoint alert on WS-0417. Updater quarantined.'],['09:02:45','Network containment applied to WS-0417.']],
 [['WS-0417 staged data for exfiltration.',1,'E1 records a transfer but gives no evidence of staging or intent.'],['Network containment followed detection within a minute.',0,'E2 and E3 are 35 seconds apart.'],['There was no network activity before quarantine.',2,'E1 shows traffic before E2.']]]];
 s.n??=0;s.a??={};if(c==='exercise')s.n=i;
 if(c==='judge')s.a[s.n*3+Math.floor(i/3)]=i%3;
 const [title,date,events,claims]=exercises[s.n];
 const words=['Supported','Unsupported','Contradicted'];
 return tabs(exercises.map(x=>x[0]),'exercise',s.n)+
 pair(box(title+' · '+date,time(events.map(([t,e],j)=>['E'+(j+1)+' · '+t+' UTC',e]))+legend('Unsupported means evidence is missing. Contradicted means the record explicitly disagrees.')),
 box('Review the draft',claims.map(([claim,right,why],j)=>{
 let v=s.a[3*s.n+j];return '<div class="line"><div>'+claim+'<div class="chips" style="margin-top:10px">'+words.map((w,k)=>btn(w,'judge',3*j+k,v===k)).join('')+'</div>'+(v!=null?note(v===right?'Correct':'Evidence verdict · '+words[right],why):'')+'</div></div>';
 }).join('')+legend(Object.keys(s.a).length+' of 6 claims reviewed across two drafts.')))+
 (Object.keys(s.a).length===6?note('Review complete',exercises.flatMap(x=>x[3]).filter((x,j)=>s.a[j]===x[1]).length+' of 6 verdicts match the evidence.'):'');
};
views.hunt=(s,c,i)=>{
 const records=[
 ['10:00','HR-04','S-02','Approved printer sync'],
 ['10:01','LAB-07','S-17','Account signed in from an unregistered device'],
 ['10:02','LAB-07','S-09','Scheduled backup completed'],
 ['10:04','LAB-07','S-17','Restricted folder listing succeeded'],
 ['10:05','DB-03','S-17','Same session read a restricted archive'],
 ['10:07','DB-03','S-42','Approved maintenance check']];
 s.filter??=0;
 if(c==='filter')s.filter=i;
 if(c==='response'){s.action=i;s.tested=false}
 if(c==='verify')s.tested=true;
 const rows=records.filter(x=>!s.filter||x.includes(['','LAB-07','S-17'][s.filter]));
 return pair(box('Hunt brief',legend('At 10:01 a user reported an unfamiliar sign-in on LAB-07. Follow the session and contain only the affected access.')+
 tabs(['All events','LAB-07','S-17'],'filter',s.filter)+
 '<h3>Response</h3>'+pick([['Isolate LAB-07','Block only the first host'],['Revoke S-17','Invalidate this session across hosts'],['Disable every account','Interrupt all active sessions']],s.action,'response')+
 '<br>'+btn('Verify containment','verify','',null,'action',s.action==null)+
 (s.tested?note(['Incomplete containment','Scoped containment verified','Excessive impact'][s.action],['A replay on DB-03 still succeeds. Trace the same session across hosts.','Both replays of S-17 were denied. The independent S-42 check still succeeds. Preserve the records and investigate the account.','All replays failed, including approved maintenance. Try a narrower action.'][s.action]):'')),
 box(rows.length+' events · UTC',time(rows.map(([t,h,id,e])=>[t+' · '+h+' · '+id,e]))+legend('These records show the archive was read. They cannot establish whether a copy left the network.')));
};
function landscape(n){
 const sky=['#c98076','#3978ac','#495381','#268988','#895e87','#596eb9'][n%6],sun=['#ffe0a1','#caf1fd','#eec8f9'][n%3],peak=30+n*13%100;
 return `<svg class="land" role="img" aria-label="Mountain study ${n+1}" viewBox="0 0 180 120"><rect width="180" height="120" fill="${sky}"/><circle cx="${35+n*41%120}" cy="${22+n*7%24}" r="17" fill="${sun}"/><path d="M0 86 L${peak} 32 L150 90 L180 54V120H0Z" fill="#273f66"/><path d="M0 96 L${185-peak} 53 L180 95V120H0Z" fill="#142b4a"/><path d="M0 88 Q66 ${86+n%4*8} 180 83V120H0Z" fill="#0a1c32"/><path d="M28 101h49m-9 6h20m9-12h34" stroke="${sky}" stroke-width="2"/></svg>`;
}
function calc(s,key){
 if(key==='AC'){Object.assign(s,{value:'0',op:null,prev:null,fresh:false});return}
 if(s.value==='Error')calc(s,'AC');
 if(/^[0-9.]$/.test(key)){
 if(s.fresh){s.value='0';s.fresh=false}
 if(key==='.'&&s.value.includes('.')||s.value.length>=12)return;
 s.value=s.value==='0'&&key!=='.'?key:s.value+key;return;
 }
 let x=Number(s.value);
 const fmt=v=>Number.isFinite(v)?String(+v.toPrecision(11)):'Error';
 if(key==='±'||key==='%'){s.value=fmt(key==='±'?-x:x/100);return}
 if(s.op&&!s.fresh){
 let y=s.prev;
 x={'+':y+x,'−':y-x,'×':y*x,'÷':y/x}[s.op];
 s.value=fmt(x);
 }
 s.op=key==='='||s.value==='Error'?null:key;s.prev=x;s.fresh=true;
}
views.android=(s,c,i)=>{
 s.tab??=0;s.value??='0';s.max??=6;s.selected??=0;
 const keys=['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='];
 if(c==='mode')s.tab=i;
 if(c==='key')calc(s,keys[i]);
 if(c==='more')s.max+=6;
 if(c==='art')s.selected=i;
 return pair(box('Android previews',tabs(['Calculator','Gallery'],'mode',s.tab)+
 (s.tab?legend('Choose a landscape to enlarge it. Load another page of original illustrations to extend the gallery.')+`<div class="wideview">${landscape(s.selected)}</div>Study ${s.selected+1} of ${s.max}`:
 legend('Try a calculation with the onscreen keypad. Operations run in sequence. AC clears the display.'))+
 legend('Browser recreations of the Android interfaces. The gallery uses locally drawn illustrations in place of a remote photo feed.')),
 `<div class="phone">${s.tab?'<div class="gallery">'+Array.from({length:s.max},(_,j)=>btn(landscape(j)+'Study '+(j+1),'art',j,s.selected===j)).join('')+'</div>'+btn('Load six more','more','',null,'pick',s.max>=30):
 '<div class="stamp">'+(s.op?s.prev+' '+s.op:'Calculator')+'</div><output>'+s.value+'</output><div class="keys">'+keys.map((x,j)=>btn(x,'key',j,null,j===16?'wide':/[÷×−+=]/.test(x)?'op':'')).join('')+'</div>'}</div>`);
};
views.marie=(s,c,i)=>{
 const library=[
 ['Handoff','Record the affected service, the UTC timeline and any evidence gaps.','Confirm the service|Attach the timeline|List evidence gaps'],
 ['Access review','Compare grants to job duties, ask owners about exceptions and verify changes.','Match grants to duties|Check exception dates|Retest access'],
 ['Release','Check navigation, review the mobile layout and test every public demo.','Check navigation|Inspect mobile layout|Test all ten demos']];
 s.list??=[];s.done??=[];s.msg??='Try a command or search the three sample notes.';
 if(c==='send'||c==='suggest'){
 const q=(c==='send'?$('#query').value:['Find access','Checklist release','Show notes'][i]).trim().toLowerCase();
 const term=q.replace(/^(find|checklist|search) */,'');
 const results=library.filter(x=>x.join(' ').toLowerCase().includes(term));
 if(q.startsWith('checklist')&&term&&results.length===1){
 s.list=results[0][2].split('|');s.done=[];s.msg='Created three tasks from '+results[0][0]+'.';
 }else if(q==='show notes')s.msg=library.map(x=>x[0]+' · '+x[1]).join('<br><br>');
 else if(q&&results.length)s.msg=results.map(x=>x[0]+' · '+x[1]).join('<br>');
 else s.msg='Try “Find handoff” or “Checklist access”. I can only use the sample notebook.';
 }
 if(c==='toggle')s.done[i]=!s.done[i];
 return pair(box('Sample notebook',library.map(([t,desc])=>line(t,desc)).join('')+legend('The prototype uses local command matching. It has no microphone, external model or device access.')),
 box('Ask Marie',tabs(['Find access','Checklist release','Show notes'],'suggest',null)+
 '<form><label>Command<input id="query" maxlength="100" autocomplete="off" placeholder="Checklist handoff"></label><button class="action">Run command</button></form>'+note('Marie',s.msg)+
 (s.list.length?'<h3>Checklist · '+s.done.filter(Boolean).length+' of 3</h3>'+s.list.map((x,j)=>btn((s.done[j]?'✓ ':'○ ')+x,'toggle',j,!!s.done[j],'pick')).join(''):'')));
};
function render(c='',i=0){
 let scroll=lab.querySelector('.gallery')?.scrollTop||0;
 lab.innerHTML=views[key](state,c,i);
 const g=lab.querySelector('.gallery');
 if(g)g.scrollTop=c==='more'?g.scrollHeight:scroll;
 if(c){
 const el=Array.from(lab.querySelectorAll('[data-cmd]')).find(b=>b.dataset.cmd===c&&Number(b.dataset.id||0)===(b.tagName==='SELECT'?0:i));
 if(el&&!el.disabled)el.focus({preventScroll:true});
 }
}
if(ix<0){
 $('#lab').innerHTML=catalog.map(x=>`<a class="btn" href="${url(x)}">${x[1]}</a>`).join('');
 $('.toolbar').hidden=true;$('.toolbar').style.display='none';$('.end').style.display='none';$('.jump').style.display='none';
}else{
 const [,name,tag,desc,links]=catalog[ix],next=catalog[(ix+1)%catalog.length];
 document.title=name+' | Tanmay Dhatrak';
 $('#title').textContent=name;$('#category').textContent=tag;$('#subtitle').textContent=desc;
 const prefix=key==='soc'?'<a class="textlink" href="./alertlantern/">AlertLantern live demo</a> · ':'Original projects · ';
 $('#origin').innerHTML=links.length?prefix+links.map(([label,repo])=>`<a class="textlink" href="https://github.com/TanmayDhatrak/${repo}" target="_blank" rel="noopener noreferrer">${label}</a>`).join(' '):'<a class="textlink" href="https://github.com/TanmayDhatrak/TanmayPortfolio/blob/main/demo.js">Prototype source</a>';
 $('#nextProject').href=url(next);$('#nextProject').textContent=next[1]+' →';
 $('.jump').href=url(next);$('.jump').textContent='Next project →';
 $('#reset').onclick=()=>{state={};render()};
 lab.onclick=e=>{let b=e.target.closest('button[data-cmd]');if(b)render(b.dataset.cmd,Number(b.dataset.id))};
 lab.onchange=e=>{if(e.target.tagName==='SELECT')render(e.target.dataset.cmd,Number(e.target.value))};
 lab.onsubmit=e=>{e.preventDefault();render('send');$('#query').focus({preventScroll:true})};
 render();
}
