(function(){
const C = window.TETA, $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const money = n => C.currency + n.toLocaleString("en-NG");
const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let yearly = false;

const burger = $(".burger");
burger.addEventListener("click",()=>{const o=$("nav").classList.toggle("open");burger.setAttribute("aria-expanded",o)});
$$("[data-login]").forEach(a=>a.href=C.loginUrl);

const specs = o => '<dl class="specs">'+Object.entries(o).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")+"</dl>";
const price = p => `<strong>${money(yearly ? p.price*C.yearlyMonthsCharged : p.price)}</strong><span>${yearly?"per year":"per month"}</span>`;
const order = id => `<a class="btn" href="order.html?plan=${id}${yearly?"&billing=yearly":""}">Order this plan</a>`;

function render(){
  const rack = $("#rack");
  if(rack) rack.innerHTML = C.web.map(p=>`<article class="unit${p.popular?" popular":""}">
    <div><h3>${esc(p.name)}${p.popular?'<span class="tag">Popular</span>':""}</h3><p>${esc(p.for)}</p></div>
    <div><div class="bays" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i class="${i<p.bays?"on":""}"></i>`).join("")}</div>${specs(p.specs)}</div>
    <div class="price">${price(p)}${order(p.id)}</div></article>`).join("");
  ["vps","email"].forEach(t=>{const el=$("#"+t);if(el) el.innerHTML=C[t].map(p=>`<article class="plan"><h3>${esc(p.name)}</h3>${specs(p.specs)}<div class="price">${price(p)}${order(p.id)}</div></article>`).join("")});
}
$$(".toggle button").forEach(b=>b.addEventListener("click",()=>{yearly=b.dataset.y==="1";$$(".toggle button").forEach(x=>x.setAttribute("aria-pressed",x===b));render()}));
render();

const cmp=$("#compare");
if(cmp) cmp.innerHTML="<thead><tr><th>Feature</th>"+C.web.map(p=>`<th>${esc(p.name)}</th>`).join("")+"</tr></thead><tbody>"+
  Object.keys(C.web[0].specs).map(k=>`<tr><th scope="row">${esc(k)}</th>`+C.web.map(p=>`<td>${esc(p.specs[k]??"-")}</td>`).join("")+"</tr>").join("")+"</tbody>";

const tlds=$("#tlds");
if(tlds) tlds.innerHTML="<thead><tr><th>Extension</th><th>Per year</th></tr></thead><tbody>"+Object.entries(C.domains).map(([k,v])=>`<tr><th scope="row">${k}</th><td>${money(v)}</td></tr>`).join("")+"</tbody>";

const clean = v => v.toLowerCase().trim().replace(/^https?:\/\//,"").replace(/^www\./,"").split(".")[0].replace(/[^a-z0-9-]/g,"").replace(/^-+|-+$/g,"").slice(0,63);

/* home: live preview of the visitor's address */
const namer=$("#namer");
if(namer){
  const inp=$("#site-name"), ext=$("#site-ext");
  ext.innerHTML=Object.keys(C.domains).map(k=>`<option>${k}</option>`).join("");
  const paint=()=>{const n=clean(inp.value)||"yourname";$$("[data-domain]").forEach(e=>e.textContent=n+ext.value);$$("[data-brand]").forEach(e=>e.textContent=n)};
  inp.addEventListener("input",paint);ext.addEventListener("change",paint);paint();
  namer.addEventListener("submit",e=>{e.preventDefault();location.href="domains.html?q="+encodeURIComponent(clean(inp.value))+"&ext="+encodeURIComponent(ext.value)});
}

/* domains: availability lookup through the public RDAP registry service */
const ds=$("#domain-search");
if(ds){
  const q=$("#q"), out=$("#results"), qs=new URLSearchParams(location.search);
  let run=0;
  async function check(name,first){
    const mine=++run;
    const list=Object.keys(C.domains).sort((a,b)=>(b===first)-(a===first));
    out.innerHTML=list.map((x,i)=>`<li id="r${i}"><b>${name+x}</b><span>Checking…</span></li>`).join("");
    list.forEach(async(x,i)=>{
      let state="unknown";
      try{const r=await fetch("https://rdap.org/domain/"+name+x,{signal:AbortSignal.timeout(9000)});state=r.ok?"taken":r.status===404?"free":"unknown"}catch(e){}
      if(mine!==run) return;
      const d=name+x, li=$("#r"+i);
      li.innerHTML=`<b>${d}</b>`+(state==="taken"?'<span class="no">Taken</span>'
        :`<span class="${state==="free"?"ok":""}">${state==="free"?"Looks available":"Could not check"}</span><span>${money(C.domains[x])} a year</span><a class="btn" href="order.html?domain=${d}">Request</a>`);
    });
  }
  ds.addEventListener("submit",e=>{e.preventDefault();const n=clean(q.value);if(!n){out.innerHTML="<li>Type a name using letters, numbers or hyphens.</li>";return}check(n)});
  if(qs.get("q")){q.value=qs.get("q");check(clean(q.value),qs.get("ext"))}
}

/* order + support: build a message, send by WhatsApp / email / copy */
const form=$("#order-form");
if(form){
  const qs=new URLSearchParams(location.search), sel=$("#plan");
  if(sel){
    const groups=[["Web hosting",C.web],["VPS",C.vps],["Business email",C.email]];
    sel.innerHTML='<option value="">No plan, just a domain</option>'+groups.map(([g,l])=>`<optgroup label="${g}">`+l.map(p=>`<option value="${p.id}">${p.name}</option>`).join("")+"</optgroup>").join("");
    sel.value=qs.get("plan")||"";
    $("#billing").value=qs.get("billing")==="yearly"?"Yearly":"Monthly";
    $("#domain").value=qs.get("domain")||"";
  }
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const lines=[form.dataset.title];
    $$("input,select,textarea",form).forEach(f=>{const v=f.tagName==="SELECT"?f.selectedOptions[0].text:f.value.trim();if(v)lines.push(f.dataset.label+": "+v)});
    const text=lines.join("\n"), c=C.contact, out=$("#out");
    out.innerHTML=`<h3>Your message is ready</h3><pre class="summary">${esc(text)}</pre><div class="actions">
      ${c.whatsapp?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}">Send on WhatsApp</a>`:""}
      ${c.email?`<a class="btn" href="mailto:${c.email}?subject=${encodeURIComponent(form.dataset.title)}&body=${encodeURIComponent(text)}">Send by email</a>`:""}
      <button type="button" class="btn ghost" id="copy">Copy message</button></div>
      <p>${c.whatsapp||c.email?"Nothing is sent until you press send in WhatsApp or your email app.":"Online sending is not set up yet. Copy this message and send it to Teta Hosting."}</p>`;
    $("#copy").onclick=async ev=>{try{await navigator.clipboard.writeText(text);ev.target.textContent="Copied"}catch(x){getSelection().selectAllChildren($("pre",out))}};
    out.scrollIntoView({block:"nearest"});
  });
}
})();
