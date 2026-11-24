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
