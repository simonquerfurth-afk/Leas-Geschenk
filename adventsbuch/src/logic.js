/* ======================= Zeit ======================= */
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const dDate=n=>`${YEAR}-12-${String(n).padStart(2,"0")}`;
let preview=false;
const isOpen=n=>preview||today()>=dDate(n);

/* ======================= Hilfen ======================= */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clamp=(a,v,b)=>Math.max(a,Math.min(b,v));
const reduce=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const div=(c,h)=>{const d=document.createElement("div");d.className=c;if(h)d.innerHTML=h;return d};
function txt(t){
  return t.split(/\n\s*\n/).map(block=>{
    if(block.trim()==="[[EILANTRAG]]") return `<figure class="att"><button type="button" class="attbtn" data-doc="eilantrag" aria-label="Den Eilantrag lesen"><img src="docs/eilantrag-2.png" alt="" class="back" width="910" height="1287"><img src="docs/eilantrag-1.png" alt="Eilantrag, Seite 1" class="front" width="910" height="1287"></button><figcaption>Der Antrag im Original · antippen zum Lesen</figcaption></figure>`;
    if(block.startsWith("~ ")) return `<p class="sig">${esc(block.slice(2))}</p>`;
    if(block.startsWith("P.S.")) return `<p class="ps">${esc(block)}</p>`;
    const lines=block.split("\n");
    if(!lines.every(l=>/^[LSA]> /.test(l))) return `<p>${esc(block)}</p>`;
    let out="",cur=null,buf=[];
    const flush=()=>{if(buf.length)out+=cur==="A"?`<div class="doc">${buf.map(esc).join("<br>")}</div>`:`<blockquote class="q ${cur==="L"?"l":"s"}">${buf.map(esc).join("<br>")}</blockquote>`;buf=[]};
    lines.forEach(l=>{const who=l[0];if(who!==cur){flush();cur=who}buf.push(l.slice(3))});flush();return out;
  }).join("");
}

/* ======================= Motiv & Schmuck ======================= */
/*@@HEART@@*/
const heartSVG=(c="#7a2230")=>`<svg viewBox="0 0 200 204" aria-hidden="true">${HEART_SVG.replaceAll("{C}",c)}</svg>`;
const RULE=`<svg class="rule" viewBox="0 0 150 12" aria-hidden="true"><path d="M3 6Q40 4.7 67 6Q40 7.3 3 6ZM147 6Q110 4.7 83 6Q110 7.3 147 6Z" fill="currentColor"/><path d="M75 2.2L78.8 6 75 9.8 71.2 6Z" fill="currentColor"/></svg>`;
const SPARK=`<svg class="spark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0Q9.3 6.7 16 8Q9.3 9.3 8 16Q6.7 9.3 0 8Q6.7 6.7 8 0Z" fill="currentColor"/></svg>`;
const artSVG=a=>(typeof ART!=="undefined"&&ART[a])?ART[a]:(typeof ART!=="undefined"?ART.stern:"");
const vigSVG=n=>artSVG(door(n).art);
const BOOK_TITLE="Herzen im Gleichtakt";

/* ======================= Seitenmaße ======================= */
// Hochformat: eine Seite (Rücken links). Querformat: Doppelseite. Flaches Querformat (Handy quer): Knöpfe an die Seiten.
let L=null;
// Einband in mehreren Formaten (gen/cover_variant.sh); Seitenverhältnis Breite/Höhe = 300/hu
const COVERS=[[536,"img/cover-536.webp"],[484,"img/cover-484.webp"],[441,"img/cover-441.webp"],[410,"img/cover.webp"],[366,"img/cover-366.webp"],[300,"img/cover-300.webp"]].map(([hu,src])=>({r:300/hu,src,h:Math.round(1200*hu/300)}));
function computeLayout(){
  const vw=innerWidth,vh=innerHeight,spread=vw>=560&&vw>vh*1.08,side=spread&&vh<620,B=document.body.classList;
  B.toggle("m-spread",spread);B.toggle("m-single",!spread);B.toggle("m-side",side);
  const ar=document.getElementById("app").getBoundingClientRect();
  const cp=spread?10:7,navH=side?0:54,sideW=side?2*52:0;
  let pw=spread?(ar.width-sideW-2*cp)/2:ar.width-2*cp,ph=ar.height-navH-2*cp-(side?10:6);
  const maxR=spread?(ph<470?1:.7317):.8,minR=spread?.6:.56;
  pw=Math.min(pw,ph*maxR);ph=Math.min(ph,pw/minR);
  if(ph>820){pw*=820/ph;ph=820}
  // Seiten haben genau das Format eines der Einbände (gleich gerechnet, nur unterschiedlich hoch)
  const cov=COVERS.reduce((b,c)=>Math.abs(Math.log(pw/ph/c.r))<Math.abs(Math.log(pw/ph/b.r))?c:b);
  if(pw/ph>cov.r)pw=ph*cov.r;else ph=pw/cov.r;
  pw=Math.floor(pw);ph=Math.floor(ph);
  const mt=Math.round(clamp(20,ph*.07,52)),mb=Math.round(clamp(24,ph*.08,58));
  const mo=Math.round(clamp(16,pw*.07,44)),mi=Math.round(clamp(16,pw*.062,40));
  const tw=pw-mi-mo,th=ph-mt-mb;
  const fs=+clamp(14.5,Math.min(tw/17.2,th/27.5),20.5).toFixed(2);
  // geschlossenes Buch = eine Seite; nur im flachen Querformat etwas kleiner, damit der Hinweis darunter passt
  let cw=pw,ch=ph;if(ch>ar.height-52){ch=Math.max(160,ar.height-52);cw=ch*cov.r}
  L={spread,side,pw,ph,cp,mt,mb,mi,mo,tw,th,cg:2*mi,fs,hs:+clamp(.62,th/520,1).toFixed(3),cw:Math.round(cw),ch:Math.round(ch),cover:cov};
  L.key=[spread,pw,ph].join("|");
  const R=document.documentElement.style;
  for(const k of ["pw","ph","cp","mt","mb","mi","mo","tw","th","cg","fs","cw","ch"])R.setProperty("--"+k,L[k]+"px");
  R.setProperty("--np",spread?2:1);R.setProperty("--hs",L.hs);
}

/* ======================= Inhalte der Abschnitte ======================= */
// Jeder Abschnitt (Kapitel, Brief) ist ein einziger Textfluss in Spalten von Seitengröße; Seite c zeigt Spalte c.
// Kapitel gibt es in zwei Fassungen: "ch5" mit Kapitelkopf im Text, "ch5t" nur Text (Kopf steht dann auf einer eigenen linken Seite).
const FLOW=new Map();
let letterOpen=store.get("brief")==="1";
const door=n=>DOORS[n]||{title:"…"};
const secN=sec=>parseInt(sec.slice(2));
function sections(){const s=[];for(let n=1;n<=24;n++){if(!isOpen(n))break;s.push("ch"+n);if(L.spread)s.push("ch"+n+"t")}if(letterOpen&&isOpen(24))s.push("letter");return s}
function secTitle(sec){return sec==="letter"?"":door(secN(sec)).title}
function headHTML(n){const d=door(n);return `<div class="eyebrow">${ORD[n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${n}</div><div class="vig">${vigSVG(n)}</div><h2>${esc(d.title)}</h2>${d.date?`<div class="date">${esc(d.date)}</div>`:""}${d.song?songHTML(d.song,n):""}`}
function makeFlow(sec){
  const el=document.createElement("div");el.className="flowbox";el.dataset.sec=sec;
  if(sec==="letter"){el.classList.add("letterbox");
    el.innerHTML=`<div class="letter" id="ltr" tabindex="-1" aria-label="Brief">${LETTER.split(/\n\s*\n/).map(p=>p.startsWith("~ ")?`<p class="sig">${esc(p.slice(2))}</p>`:`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div><i class="endmark"></i>`;return el}
  const n=secN(sec),d=door(n);
  el.innerHTML=(sec.endsWith("t")?"":`<header class="opener">${headHTML(n)}</header>`)
    +`<div class="flow${d.brief?" brief":""}">${d.text?txt(d.text):`<p class="soon">Dieses Kapitel wird gerade noch geschrieben.</p>`}${d.nikolaus?nikoHTML():""}${d.playlist?playlistHTML(d.playlist):""}${d.finale?finaleHTML():`<div class="fin-orn" aria-hidden="true">${SPARK}</div>`}</div><i class="endmark"></i>`;
  return el;
}
// beide Fassungen eines Kapitels gleich ändern (z. B. nach dem Absenden eines Formulars)
const eachVariant=(n,fn)=>["ch"+n,"ch"+n+"t"].forEach(s=>{const f=FLOW.get(s);if(f)fn(f.el)});
// Satzspiegel-Stufen gegen fast leere Schlussseiten: t1–t3 setzen enger (die letzte Seite fällt weg),
// l2/l1 setzen lockerer (die letzte Seite wird voller). Nur wenn die letzte Seite zu weniger als 40 % gefüllt ist.
const DENSITY=["t1","t2","t3","l0","l1","l2"];
function paginate(){
  const host=div("measure");host.setAttribute("aria-hidden","true");host.lang="de";document.body.append(host);
  const secs=sections();
  for(const s of secs){if(!FLOW.has(s))FLOW.set(s,{el:makeFlow(s),cols:1});const f=FLOW.get(s);f.el.style.transform="";f.el.classList.remove(...DENSITY,"noorn");host.append(f.el)}
  const step=L.tw+L.cg,measure=s=>{const f=FLOW.get(s),r=f.el.getBoundingClientRect(),m=f.el.querySelector(".endmark").getBoundingClientRect();
    f.cols=Math.max(1,Math.floor((m.left-r.left+2)/step)+1);f.last=(m.top-r.top)/L.th};
  const setLv=(s,lv)=>{const c=FLOW.get(s).el.classList;c.remove(...DENSITY);if(lv)c.add(lv)};
  secs.forEach(measure);
  const orig=new Map(secs.map(s=>[s,{cols:FLOW.get(s).cols,last:FLOW.get(s).last}]));
  // steht auf der letzten Seite nur noch das Schluss-Sternchen, entfällt es
  secs.filter(s=>orig.get(s).cols>1&&orig.get(s).last<.12).forEach(s=>{const f=FLOW.get(s);f.el.classList.add("noorn");measure(s);
    if(f.cols<orig.get(s).cols)orig.set(s,{cols:f.cols,last:f.last});else{f.el.classList.remove("noorn");measure(s)}});
  let cand=secs.filter(s=>orig.get(s).cols>1&&orig.get(s).last<.4);
  for(const lv of ["t1","t2","t3"]){if(!cand.length)break;cand.forEach(s=>setLv(s,lv));cand.forEach(measure);cand=cand.filter(s=>FLOW.get(s).cols>=orig.get(s).cols)}
  for(const lv of ["l2","l1","l0",""]){if(!cand.length)break;cand.forEach(s=>setLv(s,lv));cand.forEach(measure);
    cand=cand.filter(s=>{const f=FLOW.get(s),o=orig.get(s);return lv&&!(f.cols===o.cols&&f.last>o.last)})}
  for(const s of secs){const f=FLOW.get(s),r=f.el.getBoundingClientRect();f.marks={};
    f.el.querySelectorAll("[data-mark]").forEach(m=>f.marks[m.dataset.mark]=Math.floor((m.getBoundingClientRect().left-r.left+2)/step))}
  for(const s of secs)FLOW.get(s).el.remove();
  host.remove();
}

/* ======================= Das Buch als Seitenfolge ======================= */
// Index 0 ist die erste rechte Seite, gerade Indizes sind rechte Seiten. Der Kapiteltext beginnt immer auf einer rechten Seite:
// fällt der Anfang auf eine linke Seite, wird sie zur Kapitel-Titelseite (Nummer, Bild, Titel, Lied) – so gibt es keine Leerseiten.
//   Doppelseiten: 0 Titel · 1 Impressum · 2 Widmung und Motto · 3/4 Inhalt · ab 5 die Kapitel
//   Einzelseiten: 0 Titel · 1 Widmung und Motto · 2/3 Inhalt · ab 4 die Kapitel
let pages=[],chStart={},letterStart=-1,complete=false,front=4;
function buildBook(){
  pages=[];chStart={};letterStart=-1;
  const push=d=>pages.push(d),verso=()=>L.spread&&pages.length%2===1;
  push({k:"title"});if(L.spread)push({k:"colophon"});push({k:"ded"});push({k:"toc",part:1});push({k:"toc",part:2});
  front=pages.length;
  for(let n=1;n<=24;n++){chStart[n]=pages.length;
    if(!isOpen(n)){if(verso()){push({k:"sealedL",n});push({k:"sealed",n,bare:true})}else push({k:"sealed",n});break}
    let sec="ch"+n;if(verso()){push({k:"chtitle",n});sec+="t"}
    const f=FLOW.get(sec);for(let c=0;c<f.cols;c++)push({k:"flow",sec,col:c,n})}
  complete=isOpen(24);
  if(complete&&letterOpen&&FLOW.has("letter")){letterStart=pages.length;const f=FLOW.get("letter");for(let c=0;c<f.cols;c++)push({k:"flow",sec:"letter",col:c})}
}
const pageAt=i=>i<0?{k:"endpaper"}:i<pages.length?pages[i]:{k:"void"};
const norm=i=>L.spread?2*Math.floor((i+1)/2):i;
const maxPos=()=>norm(pages.length-1);
const step=()=>L.spread?2:1;
const tocAt=()=>pages.findIndex(d=>d.k==="toc");
function folio(i){const d=pageAt(i);return(i<front||d.k==="void"||d.k==="endpaper")?"":String(i-front+1)}

/* ======================= Seiten zeichnen ======================= */
function staticHTML(d){
  switch(d.k){
    case"title":return titleHTML();
    case"colophon":return `<div class="pc colophon"><p class="ct">${BOOK_TITLE}</p><p>Erste und einzige Auflage<br>Advent MMXXVI</p><p>Gesetzt aus der Cormorant Garamond<br>und der IM Fell English</p><p>Ein Exemplar, für Lea</p></div>`;
    case"ded":return `<div class="pc dedpage"><p class="ded">Aufgeschrieben, weil es dein Wunsch war.</p>${SPARK}<blockquote class="epi"><span>„Esmundix, warum singen wir eigentlich?“</span><span>„Weil es unseren Herzschlag gleichsetzt.“</span></blockquote></div>`;
    case"chtitle":return `<div class="pc chtitle" data-fk="${d.n}">${headHTML(d.n)}</div>`;
    case"sealedL":return `<div class="pc lockpage" data-fk="L"><div class="eyebrow">${ORD[d.n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${d.n}</div><div class="vig">${artSVG("stern")}</div><div class="opens">noch versiegelt</div></div>`;
    case"toc":return tocHTML(d.part);
    case"sealed":return `<div class="pc lockpage"${d.bare?` data-fk="R"`:""}>${d.bare?"":`<div class="eyebrow">${ORD[d.n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${d.n}</div>`}<img class="sealimg" src="img/seal-star.webp" alt="Wachssiegel mit einem Stern" width="360" height="360" decoding="async"><div class="opens">öffnet am ${d.n}. Dezember</div></div>`;
  }
  return "";
}
function titleHTML(){return `<div class="pc titlepage"><div class="tp-main"><h1 class="tt">Herzen<br>im Gleichtakt</h1>${RULE}<div class="sub">Ein Adventskalender für Lea</div></div><div class="imprint">Advent · MMXXVI</div></div>`}
function tocHTML(part){const a=part===1?1:13;
  return `<div class="pc tocpage"><div class="tochead"${part===1?"":` aria-hidden="true" style="visibility:hidden"`}>INHALT</div><div class="toc-part">${part===1?"Erster Teil":"Zweiter Teil"}</div><ul class="toc">${tocItems(a,a+11)}</ul><div class="orn">${RULE}</div></div>`}
function tocItems(a,b){let h="";for(let n=a;n<=b;n++){const o=isOpen(n),t=o?door(n).title:"Versiegelt",p=o&&chStart[n]!=null?folio(chStart[n]):"";
  h+=`<li class="${o?"":"locked"} ${(!preview&&today()===dDate(n))?"today":""}"><button type="button" data-go="${n}" ${o?"":`aria-disabled="true"`} aria-label="${ORD[n]} Kapitel: ${esc(t)}${p?", Seite "+p:""}"><span class="no">${n}</span><span class="ti">${esc(t)}</span><span class="pgno">${p}</span></button></li>`}
  return h}
// ein Seitenblatt (ohne Text des Abschnitts; der kommt als Fenster dazu)
function frame(i,side){
  const d=pageAt(i);if(d.k==="void")return null;
  const f=div("pg "+side);
  if(d.k==="endpaper"){f.classList.add("inside");f.innerHTML=`<img src="img/endpaper-star.webp" alt="Marmoriertes Vorsatzpapier mit Exlibris: Lea. Dieses Buch gehört dir." width="900" height="1230" decoding="async">`;return f}
  let h="";
  if(d.k==="flow"&&d.col>0&&d.sec!=="letter")h+=`<div class="rh" aria-hidden="true">${esc(L.spread&&side==="l"?BOOK_TITLE:secTitle(d.sec))}</div>`;
  const fo=folio(i);if(fo)h+=`<span class="folio${(d.k==="flow"&&d.col===0)||/^(sealed|sealedL|chtitle)$/.test(d.k)?" c":""}" aria-hidden="true">${fo}</span>`;
  f.innerHTML=h+staticHTML(d);
  return f;
}
const stripIds=el=>{el.removeAttribute("id");el.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));return el};
function win(sec,col,two,clone){
  const w=div("tw"+(two?" two":"")),f=FLOW.get(sec),el=clone?stripIds(f.el.cloneNode(true)):f.el;
  el.style.transform=`translateX(${-col*(L.tw+L.cg)}px)`;w.append(el);return w;
}
// statische Seiten so weit verkleinern, dass sie passen (z. B. Inhaltsverzeichnis im flachen Querformat)
const fitCache=new Map();
function fit(pc,measure){
  const k=pc.className+(pc.dataset.fk||"");let s=fitCache.get(k);
  if(s==null&&measure){s=1;pc.style.fontSize="";for(let i=0;i<12&&pc.scrollHeight>pc.clientHeight+1;i++){s*=.94;pc.style.fontSize=s+"em"}fitCache.set(k,s)}
  else if(s&&s!==1)pc.style.fontSize=s+"em";
}
// eine Seite als stilles Abbild (für das Blatt, das gerade umgeschlagen wird)
function snap(i,side){
  const d=pageAt(i),f=frame(i,side);if(!f)return null;
  if(d.k==="flow")f.append(win(d.sec,d.col,false,true));
  f.querySelectorAll(".pc").forEach(pc=>fit(pc,false));return f;
}
let pos=0,isClosed=true;
function render(at){
  pos=at;const P=document.getElementById("pages");P.textContent="";
  if(L.spread){
    const dl=pageAt(at-1),dr=pageAt(at),fl=frame(at-1,"l"),fr=frame(at,"r");
    if(fl){fl.style.left="0px";P.append(fl)}
    if(fr){fr.style.left=L.pw+"px";P.append(fr)}
    if(dl.k==="flow"&&dr.k==="flow"&&dl.sec===dr.sec&&dr.col===dl.col+1)P.append(win(dl.sec,dl.col,true));
    else{if(dl.k==="flow")fl.append(win(dl.sec,dl.col));if(dr.k==="flow")fr.append(win(dr.sec,dr.col))}
  }else{const d=pageAt(at),f=frame(at,"r");f.style.left="0px";P.append(f);if(d.k==="flow")f.append(win(d.sec,d.col))}
  P.querySelectorAll(".pc").forEach(pc=>fit(pc,true));
  updateChrome();
}
function updateChrome(){
  const mx=maxPos(),t=tocAt(),atToc=norm(t)===pos||(!L.spread&&pos===t+1);
  for(const id of ["bNext","sNext"]){const b=document.getElementById(id);if(b)b.disabled=pos>=mx}
  for(const id of ["bToc","sToc"]){const b=document.getElementById(id);if(b)b.disabled=atToc}
  const prog=mx?pos/mx:0,bk=document.getElementById("book");
  if(bk){bk.style.setProperty("--el",(L.spread?1+Math.round(prog*5):0)+"px");bk.style.setProperty("--er",(1+Math.round((1-prog)*(L.spread?5:4)))+"px")}
}

/* ======================= Blättern ======================= */
// Ein Blatt dreht sich um den Buchrücken. Darunter liegt schon die Zielseite; Vorder- und Rückseite des Blatts sind Abbilder.
let T=null;
const easeIO=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,easeOut=k=>1-Math.pow(1-k,3);
function tween(a,b,dur,ease,stepF,done){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur);stepF(a+(b-a)*ease(k));k<1?requestAnimationFrame(f):done()};requestAnimationFrame(f)}
function beginTurn(to){
  if(T||to===pos||to<0||to>maxPos())return null;
  const from=pos,dir=to>from?1:-1,sp=L.spread,P=document.getElementById("pages");
  const oldL=sp?snap(from-1,"l"):null,oldR=snap(from,"r");
  render(to);
  const lay=div("turnlayer");lay.inert=true;lay.setAttribute("aria-hidden","true");
  const rx=(sp?L.pw:0)+"px",castR=div("cast r"),castL=sp?div("cast l"):null;castR.style.left=rx;
  let under=null;
  if(dir>0){if(sp&&oldL){under=oldL;under.style.left="0px"}}
  else if(oldR){under=oldR;under.style.left=rx}
  const blank=()=>div("pg l");
  const face=(dir>0?oldR:snap(to,"r"))||div("pg r"),back=sp?((dir>0?snap(to-1,"l"):oldL)||blank()):blank();
  const leaf=div("leaf"),sf=div("shade"),sb=div("shade");leaf.style.left=rx;
  face.classList.add("front");back.classList.add("back");face.style.left=back.style.left="0px";
  if(!sp&&back.classList.contains("l"))back.classList.add("paper");
  face.append(sf);back.append(sb);leaf.append(face,back);
  lay.append(...[under,castL,castR,leaf].filter(Boolean));P.append(lay);
  const persp=Math.round((sp?4:4.5)*L.pw);
  T={from,to,dir,p:0,queued:null,
    set(p){this.p=p;const a=dir>0?180*p:180*(1-p),s=Math.sin(a*Math.PI/180);
      leaf.style.transform=`perspective(${persp}px) rotateY(${-a}deg)`;
      sf.style.opacity=a<90?(a/90)*.85:0;sb.style.opacity=a>90?((180-a)/90)*.85:0;
      castR.style.opacity=s*.6;if(castL)castL.style.opacity=s*.6},
    run(target,dur,ease){tween(this.p,target,dur,ease,p=>this.set(p),()=>this.end(target>=1))},
    end(ok){lay.remove();if(!ok)render(from);const q=this.queued;T=null;
      if(pendingLayout){pendingLayout=false;relayout(true)}
      else if(q!=null&&q!==pos)flipTo(q);
      if(ok&&focusAfter){focusAfter=false;const h=document.querySelector("#pages .chtitle h2, #pages > .pg.r .opener h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}}};
  T.set(0);
  return T;
}
let focusAfter=false;
function flipTo(to){
  if(isClosed)return;
  to=norm(clamp(0,to,maxPos()));
  if(T){if(to!==T.to)T.queued=to;return}
  if(to===pos)return;
  if(reduce()){render(to);return}
  const t=beginTurn(to);if(t)t.run(1,Math.abs(to-pos)>step()?700:620,easeIO);
}
const target=()=>T?(T.queued??T.to):pos;
function next(){if(isClosed){openBook();return}const b=target();if(b+step()<=maxPos())flipTo(b+step())}
function prev(fromTap){if(isClosed)return;const b=target();if(b-step()>=0)flipTo(b-step());else if(!T&&!fromTap)renderClosed()}
const goChapter=n=>{if(chStart[n]!=null){focusAfter=true;flipTo(chStart[n])}};
const goToc=()=>flipTo(tocAt());

// Ziehen mit dem Finger (oder der Maus): das Blatt folgt; loslassen nach gut einem Drittel oder mit Schwung schlägt es um
let drag=null,swallowUntil=0;
function onDown(e){
  if(isClosed||!e.isPrimary||(e.pointerType==="mouse"&&e.button!==0))return;
  if(e.target.closest("input,textarea,select,label,a"))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),active:false,last:[]};
}
function onMove(e){
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.active){
    if(Math.abs(dx)<12){if(Math.abs(dy)>40)drag=null;return}
    if(Math.abs(dx)<Math.abs(dy)*1.15||T){drag=null;return}
    const dir=dx<0?1:-1,to=pos+dir*step();
    if(to<0){drag=null;if(dir<0)renderClosed();return}
    if(to>maxPos()){drag=null;return}
    if(!beginTurn(to)){drag=null;return}
    drag.active=true;drag.dir=dir;
    try{document.getElementById("book").setPointerCapture(e.pointerId)}catch(_){}
  }
  const span=L.spread?L.pw*1.25:L.pw*.9;
  drag.last.push([performance.now(),e.clientX]);if(drag.last.length>6)drag.last.shift();
  T.set(clamp(0,-(e.clientX-drag.x)*drag.dir/span,1));
}
function onUp(e){
  if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;
  if(d.active){swallowUntil=performance.now()+450;if(!T)return;
    const a=d.last[0],b=d.last[d.last.length-1],v=a&&b&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0,fling=-v*d.dir,p=T.p;
    if(e.type!=="pointercancel"&&(p>.33||fling>.35))T.run(1,120+430*(1-p),easeOut);else T.run(0,120+380*p,easeOut);
    return}
  if(e.type!=="pointerup"||performance.now()-d.t>500||Math.hypot(e.clientX-d.x,e.clientY-d.y)>12)return;
  if(e.target.closest("button,a,input,label,select,textarea,form,.song,.att,.finale"))return;
  const r=document.getElementById("pages").getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
  if(x>(L.spread?.75:.64))next();else if(x<(L.spread?.25:.3))prev(true);
}
addEventListener("pointermove",onMove,{passive:true});
addEventListener("pointerup",onUp);addEventListener("pointercancel",onUp);
addEventListener("keydown",e=>{if(isClosed||document.querySelector(".docview")||e.target.closest("input,textarea,select"))return;
  if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();next()}else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();prev()}});

/* ======================= Öffnen, Schließen, Größe ======================= */
const app=document.getElementById("app");
const fontsReady=Promise.race([
  Promise.all(['400 20px "Cormorant Garamond"','italic 400 20px "Cormorant Garamond"','500 20px "Cormorant Garamond"','italic 500 20px "Cormorant Garamond"','400 20px "IM Fell English SC"','500 20px "Caveat"','700 20px "Caveat"'].map(f=>document.fonts.load(f).catch(()=>{}))).then(()=>document.fonts.ready),
  new Promise(r=>setTimeout(r,3000))]);
let bookReady=null;
const ensureBook=()=>bookReady||(bookReady=fontsReady.then(()=>{fitCache.clear();paginate();buildBook()}));
function renderClosed(){
  isClosed=true;T=null;drag=null;
  const fitc=L.cw===L.pw&&L.ch===L.ph;
  app.innerHTML=`<div class="closedwrap"><div class="stage closed${fitc?" fit":""}" id="stage">
    <div class="backboard" aria-hidden="true"></div><div class="block" aria-hidden="true"></div>
    <div class="under" aria-hidden="true"><div class="pg r">${titleHTML()}</div></div>
    <img class="ribbon" src="img/ribbon.webp" alt="" width="84" height="340">
    <button type="button" class="cover3d" id="cover" aria-label="Das Buch öffnen: Herzen im Gleichtakt, für Lea"><span class="face front"><img src="${L.cover.src}" alt="" width="1200" height="${L.cover.h}" fetchpriority="high"></span><span class="face back"><img src="img/endpaper-star.webp" alt="" width="900" height="1230" decoding="async"></span></button>
    <img class="leafdeco" src="img/sprig.webp" alt="" width="360" height="360">
    <div class="hint">antippen zum Öffnen</div></div></div>`;
  document.getElementById("cover").onclick=openBook;
}
function openBook(){
  const st=document.getElementById("stage"),cv=document.getElementById("cover");
  if(!st||st.classList.contains("opening"))return;
  ensureBook();
  if(reduce()){enterBook(0,false);return}
  st.classList.remove("closed");st.classList.add("opening");cv.classList.add("open");
  setTimeout(()=>enterBook(0,true),L.spread?1150:880);
}
const TOCICON=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>`;
async function enterBook(at,fade){
  await ensureBook();
  isClosed=false;
  // beim Aufklappen bleibt das geschlossene Buch kurz liegen und blendet aus, während die erste Seite einblendet
  const old=fade&&app.querySelector(".closedwrap");
  if(old){old.classList.add("leaving");old.removeAttribute("id");setTimeout(()=>old.remove(),520)}
  else app.textContent="";
  app.insertAdjacentHTML("beforeend",`<div class="desk"><div class="side"><button type="button" class="tocb" id="sToc" aria-label="Inhalt">${TOCICON}</button><button type="button" id="sPrev" aria-label="zurückblättern">‹</button></div>
    <div class="bookcase${fade&&!old?" fadein":""}" id="book"><i class="edge l" aria-hidden="true"></i><div class="pages" id="pages" role="region" aria-label="Buchseiten" aria-roledescription="Buch"></div><i class="edge r" aria-hidden="true"></i></div>
    <div class="side"><button type="button" id="sNext" aria-label="weiterblättern">›</button></div></div>
    <nav class="navrow" aria-label="Blättern"><button type="button" id="bPrev">‹ zurück</button><button type="button" id="bToc">Inhalt</button><button type="button" id="bNext">weiter ›</button></nav>`);
  for(const [id,fn] of [["bPrev",()=>prev()],["sPrev",()=>prev()],["bNext",next],["sNext",next],["bToc",goToc],["sToc",goToc]])document.getElementById(id).onclick=fn;
  document.getElementById("book").addEventListener("pointerdown",onDown);
  render(norm(at));
}
// Position über eine Neuberechnung retten: Kapitel + relative Stelle darin
function anchorOf(i){
  const l=pageAt(i-1),j=L.spread&&(l.k==="flow"||l.k==="chtitle")?i-1:i,d=pageAt(j);
  if(d.k==="flow")return{n:d.n,sec:d.sec==="letter"?"letter":null,frac:d.col/Math.max(1,FLOW.get(d.sec).cols)};
  if(d.k==="chtitle")return{n:d.n,frac:0};
  return{k:d.k,part:d.part,n:d.n};
}
function posOf(a){
  if(a.sec==="letter"&&letterStart>=0){const f=FLOW.get("letter");return letterStart+Math.min(f.cols-1,Math.round(a.frac*f.cols))}
  if(a.frac!=null&&chStart[a.n]!=null){if(!a.frac)return chStart[a.n];
    const idx=[];pages.forEach((d,k)=>{if(d.k==="flow"&&d.n===a.n)idx.push(k)});return idx.length?idx[Math.min(idx.length-1,Math.round(a.frac*idx.length))]:chStart[a.n]}
  const k=pages.findIndex(d=>d.k===a.k&&d.part===a.part&&d.n===a.n);return k<0?0:k;
}
let pendingLayout=false;
function relayout(force){
  if(T||drag){pendingLayout=true;return}
  const a=document.activeElement;
  if(!force&&a&&a.closest&&a.closest("#pages")&&a.matches("input,textarea"))return; // Tastatur offen: nicht umbrechen
  const anchor=!isClosed&&L?anchorOf(pos):null,oldKey=L&&L.key;
  computeLayout();
  if(isClosed){if(oldKey!==L.key){bookReady=null;const st=document.getElementById("stage");if(!st||!st.classList.contains("opening"))renderClosed()}return}
  if(!force&&oldKey===L.key)return;
  fitCache.clear();paginate();buildBook();bookReady=Promise.resolve();
  render(norm(clamp(0,anchor?posOf(anchor):pos,maxPos())));
}
let rzT=0;addEventListener("resize",()=>{clearTimeout(rzT);rzT=setTimeout(()=>relayout(false),140)});
document.fonts.addEventListener?.("loadingdone",()=>{if(!isClosed){clearTimeout(rzT);rzT=setTimeout(()=>relayout(true),60)}else bookReady=null});

/* ======================= Klicks im Buch ======================= */
app.addEventListener("click",e=>{
  if(performance.now()<swallowUntil){e.preventDefault();e.stopPropagation();return}
  const t=e.target;
  const au=t.closest("[data-audio]");if(au){toggleAudio(au.dataset.audio);return}
  const g=t.closest("[data-go]");if(g){if(g.getAttribute("aria-disabled")!=="true")goChapter(+g.dataset.go);return}
  const d=t.closest("[data-doc]");if(d){openDoc(d.dataset.doc,d);return}
  if(t.closest("#fEnv")){if(letterStart>=0){focusAfter=false;flipTo(letterStart)}return}
},true);
app.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="niko")nikoSubmit(e.target);else if(e.target.id==="cf")codeSubmit(e.target)});
app.addEventListener("keydown",e=>{const el=e.target;if(el.matches&&el.matches(".code input")&&e.key===" "){e.preventDefault();const n=el.nextElementSibling;if(n)n.focus()}});
function openDoc(name,opener){
  const v=document.createElement("div");v.className="docview";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");v.setAttribute("aria-label","Eilantrag");
  v.innerHTML=`<div class="dbar"><button type="button" id="docClose">← zurück zum Buch</button><a href="docs/${name}.pdf" target="_blank" rel="noopener">als PDF ↗</a></div><img src="docs/${name}-1.png" alt="Eilantrag, Seite 1"><img src="docs/${name}-2.png" alt="Eilantrag, Seite 2">`;
  document.body.appendChild(v);
  const close=()=>{v.remove();opener&&opener.focus({preventScroll:true})};
  v.querySelector("#docClose").onclick=close;v.querySelector("#docClose").focus();
  v.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
}

/* ======================= Lieder ======================= */
// Die Abspieler leben außerhalb der Seiten, damit ein Lied beim Umblättern weiterläuft.
const SRC={},SONGT={},AUD={};
const isPlaying=k=>AUD[k]&&!AUD[k].paused;
const barW=k=>{const a=AUD[k];return a&&a.duration?(a.currentTime/a.duration*100).toFixed(1)+"%":"0"};
function songHTML(sg,n){const k="s"+n;
  if(sg.src){SRC[k]=sg.src;SONGT[k]=sg.t;const on=isPlaying(k);return `<div class="song"><button type="button" class="play" data-audio="${k}" aria-label="${on?"Pause: ":""}${esc(sg.t)}${on?"":" abspielen"}">${on?"❚❚":"▶"}</button><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div><div class="bar"><i data-bar="${k}" style="width:${barW(k)}"></i></div></div></div>`}
  if(sg.href)return `<div class="song"><span class="note" aria-hidden="true">♪</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div><a href="${esc(sg.href)}" target="_blank" rel="noopener">anhören ↗</a></div>`;
  return `<div class="song"><span class="note" aria-hidden="true">♪</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div></div>`;
}
// Liederbuch in Teilen: teil 1 = Lieder der Fianna, teil 2 = übrige; die Nummer i bleibt der Schlüssel des Abspielers
function playlistHTML(part){return `<ol class="songbook">${PLAYLIST.map((p,i)=>{if(part!==true&&p.teil!==part)return"";const k="pl"+i,src=p.src||(p.f?`audio/lb/${p.f}.mp3`:"");if(src){SRC[k]=src;SONGT[k]=p.t}
  return `<li>${src?`<button type="button" class="play sm" data-audio="${k}" aria-label="${esc(p.t)} abspielen">▶</button>`:`<span class="play sm off" aria-hidden="true">♪</span>`}<div class="meta"><div class="s1">${esc(p.t)}</div><div class="s2">${esc([p.d,p.n].filter(Boolean).join(" · "))}</div>${src?`<div class="bar"><i data-bar="${k}"></i></div>`:""}</div></li>`}).join("")}</ol>`}
const allQ=s=>document.querySelectorAll(s);
function setBtns(k,t){allQ(`[data-audio="${k}"]`).forEach(b=>{b.textContent=t;b.setAttribute("aria-label",(t==="❚❚"?"Pause: ":"")+SONGT[k]+(t==="❚❚"?"":" abspielen"))})}
async function toggleAudio(k){
  let au=AUD[k];
  if(au&&!au.paused){au.pause();return}
  if(!au){au=AUD[k]=new Audio();au.preload="none";
    au.onplay=()=>{setBtns(k,"❚❚");nowPlaying(k)};au.onpause=au.onended=()=>{setBtns(k,"▶");nowPlaying(null,k)};
    au.ontimeupdate=()=>{if(au.duration){const w=(au.currentTime/au.duration*100)+"%";allQ(`[data-bar="${k}"]`).forEach(b=>b.style.width=w)}};
    au.onerror=()=>failAudio(k);
    setBtns(k,"…");
    try{const r=await fetch(SRC[k]);if(!r.ok)throw 0;au.src=URL.createObjectURL(await r.blob())}catch(e){au.src=SRC[k]}}
  Object.entries(AUD).forEach(([kk,o])=>{if(kk!==k)o.pause()});
  au.play().catch(()=>failAudio(k));
}
function failAudio(k){allQ(`[data-audio="${k}"]`).forEach(b=>{b.textContent="!";b.setAttribute("aria-label","Konnte nicht abgespielt werden");const s=b.parentElement.querySelector(".s2");if(s)s.textContent="Konnte gerade nicht abgespielt werden. Bitte später noch einmal versuchen."});nowPlaying(null,k)}
let playing=null;
function nowPlaying(k,stopped){
  if(k==null&&stopped!==playing)return;playing=k;
  const np=document.getElementById("nowplay"),st=document.getElementById("status");
  if(!k){np.hidden=true;np.textContent="";st.hidden=false;return}
  np.innerHTML=`<button type="button" aria-label="${esc(SONGT[k])} anhalten">❚❚</button><span>♪ ${esc(SONGT[k])}</span>`;
  np.querySelector("button").onclick=()=>AUD[k]&&AUD[k].pause();np.hidden=false;st.hidden=true;
}

// nach einer Änderung im Text die Seite zeigen, auf der das Formular bzw. der Umschlag jetzt steht
function showMark(n,m){const i=pages.findIndex(d=>d.k==="flow"&&d.n===n);if(isClosed||T||i<0)return;const f=FLOW.get(pages[i].sec);if(f.marks&&f.marks[m]!=null)render(norm(i+f.marks[m]))}

/* ======================= Nikolaus ======================= */
function nikoHTML(){if(store.get("niko")==="1")return `<div class="niko"><div class="msg">Der Nikolaus weiß Bescheid.</div></div>`;
  return `<form class="niko" id="niko" data-mark="niko" novalidate><div class="note">Der Nikolaus hat gehört, dass in diesem Winter jemand für zwei trägt. Er hat etwas Kleines anfertigen lassen und weiß nur nicht, wohin er es schicken soll.</div>
  <label for="nN">Name<input id="nN" autocomplete="name"></label><label for="nS">Straße oder Packstation<input id="nS" autocomplete="street-address"></label><label for="nO">PLZ und Ort<input id="nO" autocomplete="postal-code"></label>
  <button class="send" type="submit">Dem Nikolaus verraten</button><div class="err" id="nE" role="alert"></div></form>`}
async function nikoSubmit(f){
  const v=i=>f.querySelector("#"+i).value.trim(),er=f.querySelector("#nE");
  if(!v("nN")||!v("nS")||!v("nO")){er.textContent="Bitte alle drei Felder ausfüllen.";return}
  er.textContent="Wird überbracht …";
  try{const db=await claude.use("db");if(!db)throw{code:"not_granted"};
    await db.collection("nikolaus").add({name:v("nN"),strasse:v("nS"),ort:v("nO"),zeit:new Date().toISOString()});
    store.set("niko","1");eachVariant(6,el=>{const x=el.querySelector("form.niko");if(x)x.outerHTML=`<div class="niko" data-mark="niko"><div class="msg">Der Nikolaus weiß Bescheid.</div></div>`});relayout(true);showMark(6,"niko");
  }catch(x){er.textContent="Die Botschaft kam nicht an. Bitte versuch es gleich noch einmal."}
}

/* ======================= Finale ======================= */
const ENV=`<span class="env paper"><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0" stop-opacity=".38"/><stop offset="1" stop-color="#8a6234" stop-opacity=".16"/></linearGradient></defs>
  <path d="M1 199L150 94L299 199" fill="none" stroke="#8a6a3c" stroke-opacity=".38" stroke-width="1.2"/>
  <path d="M1 3L150 116L299 3" fill="none" stroke="#3a2612" stroke-opacity=".16" stroke-width="5"/>
  <path d="M0 0H300L150 113Z" fill="url(#flapG)"/><path d="M0 0L150 113L300 0" fill="none" stroke="#7e5c32" stroke-opacity=".5" stroke-width="1"/></svg><img src="img/seal.webp" alt="" width="360" height="360"></span>`;
const envHTML=()=>`<div class="fh">Das Siegel ist gebrochen.</div><button type="button" class="obj" id="fEnv" aria-label="Den Brief öffnen">${ENV}</button><div class="fh">antippen oder weiterblättern</div>`;
function finaleHTML(){return `<div class="finale" id="fin" data-mark="fin">${letterOpen?envHTML():`<div class="hrt">${heartSVG()}</div><p class="riddle">${esc(RIDDLE)}</p>
  <form class="code" id="cf"><div class="words"><input id="c1" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Erstes Wort"><input id="c2" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Zweites Wort"><input id="c3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Drittes Wort"></div><button class="go" type="submit">Öffnen</button></form>`}</div>`}
function codeSubmit(f){
  const ins=[...f.querySelectorAll("input")];
  if(ins.map(i=>i.value).join("").toLowerCase().replace(/[^a-z]/g,"")!=="loveisblind"){ins.forEach(i=>{i.classList.remove("shake");void i.offsetWidth;i.classList.add("shake")});return}
  document.activeElement&&document.activeElement.blur();
  letterOpen=true;store.set("brief","1");
  eachVariant(24,el=>{const x=el.querySelector(".finale");if(x)x.innerHTML=envHTML()});
  relayout(true);showMark(24,"fin");
  const env=document.getElementById("fEnv");if(env)env.focus({preventScroll:true});
}

/* ======================= Start ======================= */
function status(){const t=today(),st=document.getElementById("status");
  if(preview)st.textContent="Vorschau: alle Kapitel offen";
  else if(t<dDate(1)){const d=Math.round((Date.parse(dDate(1))-Date.parse(t))/864e5);st.textContent=d===1?"Morgen öffnet das erste Kapitel":`Noch ${d} Nächte bis zum ersten Kapitel`}
  else if(t>dDate(24))st.textContent="Alle Kapitel sind offen";
  else st.textContent=`Heute öffnet das ${ORD[+t.slice(-2)]} Kapitel`}
function rerender(){status();bookReady=null;if(isClosed)return;ensureBook().then(()=>render(norm(clamp(0,pos,maxPos()))))}
status();computeLayout();renderClosed();ensureBook();
["img/endpaper-star.webp","img/seal-star.webp","img/paper.webp","img/paper-age.webp"].forEach(src=>{const i=new Image();i.decoding="async";i.src=src});
(async()=>{try{const u=await claude.use("user");if(u&&await u.isOwner()){preview=true;
  document.getElementById("owner").hidden=false;
  const b=document.getElementById("ownerToggle");b.onclick=()=>{preview=!preview;b.textContent=preview?"Als Lea ansehen":"Alle Kapitel zeigen";rerender()};
  rerender()}}catch(e){}})();
