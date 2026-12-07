/* ======================= Kapitel-Vignetten =======================
   Kleine Tuschezeichnungen für die Kapitelanfänge; im Kapitel per art:"name" ausgewählt (Strich in Tintenfarbe, Akzente in Siegelrot und Gold). */
const ART=(()=>{
  const W="#7a2230",G="#b08a3e",P="#24504f";
  const V=(inner,vb="0 0 120 96")=>`<svg viewBox="${vb}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const heart=(x,y,s,attr)=>`<path vector-effect="non-scaling-stroke" transform="translate(${x} ${y}) scale(${s})" d="M0 6C-1.5 2.5-7 1-7-3.2C-7-6.4-4.6-8-2.6-8C-1.2-8-.3-7.2 0-6C.3-7.2 1.2-8 2.6-8C4.6-8 7-6.4 7-3.2C7 1 1.5 2.5 0 6Z" ${attr}/>`;
  const star=(x,y,r,attr)=>`<path transform="translate(${x} ${y}) scale(${r/8})" d="M0-8Q1.3-1.3 8 0Q1.3 1.3 0 8Q-1.3 1.3-8 0Q-1.3-1.3 0-8Z" ${attr}/>`;
  const thin=`stroke-width="0.8"`;
  // fünfzackiger Weihnachtsstern
  const pstar=(x,y,r,attr)=>{let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(2)+" "+(y+q*Math.sin(a)).toFixed(2)}return `<path d="${d}Z" ${attr}/>`};
  // Schneeflocke: sechs Arme mit kleinen Verzweigungen
  const snow=(x,y,r,attr)=>{let d="";for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a),P=(u,v)=>(x+u*c-v*s).toFixed(2)+" "+(y+u*s+v*c).toFixed(2);
    d+=`M${P(0,0)}L${P(r,0)}M${P(r*.55,0)}L${P(r*.8,r*.22)}M${P(r*.55,0)}L${P(r*.8,-r*.22)}`}return `<path d="${d}" ${attr}/>`};
  // Stechpalmenzweig: zwei gezackte Blätter und drei rote Beeren
  const holly=(x,y,s)=>{const leaf="M0 0Q-3-1-4-4Q-6-2-8-5Q-10-3-13-4Q-12 0-9 1Q-5 2 0 0Z";
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${leaf}" fill="#41603f" stroke="currentColor" stroke-width=".55"/><path d="${leaf}" transform="scale(-1 1) rotate(-12)" fill="#4d6e49" stroke="currentColor" stroke-width=".55"/><circle cx="-1.8" cy="1.6" r="1.9" fill="${W}" stroke="none"/><circle cx="1.8" cy="1.8" r="1.9" fill="${W}" stroke="none"/><circle cx="0" cy="-.6" r="1.9" fill="#8e2a38" stroke="none"/></g>`};
  return {
  // Die Befreiung: Schwert und durchtrenntes Seil
  schwert:V(`<circle cx="60" cy="9" r="3.4"/><path d="M57.6 12.6h4.8v12h-4.8z"/><path d="M57.6 15.5l4.8 1.6M57.6 18.8l4.8 1.6M57.6 22l4.8 1.6" ${thin}/>
    <path d="M42 27.5c4-2.6 8-1.8 18-1.8s14-.8 18 1.8c-1.2 1.3-3.4 1.6-5 1.2H47c-1.6.4-3.8.1-5-1.2z"/><circle cx="40.6" cy="27" r="1.6"/><circle cx="79.4" cy="27" r="1.6"/>
    <path d="M56.4 29.4h7.2l-.6 49.2L60 87l-3-8.4z"/><path d="M60 32v44" ${thin}/>
    <path d="M12 48c7-4 14-3 19 1s9 6 15 6" stroke-width="3.4"/><path d="M12 48c7-4 14-3 19 1s9 6 15 6" stroke="#f2e5c7" stroke-width="1.6" stroke-dasharray="1.1 2.1"/>
    <path d="M46 55l3-2.4M46 55l3.6.2M46 55l2.6 2.6" ${thin}/>
    <path d="M108 55c-7-4-14-3-19 1s-9 6-15 6" stroke-width="3.4"/><path d="M108 55c-7-4-14-3-19 1s-9 6-15 6" stroke="#f2e5c7" stroke-width="1.6" stroke-dasharray="1.1 2.1"/>
    <path d="M74 62l-3-2.4M74 62l-3.6.2M74 62l-2.6 2.6" ${thin}/>
    ${star(24,26,3.2,`fill="${G}" stroke="none"`)}${star(98,30,2.4,`fill="${G}" stroke="none"`)}`),
  // Die Hochzeit und das Lied: Gitarre und Noten
  gitarre:V(`<g transform="rotate(-32 60 50)">
    <path d="M60 33c10 0 13 7 12 13-1 5-5 8-4 12 2 4 9 6 9 14 0 9-8 14-17 14s-17-5-17-14c0-8 7-10 9-14 1-4-3-7-4-12-1-6 2-13 12-13z" fill="#e9d6ae" fill-opacity=".55"/>
    <circle cx="60" cy="58" r="4.6"/><circle cx="60" cy="58" r="6.4" ${thin}/>
    <path d="M54.5 74.5h11" stroke-width="2.4"/>
    <path d="M57.6 33.6V10.4h4.8v23.2"/><path d="M57.6 16h4.8M57.6 21h4.8M57.6 26h4.8M57.6 30.4h4.8" ${thin}/>
    <path d="M57 10.4l-.8-9h7.6l-.8 9z"/><path d="M55.2 4h-2M55.4 7h-2M64.8 4h2M64.6 7h2"/>
    <path d="M59 2v72.6M61 2v72.6" stroke-width=".55"/></g>
    <path d="M88 30.6V17.4l9-2.6v13.2" /><ellipse cx="85.6" cy="31" rx="3" ry="2.2" transform="rotate(-20 85.6 31)" fill="currentColor"/><ellipse cx="94.6" cy="28.4" rx="3" ry="2.2" transform="rotate(-20 94.6 28.4)" fill="currentColor"/>
    <path d="M100 52V41.6c2.6 1.4 4.6 2.8 4 6" /><ellipse cx="97.6" cy="52.4" rx="3" ry="2.2" transform="rotate(-20 97.6 52.4)" fill="currentColor"/>
    ${holly(24,22,1)}`),
  // Leere Akkus, volles Herz: heruntergebrannte Kerze
  kerze:V(`<ellipse cx="60" cy="80" rx="27" ry="5.6"/><path d="M33 80c0 3.4 12 6.2 27 6.2s27-2.8 27-6.2" ${thin}/><path d="M86.4 78.6c5-1.6 8.8-.4 8.8 2.4 0 2.6-4 3.6-8.4 2.6"/>
    <path d="M52 79.4V61h16v18.4" fill="#f7eed8"/><ellipse cx="60" cy="61" rx="8" ry="2.2" fill="#f7eed8"/><path d="M53.4 62.6c0 3 .2 6-1 7.4" stroke-width="1.2"/><path d="M66 63c.4 2 .6 4 .2 5.2" ${thin}/>
    <path d="M60 58.8v-4.6"/>
    <path d="M60 30c-7 8-9.5 13.5-6.2 18.4 1.6 2.4 3.8 3.4 6.2 3.4s4.6-1 6.2-3.4c3.3-4.9.8-10.4-6.2-18.4z" fill="#e8c873" stroke="${G}" stroke-width=".8"/><path d="M60 39c-3 3.8-3.6 6.6-2 8.8.6.8 1.2 1.1 2 1.1s1.4-.3 2-1.1c1.6-2.2 1-5-2-8.8z" fill="${W}" stroke="none"/>
    <path d="M60 23v-5M73 30l3.4-3.4M47 30l-3.4-3.4M79 43h5M41 43h-5" stroke="${G}"/>`),
  // Am Feuer. Neben dir.: Lagerfeuer mit zwei Funken
  feuer:V(`<path d="M30 84L88 70" stroke-width="8.4"/><path d="M30 84L88 70" stroke="#efe1c1" stroke-width="5.2"/>
    <path d="M32 70l58 14" stroke-width="8.4"/><path d="M32 70l58 14" stroke="#efe1c1" stroke-width="5.2"/>
    <ellipse cx="30.4" cy="84" rx="2.4" ry="4" transform="rotate(-14 30.4 84)"/><ellipse cx="89.6" cy="84" rx="2.4" ry="4" transform="rotate(14 89.6 84)"/>
    <path d="M60 74c-12-4-15-14-10-24 1 5 4 7 6 7-3-10 1-20 9-28-1 9 3 13 7 17 4 5 6 13 1 20-3 5-8 8-13 8z" fill="${G}" fill-opacity=".38"/>
    <path d="M60 72c-5-3-6-8-3-13 1 3 3 4 4 4 0-5 2-9 5-12 0 5 2 8 3 11 1 5-3 9-9 10z" fill="${W}" fill-opacity=".8" stroke="none"/>
    ${star(40,30,3.4,`fill="${G}" stroke="none"`)}${star(82,22,2.8,`fill="${G}" stroke="none"`)}
    <circle cx="46" cy="18" r=".9" fill="currentColor"/><circle cx="76" cy="38" r=".9" fill="currentColor"/>`),
  // Widderfrau: Widderkopf mit gedrehten Hörnern und geschlossenen Augen
  widder:V(`<g transform="translate(60 48) scale(1.14) translate(-60 -46)"><path d="M52 33C46 18 27 17 23 31c-4 13 9 22 18 17 6-4 4-12-1-12-4 0-5 4-3 6"/><path d="M50 37C44 26 32 25 29 33c-2 7 5 12 10 9" ${thin}/>
    <path d="M68 33c6-15 25-16 29-2 4 13-9 22-18 17-6-4-4-12 1-12 4 0 5 4 3 6"/><path d="M70 37c6-11 18-12 21-4 2 7-5 12-10 9" ${thin}/>
    <path d="M51 35c3-4 15-4 18 0 1 6 .4 14-1 22-1 9-4 17-8 17s-7-8-8-17c-1.4-8-2-16-1-22z" fill="#efe1c1"/>
    <path d="M51 43c-4 0-8 3-11 6 4 1 8 0 11-3M69 43c4 0 8 3 11 6-4 1-8 0-11-3"/>
    <path d="M53.4 49.6c1.6 1.6 3.6 1.6 5 0M61.6 49.6c1.4 1.6 3.4 1.6 5 0"/><path d="M54 51l-.8 1.6M56 51.6v1.8M58 51l.8 1.6M62 51l-.8 1.6M64 51.6v1.8M66 51l.8 1.6" ${thin}/>
    <path d="M57.4 68.6c1.6 1.4 3.6 1.4 5.2 0M60 66.4v2.6" />
    <path d="M55 38c3 2 7 2 10 0" ${thin}/></g>
    ${star(18,70,3,`fill="${G}" stroke="none"`)}${star(102,66,2.4,`fill="${G}" stroke="none"`)}${star(96,80,1.8,`fill="${G}" stroke="none"`)}`),
  // Die hauchzarte Linie: Feder
  feder:V(`<path d="M28 88C46 66 66 40 92 10"/>
    <path d="M38 76c-6-14 6-38 34-56 6-4 13-7 20-10-2 8-5 16-10 22l-4-1 2 4c-4 6-9 11-14 15l-4-2 1 5c-7 6-15 10-25 23z" fill="#efe1c1" fill-opacity=".6"/>
    <path d="M42 70c-1-8 2-16 8-24M47 64c1-9 6-18 13-25M53 57c2-9 9-17 17-23M59 50c4-8 11-14 19-18M65 43c5-6 12-10 19-13M71 35c5-4 11-7 16-9" ${thin}/>
    <path d="M40 73c8-1 15-5 21-11M47 66c8-1 15-5 21-12M54 59c7-2 13-6 18-12M61 51c6-2 11-6 15-11M68 42c5-2 9-5 13-9" ${thin}/>
    <path d="M28 88l2.6-3.6" stroke-width="2.2"/>`),
  // Der Eilantrag: Schriftstück mit Paragraf, Siegel und Feder
  antrag:V(`<g transform="rotate(-5 60 48)"><path d="M38 14h42l6 6v62H38z" fill="#f7eed8"/><path d="M80 14v6h6" ${thin}/>
    <text x="45" y="31" font-family="IM Fell English SC,Georgia,serif" font-size="13" fill="currentColor" stroke="none">§</text>
    <path d="M55 24h22M55 29h18M44 38h34M44 43h30M44 48h34M44 53h26M44 58h32M44 63h20" ${thin}/></g>
    <circle cx="77" cy="73" r="8" fill="${W}" stroke="none"/><circle cx="77" cy="73" r="5.6" stroke="#f0c9cf" stroke-width=".7"/>${pstar(77,73.3,3.6,`fill="#f0c9cf" stroke="none"`)}
    <path d="M73 80.4l-2.4 7M81 80.4l2.6 6.6" stroke="${W}" stroke-width="2.4"/>`),
  // Im Gleichtakt: zwei verbundene Noten über einem gemeinsamen Herzschlag
  gleichtakt:V(`<ellipse cx="45.4" cy="44" rx="4.6" ry="3.3" transform="rotate(-20 45.4 44)" fill="currentColor"/><ellipse cx="73.4" cy="40" rx="4.6" ry="3.3" transform="rotate(-20 73.4 40)" fill="currentColor"/>
    <path d="M49.4 42.6V16M77.4 38.6V12" stroke-width="1.8"/><path d="M49.4 17L77.4 13" stroke-width="4.6" stroke-linecap="butt"/><path d="M49.4 23.6L77.4 19.6" stroke-width="3" stroke-linecap="butt"/>
    <path d="M6 72h30l3-7 4 18 5-28 4 17h16l3-7 4 18 5-28 4 17h30" stroke="${W}" stroke-width="1.8"/>
    ${star(24,30,3,`fill="${G}" stroke="none"`)}${star(98,26,2.4,`fill="${G}" stroke="none"`)}`),
  // Iris: Irisblüte mit Schwertblättern
  iris:V(`<path d="M60 52v38"/><path d="M60 90C54 78 46 66 38 58c6 2 14 10 20 22M60 90c4-12 12-24 22-30-4 6-12 16-18 26" fill="#efe1c1"/>
    <path d="M60 46c-8-8-7-22 0-32 7 10 8 24 0 32z" fill="${P}" fill-opacity=".22"/><path d="M60 44V20" ${thin}/>
    <path d="M58 45c-7-3-12-10-12-20 5 2 10 8 12 16M62 45c7-3 12-10 12-20-5 2-10 8-12 16" fill="${P}" fill-opacity=".14"/>
    <path d="M57 48c-8-3-18-1-23 6 2 6 6 8 10 7 5-1 10-6 13-11z" fill="${P}" fill-opacity=".3"/><path d="M63 48c8-3 18-1 23 6-2 6-6 8-10 7-5-1-10-6-13-11z" fill="${P}" fill-opacity=".3"/>
    <path d="M60 50c-3 6-4 12-1 17 3-1 4-5 4-9 0-3-1-6-3-8z" fill="${P}" fill-opacity=".3"/>
    <path d="M50 53l-6 3M70 53l6 3" stroke="${G}" stroke-width="2"/>`),
  // Kapitulation: weiße Fahne mit kleinem Stern
  fahne:V(`<path d="M36 90L54 10"/><circle cx="54.6" cy="7.6" r="2.6" fill="${G}"/>
    <path d="M53 16c10-6 18 2 28-2s12-6 16-4c-2 7-1 16 2 24-6-3-10 0-16 3-9 5-17-3-26 1z" fill="#fbf6ea"/>
    <path d="M60 22c6-2 10 2 16 0M58 30c6-2 11 2 17 0" ${thin}/>
    ${pstar(80,23.6,5,`fill="${G}" stroke="none"`)}
    <path d="M24 90h28" ${thin}/>`),
  // Gold und dunkles Leder: Päckchen mit Schnur und Anhänger
  paeckchen:V(`<path d="M28 42l32-10 32 10-32 10z" fill="#efe1c1"/><path d="M28 42v30l32 12V52M60 84l32-12V42"/>
    <path d="M44 37l32 10M76 37l-32 10" stroke="${W}" stroke-width="1.4"/><path d="M44 47v30M76 47v30" stroke="${W}" stroke-width="1.4"/>
    <path d="M60 42c-6-9-15-8-14-2 1 4 8 4 14 2zm0 0c6-9 15-8 14-2-1 4-8 4-14 2zm0 0c-3 4-7 8-11 9m11-9c3 4 7 8 11 9" stroke="${W}" stroke-width="1.4" fill="${W}" fill-opacity=".15"/>
    <path d="M71 51c4 2 9 6 10 12"/><path d="M78 62l9-3 4 10-9 3z" fill="#f7eed8"/>${pstar(84.6,65.6,3,`fill="${G}" stroke="none"`)}${holly(52,36,.9)}`),
  // Ein Narr, der verliebt ist: Narrenkappe mit Schellen
  narr:V(`<path d="M34 66c14 5 38 5 52 0v7c-14 5-38 5-52 0z" fill="#efe1c1"/><path d="M40 68.6l4 3.4 4-3.4 4 3.4 4-3.4 4 3.4 4-3.4 4 3.4 4-3.4 4 3.4 4-3.4" ${thin}/>
    <path d="M37 66c-4-12-10-20-18-26 12 1 22 8 29 22" fill="${W}" fill-opacity=".14"/>
    <path d="M48 63c1-18 5-33 12-46 7 13 11 28 12 46" fill="${G}" fill-opacity=".18"/>
    <path d="M72 62c7-14 17-21 29-22-8 6-14 14-18 26" fill="${W}" fill-opacity=".14"/>
    <circle cx="17" cy="39" r="3.4"/><circle cx="60" cy="13.6" r="3.4"/><circle cx="103" cy="39" r="3.4"/>
    <path d="M15.6 40.4h2.8M58.6 15h2.8M101.6 40.4h2.8" ${thin}/>
    ${pstar(60,44,6,`fill="${G}" stroke="currentColor" stroke-width=".5"`)}`),
  // Zwei Stunden zwanzig: Taschenuhr auf 2:20
  uhr:V(`<circle cx="60" cy="54" r="27" fill="#f7eed8"/><circle cx="60" cy="54" r="23" ${thin}/>
    <path d="M56 27v-4h8v4"/><circle cx="60" cy="16" r="5.6"/>
    <path d="M60 33v4M60 71v4M81 54h-4M39 54h4M70.5 35.8l-1.6 2.8M78.2 43.5l-2.8 1.6M78.2 64.5l-2.8-1.6M70.5 72.2l-1.6-2.8M49.5 72.2l1.6-2.8M41.8 64.5l2.8-1.6M41.8 43.5l2.8 1.6M49.5 35.8l1.6 2.8" stroke-width="1.2"/>
    <path d="M60 54l9.6-5" stroke-width="2.4"/><path d="M60 54l15 8.6" stroke-width="1.4"/><circle cx="60" cy="54" r="1.8" fill="${W}" stroke="none"/>`),
  // Nebel und Sonne: Sonne über Nebelbändern und kurviger Landstraße
  nebel:V(`<path d="M42 50a18 18 0 0 1 36 0" fill="${G}" fill-opacity=".3"/>
    <path d="M60 22v-8M74 27l5-6M46 27l-5-6M83 39l7-3M37 39l-7-3M88 50h7M32 50h-7" stroke="${G}" stroke-width="1.8"/>
    <path d="M14 52c8-3 14 2 22 0s14-3 22 0 14 2 22 0 14-3 26 0"/><path d="M22 60c8-2 14 2 22 0s12-3 20 0 12 2 20 0 10-2 16 0" ${thin}/>
    <path d="M30 67c6-2 12 2 18 0s10-2 16 0 10 2 18 0" ${thin}/>
    <path d="M52 90c2-8 10-10 12-15s-4-6-2-9M68 90c0-7 6-10 6-15s-6-6-5-9" />`),
  // Die Thermoskanne: Thermoskanne mit dampfendem Becher
  thermos:V(`<path d="M42 30h22v4H42z" fill="#efe1c1"/><path d="M40 26c0-2 2-4 4-4h18c2 0 4 2 4 4v4H40z"/>
    <path d="M43 34h20c2 4 3 8 3 12v36c0 2-2 4-4 4H44c-2 0-4-2-4-4V46c0-4 1-8 3-12z" fill="${P}" fill-opacity=".2"/>
    <path d="M40 50h26M40 74h26" ${thin}/>${snow(53,62,6.5,`stroke="#f7eed8" stroke-width="1.3"`)}
    <path d="M74 66h16l-2 18c0 1-1 2-2 2h-8c-1 0-2-1-2-2z" fill="#efe1c1"/><path d="M89 70c5 0 6 8 0 9"/>
    <path d="M78 60c-3-4 3-6 0-10s3-6 1-9M84 60c-3-4 3-6 0-10s3-6 1-9" stroke-width="1.2"/>`),
  // Lieber einen Moment mit dir: zusammengerollte, schnurrende Katze
  pinguin:V(`<path d="M60 16c-11 0-18 9-18 22v18c-4 8-6 16-5 22 1 7 9 11 23 11s22-4 23-11c1-6-1-14-5-22V38c0-13-7-22-18-22z" fill="#3b2a1c" fill-opacity=".16"/>
    <path d="M60 34c-7 0-11 6-11 14v10c-3 6-4 12-3 17 1 5 6 8 14 8s13-3 14-8c1-5 0-11-3-17V48c0-8-4-14-11-14z" fill="#f7eed8"/>
    <circle cx="54" cy="27" r="1.6" fill="currentColor" stroke="none"/><circle cx="66" cy="27" r="1.6" fill="currentColor" stroke="none"/>
    <path d="M56 32l4 4 4-4z" fill="${G}" fill-opacity=".7"/>
    <path d="M42 50c-8 4-13 10-15 18 6-2 11-7 15-12"/><path d="M78 50c8-4 15-8 22-8-3 6-11 12-21 15"/>
    <path d="M50 89l-6 3h10M70 89l6 3H66" fill="${G}" fill-opacity=".5"/>
    <path d="M104 34l6-4M106 42l8 0M104 50l6 4" stroke-width="1.3"/>`),
  katze:V(`<path d="M44 52c4-6 10-10 18-10 16 0 28 10 28 22 0 8-5 14-14 14H40" fill="#efe1c1" fill-opacity=".6"/>
    <path d="M30 56l2-12 8 7M46 51l4-10 3 11"/><path d="M28 64c0-7 6-13 13-13s12 5 12 12c0 6-5 10-12 10s-13-3-13-9z" fill="#f7eed8"/>
    <path d="M33.4 61.6c1.2 1.2 3 1.2 4.2 0M44.4 61.6c1.2 1.2 3 1.2 4.2 0"/><path d="M40 66.2l1-1 1 1" />
    <path d="M30 66h-9M30 68l-8 2M52 66h7M52 68l7 2" ${thin}/>
    <path d="M90 66c6 8 0 16-10 16H38c-6 0-10-2-10-5" />
    <path d="M70 52c4 2 6 6 6 10" ${thin}/>
    <path d="M92 30l6-.4-6 7 6-.4M100 18l4-.2-4 4.6 4-.2" stroke-width="1.2"/>`),
  // Ein toller neuer Mensch: Kürbis mit geschnitztem Stern
  kuerbis:V(`<path d="M60 34c-12-3-30 2-32 20-2 16 12 28 32 28s34-12 32-28c-2-18-20-23-32-20z" fill="${G}" fill-opacity=".25"/>
    <path d="M60 34c-10 4-14 30 0 48M60 34c10 4 14 30 0 48M46 37c-8 8-9 34 4 44M74 37c8 8 9 34-4 44" ${thin}/>
    <path d="M58 34c0-6-2-10-5-12l4-2c3 3 5 8 5 14"/><path d="M62 27c6-6 14-4 16 1-6 2-12 1-16-1z" fill="#efe1c1"/>
    ${pstar(60,58,10,`fill="#e8c873" stroke="currentColor" stroke-width=".7"`)}
    ${star(20,30,2.6,`fill="${G}" stroke="none"`)}${star(100,26,2,`fill="${G}" stroke="none"`)}`),
  // Das Buch, das sie schreiben wollte: aufgeschlagenes Buch mit Feder
  buch:V(`<path d="M60 42c-10-6-26-7-38-3v38c12-4 28-3 38 3 10-6 26-7 38-3V39c-12-4-28-3-38 3z" fill="#f7eed8"/><path d="M60 42v38"/>
    <path d="M22 77c12-3 26-2 38 3 12-5 26-6 38-3v4c-12-3-26-2-38 3-12-5-26-6-38-3z" ${thin}/>
    <path d="M28 47c9-2 17-1 25 2M28 53c9-2 17-1 25 2M28 59c9-2 17-1 25 2M28 65c9-2 15-1 21 1" ${thin}/>
    <path d="M70 66C80 50 92 30 108 14" stroke-width="1.2"/><path d="M108 14c-2 6-6 12-12 17 1-4 2-7 4-9-4 3-7 7-9 12 0-6 3-12 7-16 3-2 6-3 10-4z" fill="#efe1c1"/>
    ${holly(80,57,.85)}`),
  // Ein Herzschlag: zwei Herzen ineinander
  herzschlag:V(`${heart(60,46,4.2,`fill="#efe1c1" fill-opacity=".5" stroke-width="1.8"`)}${heart(60,45.6,3.5,`stroke-width=".7"`)}${heart(60,48,1.5,`fill="${W}" stroke="none"`)}
    <path d="M22 30l-5-3M20 40h-6M98 30l5-3M100 40h6" stroke="${G}"/>`),
  // Die stillen Wochen: Mondsichel und Sterne
  mond:V(`<path d="M66 16c-14 2-24 14-24 28s10 26 24 28c-8 4-20 4-28-2-12-8-16-24-10-38 6-12 22-20 38-16z" fill="${G}" fill-opacity=".28"/>
    ${star(82,26,4.4,`fill="${G}" stroke="none"`)}${star(94,48,2.6,`fill="${G}" stroke="none"`)}${star(76,60,1.8,`fill="${G}" stroke="none"`)}
    <path d="M60 80c4-4 10-4 14 0 4-4 12-4 14 2 4 0 6 2 6 4H56c0-4 2-6 4-6z" fill="#efe1c1" stroke-width="1.2"/>`),
  // Die nächsten Tage: Tannenzweig mit Stern
  tanne:V(`<path d="M24 80C46 62 70 42 96 20"/>
    <path d="M34 72l-6-10M34 72l10-2M44 64l-6-11M44 64l11-2M54 56l-5-12M54 56l12-3M64 48l-4-12M64 48l12-4M74 39l-3-11M74 39l11-5M84 31l-2-9M84 31l9-5" />
    <path d="M30 70l-2-4M39 66l-2-5M49 58l-2-5M59 50l-2-5M69 42l-1-5M79 34l-1-4" ${thin}/>
    ${star(96,20,6,`fill="${G}" stroke="currentColor" stroke-width=".25"`)}<circle cx="40" cy="80" r="3.4" fill="${W}" stroke="none"/><circle cx="50" cy="74" r="2.6" fill="${W}" stroke="none"/>`),
  // Das Zentralregister: Stempel mit Paragrafen-Abdruck
  stempel:V(`<path d="M30 30c0-5 4-8 8-8s8 3 8 8c0 3-2 5-4 6v6h-8v-6c-2-1-4-3-4-6z" fill="#efe1c1"/><path d="M30 42h16l3 8H27z"/><path d="M26 50h24v4H26z" fill="${W}" fill-opacity=".7"/>
    <ellipse cx="80" cy="66" rx="18" ry="13" stroke="${W}" stroke-width="1.4" transform="rotate(-8 80 66)"/><ellipse cx="80" cy="66" rx="14" ry="9.6" stroke="${W}" stroke-width=".6" transform="rotate(-8 80 66)"/>
    <text x="80" y="72" text-anchor="middle" font-family="IM Fell English SC,Georgia,serif" font-size="17" fill="${W}" fill-opacity=".85" stroke="none" transform="rotate(-8 80 66)">§</text>
    <path d="M58 66c-6 1-10 4-12 8M14 82h92" ${thin}/>`),
  // Das Liederbuch: Leier mit Noten
  leier:V(`<path d="M46 82c-12-8-16-24-12-40 2-8 0-14-6-18M74 82c12-8 16-24 12-40-2-8 0-14 6-18" stroke-width="2"/>
    <path d="M36 36c14-4 34-4 48 0" stroke-width="2"/><path d="M44 82h32c0 4-6 7-16 7s-16-3-16-7z" fill="#efe1c1"/>
    <path d="M48 36v46M54 35v47M60 35v47M66 35v47M72 36v46" stroke-width=".7"/><circle cx="28" cy="24" r="2.2" fill="${G}" stroke="none"/><circle cx="92" cy="24" r="2.2" fill="${G}" stroke="none"/>
    <path d="M100 58V46l6 3"/><ellipse cx="98" cy="58.4" rx="2.6" ry="1.9" transform="rotate(-20 98 58.4)" fill="currentColor"/>
    <path d="M18 64V52l6 3"/><ellipse cx="16" cy="64.4" rx="2.6" ry="1.9" transform="rotate(-20 16 64.4)" fill="currentColor"/>`),
  // Das Liederbuch, zweiter Teil: Notenblatt mit Stechpalme
  noten:V(`<g transform="rotate(-6 60 50)"><path d="M30 16h56v62c-6-3-12-3-18 0H30z" fill="#f7eed8"/><path d="M68 78c2-3 2-6 0-9 6 2 12 2 18-1" ${thin}/>
    <path d="M36 26h44M36 30h44M36 34h44M36 38h44M36 42h44M36 54h44M36 58h44M36 62h44M36 66h44M36 70h44" stroke-width=".5"/>
    <ellipse cx="44" cy="38" rx="2.6" ry="1.9" transform="rotate(-20 44 38)" fill="currentColor"/><path d="M46.4 37.4V27" stroke-width="1"/>
    <ellipse cx="54" cy="34" rx="2.6" ry="1.9" transform="rotate(-20 54 34)" fill="currentColor"/><ellipse cx="64" cy="30" rx="2.6" ry="1.9" transform="rotate(-20 64 30)" fill="currentColor"/><path d="M56.4 33.4V22.6M66.4 29.4V20.6M56.4 22.6L66.4 20.6" stroke-width="1"/>
    <ellipse cx="48" cy="64" rx="2.6" ry="1.9" transform="rotate(-20 48 64)" fill="currentColor"/><path d="M50.4 63.4V53" stroke-width="1"/><ellipse cx="62" cy="60" rx="2.6" ry="1.9" transform="rotate(-20 62 60)" fill="currentColor"/><path d="M64.4 59.4V49c2 1.6 3.6 3 3 5.6" stroke-width="1"/></g>
    ${holly(90,74,1.15)}`),
  // Weihnachtsstern (versiegelte Kapitel, Ersatzmotiv)
  stern:V(`${pstar(60,48,24,`fill="#e8c873" fill-opacity=".55" stroke="currentColor" stroke-width="1.4"`)}${pstar(60,48,9,`fill="${G}" stroke="none"`)}
    <path d="M60 10v-6M60 86v6M22 48h-6M98 48h6" stroke="${G}" stroke-width="1.2"/>${star(28,22,3,`fill="${G}" stroke="none"`)}${star(94,74,2.4,`fill="${G}" stroke="none"`)}${star(92,18,2,`fill="${G}" stroke="none"`)}`),
  // Was der Erzähler noch sagen wollte: Laterne
  laterne:V(`<path d="M54 14a6 6 0 0 1 12 0"/><path d="M50 22h20l-4-6H54z"/><path d="M46 28l4-6h20l4 6z" fill="#efe1c1"/>
    <path d="M48 28h24v42H48z" fill="${G}" fill-opacity=".16"/><path d="M56 28v42M64 28v42" stroke-width=".9"/>
    <path d="M44 70h32l-3 6H47z" fill="#efe1c1"/>
    <path d="M57 62h6v8h-6z" fill="#f7eed8" stroke-width="1"/><path d="M60 61c-4-3-3-8 0-12 3 4 4 9 0 12z" fill="${W}" stroke="none"/>
    <path d="M38 48h-6M82 48h6M40 36l-5-3M80 36l5-3M40 60l-5 3M80 60l5 3" stroke="${G}"/>`),
  };
})();

/* ======================= Zeit ======================= */
// Uhrzeit vom Server statt vom Handy: wer die Uhr am Gerät vorstellt, öffnet damit kein Kapitel früher
let clockOff=0,clockReady=false;
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(Date.now()+clockOff));
const dDate=n=>`${YEAR}-12-${String(n).padStart(2,"0")}`;
let preview=false;
// Freigabe: ein Kapitel öffnet sich nur, wenn sein Tag erreicht ist UND seine Nummer hier steht.
// Was noch nicht fertig ist, bleibt versiegelt (auch wenn der Tag schon da ist), bis es hier eingetragen wird.
// Eingetragen wird ein Kapitel erst, wenn alles erledigt ist:
//  - alle Lieder dahinter liegen in der neuen Aufnahme vor (Drive: Musik/AdvKalLB/Weltlich bzw. Fianna);
//    Lieder, die nicht von Simon gesungen sind, kommen nicht ins Buch
//  - das Bild ist da (Drive: Projekte/Adventskalender/Bilder/<n>.png -> img/bilder/<n>.webp)
//  - Simon hat den Text überarbeitet und bestätigt
const FERTIG=new Set([1,2,3,4,5,6,7]);
const isDue=n=>clockReady&&today()>=dDate(n);
const isOpen=n=>preview||(isDue(n)&&FERTIG.has(n));

/* ======================= Hilfen ======================= */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clamp=(a,v,b)=>Math.max(a,Math.min(b,v));
const reduce=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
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
/*@@HEART@@*/;
const heartSVG=(c="#7a2230")=>`<svg viewBox="0 0 200 204" aria-hidden="true">${HEART_SVG.replaceAll("{C}",c)}</svg>`;
// geschlossenes Auge (wie auf dem Einband zwischen Prinzessin und Narr)
const EYE_SVG="<g fill=\"none\" stroke=\"{C}\" stroke-linecap=\"round\"><path d=\"M-15 -2Q0 11 15 -2\" fill=\"none\" stroke-width=\"1.7\"/><path d=\"M-9.6 1.8L-12.1 6.4\" stroke-width=\"1\"/><path d=\"M-4.8 3.8L-6.2 8.8\" stroke-width=\"1\"/><path d=\"M-0 4.5L-0 9.7\" stroke-width=\"1\"/><path d=\"M4.8 3.8L6.2 8.8\" stroke-width=\"1\"/><path d=\"M9.6 1.8L12.1 6.4\" stroke-width=\"1\"/><path d=\"M0 -25.6Q0.7 -22.7 3.6 -22Q0.7 -21.3 0 -18.4Q-0.7 -21.3 -3.6 -22Q-0.7 -22.7 0 -25.6Z\" fill=\"{C}\" stroke=\"none\"/><path d=\"M0 19.4L1.8 22L0 24.6L-1.8 22Z\" fill=\"{C}\" stroke=\"none\"/></g>";
const eyeSVG=(c="#7a2230")=>`<svg viewBox="-19 -29 38 57" aria-hidden="true">${EYE_SVG.replaceAll("{C}",c)}</svg>`;
const RULE=`<svg class="rule" viewBox="0 0 150 12" aria-hidden="true"><path d="M3 6Q40 4.7 67 6Q40 7.3 3 6ZM147 6Q110 4.7 83 6Q110 7.3 147 6Z" fill="currentColor"/><path d="M75 2.2L78.8 6 75 9.8 71.2 6Z" fill="currentColor"/></svg>`;
const SPARK=`<svg class="spark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0Q9.3 6.7 16 8Q9.3 9.3 8 16Q6.7 9.3 0 8Q6.7 6.7 8 0Z" fill="currentColor"/></svg>`;
const artSVG=a=>(typeof ART!=="undefined"&&ART[a])?ART[a]:(typeof ART!=="undefined"?ART.stern:"");
const vigSVG=n=>artSVG(door(n).art);
const BOOK_TITLE="Die Prinzessin und der Narr";

/* ======================= Seitenmaße ======================= */
// Hochformat: eine Seite (Rücken links). Querformat: Doppelseite. Flaches Querformat (Handy quer): Knöpfe an die Seiten.
let L=null;
// Einband in mehreren Formaten (gen/cover_variant.sh); Seitenverhältnis Breite/Höhe = 300/hu
const COVERS=[[536,"img/cover-536.webp?v=3"],[484,"img/cover-484.webp?v=3"],[441,"img/cover-441.webp?v=3"],[410,"img/cover.webp?v=3"],[366,"img/cover-366.webp?v=3"],[300,"img/cover-300.webp?v=3"]].map(([hu,src])=>({r:300/hu,src,h:Math.round(1200*hu/300)}));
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
  document.body.classList.toggle("m-short",th<340);       // flache Seiten: Nikolaus-Formular kompakt, damit es auf eine Seite passt
  L={spread,side,pw,ph,cp,mt,mb,mi,mo,tw,th,cg:2*mi,fs,hs:+clamp(.62,th/520,1).toFixed(3),cw:Math.round(cw),ch:Math.round(ch),cover:cov};
  L.key=[spread,pw,ph].join("|");
  const R=document.documentElement.style;
  for(const k of ["pw","ph","cp","mt","mb","mi","mo","tw","th","cg","fs","cw","ch"])R.setProperty("--"+k,L[k]+"px");
  R.setProperty("--np",spread?2:1);R.setProperty("--hs",L.hs);
}

/* ======================= Inhalte der Abschnitte ======================= */
// Jeder Kapiteltext (und der Brief) ist ein einziger Textfluss in Spalten von Seitengröße; Seite c zeigt Spalte c.
// Nummer, Bild, Titel und Lied stehen auf einem eigenen Deckblatt davor, das bis zum Datum versiegelt ist.
const FLOW=new Map();
let letterOpen=store.get("brief")==="1";
const door=n=>DOORS[n]||{title:"…"};
const secN=sec=>parseInt(sec.slice(2));
const roman=n=>{let r="";for(const [v,c] of [[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])while(n>=v){r+=c;n-=v}return r};
// Siegel: ab dem Datum zu brechen; einmal gebrochen bleibt es offen (auf diesem Gerät). Das Buch endet am ersten ganzen Siegel.
const isBroken=n=>store.get("siegel"+n)==="1";
const readable=n=>isOpen(n)&&isBroken(n);
function sections(){const s=[];for(let n=1;n<=24;n++){if(!readable(n))break;s.push("ch"+n)}return s}
function secTitle(sec){return sec==="letter"?"":door(secN(sec)).title}
// selbst gemalte Bilder: im Kapitel bild:"img/bilder/…" angeben, sonst die Tuschezeichnung art:"…"
const vigHTML=n=>{const d=door(n);return d.bild?`<img class="handbild" src="${esc(d.bild)}" alt="" decoding="async">`:vigSVG(n)};
function makeFlow(sec){
  const el=document.createElement("div");el.className="flowbox";el.dataset.sec=sec;
  if(sec==="letter"){el.classList.add("letterbox");
    el.innerHTML=`<div class="letter" id="ltr" tabindex="-1" aria-label="Brief">${LETTER.split(/\n\s*\n/).map(p=>p.startsWith("~ ")?`<p class="sig">${esc(p.slice(2))}</p>`:`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div><i class="endmark"></i>`;return el}
  const n=secN(sec),d=door(n);
  el.innerHTML=`<div class="flow${d.brief?" brief":""}">${d.text?txt(d.text):`<p class="soon">Dieses Kapitel wird gerade noch geschrieben.</p>`}${d.nikolaus?nikoHTML():""}${d.playlist?playlistHTML(d.playlist):""}${d.finale?finaleHTML():`<div class="fin-orn" aria-hidden="true">${SPARK}</div>`}</div><i class="endmark"></i>`;
  return el;
}
// Text eines Kapitels ändern (z. B. nach dem Absenden eines Formulars); danach neu vermessen
const eachVariant=(n,fn)=>{const f=FLOW.get("ch"+n);if(f){fn(f.el);f.meas=null}};
// Satz-Stufen: t1–t4 enger, l0–l3 lockerer, noorn ohne Schluss-Sternchen. Gewählt wird die erste Stufe (in dieser Reihenfolge),
// bei der die letzte Seite mindestens zu 40 % voll ist; bei Doppelseiten soll ein Kapitel außerdem ungerade viele Seiten haben,
// damit das nächste Deckblatt wieder rechts liegt.
const LEVELS=["","t1","l0","t2","l1","t3","l2","t4","l3","noorn"],DENSITY=LEVELS.slice(1);
function paginate(){
  const secs=sections(),step=L.tw+L.cg;
  for(const s of secs)if(!FLOW.has(s))FLOW.set(s,{el:makeFlow(s),cols:1});
  const todo=secs.filter(s=>{const m=FLOW.get(s).meas;return!m||m.key!==L.key});
  if(todo.length){
    const host=div("measure");host.setAttribute("aria-hidden","true");host.lang="de";document.body.append(host);
    const setLv=(s,lv)=>{const c=FLOW.get(s).el.classList;c.remove(...DENSITY);if(lv)c.add(lv)};
    const measure=s=>{const el=FLOW.get(s).el,r=el.getBoundingClientRect(),m=el.querySelector(".endmark").getBoundingClientRect();
      return{cols:Math.max(1,Math.floor((m.left-r.left+2)/step)+1),last:(m.top-r.top)/L.th}};
    const opts={};
    for(const s of todo){const f=FLOW.get(s);f.el.style.transform="";setLv(s,"");host.append(f.el);opts[s]={}}
    for(const lv of LEVELS){todo.forEach(s=>setLv(s,lv));todo.forEach(s=>{opts[s][lv]=measure(s)})}
    for(const s of todo){const o=opts[s],ok=lv=>o[lv].cols===1||o[lv].last>=.4,odd=lv=>o[lv].cols%2===1;
      const score=lv=>-o[lv].cols+o[lv].last;
      const bestBy=list=>list.reduce((a,b)=>score(b)>score(a)?b:a);
      let lv;
      if(L.spread&&s!=="letter")lv=LEVELS.find(x=>odd(x)&&ok(x))??(LEVELS.some(odd)?bestBy(LEVELS.filter(odd)):(LEVELS.find(ok)??bestBy(LEVELS)));
      else lv=LEVELS.find(ok)??bestBy(LEVELS);
      setLv(s,lv);const f=FLOW.get(s),r=f.el.getBoundingClientRect(),marks={};
      f.el.querySelectorAll("[data-mark]").forEach(m=>marks[m.dataset.mark]=Math.floor((m.getBoundingClientRect().left-r.left+2)/step));
      f.meas={key:L.key,lv,cols:o[lv].cols,marks}}
    for(const s of todo)FLOW.get(s).el.remove();
    host.remove();
  }
  for(const s of secs){const f=FLOW.get(s);const c=f.el.classList;c.remove(...DENSITY);if(f.meas.lv)c.add(f.meas.lv);f.cols=f.meas.cols;f.marks=f.meas.marks}
}

/* ======================= Das Buch als Seitenfolge ======================= */
// Index 0 ist die erste rechte Seite, gerade Indizes sind rechte Seiten. Jedes Kapitel beginnt mit seinem Deckblatt,
// bei Doppelseiten immer rechts (nur wenn es nicht anders geht, steht davor eine Seite mit einem Sternchen).
//   Doppelseiten: 0 Titel · 1 Impressum · 2 Widmung · 3/4 Inhalt · 5 Motto · ab 6 die Kapitel
//   Einzelseiten: 0 Titel · 1 Widmung und Motto · 2/3 Inhalt · ab 4 die Kapitel
let pages=[],chStart={},letterStart=-1,complete=false,front=4;
function buildBook(){
  pages=[];chStart={};letterStart=-1;
  const push=d=>pages.push(d);
  push({k:"title"});push({k:"colophon"});push({k:"ded",epi:!L.spread});push({k:"toc",part:1});push({k:"toc",part:2});if(L.spread)push({k:"epi"});
  front=pages.length;
  for(let n=1;n<=24;n++){
    if(L.spread&&pages.length%2)push({k:"blank"});
    chStart[n]=pages.length;push({k:"cover",n});
    if(!readable(n))break;
    const f=FLOW.get("ch"+n);for(let c=0;c<f.cols;c++)push({k:"flow",sec:"ch"+n,col:c,n})}
  complete=readable(24);
  if(complete&&letterOpen&&FLOW.has("letter")){letterStart=pages.length;const f=FLOW.get("letter");for(let c=0;c<f.cols;c++)push({k:"flow",sec:"letter",col:c})}
}
const pageAt=i=>i<0?{k:"endpaper"}:i<pages.length?pages[i]:{k:"void"};
const norm=i=>L.spread?2*Math.floor((i+1)/2):i;
// erste Seite: im Hochformat das Vorsatzpapier (-1) als eigene Seite, in der Doppelseite liegt es links neben dem Titel
const firstPos=()=>L.spread?0:-1;
const maxPos=()=>norm(pages.length-1);
const step=()=>L.spread?2:1;
const tocAt=()=>pages.findIndex(d=>d.k==="toc");
function folio(i){const d=pageAt(i);return(i<front||d.k==="void"||d.k==="endpaper"||d.k==="blank")?"":String(i-front+1)}

/* ======================= Seiten zeichnen ======================= */
const EPI=`<blockquote class="epi"><span>„Esmundix, warum singen wir eigentlich?“</span><span>„Weil es unseren Herzschlag gleichsetzt.“</span></blockquote>`;
function staticHTML(d){
  switch(d.k){
    case"title":return titleHTML();
    case"colophon":return `<div class="pc colophon"><p class="ct">${BOOK_TITLE}</p><p>Erste und einzige Auflage<br>Advent MMXXVI</p></div>`;
    case"ded":return `<div class="pc dedpage"><p class="ded">Weil du es dir gewünscht hast.<br>Weil es die perfekte Gelegenheit dafür war und ich die Idee gut fand, als ich sie endlich begriffen hatte.<br>Weil mir klar war: Wenn, dann muss ich es jetzt machen.<br>Weil du mich nicht aufgehalten hast.<br>Und weil ich hoffe, dir damit eine Freude zu bereiten.</p>${SPARK}${d.epi?EPI:""}</div>`;
    case"epi":return `<div class="pc epipage">${SPARK}${EPI}</div>`;
    case"toc":return tocHTML(d.part);
    case"cover":return coverHTML(d.n);
    case"blank":return `<div class="pc blankpage">${SPARK}</div>`;
  }
  return "";
}
let freshCover=0;
function coverHTML(n){
  const d=door(n),top=`<div class="eyebrow">${ORD[n].toUpperCase()} KAPITEL</div><div class="chap-no" aria-hidden="true">${roman(n)}</div>`;
  if(readable(n))return `<div class="pc cover${freshCover===n?" fresh":""}" data-fk="c${n}">${top}<div class="vig">${vigHTML(n)}</div><h2>${esc(d.title)}</h2>${d.date?`<div class="date">${esc(d.date)}</div>`:""}${d.song?songHTML(d.song,n):""}${preview&&!FERTIG.has(n)?`<div class="ownertools">Nur für dich: noch nicht freigegeben</div>`:""}</div>`;
  const o=isOpen(n),late=!o&&isDue(n),when=late?(today()===dDate(n)?"öffnet heute im Laufe des Tages":"öffnet ganz bald"):`öffnet am ${n}. Dezember`;
  return `<div class="pc cover sealed${o?" ready":""}" data-fk="s">${top}<div class="sealwrap">`
    +`<button type="button" class="seal" data-seal="${n}" aria-label="${o?"Siegel brechen und das Kapitel öffnen":late?"Noch versiegelt, "+when:`Versiegelt bis zum ${n}. Dezember`}"><span class="half l"></span><span class="half r"></span></button></div>`
    +`<div class="opens">${o?"Siegel antippen, um es zu brechen":when}</div></div>`;
}
function titleHTML(){return `<div class="pc titlepage"><div class="tp-main"><h1 class="tt">Die Prinzessin<br>und der Narr</h1>${RULE}<div class="sub">Ein Adventskalender</div></div><div class="imprint">Advent · MMXXVI</div></div>`}
function tocHTML(part){const a=part===1?1:13;
  return `<div class="pc tocpage" data-fk="${part}${preview?"o":""}"><div class="tochead"${part===1?"":` aria-hidden="true" style="visibility:hidden"`}>INHALT</div><div class="toc-part">${part===1?"Erster Teil":"Zweiter Teil"}</div><ul class="toc">${tocItems(a,a+11)}</ul><div class="orn">${RULE}</div>${part===2&&preview?`<div class="ownertools">Nur für dich: <button type="button" data-seals="1">alle Siegel brechen</button> · <button type="button" data-seals="0">alle verschließen</button></div>`:""}</div>`}
function tocItems(a,b){let h="";for(let n=a;n<=b;n++){const r=readable(n),reach=chStart[n]!=null,t=r?door(n).title:isOpen(n)?"bereit zum Öffnen":"Versiegelt",p=(r?folio(chStart[n]):"")+(preview?(FERTIG.has(n)?" ✓":" ○"):"");
  h+=`<li class="${r?"":reach&&isOpen(n)?"ready":"locked"} ${(!preview&&today()===dDate(n))?"today":""}"><button type="button" data-go="${n}" ${reach?"":`aria-disabled="true"`} aria-label="${ORD[n]} Kapitel: ${esc(t)}${p?", Seite "+p:""}"><span class="no">${n}</span><span class="ti">${esc(t)}</span><span class="pgno">${p}</span></button></li>`}
  return h}
// ein Seitenblatt (ohne Text des Abschnitts; der kommt als Fenster dazu)
function frame(i,side){
  const d=pageAt(i);if(d.k==="void")return null;
  const f=div("pg "+side);
  if(d.k==="endpaper"){f.classList.add("inside");f.innerHTML=`<img src="img/endpaper-page.webp" alt="Marmoriertes Vorsatzpapier mit Exlibris: Lea." width="832" height="1136" decoding="async">`;return f}
  let h="";
  if(d.k==="flow"&&d.col>0&&d.sec!=="letter")h+=`<div class="rh" aria-hidden="true">${esc(L.spread&&side==="l"?BOOK_TITLE:secTitle(d.sec))}</div>`;
  const fo=folio(i);if(fo)h+=`<span class="folio${(d.k==="flow"&&d.col===0)||d.k==="cover"?" c":""}" aria-hidden="true">${fo}</span>`;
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
  if(bk){bk.style.setProperty("--el",(L.spread&&pos>0?1+Math.round(prog*5):0)+"px")   /* am Anfang liegt links nur der Deckel, kein Seitenschnitt */;bk.style.setProperty("--er",(1+Math.round((1-prog)*(L.spread?5:4)))+"px")}
}

/* ======================= Blättern ======================= */
// Ein Blatt dreht sich um den Buchrücken. Darunter liegt schon die Zielseite; Vorder- und Rückseite des Blatts sind Abbilder.
let T=null;
const easeIO=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,easeOut=k=>1-Math.pow(1-k,3);
function tween(a,b,dur,ease,stepF,done){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur);stepF(a+(b-a)*ease(k));k<1?requestAnimationFrame(f):done()};requestAnimationFrame(f)}
function beginTurn(to){
  if(T||to===pos||to<firstPos()||to>maxPos())return null;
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
      if(ok&&focusAfter){focusAfter=false;const h=document.querySelector("#pages .cover h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}}};
  T.set(0);
  return T;
}
let focusAfter=false;
function flipTo(to){
  if(isClosed)return;
  to=norm(clamp(firstPos(),to,maxPos()));
  if(T){if(to!==T.to)T.queued=to;return}
  if(to===pos)return;
  if(reduce()){render(to);return}
  const t=beginTurn(to);if(t)t.run(1,Math.abs(to-pos)>step()?700:620,easeIO);
}
const target=()=>T?(T.queued??T.to):pos;
function next(){if(isClosed){if(velvetPull&&document.getElementById("velvet")){velvetPull(-1);return}openBook();return}const b=target();if(b+step()<=maxPos())flipTo(b+step());else if(!T)nudgeSeal()}
// am Ende des Buchs liegt ein Siegel: es wackelt, statt dass umgeblättert wird
function nudgeSeal(){const b=document.querySelector("#pages .seal");if(!b)return;b.classList.remove("nope");void b.offsetWidth;b.classList.add("nope")}
function breakSeal(n,btn){
  if(!isOpen(n)){nudgeSeal();return}
  if(T||isBroken(n))return;
  store.set("siegel"+n,"1");
  const pc=btn.closest(".pc");pc.classList.add("breaking");
  setTimeout(()=>{freshCover=n;paginate();buildBook();render(norm(chStart[n]));setTimeout(()=>{freshCover=0},1500)},reduce()?0:820);
}
function setAllSeals(open){for(let n=1;n<=24;n++)open?store.set("siegel"+n,"1"):store.del("siegel"+n);if(!isClosed){paginate();buildBook();render(norm(clamp(0,tocAt(),maxPos())))}}
function prev(fromTap){if(isClosed)return;const b=target();if(b-step()>=firstPos())flipTo(b-step());else if(!T&&!fromTap)renderClosed()}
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
    if(to<firstPos()){drag=null;if(dir<0)renderClosed();return}
    if(to>maxPos()){drag=null;nudgeSeal();return}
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
    <img class="ribbon" src="img/ribbon-gold.webp" alt="" width="360" height="236">
    <button type="button" class="cover3d" id="cover" aria-label="Das Buch öffnen: Die Prinzessin und der Narr, ein Herbst-Märchen"><span class="face front"><img src="${L.cover.src}" alt="" width="1200" height="${L.cover.h}" fetchpriority="high"></span><span class="face back"><img src="img/endpaper-star.webp" alt="" width="900" height="1230" decoding="async"></span></button>
    <div class="hint" id="hint">antippen zum Öffnen</div></div></div>`;
  document.getElementById("cover").onclick=openBook;
  if(!clothGone)velvet();
}
/* ---------- Samttuch über dem ganzen Tisch ----------
   Beim Laden liegt ein Samttuch über allem; darunter zeichnet sich das Buch ab. Man zieht es zur Seite (oder tippt),
   die Tuchkante wandert über den Bildschirm und gibt das Buch frei. Der Stoff (schlichter Bordeaux-Samt) bewegt sich mit,
   die Wölbung über dem Buch bleibt stehen – so rutscht der Stoff über das Buch hinweg. */
const VELVET="rot";                        // oder "gruen"
let clothGone=false,velvetPull=null;
const sm=t=>t*t*(3-2*t);
function drapeMaps(W,H,b){
  // Höhenfeld (in CSS-Pixeln, gerechnet in reduzierter Auflösung k): Das Tuch liegt flach auf dem Buch, knickt an der
  // Buchkante und fällt in einem Bogen zum Tisch ab (Steilheit entlang der Kante wechselnd). Von den Ecken laufen gebogene
  // Zugfalten mit rundem Querschnitt nach außen, an Seiten mit Platz hängt je eine Falte. Auf dem Tisch liegt der Stoff in
  // weichen Wellen (geglättetes Rauschen). Daraus zwei Ebenen: Schatten (multiply) und Samtschimmer an Flanken (screen).
  const k=Math.min(.6,Math.sqrt(300000/(W*H))),w=Math.ceil(W*k),h=Math.ceil(H*k),N=w*h;
  const bw=b.x1-b.x0,bh=b.y1-b.y0,mn=Math.min(bw,bh),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,far=Math.hypot(W,H);
  const Hb=Math.max(9,mn*.04);
  let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const wav=n=>{const p=[];for(let i=0;i<n;i++)p.push([rnd()*6.283,1+i*1.9+rnd()]);return t=>{let s=0;for(const [ph,f] of p)s+=Math.sin(t*f*6.283+ph)/f;return s}};
  const smax=(a,c,kk)=>{const q=Math.max(0,Math.min(1,.5+.5*(a-c)/kk));return c+(a-c)*q+kk*q*(1-q)};
  const sp=(x,r)=>x/r>30?x:r*Math.log(1+Math.exp(x/r));
  // Box-Blur (3 Durchgänge ≈ Gauß) auf dem Feld
  const blur=(a,r)=>{r=Math.max(1,Math.round(r));const t=new Float32Array(N);
    for(let it=0;it<3;it++){for(let j=0;j<h;j++){let s=0;const o=j*w;for(let i=-r;i<=r;i++)s+=a[o+Math.min(w-1,Math.max(0,i))];
        for(let i=0;i<w;i++){t[o+i]=s/(2*r+1);s+=a[o+Math.min(w-1,i+r+1)]-a[o+Math.max(0,i-r)]}}
      for(let i=0;i<w;i++){let s=0;for(let j=-r;j<=r;j++)s+=t[Math.min(h-1,Math.max(0,j))*w+i];
        for(let j=0;j<h;j++){a[j*w+i]=s/(2*r+1);s+=t[Math.min(h-1,j+r+1)*w+i]-t[Math.max(0,j-r)*w+i]}}}return a};
  // Tischwellen: weiches Rauschen in zwei Größen, die feinere als geschwungene Grate
  const nz=(r)=>{const a=new Float32Array(N);for(let i=0;i<N;i++)a[i]=rnd()-.5;blur(a,r);let m=0;for(let i=0;i<N;i++)m+=a[i]*a[i];m=Math.sqrt(m/N)||1;for(let i=0;i<N;i++)a[i]/=m;return a};
  const n1=nz(mn*.24*k),n2=nz(mn*.11*k);
  // Zugfalten an den Ecken (gebogen, runder Querschnitt), hängende Falten an langen Seiten mit Platz
  const folds=[];
  for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const ox=sx<0?b.x0:b.x1,oy=sy<0?b.y0:b.y1;
    const n=1+(rnd()<.5);for(let q=0;q<n;q++){const a=Math.atan2(sy,sx)+(n===1?(rnd()-.5)*.4:(q?.32:-.32)+(rnd()-.5)*.2);
      folds.push({ox,oy,dx:Math.cos(a),dy:Math.sin(a),h0:Hb*(q?.75:.95),L:far*(.22+.14*rnd()),s0:Hb*.55,sg:.075+.03*rnd(),cu:(rnd()-.5)*.5})}}
  for(const [side,room,len] of [["l",b.x0,bh],["r",W-b.x1,bh],["t",b.y0,bw],["b",H-b.y1,bw]]){if(room<Hb*5)continue;
    const n=1;for(let q=0;q<n;q++){const t=.3+.4*rnd();
      const ox=side==="l"?b.x0:side==="r"?b.x1:b.x0+t*bw,oy=side==="t"?b.y0:side==="b"?b.y1:b.y0+t*bh;
      const a=({l:Math.PI,r:0,t:-Math.PI/2,b:Math.PI/2})[side]+(rnd()-.5)*.5;
      folds.push({ox,oy,dx:Math.cos(a),dy:Math.sin(a),h0:Hb*(.5+.2*rnd()),L:Math.min(room*1.3,far*.3),s0:Hb*.4,sg:.09,cu:(rnd()-.5)*.6})}}
  const nE=wav(3);
  const hf=new Float32Array(N);
  for(let j=0;j<h;j++){const y=j/k;for(let i=0;i<w;i++){const x=i/k,o=j*w+i;
    const ox=Math.max(b.x0-x,x-b.x1),oy=Math.max(b.y0-y,y-b.y1);
    const sd=(ox>0||oy>0)?Math.hypot(Math.max(ox,0),Math.max(oy,0)):Math.max(ox,oy);
    const along=Math.abs(x-cx)/bw>Math.abs(y-cy)/bh?y/bh:x/bw;
    const m=.62+.2*nE(along*.8);                                   // Steilheit des Abfalls, entlang der Kante wechselnd
    let v=smax(Hb-m*sp(sd,3.4),0,Hb*.9);
    for(const f of folds){const px=x-f.ox,py=y-f.oy,u=px*f.dx+py*f.dy;if(u<-Hb*2||u>f.L)continue;
      const vv=-px*f.dy+py*f.dx-f.cu*u*u/f.L,uu=Math.max(u,0),sg=f.s0+uu*f.sg;
      const fv=f.h0*Math.pow(1-uu/f.L,1.6)*Math.exp(-vv*vv/(2*sg*sg));
      if(fv>.02)v=smax(fv,v,Hb*.25)}
    const out=Math.min(1,Math.max(0,sd/(Hb*2.5)));
    v+=Hb*(.6*n1[o]*out+.22*(1-n2[o]*n2[o])*out+.03*n1[o]);
    hf[o]=v}}
  blur(hf,1.2);
  const sh=document.createElement("canvas"),sn=document.createElement("canvas");sh.width=sn.width=w;sh.height=sn.height=h;
  const A=sh.getContext("2d").createImageData(w,h),C=sn.getContext("2d").createImageData(w,h);
  const Lx=-.42,Ly=-.58,Lz=.70,tint=VELVET==="gruen"?[.62,1,.78]:[.88,.42,.6];
  const hv=(i,j)=>hf[Math.min(h-1,Math.max(0,j))*w+Math.min(w-1,Math.max(0,i))];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*w+i,x=i/k,y=j/k;
    const gx=(hv(i+1,j)-hv(i-1,j))*k/2,gy=(hv(i,j+1)-hv(i,j-1))*k/2;
    let nx=-gx,ny=-gy,nzz=1;const inv=1/Math.hypot(nx,ny,nzz);nx*=inv;ny*=inv;nzz*=inv;
    const ndl=nx*Lx+ny*Ly+nzz*Lz;
    const lap=(hv(i+2,j)+hv(i-2,j)+hv(i,j+2)+hv(i,j-2)-4*hv(i,j))*k*k/4;
    const ao=1-Math.min(.3,Math.max(0,lap)*1.6);
    const vx=x/W-.46,vy=y/H-.34,vig=1.04-.38*sm(Math.min(1,Math.hypot(vx*1.1,vy*.9)/.85));
    const shade=Math.min(1,Math.max(0,(1+1.05*(ndl-Lz))*ao*vig));
    const rim=Math.min(1,(1-nzz)*2.8);
    const sheen=Math.pow(rim,.8)*(.3+.7*Math.max(0,Math.min(1,(ndl-.25)/.55)))*vig;
    const g=shade*255;A.data[o*4]=A.data[o*4+1]=A.data[o*4+2]=g;A.data[o*4+3]=255;
    const q=sheen*125;C.data[o*4]=q*tint[0];C.data[o*4+1]=q*tint[1];C.data[o*4+2]=q*tint[2];C.data[o*4+3]=255}
  sh.getContext("2d").putImageData(A,0,0);sn.getContext("2d").putImageData(C,0,0);
  return{sh,sn};
}
function velvet(){
  document.getElementById("velvet")?.remove();
  const v=document.createElement("div");v.className="velvet v-"+VELVET;v.id="velvet";v.tabIndex=0;v.setAttribute("role","button");v.setAttribute("aria-label","Das Samttuch zur Seite ziehen");
  v.innerHTML=`<div class="vclip"><div class="vmove"></div></div><div class="vedge" aria-hidden="true"></div><div class="vhint" aria-hidden="true">‹ Tuch zur Seite ziehen ›</div>`;
  document.body.append(v);
  const clip=v.querySelector(".vclip"),mv=v.querySelector(".vmove"),edge=v.querySelector(".vedge");
  // Buchlage und Wölbung erst nach dem Layout berechnen (das Tuch deckt schon alles ab)
  requestAnimationFrame(()=>{const cv=document.getElementById("cover");if(!cv)return;const r=cv.getBoundingClientRect(),W=innerWidth,H=innerHeight;
    const b={x0:r.left,y0:r.top,x1:r.right+8,y1:r.bottom+9};
    const {sh,sn}=drapeMaps(W,H,b);sh.className="vshade";sn.className="vsheen";clip.append(sh,sn)});
  let dx=0,dir=0,st=null,anim=null,gone=false;
  const set=x=>{dx=x;const W=innerWidth;mv.style.transform=`translateX(${x}px)`;v.classList.toggle("moving",Math.abs(x)>4);
    if(x<=0){clip.style.clipPath=`inset(0 ${-x}px 0 0)`;edge.style.transform=`translateX(${W+x}px)`;edge.className="vedge r"}
    else{clip.style.clipPath=`inset(0 0 0 ${x}px)`;edge.style.transform=`translateX(${x}px)`;edge.className="vedge l"}
    edge.style.opacity=Math.abs(x)>2?1:0};
  const tween=(to,dur,done)=>{cancelAnimationFrame(anim);const a=dx,t0=performance.now();
    const f=t=>{const q=Math.min(1,(t-t0)/dur),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;set(a+(to-a)*e);if(q<1)anim=requestAnimationFrame(f);else done&&done()};anim=requestAnimationFrame(f)};
  const finish=d=>{if(gone)return;gone=true;v.classList.add("going");tween(d*(innerWidth+80),reduce()?1:Math.max(380,900*(1-Math.abs(dx)/innerWidth)),()=>{v.remove();clothGone=true})};
  velvetPull=d=>finish(d);
  v.addEventListener("pointerdown",e=>{if(gone)return;cancelAnimationFrame(anim);st={id:e.pointerId,x:e.clientX-dx,t:performance.now(),moved:0,last:[]};try{v.setPointerCapture(e.pointerId)}catch(_){}});
  v.addEventListener("pointermove",e=>{if(!st||e.pointerId!==st.id)return;const x=e.clientX-st.x;st.moved=Math.max(st.moved,Math.abs(x));st.last.push([performance.now(),e.clientX]);if(st.last.length>6)st.last.shift();set(x)});
  const up=e=>{if(!st||e.pointerId!==st.id)return;const d=st;st=null;
    if(d.moved<10&&performance.now()-d.t<500){finish(-1);return}
    const a=d.last[0],z=d.last[d.last.length-1],vel=a&&z&&z[0]>a[0]?(z[1]-a[1])/(z[0]-a[0]):0;
    if(Math.abs(dx)>innerWidth*.22||Math.abs(vel)>.45)finish(Math.sign(dx||vel)||-1);else tween(0,320)};
  v.addEventListener("pointerup",up);v.addEventListener("pointercancel",up);
  v.addEventListener("keydown",e=>{if(["Enter"," ","ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();finish(e.key==="ArrowRight"?1:-1)}});
  set(0);
}
function openBook(){
  const vl=document.getElementById("velvet");if(vl){vl.remove();clothGone=true}
  const st=document.getElementById("stage"),cv=document.getElementById("cover");
  if(!st||st.classList.contains("opening"))return;
  ensureBook();
  if(reduce()){enterBook(firstPos(),false);return}
  st.classList.remove("closed");st.classList.add("opening");cv.classList.add("open");
  setTimeout(()=>enterBook(firstPos(),true),L.spread?1150:880);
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
  const l=pageAt(i-1),j=L.spread&&l.k==="flow"?i-1:i,d=pageAt(j);
  if(d.k==="flow")return{n:d.n,sec:d.sec==="letter"?"letter":null,frac:d.col/Math.max(1,FLOW.get(d.sec).cols)};
  if(d.k==="cover")return{n:d.n,frac:0};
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
  render(norm(clamp(firstPos(),anchor?posOf(anchor):pos,maxPos())));
}
let rzT=0;addEventListener("resize",()=>{clearTimeout(rzT);rzT=setTimeout(()=>relayout(false),140)});
document.fonts.addEventListener?.("loadingdone",()=>{if(!isClosed){clearTimeout(rzT);rzT=setTimeout(()=>relayout(true),60)}else bookReady=null});

/* ======================= Klicks im Buch ======================= */
app.addEventListener("click",e=>{
  if(performance.now()<swallowUntil){e.preventDefault();e.stopPropagation();return}
  const t=e.target;
  const ib=t.closest("[data-info]");if(ib){showInfo(ib.dataset.info);return}
  const au=t.closest("[data-audio]");if(au){toggleAudio(au.dataset.audio);return}
  const g=t.closest("[data-go]");if(g){if(g.getAttribute("aria-disabled")!=="true")goChapter(+g.dataset.go);return}
  const d=t.closest("[data-doc]");if(d){openDoc(d.dataset.doc,d);return}
  const sl=t.closest("[data-seal]");if(sl){breakSeal(+sl.dataset.seal,sl);return}
  const al=t.closest("[data-seals]");if(al){setAllSeals(al.dataset.seals==="1");return}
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
// Zeichen des Widders (♈) als Linienzeichnung, damit Android kein buntes Emoji daraus macht
const ARIES=`<svg class="aries" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V10.5M12 10.5C12 5.6 9.6 3 6.8 3 4.6 3 3 4.6 3 6.6 3 8.4 4.3 9.8 6 9.8M12 10.5C12 5.6 14.4 3 17.2 3 19.4 3 21 4.6 21 6.6 21 8.4 19.7 9.8 18 9.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
// aufklappbare Beschreibung (z. B. Sternzeichen) als Blatt über dem Buch
function showInfo(key){const d=INFO[key];if(!d)return;document.getElementById("infodlg")?.remove();
  const g=document.createElement("dialog");g.id="infodlg";g.lang="de";g.className="infodlg paper";
  g.innerHTML=`<div class="ib" tabindex="-1" autofocus><div class="it">${esc(d.t)}</div><div class="is">${esc(d.sub)}</div>${d.text.split(/\n\n+/).map(p=>`<p>${esc(p)}</p>`).join("")}</div><form method="dialog"><button class="ic">schließen</button></form>`;
  g.addEventListener("click",e=>{if(e.target===g)g.close()});g.addEventListener("close",()=>g.remove());document.body.append(g);g.showModal();g.scrollTop=0}
function songHTML(sg,n){const k="s"+n;
  if(sg.src){SRC[k]=sg.src;SONGT[k]=sg.t;const on=isPlaying(k);return `<div class="song"><button type="button" class="play" data-audio="${k}" aria-label="${on?"Pause: ":""}${esc(sg.t)}${on?"":" abspielen"}">${on?"❚❚":"▶"}</button><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div><div class="bar"><i data-bar="${k}" style="width:${barW(k)}"></i></div></div></div>`}
  if(sg.info)return `<div class="song"><span class="note" aria-hidden="true">${sg.icon==="widder"?ARIES:"♪"}</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div><button type="button" class="infob" data-info="${esc(sg.info)}">${esc(sg.cta||"lesen")} ›</button></div>`;
  if(sg.href)return `<div class="song"><span class="note" aria-hidden="true">${sg.icon==="widder"?ARIES:"♪"}</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div><a href="${esc(sg.href)}" target="_blank" rel="noopener">${esc(sg.cta||"anhören")} ↗</a></div>`;
  return `<div class="song"><span class="note" aria-hidden="true">♪</span><div class="meta"><div class="s1">${esc(sg.t)}</div><div class="s2">${esc(sg.by)}</div></div></div>`;
}
// Liederbuch in Teilen: teil 1 = Lieder der Fianna, teil 2 = übrige; die Nummer i bleibt der Schlüssel des Abspielers
const ALBUM_URL="https://claude.ai/artifact/26UQW5hit6iBMJRaaiSZgm";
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
  return `<form class="niko" id="niko" data-mark="niko" novalidate><div class="note">Der Nikolaus hat ein kleines Geschenk für dich anfertigen lassen. Er weiß nur nicht, wohin er es schicken soll.</div>
  <label for="nN">Name<input id="nN" autocomplete="name"></label><label for="nS">Straße oder Packstation<input id="nS" autocomplete="street-address"></label><label for="nO">PLZ und Ort<input id="nO" autocomplete="postal-code"></label>
  <button class="send" type="submit">Dem Nikolaus verraten</button><div class="err" id="nE" role="alert"></div></form>`}
async function nikoSubmit(f){
  const v=i=>f.querySelector("#"+i).value.trim(),er=f.querySelector("#nE");
  if(!v("nN")||!v("nS")||!v("nO")){er.textContent="Bitte alle drei Felder ausfüllen.";return}
  const done=()=>{store.set("niko","1");eachVariant(6,el=>{const x=el.querySelector("form.niko");if(x)x.outerHTML=`<div class="niko" data-mark="niko"><div class="msg">Der Nikolaus weiß Bescheid.</div></div>`});relayout(true);showMark(6,"niko")};
  // Die Adresse geht per E-Mail an den Nikolaus (wer das Buch über einen Link liest, kann in der Seite nichts speichern)
  const body=`Lieber Nikolaus,\n\nhier ist meine Adresse:\n\n${v("nN")}\n${v("nS")}\n${v("nO")}\n`;
  const a=document.createElement("a");a.className="send";
  a.href="mailto:simon.querfurth@gmail.com?subject="+encodeURIComponent("Für den Nikolaus")+"&body="+encodeURIComponent(body);
  a.target="_blank";a.rel="noopener";a.textContent="Brief an den Nikolaus öffnen";
  a.addEventListener("click",()=>setTimeout(done,800));
  er.textContent="Der Nikolaus nimmt Adressen nur per Brief entgegen. ";er.append(a);
}

/* ======================= Finale ======================= */
const ENV=`<span class="env paper"><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0" stop-opacity=".38"/><stop offset="1" stop-color="#8a6234" stop-opacity=".16"/></linearGradient></defs>
  <path d="M1 199L150 94L299 199" fill="none" stroke="#8a6a3c" stroke-opacity=".38" stroke-width="1.2"/>
  <path d="M1 3L150 116L299 3" fill="none" stroke="#3a2612" stroke-opacity=".16" stroke-width="5"/>
  <path d="M0 0H300L150 113Z" fill="url(#flapG)"/><path d="M0 0L150 113L300 0" fill="none" stroke="#7e5c32" stroke-opacity=".5" stroke-width="1"/></svg><img src="img/seal.webp" alt="" width="360" height="360"></span>`;
const REC=`<span class="rec"><svg viewBox="0 0 300 200" aria-hidden="true"><defs><linearGradient id="recG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d488"/><stop offset="1" stop-color="#9a7430"/></linearGradient></defs>
  <g class="rec-disc"><circle cx="150" cy="100" r="92" fill="#120f0d"/><circle cx="150" cy="100" r="92" fill="none" stroke="#3a322c" stroke-width="1"/>${[70,60,50,40].map(r=>`<circle cx="150" cy="100" r="${r}" fill="none" stroke="#fff" stroke-opacity=".06"/>`).join("")}<circle cx="150" cy="100" r="28" fill="#7a2230"/><circle cx="150" cy="100" r="3" fill="#120f0d"/></g>
  <rect x="28" y="4" width="192" height="192" rx="3" fill="#5c1a26"/><rect x="38" y="14" width="172" height="172" fill="none" stroke="url(#recG)" stroke-width="1.4"/>
  <g transform="translate(124 86) scale(1.9)">${EYE_SVG.replaceAll("{C}","#e0bd6a")}</g>
  <text x="124" y="166" text-anchor="middle" font-family="IM Fell English SC, Georgia, serif" font-size="17" fill="#e0bd6a">Love is Blind</text></svg></span>`;
const envHTML=()=>`<div class="fh">Das Siegel ist gebrochen.</div><a class="obj" id="fAlb" href="${ALBUM_URL}" target="_blank" rel="noopener" aria-label="Das Album Love is Blind öffnen">${REC}</a><div class="fh">Antippen und anhören.</div>`;
function finaleHTML(){return `<div class="finale" id="fin" data-mark="fin">${letterOpen?envHTML():`<div class="hrt">${eyeSVG()}</div><p class="riddle">${esc(RIDDLE)}</p>
  <form class="code" id="cf"><div class="words"><input id="c1" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Erstes Wort"><input id="c2" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Zweites Wort"><input id="c3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Drittes Wort"></div><button class="go" type="submit">Öffnen</button></form>`}</div>`}
// Lösungswort nur als Prüfsumme hinterlegt, damit es nicht im Quelltext zu lesen ist
const CODE_SHA="2dbe9a4550fa9ce71a3bbc566df78612896fa7613e028087338d0ce34a9e4847";
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,"0")).join("");
async function codeSubmit(f){
  const ins=[...f.querySelectorAll("input")];
  let ok=false;try{ok=await sha(ins.map(i=>i.value).join("").toLowerCase().replace(/[^a-z]/g,""))===CODE_SHA}catch(e){}
  if(!ok){ins.forEach(i=>{i.classList.remove("shake");void i.offsetWidth;i.classList.add("shake")});return}
  document.activeElement&&document.activeElement.blur();
  letterOpen=true;store.set("brief","1");
  eachVariant(24,el=>{const x=el.querySelector(".finale");if(x)x.innerHTML=envHTML()});
  relayout(true);showMark(24,"fin");
  const alb=document.getElementById("fAlb");if(alb)alb.focus({preventScroll:true});
}

/* ======================= Start ======================= */
function status(){const t=today(),st=document.getElementById("status");
  if(preview)st.textContent=`Vorschau · freigegeben: ${FERTIG.size} von 24`;
  else if(t<dDate(1)){const d=Math.round((Date.parse(dDate(1))-Date.parse(t))/864e5);st.textContent=d===1?"Morgen öffnet das erste Kapitel":`Noch ${d} Nächte bis zum ersten Kapitel`}
  else if(t>dDate(24))st.textContent="Alle Kapitel sind offen";
  else st.textContent=`Heute öffnet das ${ORD[+t.slice(-2)].toLowerCase().replace(/s$/,"")} Kapitel`}
function rerender(){status();bookReady=null;if(isClosed)return;ensureBook().then(()=>render(norm(clamp(firstPos(),pos,maxPos()))))}
status();computeLayout();renderClosed();ensureBook();
(async()=>{try{const r=await fetch("img/felt.webp",{method:"HEAD",cache:"no-store"});const d=Date.parse(r.headers.get("date")||"");if(d)clockOff=d-Date.now()}catch(e){}clockReady=true;rerender()})();
["img/endpaper-star.webp","img/endpaper-page.webp","img/seal-star.webp","img/paper.webp","img/paper-age.webp"].forEach(src=>{const i=new Image();i.decoding="async";i.src=src});
(async()=>{try{const u=await claude.use("user");if(u&&await u.isOwner()){preview=true;
  document.getElementById("owner").hidden=false;
  const b=document.getElementById("ownerToggle");b.onclick=()=>{preview=!preview;b.textContent=preview?"Als Lea ansehen":"Alle Kapitel zeigen";rerender()};
  rerender()}}catch(e){}})();
