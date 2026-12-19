'use strict';
const $=s=>document.querySelector(s);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const dialog=$("dialog"), content=$("#content");
const menu=$(".menu"), nav=$("#nav");
function setMenu(state){menu.setAttribute("aria-expanded",String(state));nav.classList.toggle("show",state)}
menu.onclick=()=>setMenu(!nav.classList.contains("show"));
document.addEventListener("click",e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape" && nav.classList.contains("show")){setMenu(false);menu.focus()}});
function track(){
 let current="overview";
 for(const el of document.querySelectorAll("main section"))if(el.getBoundingClientRect().top<=135)current=el.id;
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2)current="contact";
 for(const a of nav.children){const active=a.hash==="#"+current;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")}
}
addEventListener("scroll",track,{passive:true});track();
document.querySelectorAll("[data-social]").forEach(a=>a.href=socialConfig[a.dataset.social].url);
function show(html){
 content.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$(".close").focus({preventScroll:true})
}
$(".close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function openCase(i){
 const c=cases[i];
 show(`<div class="eyebrow">Simulation / ${c.topic}</div><h2 id="title">${c.title}</h2><p>${c.context}</p>
 <table aria-label="Simulated evidence"><thead><tr><th>Time (UTC)</th><th>Event</th><th>Result</th></tr></thead><tbody>${c.rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')}</tbody></table>
 <h4>${c.heading}</h4>${c.options.map(o=>'<button class="choice" aria-pressed="false">'+o+'</button>').join('')}
 <div id="feedback" aria-live="polite"></div>`);
 content.querySelectorAll(".choice").forEach((btn,n)=>btn.onclick=()=>{
  content.querySelectorAll(".choice").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
  const ok=n===c.correct;
  $("#feedback").innerHTML=`<div class="result ${ok?'':'retry'}"><strong>${ok?'Supported by the evidence':'Take a second look'}</strong><p>${c.finding}</p></div>
  <h4>What remains uncertain</h4><p>${c.limit}</p><h4>Next step</h4><p>${c.next}</p>
  <details><summary>${c.language||'Example KQL query'}</summary><pre></pre></details>
  <button class="btn primary" id="next">${i===cases.length-1?'Finish investigation':'Next investigation'}</button>`;
  $("pre").textContent=c.query;
  $("#next").onclick=()=>i===cases.length-1?dialog.close():openCase(i+1);
  $("#feedback").scrollIntoView({block:"nearest"});
 })
}
cases.forEach((c,i)=>{
 const b=document.createElement("button"); b.className="case";b.setAttribute('aria-haspopup','dialog');
 b.innerHTML=`<span class="topic">${icon(c.icon)}${c.topic}</span><strong>${c.title}</strong><span class="summary">${c.summary}</span><span class="open">${icon('scan')}Open case</span>`;
 b.onclick=()=>openCase(i);$("#deck").append(b)
});
projects.forEach(p=>{
 const b=document.createElement("button");b.className="project";b.setAttribute('aria-haspopup','dialog');
 b.innerHTML=`<span><span class="tag">${p.status}</span><strong>${p.title}</strong></span><span class="summary">${p.description}</span><span class="plus" aria-hidden="true">+</span>`;
 b.onclick=()=>show(`<div class="eyebrow">${p.status}</div><h2 id="title">${p.title}</h2><p>${p.tags.join(' · ')}</p>${p.detail.map(([k,v])=>'<h4>'+k+'</h4><p>'+v+'</p>').join('')}${p.paper?'<a class="btn" target="_blank" rel="noopener" href="'+p.paper+'">Read the published paper</a>':''}`);
 $("#list").append(b)
});

let resetCopy;
const copyButton = document.querySelector('#copy');
copyButton.onclick = async () => {
 const address = socialConfig.email.url.slice(7);
 try {
   await navigator.clipboard.writeText(address);
   copyButton.textContent='Email copied';
   clearTimeout(resetCopy);
   resetCopy=setTimeout(()=>copyButton.textContent='Copy email',2400);
 } catch {
   const selection = window.getSelection();
   const range = document.createRange();
   range.selectNodeContents(document.querySelector('a[href^="mailto:"]'));
   selection.removeAllRanges();
   selection.addRange(range);
   copyButton.textContent='Email selected';
 }
};
