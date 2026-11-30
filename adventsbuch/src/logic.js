
/* ======================= Zeit ======================= */
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const dDate=n=>`${YEAR}-12-${String(n).padStart(2,"0")}`;
let preview=false;
const dateReached=n=>today()>=dDate(n);
/*@@KAPBILD@@*/
// Was hält das Siegel von Kapitel n noch zu? (leer = bereit)
function missing(n){
  const d=DOORS[n]||{},m=[];
  if(!TEXT_OK.includes(n))m.push("Text noch nicht bestätigt");
  if(!KAPBILD.includes(n))m.push(`Bild ${n} fehlt`);
  [d.song,...(d.playlist?PLAYLIST:[])].filter(s=>s&&!s.href&&!s.neu).forEach(s=>m.push(`neue Aufnahme fehlt: ${s.t}`));
  return m;
}
const isOpen=n=>preview||(dateReached(n)&&!missing(n).length);

/* ======================= Hilfen ======================= */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function txt(t){
  return t.split(/\n\s*\n/).map(block=>{
    if(block.trim()==="[[EILANTRAG]]") return `<figure class="att"><button type="button" class="attbtn" data-doc="eilantrag" aria-label="Den Eilantrag lesen"><img src="docs/eilantrag-2.png" alt="" class="back"><img src="docs/eilantrag-1.png" alt="Eilantrag, Seite 1" class="front"></button><figcaption>Der Antrag im Original · antippen zum Lesen</figcaption></figure>`;
    if(block.startsWith("~ ")) return `<p class="sig">${esc(block.slice(2))}</p>`;
    if(block.startsWith("P.S.")) return `<p class="ps">${esc(block)}</p>`;
    const lines=block.split("\n");
    if(!lines.every(l=>/^[LSA]> /.test(l))) return `<p>${esc(block)}</p>`;
    let out="",cur=null,buf=[];
    const flush=()=>{if(buf.length)out+=cur==="A"?`<div class="doc">${buf.map(esc).join("<br>")}</div>`:`<blockquote class="q ${cur==="L"?"l":"s"}">${buf.map(esc).join("<br>")}</blockquote>`;buf=[]};
    lines.forEach(l=>{const who=l[0];if(who!==cur){flush();cur=who}buf.push(l.slice(3))});flush();return out;
  }).join("");
}
const narrow=()=>matchMedia("(max-width:760px)").matches;
const reduce=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ======================= Motiv & Schmuck ======================= */
/*@@HEART@@*/
const heartSVG=(c="#7a2230")=>`<svg viewBox="0 0 200 204" aria-hidden="true">${HEART_SVG.replaceAll("{C}",c)}</svg>`;
const RULE=`<svg class="rule" viewBox="0 0 150 12" aria-hidden="true"><path d="M3 6Q40 4.7 67 6Q40 7.3 3 6ZM147 6Q110 4.7 83 6Q110 7.3 147 6Z" fill="currentColor"/><path d="M75 2.2L78.8 6 75 9.8 71.2 6Z" fill="currentColor"/></svg>`;
const SPARK=`<svg class="spark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0Q9.3 6.7 16 8Q9.3 9.3 8 16Q6.7 9.3 0 8Q6.7 6.7 8 0Z" fill="currentColor"/></svg>`;

/* ======================= Seiten ======================= */
// Handy: jede Ansicht ist eine einzelne (rechte) Seite. Desktop: Doppelseiten.
//   Handy   0 Titel · 1 Widmung · 2 Inhalt · n+2 Kapitel n
//   Desktop 0 Vorsatz|Titel · 1 Widmung|Inhalt · n+1 Kapitel n
const maxSheet=()=>narrow()?26:25;
const tocSheet=()=>narrow()?2:1;
const chSheet=n=>n+(narrow()?2:1);
function keyOf(s,wasNarrow){if(s<=0)return"title";if(wasNarrow){if(s===1)return"ded";if(s===2)return"toc";return"ch"+(s-2)}if(s===1)return"toc";return"ch"+(s-1)}
function sheetOf(k){if(k==="title")return 0;if(k==="ded")return 1;if(k==="toc")return tocSheet();return chSheet(+k.slice(2))}

function titlePage(side="r"){return `<div class="pg ${side} titlepage"><div class="tp-main"><h1 class="tt">Herzen<br>im Gleichtakt</h1>${RULE}<div class="sub">Ein Adventskalender für Lea</div></div><div class="imprint">Advent · MMXXVI</div></div>`}
function dedPage(side){return `<div class="pg ${side} dedpage"><p class="ded">Aufgeschrieben, weil es dein Wunsch war.</p>${SPARK}<blockquote class="epi"><span>„Esmundix, warum singen wir eigentlich?“</span><span>„Weil es unseren Herzschlag gleichsetzt.“</span></blockquote></div>`}
function tocPage(side){return `<div class="pg ${side}"><div class="tochead">INHALT</div><div class="toc-part">Erster Teil</div><ul class="toc">${tocItems(1,12)}</ul><div class="toc-part">Zweiter Teil</div><ul class="toc">${tocItems(13,24)}</ul><div class="orn">${RULE}</div></div>`}
function tocItems(a,b){let h="";for(let n=a;n<=b;n++){const o=isOpen(n),t=o?(DOORS[n]?.title||TITLES[n]||"…"):"Versiegelt";
  h+=`<li class="${o?"":"locked"} ${(!preview&&today()===dDate(n))?"today":""}"><button type="button" data-go="${n}" ${o?"":`aria-disabled="true"`} aria-label="${ORD[n]} Kapitel: ${esc(t)}"><span class="no">${n}</span><span class="ti">${esc(t)}</span><span class="pgno">${o?n*2-1:""}</span></button></li>`}
  return h}
// nur in der Vorschau für Simon: was fehlt noch, damit das Siegel bricht?
function freiHTML(n){if(!preview)return "";const m=missing(n);
  return m.length?`<div class="frei"><b>Siegel hält noch</b>${m.map(x=>`<span>· ${esc(x)}</span>`).join("")}</div>`:`<div class="frei ok"><b>bereit</b><span>öffnet am ${n}. Dezember</span></div>`}
function lockedHTML(n,wide){
  const top=`<div class="eyebrow">${ORD[n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${n}</div>`;
  const seal=`<img class="sealimg" src="img/seal.webp" alt="Wachssiegel mit dem Herz" width="360" height="360" decoding="async"><div class="opens">${dateReached(n)?"Der Erzähler legt noch letzte Hand an.<br>Bald bricht das Siegel.":`öffnet am ${n}. Dezember`}</div>`;
  if(wide) return `<div class="pg l">${top}<h2>Versiegelt</h2></div><div class="pg r lockpage"><div class="lk">${seal}</div></div>`;
  return `<div class="pg r lockpage"><div class="lk">${top}${seal}</div></div>`;
}
function chapterHTML(n,wide){
  const d=DOORS[n]||{title:TITLES[n]||"…"};
  if(!isOpen(n)) return lockedHTML(n,wide);
  const head=`<div class="eyebrow">${ORD[n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${n}</div><h2 id="ct">${esc(d.title)}</h2>${d.date?`<div class="date">${esc(d.date)}</div>`:""}${KAPBILD.includes(n)?`<img class="vign" src="img/kap/${n}.webp" alt="" width="900" height="728" decoding="async">`:""}${d.song?songHTML(d.song,n):""}${freiHTML(n)}`;
  if(d.finale) return wide
    ?`<div class="pg l">${head}<div class="orn">${RULE}</div><span class="folio">${n*2-1}</span></div><div class="pg r">${finaleHTML()}<span class="folio">${n*2}</span></div>`
    :`<div class="pg r"><div class="chead">${head}</div>${finaleHTML()}<span class="folio">${n*2-1}</span></div>`;
  return `<div class="pg2"><div class="chead">${head}</div><div class="flow${d.brief?" brief":""}">${d.text?txt(d.text):`<p class="soon">Dieses Kapitel wird gerade noch geschrieben.</p>`}${d.nikolaus?nikoHTML():""}${d.playlist?playlistHTML():""}</div><span class="folio fl">${n*2-1}</span><span class="folio fr">${n*2}</span></div>`;
}
function sheetHTML(s){
  if(narrow()){
    if(s===0) return titlePage("r");
    if(s===1) return dedPage("r");
    if(s===2) return tocPage("r");
    return chapterHTML(s-2,false);
  }
  if(s===0) return `<div class="pg l inside"><img src="img/endpaper.webp" alt="Marmoriertes Vorsatzpapier mit Exlibris: Lea. Dieses Buch gehört dir." width="900" height="1230" decoding="async"></div>${titlePage("r")}`;
  if(s===1) return dedPage("l")+tocPage("r");
  return chapterHTML(s-1,true);
}

/* ======================= Lieder ======================= */
function playlistHTML(){return `<ol class="songbook">${PLAYLIST.map((p,i)=>`<li>${(p.neu||p.f||p.src)?`<button type="button" class="play sm" data-audio="pl${i}" aria-label="${esc(p.t)} abspielen">▶</button>`:`<span class="play sm off" aria-hidden="true">♪</span>`}<div class="meta"><div class="s1">${esc(p.t)}</div><div class="s2">${esc([p.d,p.n].filter(Boolean).join(" · "))}</div>${(p.neu||p.f||p.src)?`<div class="bar"><i id="barpl${i}"></i></div><audio id="aupl${i}" preload="none" data-src="${p.neu||p.src||`audio/lb/${p.f}.mp3`}"></audio>`:""}</div></li>`).join("")}</ol>`}
function songHTML(sg,n){
  if(sg.neu||sg.src) return `<div class="song"><button type="button" class="play" data-audio="${n}" aria-label="${esc(sg.t)} abspielen">▶</button><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div><div class="bar"><i id="bar${n}"></i></div></div><audio id="au${n}" preload="none" data-src="${esc(sg.neu||sg.src)}"></audio></div>`;
  if(sg.href) return `<div class="song"><span class="note" aria-hidden="true">♪</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div><a href="${esc(sg.href)}" target="_blank" rel="noopener">anhören ↗</a></div>`;
  return `<div class="song"><span class="note" aria-hidden="true">♪</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div></div>`;
}
function wireSongs(){
  app.querySelectorAll("[data-audio]").forEach(b=>{const n=b.dataset.audio,au=document.getElementById("au"+n),bar=document.getElementById("bar"+n);
    const fail=()=>{b.textContent="!";b.setAttribute("aria-label","Konnte nicht abgespielt werden");b.parentElement.querySelector(".s2").textContent="Konnte gerade nicht abgespielt werden. Bitte später noch einmal versuchen."};
    b.onclick=async()=>{
      if(!au.paused){au.pause();return}
      if(!au.dataset.ready){b.textContent="…";
        try{const r=await fetch(au.dataset.src);if(!r.ok)throw 0;au.src=URL.createObjectURL(await r.blob());au.dataset.ready="1"}
        catch(e){au.src=au.dataset.src;au.dataset.ready="1"}}
      app.querySelectorAll("audio").forEach(o=>{if(o!==au)o.pause()});
      au.play().catch(fail)};
    au.onerror=fail;
    au.onplay=()=>{b.textContent="❚❚"};au.onpause=au.onended=()=>{b.textContent="▶"};
    au.ontimeupdate=()=>{if(au.duration)bar.style.width=(au.currentTime/au.duration*100)+"%"}});
}

/* ======================= Ablauf ======================= */
let sheet=-1,flipping=false,shownNarrow=narrow();
const app=document.getElementById("app");
function renderClosed(){
  sheet=-1;shownNarrow=narrow();
  app.innerHTML=`<div class="stage closed" id="stage">
    <div class="backboard" aria-hidden="true"></div><div class="block" aria-hidden="true"></div>
    <div class="under" aria-hidden="true">${titlePage("r")}</div>
    <img class="ribbon" src="img/ribbon.webp" alt="" width="84" height="340">
    <button type="button" class="cover3d" id="cover" aria-label="Das Buch öffnen: Herzen im Gleichtakt, für Lea"><span class="face front"><img src="img/cover.webp" alt="" width="1200" height="1640" fetchpriority="high"></span><span class="face back"><img src="img/endpaper.webp" alt="" width="900" height="1230" decoding="async"></span></button>
    <img class="leaf" src="img/leaf.webp" alt="" width="360" height="360">
    <div class="hint">antippen zum Öffnen</div></div>`;
  document.getElementById("cover").onclick=openBook;
}
function openBook(){
  const st=document.getElementById("stage"),cv=document.getElementById("cover");
  if(!st||st.classList.contains("opening"))return;
  if(reduce()){show(0);return}
  st.classList.remove("closed");st.classList.add("opening");cv.classList.add("open");
  setTimeout(()=>show(0),narrow()?880:1150);
}
function show(s,focusTitle){
  sheet=s;shownNarrow=narrow();
  app.innerHTML=`<div class="bookcase" id="book"><div class="spread" id="spread">${sheetHTML(s)}</div></div>
   <div class="navrow"><button type="button" id="bPrev">‹ zurück</button><button type="button" id="bToc">Inhalt</button><button type="button" id="bNext">weiter ›</button></div>`;
  document.getElementById("bPrev").onclick=prev;
  const nx=document.getElementById("bNext");nx.disabled=s>=maxSheet();nx.onclick=next;
  const tc=document.getElementById("bToc");tc.disabled=s===tocSheet();tc.onclick=()=>flipTo(tocSheet());
  app.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{if(b.getAttribute("aria-disabled")!=="true")flipTo(chSheet(+b.dataset.go))});
  wireSongs();wireNiko();wireFinale();
  app.querySelectorAll("[data-doc]").forEach(b=>b.onclick=()=>openDoc(b.dataset.doc,b));
  if(focusTitle){const h=document.getElementById("ct");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}}
}
const next=()=>{if(sheet<0)openBook();else if(sheet<maxSheet())flipTo(sheet+1)};
const prev=()=>{if(sheet===0)renderClosed();else if(sheet>0)flipTo(sheet-1)};
function flipTo(t){
  if(flipping||t===sheet||t<0||t>maxSheet())return;
  if(reduce()){show(t,true);scrollTo(0,0);return}
  if(narrow())turnNarrow(t);else flipWide(t);
}
// Desktop: ein paar Blätter falten über die Doppelseite
function flipWide(t){
  flipping=true;const sp=document.getElementById("spread"),fwd=t>sheet,count=Math.min(Math.abs(t-sheet),8),gap=70;
  for(let i=0;i<count;i++){const lf=document.createElement("div");lf.className="leafpg paper "+(fwd?"fwd":"back");lf.style.animationDelay=(i*gap)+"ms";lf.style.setProperty("--d",(i*gap)+"ms");sp.appendChild(lf)}
  setTimeout(()=>{flipping=false;show(t,true);const b=document.getElementById("book");if(b&&b.getBoundingClientRect().top<0)b.scrollIntoView({block:"start",behavior:"smooth"})},(count-1)*gap+470);
}
// Handy: ein bildschirmhohes Blatt dreht sich um den Rücken links; darunter liegt schon die neue Seite
function turnNarrow(t){
  flipping=true;
  const fwd=t>sheet,old=document.getElementById("book"),r=old.getBoundingClientRect(),docTop=r.top+scrollY;
  const leaf=document.createElement("div");leaf.className="turn";leaf.style.left=r.left+"px";leaf.style.width=r.width+"px";
  const front=document.createElement("div");front.className="turn-face";
  const back=document.createElement("div");back.className="turn-face turn-back paper";
  const shade=document.createElement("div");shade.className="turn-shade";
  const cast=document.createElement("div");cast.className="turn-cast";
  let page;
  if(fwd){page=old.cloneNode(true);page.style.top=r.top+"px"}
  else{page=document.createElement("div");page.className="bookcase";page.innerHTML=`<div class="spread">${sheetHTML(t)}</div>`;page.style.top=docTop+"px"}
  page.removeAttribute("id");page.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));
  front.append(page,shade);leaf.append(front,back);document.body.append(cast,leaf);
  const dur=620,o={duration:dur,easing:"cubic-bezier(.42,.05,.32,1)",fill:"forwards"},P="perspective(1800px) ";
  if(fwd){
    show(t,true);scrollTo(0,0);
    leaf.animate([{transform:P+"rotateY(0deg)"},{transform:P+"rotateY(-180deg)"}],o);
    shade.animate([{opacity:0},{opacity:1,offset:.5},{opacity:1}],o);
    cast.animate([{opacity:0},{opacity:1,offset:.3},{opacity:0,offset:.62},{opacity:0}],o);
  }else{
    leaf.animate([{transform:P+"rotateY(-180deg)"},{transform:P+"rotateY(0deg)"}],o);
    shade.animate([{opacity:1},{opacity:1,offset:.5},{opacity:0}],o);
    cast.animate([{opacity:0},{opacity:0,offset:.38},{opacity:1,offset:.72},{opacity:0}],o);
  }
  setTimeout(()=>{if(!fwd){show(t,true);scrollTo(0,0)}leaf.remove();cast.remove();flipping=false},dur+30);
}
// Wischen (Handy) und Pfeiltasten (Desktop)
let tX=0,tY=0,tT=0,tOn=false;
addEventListener("touchstart",e=>{if(e.touches.length!==1){tOn=false;return}const p=e.touches[0];tX=p.clientX;tY=p.clientY;tT=Date.now();tOn=true},{passive:true});
addEventListener("touchend",e=>{if(!tOn)return;tOn=false;const p=e.changedTouches[0],dx=p.clientX-tX,dy=p.clientY-tY;
  if(Date.now()-tT>700||Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.8)return;
  if(document.querySelector(".docview")||e.target.closest("input,textarea,select"))return;
  dx<0?next():prev()},{passive:true});
addEventListener("keydown",e=>{if(document.querySelector(".docview")||e.target.closest("input,textarea,select"))return;
  if(e.key==="ArrowRight")next();else if(e.key==="ArrowLeft")prev()});
matchMedia("(max-width:760px)").addEventListener("change",()=>{if(flipping)return;if(sheet<0)renderClosed();else show(sheetOf(keyOf(sheet,shownNarrow)))});

function openDoc(name,opener){
  const v=document.createElement("div");v.className="docview";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");v.setAttribute("aria-label","Eilantrag");
  v.innerHTML=`<div class="dbar"><button type="button" id="docClose">← zurück zum Buch</button><a href="docs/${name}.pdf" target="_blank" rel="noopener">als PDF ↗</a></div><img src="docs/${name}-1.png" alt="Eilantrag, Seite 1"><img src="docs/${name}-2.png" alt="Eilantrag, Seite 2">`;
  document.body.appendChild(v);document.body.style.overflow="hidden";
  const close=()=>{v.remove();document.body.style.overflow="";opener&&opener.focus()};
  v.querySelector("#docClose").onclick=close;v.querySelector("#docClose").focus();
  v.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
}

/* ======================= Nikolaus ======================= */
function nikoHTML(){let sent=false;try{sent=localStorage.getItem("niko")==="1"}catch(e){}
  if(sent)return `<div class="niko"><div class="msg">Der Nikolaus weiß Bescheid.</div></div>`;
  return `<form class="niko" id="niko" novalidate><div class="note">Der Nikolaus hat gehört, dass in diesem Winter jemand für zwei trägt. Er hat etwas Kleines anfertigen lassen und weiß nur nicht, wohin er es schicken soll.</div>
  <label for="nN">Name<input id="nN" autocomplete="name"></label><label for="nS">Straße oder Packstation<input id="nS" autocomplete="street-address"></label><label for="nO">PLZ und Ort<input id="nO" autocomplete="postal-code"></label>
  <button class="send" type="submit">Dem Nikolaus verraten</button><div class="err" id="nE" role="alert"></div></form>`}
function wireNiko(){const f=document.getElementById("niko");if(!f)return;f.onsubmit=async e=>{e.preventDefault();
  const v=i=>document.getElementById(i).value.trim(),er=document.getElementById("nE");
  if(!v("nN")||!v("nS")||!v("nO")){er.textContent="Bitte alle drei Felder ausfüllen.";return}
  er.textContent="Wird überbracht …";
  try{const db=await claude.use("db");if(!db)throw{code:"not_granted"};
    await db.collection("nikolaus").add({name:v("nN"),strasse:v("nS"),ort:v("nO"),zeit:new Date().toISOString()});
    try{localStorage.setItem("niko","1")}catch(x){}f.outerHTML=`<div class="niko"><div class="msg">Der Nikolaus weiß Bescheid.</div></div>`;
  }catch(x){er.textContent="Die Botschaft kam nicht an. Bitte versuch es gleich noch einmal."}}}

/* ======================= Finale ======================= */
const ENV=`<span class="env paper"><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0" stop-opacity=".38"/><stop offset="1" stop-color="#8a6234" stop-opacity=".16"/></linearGradient></defs>
  <path d="M1 199L150 94L299 199" fill="none" stroke="#8a6a3c" stroke-opacity=".38" stroke-width="1.2"/>
  <path d="M1 3L150 116L299 3" fill="none" stroke="#3a2612" stroke-opacity=".16" stroke-width="5"/>
  <path d="M0 0H300L150 113Z" fill="url(#flapG)"/><path d="M0 0L150 113L300 0" fill="none" stroke="#7e5c32" stroke-opacity=".5" stroke-width="1"/></svg><img src="img/seal.webp" alt="" width="360" height="360"></span>`;
function finaleHTML(){return `<div class="finale" id="fin"><div class="fh">Zwischen den letzten Seiten steckt etwas.</div><button type="button" class="obj" id="fEnv" aria-label="Den Umschlag öffnen">${ENV}</button></div>`}
function wireFinale(){const box=document.getElementById("fin");if(!box)return;
  document.getElementById("fEnv").onclick=()=>{
    box.innerHTML=`<div style="width:124px">${heartSVG()}</div><p class="riddle">${esc(RIDDLE)}</p>
     <form class="code" id="cf"><input id="c1" autocomplete="off" aria-label="Erstes Wort"><input id="c2" autocomplete="off" aria-label="Zweites Wort"><input id="c3" autocomplete="off" aria-label="Drittes Wort"><button class="go" type="submit">Öffnen</button></form>`;
    const ins=[...box.querySelectorAll(".code input")];ins[0].focus();
    ins.forEach((el,i)=>el.addEventListener("keydown",e=>{if(e.key===" "&&i<2){e.preventDefault();ins[i+1].focus()}}));
    document.getElementById("cf").onsubmit=e=>{e.preventDefault();
      if(ins.map(i=>i.value).join("").toLowerCase().replace(/[^a-z]/g,"")==="loveisblind")
        {document.getElementById("spread").innerHTML=`<div class="pg2"><div class="letter" tabindex="-1" id="ltr" aria-label="Brief">${LETTER.split(/\n\s*\n/).map(p=>p.startsWith("~ ")?`<p class="sig">${esc(p.slice(2))}</p>`:`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div><span class="folio fl">47</span><span class="folio fr">48</span></div>`;
         document.getElementById("ltr").focus({preventScroll:true});document.getElementById("book").scrollIntoView({block:"start"})}
      else ins.forEach(i=>{i.classList.remove("shake");void i.offsetWidth;i.classList.add("shake")});
    }};
}

/* ======================= Start ======================= */
function status(){const t=today(),st=document.getElementById("status");
  if(preview)st.textContent="Vorschau: alle Kapitel offen";
  else if(t<dDate(1)){const d=Math.round((Date.parse(dDate(1))-Date.parse(t))/864e5);st.textContent=d===1?"Morgen öffnet das erste Kapitel":`Noch ${d} Nächte bis zum ersten Kapitel`}
  else if(t>dDate(24)&&isOpen(24))st.textContent="Alle Kapitel sind offen";
  else{const n=Math.min(24,+t.slice(-2));st.textContent=isOpen(n)?`Heute öffnet das ${ORD[n].toLowerCase().replace(/s$/,"")} Kapitel`:`Das ${ORD[n].toLowerCase().replace(/s$/,"")} Kapitel ist noch versiegelt`}}
function rerender(){status();sheet<0?renderClosed():show(Math.min(sheet,maxSheet()))}
status();renderClosed();
["img/endpaper.webp","img/seal.webp","img/paper.webp","img/paper-age.webp"].forEach(src=>{const i=new Image();i.decoding="async";i.src=src});
(async()=>{try{const u=await claude.use("user");if(u&&await u.isOwner()){preview=true;
  document.getElementById("owner").hidden=false;
  const b=document.getElementById("ownerToggle");b.onclick=()=>{preview=!preview;b.textContent=preview?"Als Lea ansehen":"Alle Kapitel zeigen";rerender()};
  rerender()}}catch(e){}})();
