// Makes the postcard pictures of the big countries' parts (owner, 2026-12-30): one SVG per area in assets/postcards/<area id>.svg,
// in the style of the wonders: night, moonlight, warm lights, no people and no animals. Each picture goes with the fact
// chosen in src/web/postcards.ts. Every id in a drawing has its own prefix (k), so two pictures on one screen don't mix.
// Run: node scripts/postcards-make.mjs
import { writeFileSync } from 'node:fs';

const f=n=>(+n).toFixed(1).replace(/\.0$/,'');
const seeded=s=>()=>((s=(s*16807)%2147483647)/2147483647);
const q=(a,b,c,t)=>[0,1].map(i=>(1-t)**2*a[i]+2*t*(1-t)*b[i]+t*t*c[i]);
const P=(d,fill,x='')=>`<path d="${d}" fill="${fill}"${x?' '+x:''}/>`;
const L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"${x?' '+x:''}/>`;
const lg=(id,...st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const defs=(k,sky,extra='')=>`<defs>${lg(k+'sky',...sky)}
<radialGradient id="${k}halo"><stop offset="0" stop-color="#ffd890" stop-opacity=".5"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
<radialGradient id="${k}mist"><stop offset="0" stop-color="#e8fbf6" stop-opacity=".6"/><stop offset="1" stop-color="#e8fbf6" stop-opacity="0"/></radialGradient>
${lg(k+'glow',[0,'#ffe9b0'],[.6,'#f4ad58'],[1,'#a4552a'])}${extra}
<filter id="${k}blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
const stars=(r,n,h)=>{let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f(r()*600)}" cy="${f(r()*h)}" r="${f(.6+r()*1.1)}" fill="#f4fbf6" opacity="${f(.35+r()*.6)}"/>`;return s};
const moon=(k,x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*3.6}" fill="url(#${k}mist)" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6da"/>`;
const wrap=(d,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}${b}</svg>`;

// ---------- Banff ----------
function banff(){const k='pcb-',r=seeded(11);
 const d=defs(k,[[0,'#0a3140'],[.55,'#2a6f78'],[1,'#e8b98a']],lg(k+'w',[0,'#3fa3a3'],[.45,'#1f7780'],[1,'#0a3a46']));
 const H=372;
 // a peak: ridge points; the left side lit, the right in shade, with snow and rock bands
 const range=()=>{let s='';
  s+=P(`M-10 ${H}L-10 262L40 226L84 250L132 196L176 232L226 204L300 268L372 210L420 244L474 190L520 232L566 206L610 246V${H}Z`,'#4c8088','opacity=".75"');
  // left mountain
  s+=P(`M-10 ${H}V236L36 190L70 164L98 196L140 236L196 300L250 ${H}Z`,'#5b8d96')+P(`M70 164L98 196L140 236L196 300L250 ${H}H110L92 300L104 262L78 220Z`,'#2f5d6a');
  s+=P('M70 164L36 190L14 212L30 208L40 222L54 204L64 220L76 206L88 222L96 208L112 214L98 196Z','#f2f8f5')+P('M70 164L78 188L76 206L88 222L96 208L112 214L98 196Z','#b5cfd4');
  // right mountain
  s+=P(`M610 ${H}V214L574 186L540 158L508 192L468 230L420 296L370 ${H}Z`,'#54868f')+P(`M540 158L574 186L610 214V${H}H500L520 306L506 262L534 214Z`,'#2a5562');
  s+=P('M540 158L508 192L488 212L504 208L514 226L526 206L536 222L548 204L560 224L570 208L584 220L596 204L574 186Z','#f2f8f5')+P('M540 158L534 190L536 222L548 204L560 224L570 208L584 220L596 204L574 186Z','#b0cbd1');
  // main peak
  s+=P(`M120 ${H}L176 296L206 270L236 212L262 176L282 122L300 86L322 118L338 160L372 206L396 256L430 296L486 ${H}Z`,'#6a9ba3');
  s+=P(`M300 86L322 118L338 160L372 206L396 256L430 296L486 ${H}H330L348 322L322 280L334 236L306 190L314 146Z`,'#315f6d');
  for(const [y,a,b] of [[236,226,322],[262,212,318],[290,184,324],[318,162,336],[344,144,338]])s+=L(`M${a} ${y+6}Q${(a+b)/2} ${y-10} ${b} ${y}`,'#487a85',3,'opacity=".6"');
  for(const [y,a,b] of [[250,336,392],[280,328,416],[312,344,440],[342,342,462]])s+=L(`M${a} ${y}Q${(a+b)/2} ${y-4} ${b} ${y+8}`,'#24505e',3,'opacity=".7"');
  s+=P('M300 86L282 122L262 176L236 212L222 240L242 226L250 246L266 214L276 238L288 206L298 228L306 190L314 146Z','#f8fcf9');
  s+=P('M300 86L314 146L306 190L318 214L328 186L340 220L350 196L366 226L376 212L388 232L372 206L338 160L322 118Z','#b9d3d8');
  s+=P('M248 262L262 250L258 290L240 318ZM282 256L292 244L290 296L276 330Z','#e6f1ef','opacity=".8"')+P('M352 250L364 262L372 300L358 280Z','#9fc0c7','opacity=".8"');
  return s};
 const spruce=(x,y,h,c,c2)=>{let s=P(`M${x-2} ${y}h4v-10h-4Z`,'#1c2620');const n=6;let l='',rr='';for(let i=0;i<n;i++){const t=i/n,yy=y-6-h*t*.86,w=h*.2*(1-t*.86),hh=h*.27;l+=`M${f(x)} ${f(yy-hh)}L${f(x-w)} ${f(yy)}Q${f(x-w*.4)} ${f(yy-3)} ${f(x)} ${f(yy-1)}Z`;rr+=`M${f(x)} ${f(yy-hh)}L${f(x+w)} ${f(yy)}Q${f(x+w*.4)} ${f(yy-3)} ${f(x)} ${f(yy-1)}Z`}return s+P(l,c2)+P(rr,c)};
 const treeline=()=>{let s=P(`M-5 ${H}V362H605V${H}Z`,'#17443f');for(const [n,g,h,c,c2] of [[38,16,30,'#1b4a47','#275e57'],[44,14,20,'#123a37','#1f544c']])for(let i=0;i<n;i++){const x=i*g-4+r()*7,edge=Math.abs(x-300)/300;s+=spruce(+f(x),H+1,h*(.7+r()*.7)+edge*edge*34,c,c2)}return s};
 let t=treeline();
 let b=`<rect width="600" height="560" fill="url(#${k}sky)"/>`+stars(r,60,170)+moon(k,118,84,19);
 b+=`<g id="${k}m">${range()}</g>`+`<ellipse cx="300" cy="352" rx="340" ry="22" fill="url(#${k}mist)" filter="url(#${k}blur)"/><g id="${k}t">${t}</g>`;
 b+=`<rect y="${H}" width="600" height="190" fill="url(#${k}w)"/><clipPath id="${k}c"><rect y="${H}" width="600" height="190"/></clipPath><g clip-path="url(#${k}c)"><g opacity=".34" transform="translate(0 ${f(H*1.62)}) scale(1 -.62)"><use href="#${k}m"/><use href="#${k}t"/></g>`;
 for(let i=0;i<34;i++){const y=H+6+i*3.6+r()*4;b+=L(`M${f(r()*560)} ${f(y)}h${f(24+r()*70)}`,'#bfeee6',1.1,`opacity="${f(.12+r()*.22)}"`)}
 b+='</g>';
 // shore, jetty and a red canoe
 b+=P('M-5 565V478Q90 462 190 498T420 520T605 494V565Z','#0f2f2d');
 b+=`<g transform="translate(318 446)"><ellipse cx="62" cy="17" rx="78" ry="5" fill="#05262c" opacity=".5"/>`+P('M-10 -7Q-6 14 18 16H106Q130 14 134 -7Q122 4 104 4H20Q2 4 -10 -7Z','#b8402f')+P('M-10 -7Q-6 14 18 16H52Q14 10 -10 -7Z','#d86a48')+L('M-10 -7Q2 4 20 4H104Q122 4 134 -7','#f0c78c',2)+L('M34 5V9M88 5V9','#7a2a20',3)+L('M40 2L92 -9','#d9b27a',2.6)+P('M90 -12l15 -5q5 4 0 7l-14 3Z','#d9b27a')+'</g>';
 b+=spruce(28,520,190,'#0b2927','#17443e')+spruce(78,528,140,'#0d2d2b','#1a4a43')+spruce(572,524,170,'#0b2927','#17443e')+spruce(528,530,112,'#0d2d2b','#1a4a43');
 return wrap(d,b)}

// ---------- Saint Basil's Cathedral ----------
function basil(){const k='pcm-',r=seeded(5);
 const d=defs(k,[[0,'#0b2436'],[.6,'#24596a'],[1,'#c98d78']],`<linearGradient id="${k}wall"><stop offset="0" stop-color="#c9674c"/><stop offset=".45" stop-color="#a9472f"/><stop offset="1" stop-color="#5f2520"/></linearGradient><linearGradient id="${k}wh"><stop offset="0" stop-color="#fbeed6"/><stop offset="1" stop-color="#a98d7c"/></linearGradient><linearGradient id="${k}sh"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#10131f" stop-opacity="0"/><stop offset="1" stop-color="#10131f" stop-opacity=".55"/></linearGradient><linearGradient id="${k}gold"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#e0a83e"/><stop offset="1" stop-color="#8a5a1e"/></linearGradient>`);
 let n=0;
 const W=`url(#${k}wall)`,C=`url(#${k}wh)`,G=`url(#${k}gold)`,GL=`url(#${k}glow)`;
 const cross=(x,y,h)=>L(`M${x} ${y}V${y-h}M${x-h*.24} ${y-h*.68}H${x+h*.24}M${x-h*.13} ${y-h*.86}H${x+h*.13}M${x-h*.15} ${y-h*.34}L${x+h*.15} ${y-h*.44}`,'#f3cd6c',1.7);
 const onionPath=(x,y,w,h)=>`M${x-w*.36} ${y}C${x-w*.62} ${y-h*.2} ${x-w*.58} ${y-h*.46} ${x-w*.3} ${y-h*.64}C${x-w*.12} ${y-h*.76} ${x-w*.04} ${y-h*.86} ${x} ${y-h}C${x+w*.04} ${y-h*.86} ${x+w*.12} ${y-h*.76} ${x+w*.3} ${y-h*.64}C${x+w*.58} ${y-h*.46} ${x+w*.62} ${y-h*.2} ${x+w*.36} ${y}Z`;
 const onion=(x,y,w,h,type,a,b2)=>{const id=k+'o'+(n++),p=onionPath(x,y,w,h);let s=`<clipPath id="${id}"><path d="${p}"/></clipPath>`+P(p,a)+`<g clip-path="url(#${id})">`;
  if(type==='swirl')for(let i=-6;i<8;i++){const x0=x+i*w*.2;s+=P(`M${f(x0)} ${y}C${f(x0+w*.3)} ${f(y-h*.25)} ${f(x0+w*.36)} ${f(y-h*.6)} ${f(x+(x0-x)*.2+w*.12)} ${y-h}L${f(x+(x0-x)*.2+w*.05)} ${y-h}C${f(x0+w*.22)} ${f(y-h*.6)} ${f(x0+w*.18)} ${f(y-h*.25)} ${f(x0-w*.1)} ${y}Z`,b2)}
  if(type==='rib')for(let i=-2;i<=2;i++){const o=i*w*.24;s+=P(`M${f(x+o-w*.05)} ${y}C${f(x+o*1.55-w*.07)} ${f(y-h*.25)} ${f(x+o*1.4-w*.06)} ${f(y-h*.5)} ${x} ${y-h}C${f(x+o*1.4+w*.06)} ${f(y-h*.5)} ${f(x+o*1.55+w*.07)} ${f(y-h*.25)} ${f(x+o+w*.05)} ${y}Z`,b2)}
  if(type==='zig')for(let j=0;j<7;j++){const yy=y-j*h*.135;let q1=`M${f(x-w*.7)} ${f(yy)}`;for(let i=0;i<=10;i++)q1+=`L${f(x-w*.7+i*w*.14)} ${f(yy-(i%2?h*.075:0))}`;s+=L(q1,b2,f(h*.055))}
  if(type==='scale')for(let j=0;j<9;j++)for(let i=-4;i<=4;i++){const xx=x+(i+(j%2)/2)*w*.16,yy=y-j*h*.085;s+=P(`M${f(xx-w*.07)} ${f(yy)}L${f(xx)} ${f(yy-h*.1)}L${f(xx+w*.07)} ${f(yy)}L${f(xx)} ${f(yy+h*.035)}Z`,b2)}
  return s+P(p,`url(#${k}sh)`)+'</g>'+cross(x,y-h+2,h*.36)};
 const arch=(x,y,w,h,fill)=>P(`M${f(x-w/2)} ${y}V${f(y-h+w/2)}A${f(w/2)} ${f(w/2)} 0 0 1 ${f(x+w/2)} ${f(y-h+w/2)}V${y}Z`,fill);
 const koko=(x,y,w,m,h)=>{let s='';const c=w/m;for(let i=0;i<m;i++){const xx=x-w/2+c*(i+.5);s+=P(`M${f(xx-c*.5)} ${y}Q${f(xx-c*.5)} ${f(y-h*.7)} ${f(xx)} ${f(y-h)}Q${f(xx+c*.5)} ${f(y-h*.7)} ${f(xx+c*.5)} ${y}Z`,C)+P(`M${f(xx-c*.3)} ${y}Q${f(xx-c*.3)} ${f(y-h*.45)} ${f(xx)} ${f(y-h*.68)}Q${f(xx+c*.3)} ${f(y-h*.45)} ${f(xx+c*.3)} ${y}Z`,'#8e3a2b')}return s};
 // a chapel tower: body, windows, gables, drum and dome
 const chapel=(x,base,w,h,dw,dh,type,a,b2)=>{let s=P(`M${x-w/2} ${base}V${base-h}H${x+w/2}V${base}Z`,W);
  for(const o of[-.5,-.17,.17,.5])s+=`<rect x="${f(x+o*w-1.6)}" y="${base-h}" width="3.2" height="${h}" fill="${C}" opacity=".75"/>`;
  for(const o of[-.335,0,.335])s+=arch(x+o*w,base-h*.42,w*.15,h*.34,GL);
  s+=`<rect x="${x-w/2-3}" y="${base-h*.36}" width="${w+6}" height="4" fill="${C}"/><rect x="${x-w/2-4}" y="${base-h-3}" width="${w+8}" height="5" fill="${C}"/>`;
  s+=koko(x,base-h-3,w+2,3,w*.34)+koko(x,base-h-3-w*.2,w*.72,2,w*.32);
  const dy=base-h-w*.34,drW=dw*.68,drH=w*.42;
  s+=P(`M${f(x-drW/2)} ${f(dy)}v${f(-drH)}h${f(drW)}v${f(drH)}Z`,W);for(const o of[-.28,0,.28])s+=arch(x+o*drW,dy-drH*.18,drW*.14,drH*.6,GL);
  s+=`<rect x="${f(x-drW/2-3)}" y="${f(dy-drH-3)}" width="${f(drW+6)}" height="5" fill="${C}"/>`;
  return s+onion(x,dy-drH-3,dw,dh,type,a,b2)};
 const church=()=>{let s='';const B=436;
  // back chapels
  s+=chapel(232,352,46,84,46,56,'scale','#c79a3b','#2f7a5c')+chapel(368,352,46,84,46,56,'zig','#d8c9a0','#b0503c');
  // the central tower and its tent
  s+=P('M256 400V238H344V400Z',W);for(const x of[256,278,300,322,344])s+=`<rect x="${x-1.8}" y="238" width="3.6" height="160" fill="${C}" opacity=".7"/>`;
  for(const x of[267,289,311,333])s+=arch(x,300,9,40,GL);
  s+=`<rect x="251" y="306" width="98" height="5" fill="${C}"/><rect x="250" y="234" width="100" height="6" fill="${C}"/>`;
  s+=koko(300,234,96,4,24)+koko(300,218,76,3,24);
  s+=P('M266 208L291 98H309L334 208Z',W);for(const [a,b] of[[266,291],[288.500,297],[311.5,303],[334,309]])s+=L(`M${a} 208L${b} 98`,C,2.6);
  for(const [y,w] of[[186,52],[162,42],[138,31],[116,22]])s+=L(`M${300-w/2} ${y}L300 ${y+7}L${300+w/2} ${y}`,'#e9b75a',2.4)+arch(300,y-3,6,11,GL);
  s+=`<rect x="288" y="95" width="24" height="4" fill="${C}"/>`+P('M291 96V82H309V96Z',W)+arch(300,95,5,10,GL)+`<rect x="288" y="79" width="24" height="4" fill="${C}"/>`;
  s+=onion(300,80,30,36,'rib',G,'#b67a28');
  // front chapels
  s+=chapel(172,410,62,102,62,76,'swirl','#e8e3cf','#2c6f94')+chapel(428,410,62,102,62,76,'swirl','#d7a73f','#2e7d5b');
  s+=chapel(240,418,50,72,50,62,'zig','#3c8a68','#e9c667')+chapel(360,418,50,72,50,62,'rib','#e6dcc4','#b5422f');
  s+=chapel(300,428,46,56,42,52,'scale','#b8452f','#4f8f6b');
  // the gallery on its white arches
  s+=P(`M118 ${B}V384H482V${B}Z`,W)+`<rect x="112" y="380" width="376" height="6" fill="${C}"/>`;
  for(let i=0;i<13;i++){const x=134+i*27.7;s+=arch(x,B,21,40,C)+arch(x,B,14.500,34,'#5a2a22')+arch(x,B,10,26,i===6?'#3a1a18':GL)}
  // the two stair porches with tent roofs
  for(const x of[104,496])s+=P(`M${x-24} ${B}V392H${x+24}V${B}Z`,W)+arch(x,B,24,36,C)+arch(x,B,17,30,GL)+`<rect x="${x-28}" y="388" width="56" height="5" fill="${C}"/>`+P(`M${x-26} 388L${x} 332L${x+26} 388Z`,'#2f7058')+P(`M${x} 332L${x+26} 388H${x+4}Z`,'#1b463b')+L(`M${x-13} 388L${x} 332L${x+13} 388`,'#8fc3a4',1.2,'opacity=".6"')+`<circle cx="${x}" cy="330" r="3.4" fill="${G}"/>`+cross(x,327,14);
  return s};
 const c=`<g transform="translate(21 30.5) scale(.93)">${church()}</g>`;
 let b=`<rect width="600" height="560" fill="url(#${k}sky)"/>`+stars(r,70,230)+moon(k,92,92,17);
 // the far skyline
 b+=P('M0 440V392H34V376H52V392H96V404H150V440ZM600 440V384H560V398H512V440Z','#183f4c','opacity=".8"');
 b+=`<ellipse cx="300" cy="330" rx="300" ry="230" fill="url(#${k}halo)"/><g id="${k}m">${c}</g>`;
 b+=`<rect y="436" width="600" height="124" fill="#1b3640"/><clipPath id="${k}c"><rect y="436" width="600" height="124"/></clipPath><g clip-path="url(#${k}c)"><g opacity=".26" transform="translate(0 ${f(436*1.5)}) scale(1 -.5)"><use href="#${k}m"/></g>`;
 for(let j=0;j<9;j++){const y=440+j*j*1.5+j*2;b+=L(`M0 ${f(y)}H600`,'#0d242c',1,'opacity=".55"')}
 for(let i=-14;i<=14;i++)b+=L(`M${300+i*24} 436L${300+i*66} 560`,'#0d242c',1,'opacity=".4"');
 b+='</g>'+L('M0 437H600','#e9b27a',1.500,'opacity=".45"');
 return wrap(d,b)}

const sky=k=>`<rect width="600" height="560" fill="url(#${k}sky)"/>`;
const circ=(x,y,r)=>`M${f(x-r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2*r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2*r)} 0`;
const mist=(k,x,y,rx,ry,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${k}mist)" opacity="${o}"/>`;
const halo=(k,x,y,rx,ry,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${k}halo)" opacity="${o}"/>`;
const clip=(k,y,b)=>`<clipPath id="${k}c"><rect y="${y}" width="600" height="${560-y}"/></clipPath><g clip-path="url(#${k}c)">${b}</g>`;
const mirror=(ids,y,sy=.6,o=.32)=>`<g opacity="${o}" transform="translate(0 ${f(y*(1+sy))}) scale(1 -${sy})">${ids.map(i=>`<use href="#${i}"/>`).join('')}</g>`;
const ripples=(r,y,h,n,cols)=>{let s='';for(let i=0;i<n;i++){const yy=y+4+r()*h;s+=L(`M${f(r()*560)} ${f(yy)}h${f(14+r()*60)}`,cols[i%cols.length],1.2,`opacity="${f(.15+r()*.3)}"`)}return s};
// dots drawn as round line caps: a leaf cluster in few bytes
const n0=v=>String(Math.round(v*2)/2);
const dots=(p,w,c)=>p.length?`<path d="${p.map(([x,y])=>`M${n0(x)} ${n0(y)}h.1`).join('')}" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" fill="none"/>`:'';
const inside=(r,n,x,y,rx,ry)=>{const o=[];for(let i=0;i<n;i++){const a=r()*6.283,u=Math.sqrt(r());o.push([x+Math.cos(a)*rx*u,y+Math.sin(a)*ry*u])}return o};
// a crown made of leaf clusters: each one dark below, lit from the upper left, with loose leaves at its edge
const crown=(r,x,y,rx,ry,cols,size=5,m=13)=>{const cl=[];for(let i=0;i<m;i++){const a=i/m*6.283+r()*.4,u=i<3?r()*.3:.55+r()*.25;cl.push([x+Math.cos(a)*rx*u,y+Math.sin(a)*ry*u,rx*(.3+r()*.12),ry*(.32+r()*.12)])}
 let s=dots(inside(r,Math.round(rx*ry/size/size*.5),x,y,rx*.86,ry*.84),size*2.6,cols[0]);cl.sort((a,b)=>a[1]-b[1]);
 for(const [cx,cy,a,b]of cl){const k=a*b/size/size,sh=(cx-x)/rx*.5+(cy-y)/ry*.5;
  s+=dots(inside(r,Math.round(k*1.1),cx,cy,a*1.12,b*1.12),size*1.5,cols[0])+dots(inside(r,Math.round(k*1.25),cx-a*.08,cy-b*.12,a*.95,b*.9),size*1.25,cols[1]);
  s+=dots(inside(r,Math.round(k*(.8-sh*.7)),cx-a*.2,cy-b*.3,a*.72,b*.62),size,cols[2])+dots(inside(r,Math.max(0,Math.round(k*(.34-sh*.6))),cx-a*.3,cy-b*.45,a*.52,b*.42),size*.75,cols[3])}
 const e=[];for(let i=0;i<rx*.5;i++){const a=r()*6.283;e.push([x+Math.cos(a)*rx*(1+r()*.1),y+Math.sin(a)*ry*(1+r()*.1)])}return s+dots(e,size,cols[1])};
// a whole tree: the trunk forks under the crown; the small ones for the far woods are simpler
const leafy=(r,x,y,h,cols,tr='#3a2620',spread=1)=>{const cy=y-h*.64,R=h*.34*spread,w=h*.03;
 const t=P(`M${f(x-w*1.6)} ${y}Q${f(x-w*.7)} ${f(y-h*.15)} ${f(x-w*.7)} ${f(y-h*.33)}L${f(x-h*.15)} ${f(y-h*.56)}h${f(h*.02)}L${f(x)} ${f(y-h*.4)}L${f(x+h*.14)} ${f(y-h*.58)}h${f(h*.02)}L${f(x+w*.8)} ${f(y-h*.33)}Q${f(x+w*.7)} ${f(y-h*.15)} ${f(x+w*1.8)} ${y}Z`,tr);
 if(h>=120)return t+crown(r,x,cy,R*1.1,h*.31,cols,h*.02+1.4,12);
 return t+dots(inside(r,15,x,cy,R,h*.25),h*.17,cols[0])+dots(inside(r,18,x-h*.03,cy-h*.04,R*.9,h*.22),h*.11,cols[1])+dots(inside(r,16,x-h*.08,cy-h*.09,R*.7,h*.16),h*.07,cols[2])+dots(inside(r,9,x-h*.12,cy-h*.13,R*.5,h*.11),h*.04,cols[3])};
const RED=['#6d1f22','#a8322a','#d9542f','#f59a4a'],ORG=['#7a3a1c','#b9601f','#e08f2e','#f9c765'],GOLD=['#7d5a1c','#b8892a','#e2b83f','#fbe28a'],GRN=['#123a34','#1f5648','#327460','#5a9a7c'];
// a palm: arching fronds with a cut lower edge, the far ones behind, the moonlit ones in front
const palm=(x,y,h,c,c2,lean=0,n=11)=>{const tx=x+lean,ty=y-h;let s=P(`M${x-5} ${y}Q${f(x+lean*.15-3)} ${f(y-h*.5)} ${tx-2} ${ty}h4Q${f(x+lean*.15+4)} ${f(y-h*.5)} ${x+6} ${y}Z`,c);
 const R=Math.min(74,h*.36),fr=[];for(let i=0;i<n;i++){const a=Math.PI*(-.16+1.32*i/(n-1));fr.push([a,i])}
 fr.sort((p,q2)=>Math.abs(Math.cos(q2[0]))-Math.abs(Math.cos(p[0])));
 for(const [a,i]of fr){const dx=-Math.cos(a)*R,up=Math.sin(a)*R,A=[tx,ty],E=[tx+dx*1.05,ty-up*.42+R*.34],C=[tx+dx*.55,ty-up*.95-R*.2];let up1='',lo='';const m=8;for(let j=0;j<=m;j++){const p=q(A,C,E,j/m);up1+=(j?'L':'M')+f(p[0])+' '+f(p[1])}
  for(let j=m-1;j>=1;j--){const p=q(A,C,E,j/m),d=R*.27*Math.sin(Math.PI*(j/m)*.86+.25);const p2=q(A,C,E,Math.min(1,(j+.55)/m));lo+=`L${f(p2[0]+dx*.03)} ${f(p2[1]+d)}L${f(p[0])} ${f(p[1]+d*.32)}`}
  s+=P(up1+lo+'Z',i<n*.55?c2:c)}return s+`<circle cx="${tx-3}" cy="${ty+3}" r="3" fill="${c}"/><circle cx="${tx+4}" cy="${ty+4}" r="3" fill="${c}"/>`};
const arch=(x,y,w,h,fill)=>P(`M${f(x-w/2)} ${y}V${f(y-h+w/2)}A${f(w/2)} ${f(w/2)} 0 0 1 ${f(x+w/2)} ${f(y-h+w/2)}V${y}Z`,fill);
const lights=(r,n,x0,x1,y0,y1)=>{let p='';for(let i=0;i<n;i++)p+=circ(x0+r()*(x1-x0),y0+r()*(y1-y0),.8+r()*1.1);return P(p,'#ffdf9c','opacity=".85"')};

function centralPark(){const k='pcn-',r=seeded(52),H=404;
 let sk='',win='';const tower=(x,w,h,c,c2,top='')=>{sk+=P(`M${x} ${H}V${H-h}h${w}V${H}Z`,c)+P(`M${f(x+w*.6)} ${H}V${H-h}h${f(w*.4)}V${H}Z`,c2)+top;for(let yy=H-h+8;yy<H-60;yy+=9)for(let xx=x+5;xx<x+w-4;xx+=7)if(r()<.42)win+=`M${f(xx)} ${f(yy)}h3v4.500h-3Z`};
 for(const [x,w,h]of[[-6,44,170],[60,40,190],[136,40,168],[214,46,196],[330,44,176],[402,42,204],[486,44,178],[556,50,190]])tower(x,w,h,'#3c6672','#2f5663');
 tower(30,34,232,'#2f5764','#1f4452');tower(98,30,212,'#2f5764','#1f4452');tower(246,34,226,'#2c5562','#1d414f');tower(376,32,238,'#2f5764','#1f4452');tower(452,40,224,'#2c5562','#1d414f');tower(530,34,236,'#2f5764','#1f4452');
 // a stepped tower with a spire
 const e=H-262;tower(290,48,200,'#36606c','#234a57');tower(297,34,238,'#3a6673','#264e5b');tower(303,22,262,'#406f7b','#2a5360',P(`M303 ${e}L314 ${e-26}L325 ${e}Z`,'#7fb0b2')+L(`M314 ${e-24}V${e-62}`,'#a9cfcc',2));
 tower(176,13,292,'#36606c','#234a57');
 let t='';for(let i=0;i<26;i++)t+=leafy(r,i*25-12+r()*10,H+2,52+r()*26,[ORG,RED,GOLD,GRN,ORG][i%5]);
 let b=sky(k)+stars(r,45,150)+moon(k,98,86,18)+`<g id="${k}s">${sk}${P(win,'#ffd98c','opacity=".9"')}</g>`+mist(k,300,340,380,40,.8)+`<g id="${k}t">${t}</g>`;
 b+=`<rect y="${H}" width="600" height="156" fill="url(#${k}w)"/>`;
 // the low white bridge
 const br=P('M150 412Q300 344 450 412L450 420H424Q300 372 176 420H150Z','#e9dfcb')+P('M176 420Q300 372 424 420L416 420Q300 380 184 420Z','#8b8a80')+L('M150 400Q300 332 450 400','#fbf4e2',3.500);
 let rail='';for(let i=0;i<=26;i++){const u=i/26,a=q([150,400],[300,332],[450,400],u),c=q([150,412],[300,344],[450,412],u);rail+=`M${f(a[0])} ${f(a[1])}V${f(c[1])}`}
 b+=clip(k,H,mirror([k+'s',k+'t'],H,.55,.4)+ripples(r,H,100,40,['#ffd9a0','#a9dad4']));
 b+=`<g opacity=".3" transform="translate(0 840) scale(1 -1)">${br}</g>`+br+L(rail,'#fbf4e2',2);
 b+=P('M-5 565V452Q70 432 130 476T210 565ZM605 565V446Q540 430 476 478T400 565Z','#1c3a30');
 b+=leafy(r,40,486,236,RED,'#2a1a18')+leafy(r,566,488,248,ORG,'#2a1a18');
 let lv='';for(let i=0;i<50;i++){const x=r()<.5?r()*150:450+r()*150;lv+=circ(x,482+r()*70,1.500+r()*1.800)}b+=P(lv,'#e58a3a','opacity=".85"');
 return wrap(defs(k,[[0,'#12304a'],[.5,'#47778a'],[.78,'#efae7d'],[1,'#f8d6a0']],lg(k+'w',[0,'#3a8088'],[1,'#0b303b'])),b)}

function glacierBay(){const k='pca-',r=seeded(63),H=392;
 let m=P(`M-10 ${H}V230L50 176L96 212L150 140L214 214L262 180L330 236L392 168L452 218L510 150L560 196L610 172V${H}Z`,'#4a7f8b','opacity=".8"');
 const lft=P(`M-10 ${H}V214L46 158L92 120L132 170L176 232L198 304L222 ${H}Z`,'#5c8f9a')+P(`M92 120L132 170L176 232L198 304L222 ${H}H124L108 300L128 244L104 190Z`,'#2f5f6e')+P('M92 120L46 158L10 196L30 194L44 214L58 190L70 218L84 186L104 214L104 190Z','#f6fbf9')+P('M92 120L104 190L104 214L122 200L132 226L144 206L162 224L166 222L132 170Z','#b4d0d6');
 const rgt=P(`M610 ${H}V196L560 146L516 104L470 160L430 232L408 304L388 ${H}Z`,'#578a95')+P(`M516 104L560 146L610 196V${H}H496L510 310L494 250L524 190Z`,'#2b5a69')+P('M516 104L470 160L442 206L464 194L472 216L488 188L496 220L512 190L524 190Z','#f6fbf9')+P('M516 104L524 190L522 214L540 192L550 220L566 196L580 218L596 200L610 212V196L560 146Z','#b0cdd4');
 // the river of ice comes round the mountains and ends in a blue cliff in the sea
 m+=P(`M276 196Q300 188 318 196Q326 218 368 236Q430 256 470 310L440 ${H}H160L130 310Q170 262 236 244Q280 230 276 196Z`,'#eaf5f5')+P(`M318 196Q326 218 368 236Q430 256 470 310L440 ${H}H318Q344 320 316 280Q296 240 306 193Z`,'#b9d9e1');
 for(const d of['M282 196Q286 240 238 272Q206 300 214 356','M292 194Q296 246 264 288Q240 326 246 356','M301 193Q302 250 296 292Q278 330 280 356','M309 194Q312 246 336 284Q328 330 318 356','M314 196Q324 238 372 270Q376 320 352 356'])m+=L(d,'#6fa7b8',2.600,'opacity=".7"');
 for(let i=0;i<34;i++){const y=262+i*2.900,w=52+i*1.4;m+=L(`M${f(300-w+r()*w*1.7)} ${f(y)}q${f(8+i*.3)} 4 ${f(16+i*.6)} 0`,'#7fb4c3',1.300,'opacity=".6"')}
 let cl='';for(let x=130;x<472;x+=8){const h=30+r()*12;cl+=P(`M${x} ${H}V${f(H-h)}l${f(2+r()*3)} ${f(-3-r()*6)}l${f(4)} ${f(3+r()*4)}V${H}Z`,['#8fd0de','#b9e6ec','#5fb0c6','#d9f3f4'][Math.floor(r()*4)])}m+=cl+lft+rgt;
 let b=sky(k)+stars(r,70,200);
 for(const [d,c,o]of[['M-10 120Q120 40 250 96T480 70T610 30V96Q540 130 440 128T240 152T-10 190Z','#7ff0c4',.3],['M-10 90Q150 20 290 70T610 0V34Q500 100 400 96T200 112T-10 138Z','#a6f5d5',.28]])b+=P(d,c,`opacity="${o}" filter="url(#${k}blur)"`);
 b+=`<g id="${k}m">${m}</g>`+mist(k,300,384,360,16,.7)+`<rect y="${H}" width="600" height="170" fill="url(#${k}w)"/>`+clip(k,H,mirror([k+'m'],H,.6,.36)+ripples(r,H,140,42,['#c8f2ee','#7fd0cf']));
 for(const [x,y,z]of[[120,424,1.100],[470,430,1.300],[330,416,.7],[60,470,1.500],[545,480,1.100],[250,440,.8]])b+=`<g transform="translate(${x} ${y}) scale(${z})">`+P('M-30 2L-22 -9L-8 -13L2 -20L14 -10L28 -6L32 2Z','#eef9f8')+P('M2 -20L14 -10L28 -6L32 2H4L8 -8Z','#9fd3de')+P('M-30 2H32L24 9H-20Z','#4fa5b6','opacity=".7"')+'</g>';
 return wrap(defs(k,[[0,'#0a2338'],[.6,'#22667a'],[1,'#9fd6d2']],lg(k+'w',[0,'#3a94a0'],[1,'#08303f'])),b)}

function wheat(){const k='pcw-',r=seeded(74),H=316;
 let b=sky(k)+stars(r,40,130);
 b+=halo(k,414,286,280,200,1.500)+`<circle cx="414" cy="262" r="46" fill="#ffe7ae"/>`;
 for(const [x,y,w]of[[120,150,120],[300,112,90],[500,176,110],[210,206,100]])b+=P(`M${x-w} ${y}Q${x-w*.5} ${y-13} ${x} ${y-9}T${x+w} ${y}Q${x} ${y+7} ${x-w} ${y}Z`,'#f7c79b','opacity=".5"');
 b+=P(`M-5 ${H+4}Q150 296 320 308T605 302V${H+30}H-5Z`,'#5b6a4c')+P(`M-5 ${H}Q300 298 605 ${H-2}V565H-5Z`,'#d39a3a');
 // rows of the field, all to one point
 for(let i=-15;i<=15;i+=2)b+=P(`M300 ${H-8}L${300+i*62} 565H${300+(i+1)*62}Z`,i%4===1||i%4===-3?'#b97f2c':'#c48a30','opacity=".75"');
 b+=P(`M-5 ${H}Q300 298 605 ${H-2}V${H+12}Q300 306 -5 ${H+14}Z`,'#f0c665','opacity=".7"');
 // the grain elevator and the silos
 b+=P('M126 320V214L150 188L174 214V320Z','#b5432f')+P('M150 188L174 214V320H156V196Z','#7a2a24')+P('M120 216L150 182L180 216L174 218L150 192L126 218Z','#3b2a2b')+P('M174 320V262H226V320Z','#a03a2a')+P('M174 262L200 244H232L226 262Z','#3b2a2b')+`<rect x="136" y="292" width="17" height="28" fill="#f2dfc0"/><rect x="142" y="222" width="11" height="13" fill="#ffd98c"/><rect x="186" y="276" width="10" height="12" fill="#ffd98c"/><rect x="206" y="276" width="10" height="12" fill="#ffd98c"/>`;
 for(const x of[78,100])b+=P(`M${x-10} 320V262Q${x} 248 ${x+10} 262V320Z`,'#cfd6cd')+P(`M${x+2} 320V255Q${x+7} 256 ${x+10} 262V320Z`,'#8b9a99')+L(`M${x-10} 276H${x+10}M${x-10} 292H${x+10}M${x-10} 307H${x+10}`,'#7f8d8c',1);
 b+=leafy(r,252,322,54,GRN)+leafy(r,48,324,60,GRN);
 // the ears in front
 const id=k+'ear';let ear='';for(let i=0;i<7;i++){const y=-i*10;ear+=P(`M0 ${y}Q-12 ${y-5} -9 ${y-17}Q0 ${y-12} 0 ${y}Z`,'#f8d67c')+P(`M0 ${y}Q12 ${y-5} 9 ${y-17}Q0 ${y-12} 0 ${y}Z`,'#c98c2e')+L(`M-8 ${y-15}l-7 -17M8 ${y-15}l7 -17`,'#f3cf7a',1)}ear+=P('M0 -66Q-6 -76 0 -88Q6 -76 0 -66Z','#fbe39a')+L('M0 -84V-106','#f3cf7a',1);
 b+=`<defs><g id="${id}">${L('M0 0Q3 90 0 220','#a8772a',3)}${P('M1 80Q26 50 44 58Q22 66 1 96Z','#a8772a')}${ear}</g></defs>`;
 for(let row=0;row<3;row++)for(let i=0;i<17;i++){const x=i*37-8+r()*18+row*9,z=[.42,.6,.85][row],mid=Math.abs(x-300)/300,y=[404,448,500][row]-mid*mid*[10,32,70][row]+r()*18;b+=`<use href="#${id}" transform="translate(${f(x)} ${f(y)}) rotate(${f(-10+r()*20)}) scale(${z})"/>`}
 return wrap(defs(k,[[0,'#1b3a55'],[.25,'#5e7f8f'],[.5,'#f0a76c'],[1,'#fbd896']]),b)}

function maple(){const k='pcq-',r=seeded(85);
 let b=sky(k)+stars(r,45,150)+moon(k,102,88,18);
 b+=P('M0 330Q110 240 230 280T430 250T600 290V560H0Z','#47727a')+P('M0 350Q160 290 320 316T600 306V560H0Z','#8a4a35');
 let far='';for(let i=0;i<30;i++)far+=leafy(r,i*21-6+r()*8,352+r()*12,56+r()*26,[RED,ORG,GOLD,RED,ORG][i%5]);b+=far+mist(k,300,356,360,22,.7);
 b+=P('M-5 565V376Q150 350 320 364T605 356V565Z','#7d4a2c')+P('M-5 565V424Q160 398 330 414T605 404V565Z','#5a3324');
 // the sugar shack
 b+=halo(k,318,372,150,80,1)+P('M246 396V340H352V396Z','#8a5a3a')+P('M352 396V340L394 334V386Z','#4f3226');for(const y of[350,360,370,380,390])b+=L(`M246 ${y}H352`,'#6a4129',1.200);
 b+=P('M236 344L264 304H372L362 344Z','#5b6f74')+P('M362 344L372 304L402 338Z','#2f474f')+P('M296 306V290H330V306Z','#7a4f35')+P('M290 292L300 280H326L336 292Z','#465b61')+arch(300,396,24,40,`url(#${k}glow)`)+`<rect x="258" y="354" width="19" height="18" fill="url(#${k}glow)"/><rect x="322" y="354" width="19" height="18" fill="url(#${k}glow)"/>`+L('M267.500 354V372M258 363H277M331.500 354V372M322 363H341','#5a3524',1.500);
 b+=P('M304 280Q290 256 312 240T306 200Q330 214 322 240T322 280Z','#fff3e0',`opacity=".4" filter="url(#${k}blur)"`);
 b+=P('M276 400Q250 440 300 470T270 565H372Q340 510 356 474T322 400Z','#c28a55','opacity=".6"');
 b+=leafy(r,196,414,150,GOLD)+leafy(r,430,410,160,RED);
 // two old maples in front, each with its bucket
 const trunk=(x,w,dir)=>{let s=P(`M${x-w*.95} 565Q${x-w*.5} 500 ${x-w*.48} 420L${x-w*.44} 250Q${x-w*.6} 190 ${x-w*1.5} 120L${x-w*1.2} 108Q${x-w*.2} 170 ${x} 210Q${x+w*.4} 150 ${x+w*1.5} 104L${x+w*1.7} 118Q${x+w*.6} 190 ${x+w*.46} 252L${x+w*.5} 420Q${x+w*.55} 500 ${x+w*1.050} 565Z`,'#6b4634');
  s+=P(`M${x+w*.05} 565L${x+w*.08} 300Q${x+w*.1} 220 ${x+w*1.6} 112L${x+w*1.7} 118Q${x+w*.6} 190 ${x+w*.46} 252L${x+w*.5} 420Q${x+w*.55} 500 ${x+w*1.050} 565Z`,'#3b2623');
  for(let i=0;i<13;i++){const xx=x-w*.4+r()*w*.8,y=230+r()*230;s+=L(`M${f(xx)} ${f(y)}q${f(-3+r()*6)} ${f(18)} ${f(-2+r()*4)} ${f(30+r()*26)}`,i%3?'#2f1e1c':'#93674a',1.800,'opacity=".7" stroke-linecap="round"')}return s};
 const bucket=(x,y)=>L(`M${x-20} ${y-6}Q${x} ${y-34} ${x+20} ${y-6}`,'#dfe9e6',2)+P(`M${x-10} ${y-26}h16v5h-5v5h-5v-5h-6Z`,'#cfdcda')+P(`M${x-21} ${y-6}H${x+21}L${x+16} ${y+38}H${x-16}Z`,'#c4d3d2')+P(`M${x+4} ${y-6}H${x+21}L${x+16} ${y+38}H${x+3}Z`,'#73898d')+P(`M${x-21} ${y-6}H${x-14}L${x-11} ${y+38}H${x-16}Z`,'#f2f8f5')+`<ellipse cx="${x}" cy="${y-6}" rx="21" ry="5.500" fill="#eef5f2"/><ellipse cx="${x}" cy="${y-5.500}" rx="17.500" ry="4" fill="#d98a2b"/>`+P(`M${x+2} ${y-17}q4 6 0 8q-4 -2 0 -8Z`,'#f6b64e')+L(`M${x-19.500} ${y+8}Q${x} ${y+13} ${x+19.500} ${y+8}M${x-17.500} ${y+26}Q${x} ${y+31} ${x+17.500} ${y+26}`,'#8ba0a2',1.300);
 b+=trunk(82,46)+trunk(530,42)+crown(r,66,98,160,92,RED,6.5,15)+crown(r,544,92,150,90,ORG,6.5,15)+bucket(88,346)+bucket(526,352);
 // maple leaves on the ground and in the air
 const leaf='M0 -12L3 -6L7 -8L6 -2L12 -3L9 2L11 4L4 6L5 9L0.800 7.500L0 13L-0.800 7.500L-5 9L-4 6L-11 4L-9 2L-12 -3L-6 -2L-7 -8L-3 -6Z';b+=`<defs><path id="${k}l" d="${leaf}"/></defs>`;
 for(let i=0;i<44;i++){const air=i<9,x=air?180+r()*240:r()*600,y=air?150+r()*150:436+r()*116;b+=`<use href="#${k}l" transform="translate(${f(x)} ${f(y)}) rotate(${f(r()*360)}) scale(${f(.55+r()*.6)} ${f(air?.8:.45)})" fill="${['#e2542f','#f08a35','#f7c04e','#b9332b'][i%4]}"/>`}
 return wrap(defs(k,[[0,'#142f49'],[.4,'#4a7787'],[.68,'#eba678'],[1,'#f7d39c']]),b)}

function baikal(){const k='pcb2-',r=seeded(96),H=300;
 let b=sky(k)+stars(r,65,190)+moon(k,108,92,19);
 b+=P(`M-5 ${H}V252L60 222L120 240L190 200L262 236L330 206L400 232L470 196L540 230L605 210V${H}Z`,'#5b93a1')+P(`M190 200L262 236L280 ${H}H214L200 240ZM330 206L400 232L420 ${H}H350L338 246ZM470 196L540 230L560 ${H}H494L480 240Z`,'#3d7484')+P('M190 200L160 218L176 216L190 228L204 212L220 226L236 222ZM330 206L304 220L320 220L334 232L346 216L366 228L374 222ZM470 196L440 214L456 212L472 228L486 212L504 224L516 218ZM60 222L38 234L62 238L90 232Z','#eef8f6');
 b+=mist(k,300,296,380,20,.9)+`<rect y="${H}" width="600" height="260" fill="url(#${k}w)"/>`;
 // the ice: clear blue plates, white cracks running to the horizon
 const pr=(u,v)=>[300+u*(40+v*v*620),H+v*v*262];const nodes=[];const R=9,Cc=9;for(let i=0;i<=R;i++){nodes.push([]);for(let j=0;j<=Cc;j++){const v=Math.min(1,(i+(i&&i<R?(r()-.5)*.7:0))/R*.96+.04),u=(j-Cc/2)/Cc*3+(r()-.5)*.26/(v+.25)*.6;nodes[i].push(pr(u,v))}}
 let cr='',cr2='';for(let i=0;i<R;i++)for(let j=0;j<Cc;j++){const a=nodes[i][j],c=nodes[i][j+1],d=nodes[i+1][j+1],e=nodes[i+1][j];if(r()<.45)b+=P(`M${a.map(f).join(' ')}L${c.map(f).join(' ')}L${d.map(f).join(' ')}L${e.map(f).join(' ')}Z`,r()<.5?'#7fe0e0':'#063a52',`opacity="${f(.1+r()*.16)}"`);const jag=(p,o)=>`M${f(p[0])} ${f(p[1])}L${f((p[0]*2+o[0])/3+(r()-.5)*i*2)} ${f((p[1]*2+o[1])/3+(r()-.5)*i)}L${f((p[0]+o[0]*2)/3+(r()-.5)*i*2)} ${f((p[1]+o[1]*2)/3)}L${f(o[0])} ${f(o[1])}`;if(r()<.85)(i>4?cr+=jag(a,e):cr2+=jag(a,e));if(r()<.65)(i>4?cr+=jag(a,c):cr2+=jag(a,c))}
 b+=L(cr2,'#d9f7f5',1.100,'opacity=".7"')+L(cr,'#9fe9ea',5,'opacity=".25"')+L(cr,'#f1fffd',1.900,'opacity=".85"');
 let bub='';for(let i=0;i<46;i++){const x=r()*600,y=430+r()*120;bub+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(3+r()*8)}" ry="${f(1.200+r()*2.500)}"/>`}b+=`<g fill="#e6fdfb" opacity=".35">${bub}</g>`;
 // the rock cape
 const rock=P('M296 344L306 286L322 262L334 214L350 184L366 162L380 178L392 206L406 214L420 190L436 158L452 132L470 150L482 188L500 210L514 252L540 280L562 312L584 344Z','#a77f66')+P('M366 162L380 178L392 206L406 214L402 262L416 344H372L380 280L366 226ZM452 132L470 150L482 188L500 210L514 252L540 280L562 312L584 344H474L484 270L462 212Z','#5c4b4b');
 let rk='';for(const d of['M334 236L350 262L342 310','M352 206L360 250L354 330','M424 212L436 262L426 334','M446 166L450 220L462 280L454 340','M500 236L508 290L528 340','M312 292L324 340'])rk+=L(d,'#4c3c3e',2.200,'opacity=".6"');
 const snow=P('M366 162L350 184L342 202L354 196L360 208L368 192L378 200L380 178ZM452 132L436 158L426 180L440 172L446 186L454 168L464 178L470 150ZM322 262L306 286L304 298L318 284L330 288ZM500 210L496 226L508 238L514 252Z','#f4fbfa');
 b+=`<g opacity=".3" transform="translate(0 550) scale(1 -.6)">${rock}</g>`+rock+rk+snow+P('M280 348Q360 330 440 340T600 338V350Q440 360 280 348Z','#f1fbfa');
 // blocks of clear ice standing up
 for(const [x,y,z]of[[96,410,1.250],[168,374,.7],[250,430,.75],[44,366,.55]])b+=`<g transform="translate(${x} ${y}) scale(${z})">`+P('M-40 0L-22 -58L2 -74L6 -8L-6 6Z','#8fe6e6','opacity=".9"')+P('M2 -74L22 -50L30 2L-6 6L6 -8Z','#2f9fb0','opacity=".9"')+P('M12 4L26 -36L48 -28L54 4Z','#bff5f2','opacity=".9"')+P('M48 -28L54 4H34L38 -32Z','#4fb6c2')+L('M-40 0L-22 -58L2 -74L22 -50L30 2M2 -74L6 -8','#f4fffd',1.800)+P('M-46 2Q0 -6 62 4Q10 14 -46 2Z','#eefcfb','opacity=".85"')+'</g>';
 return wrap(defs(k,[[0,'#0c2440'],[.35,'#2f7089'],[.55,'#f0b893'],[1,'#fbe0bd']],lg(k+'w',[0,'#8fdedd'],[.25,'#2f9aae'],[1,'#063550'])),b)}

function kamchatka(){const k='pck-',r=seeded(107),H=412;
 const cone=(x,y,w,h,cr,c1,c2,smoky)=>{const L0=x-w,Rr=x+w,t=y-h;let s=P(`M${L0} ${y}Q${x-w*.36} ${y-h*.42} ${x-cr} ${t}L${x-cr*.4} ${t+5}L${x+cr*.3} ${t+2}L${x+cr} ${t+3}Q${x+w*.36} ${y-h*.42} ${Rr} ${y}Z`,c1)+P(`M${x+cr*.1} ${t+3}L${x+cr} ${t+3}Q${x+w*.36} ${y-h*.42} ${Rr} ${y}H${x+w*.2}Q${x+w*.16} ${y-h*.5} ${x+cr*.1} ${t+3}Z`,c2);
  const side=u=>q([x-cr,t],[x-w*.36,y-h*.42],[L0,y],u),sr=u=>q([x+cr,t+3],[x+w*.36,y-h*.42],[Rr,y],u);let a=side(.5),e=sr(.46);let p=`M${x-cr} ${t}`;for(let i=1;i<=6;i++)p+=`L${side(i/12).map(f).join(' ')}`;let n=8;for(let i=1;i<n;i++){const xx=a[0]+(x+cr*.1-a[0])*i/n;p+=`L${f(xx)} ${f(a[1]-(i%2?h*.17+i*2:-h*.05-i*1.500))}`}p+=`L${x+cr*.1} ${t+3}Z`;s+=P(p,'#f3faf8');
  let p2=`M${x+cr*.1} ${t+3}L${x+cr} ${t+3}`;for(let i=1;i<=6;i++)p2+=`L${sr(.46*i/6).map(f).join(' ')}`;for(let i=1;i<n;i++){const xx=e[0]+(x+cr*.1-e[0])*i/n;p2+=`L${f(xx)} ${f(e[1]-(i%2?h*.16+(n-i):-h*.03))}`}s+=P(p2+'Z','#a9c8d0');
  return s};
 let m=P(`M-5 ${H}V330Q100 300 200 330T420 318T605 330V${H}Z`,'#3e7180');
 m+=cone(120,372,190,170,13,'#5c8d99','#38697a')+cone(508,370,150,136,11,'#5c8d99','#38697a')+mist(k,300,360,360,24,.8);
 m+=cone(322,404,300,286,20,'#6b7f88','#34505e');
 // the glowing crater and a thread of lava
 m+=`<ellipse cx="322" cy="119" rx="19" ry="4" fill="#ffb45a"/>`+L('M318 120Q312 146 320 168T312 214T322 250','#e2542f',5,'stroke-linecap="round"')+L('M318 120Q312 146 320 168T312 214T322 250','#ffd27a',2,'stroke-linecap="round"');
 let b=sky(k)+stars(r,65,220)+moon(k,96,86,18);
 b+=halo(k,322,112,120,90,1.300);
 const puff=(c,o,dx,z)=>{let p='';for(let i=0;i<22;i++){const u=i/21;p+=circ(326+dx+u*u*210+(r()-.5)*24*u,112-u*70-Math.sin(u*3)*12+(r()-.5)*12*u,(7+u*28)*z)}return P(p,c,`opacity="${o}"`)};
 b+=puff('#5d7f8b',1,6,1)+puff('#a3bcc0',.95,-1,.8)+puff('#e9efe8',.8,-6,.5)+P(circ(328,110,11)+circ(338,102,10),'#ffba7a','opacity=".75"');
 let tr='';for(let i=0;i<46;i++)tr+=leafy(r,i*13.500-4+r()*8,H+2,26+r()*20,i%4===0?GOLD:GRN);
 b+=`<g id="${k}m">${m}</g><g id="${k}t">${P(`M-5 ${H}V400Q300 388 605 400V${H}Z`,'#1a4640')}${tr}</g><rect y="${H}" width="600" height="150" fill="url(#${k}w)"/>`+clip(k,H,mirror([k+'m',k+'t'],H,.5,.36)+ripples(r,H,110,40,['#bfeee6','#ffcf9a']));
 return wrap(defs(k,[[0,'#10273f'],[.5,'#3b7484'],[.8,'#eaa883'],[1,'#f5cfa2']],lg(k+'w',[0,'#38828c'],[1,'#082f3c'])),b)}

function fort(){const k='pcj-',r=seeded(118);
 let b=sky(k)+stars(r,55,180)+moon(k,92,92,18);
 b+=P('M-5 330L40 240L92 206L140 246L196 188L250 238L300 210L356 172L410 230L462 196L520 244L566 212L605 246V360H-5Z','#5d8f9b')+P('M92 206L140 246L160 340H112L100 256ZM196 188L250 238L262 340H214L206 244ZM356 172L410 230L424 340H372L366 232ZM462 196L520 244L532 340H482L472 250Z','#3b6d7c')+P('M92 206L58 230L76 228L88 244L100 224L114 238L126 234ZM196 188L162 216L180 214L194 234L208 212L224 230L236 226ZM356 172L322 194L342 194L354 214L370 192L386 216L398 218ZM462 196L432 214L448 214L462 230L476 212L492 226L502 230ZM566 212L540 230L560 230L580 226Z','#f1f8f5')+mist(k,300,330,360,30,.7);
 b+=P('M-5 565V346Q140 330 300 338T605 334V565Z','#c08d58')+halo(k,300,300,320,140,1);
 const mer=(x0,x1,y,c,w=9,h=8,g=5)=>{let p='';for(let x=x0;x<x1-w*.5;x+=w+g)p+=`M${f(x)} ${y+1}v${-h}h${w}v${h}Z`;return P(p,c)};
 // a tower of three storeys with curved roofs
 const pav=(x,y,w,n)=>{let s='',yy=y,ww=w;for(let i=0;i<n;i++){const h=w*.24;s+=P(`M${f(x-ww/2)} ${yy}v${f(-h)}h${f(ww)}v${f(h)}Z`,'#8f3426')+P(`M${f(x+ww*.12)} ${yy}v${f(-h)}h${f(ww*.38)}v${f(h)}Z`,'#5e221f');for(let j=0;j<5;j++)s+=`<rect x="${f(x-ww*.42+j*ww*.18)}" y="${f(yy-h*.78)}" width="${f(ww*.11)}" height="${f(h*.7)}" fill="url(#${k}glow)"/>`;
   const ry=yy-h,o=ww*.17,rh=w*.17;s+=P(`M${f(x-ww/2-o)} ${f(ry-3)}Q${f(x-ww/2-o*.1)} ${f(ry+1)} ${f(x-ww/2+o*.3)} ${f(ry+2)}H${f(x+ww/2-o*.3)}Q${f(x+ww/2+o*.1)} ${f(ry+1)} ${f(x+ww/2+o)} ${f(ry-3)}Q${f(x+ww*.42)} ${f(ry-rh*.5)} ${f(x+ww*.36)} ${f(ry-rh)}H${f(x-ww*.36)}Q${f(x-ww*.42)} ${f(ry-rh*.5)} ${f(x-ww/2-o)} ${f(ry-3)}Z`,'#3f6a68')+P(`M${f(x+ww*.1)} ${f(ry+2)}H${f(x+ww/2-o*.3)}Q${f(x+ww/2+o*.1)} ${f(ry+1)} ${f(x+ww/2+o)} ${f(ry-3)}Q${f(x+ww*.42)} ${f(ry-rh*.5)} ${f(x+ww*.36)} ${f(ry-rh)}H${f(x+ww*.08)}Z`,'#234847')+L(`M${f(x-ww/2-o)} ${f(ry-3)}Q${f(x-ww/2-o*.1)} ${f(ry+1)} ${f(x-ww/2+o*.3)} ${f(ry+2)}H${f(x+ww/2-o*.3)}Q${f(x+ww/2+o*.1)} ${f(ry+1)} ${f(x+ww/2+o)} ${f(ry-3)}`,'#e9b75a',1.600);yy=ry-rh+1;ww*=.8}
  return s+L(`M${f(x-ww*.45)} ${f(yy-2)}H${f(x+ww*.45)}`,'#e9c67a',4,'stroke-linecap="round"')};
 // the Great Wall going off to the mountains
 b+=P('M470 352Q540 330 530 312T605 286V300Q556 320 566 334T500 372Z','#b07c4c')+L('M470 350Q540 328 530 310T605 284','#f0c68e',2.500,'stroke-dasharray="6 4"')+P('M524 330V296H546V326Z','#c9935d')+P('M538 328V296H546V326Z','#7a5038')+mer(523,547,296,'#c9935d',5,5,3);
 // back wall and towers, then the front wall
 b+=pav(206,276,66,3)+pav(404,276,66,3)+P('M110 330V276H500V330Z','#b98352')+mer(110,500,276,'#b98352');
 b+=P('M66 400V318H534V400Z','#d8a468')+P('M330 400V318H534V400Z','#a87048')+mer(66,330,318,'#d8a468',11,10,6)+mer(338,534,318,'#a87048',11,10,6)+L('M66 330H534','#8a5a3a',2,'opacity=".6"');
 let br='';for(let i=0;i<60;i++)br+=`M${f(76+r()*440)} ${f(338+r()*56)}h${f(8+r()*12)}`;b+=L(br,'#85563a',1.300,'opacity=".5"');
 for(const [x,c,d]of[[66,'#e2b074','#9a663f'],[534,'#b98050','#6d4630']])b+=P(`M${x-32} 408L${x-26} 296H${x+26}L${x+32} 408Z`,c)+P(`M${x+4} 408V296H${x+26}L${x+32} 408Z`,d)+mer(x-27,x+27,296,c,9,9,5.500)+pav(x,288,32,1);
 b+=P('M244 408L250 300H350L356 408Z','#e2b074')+P('M310 408V300H350L356 408Z','#a87048')+mer(250,350,300,'#e2b074',10,9,5.500)+pav(300,292,78,3)+arch(300,408,42,62,'#5a3728')+arch(300,408,32,54,`url(#${k}glow)`);
 b+=P('M-5 565V404Q160 390 300 408T605 398V565Z','#a8713f')+P('M280 408H320Q330 470 400 565H190Q276 470 280 408Z','#dcae74','opacity=".75"')+P('M-5 565V452Q120 420 250 470T460 460T605 440V565Z','#7d5034','opacity=".8"');
 for(let i=0;i<24;i++){const x=r()*600,y=430+r()*100;b+=L(`M${f(x)} ${f(y)}q-4 -8 -8 -10M${f(x)} ${f(y)}q0 -9 1 -13M${f(x)} ${f(y)}q4 -8 8 -9`,'#4a4630',1.500,'opacity=".8"')}
 return wrap(defs(k,[[0,'#142d49'],[.35,'#487a8a'],[.6,'#eead80'],[1,'#f8d7a4']]),b)}

function lanterns(){const k='pcl-',r=seeded(129);
 let b=sky(k)+stars(r,55,260)+moon(k,470,96,20);
 b+=P('M0 400Q90 330 190 366T400 350T600 372V560H0Z','#2c4a60');
 // the lit pagoda and the old street roofs
 b+=halo(k,300,340,220,170,1)+P('M224 412H376L388 432H212Z','#8a5a4a')+P('M206 432H394L408 454H192Z','#6a4540')+P('M306 412H376L388 432H394L408 454H310Z','#3c2c36','opacity=".45"');let y=412,w=104;for(let i=0;i<6;i++){const h=26,o=16;b+=P(`M${300-w/2} ${y}v${-h}h${w}v${h}Z`,'#a8382c')+P(`M${f(300+w*.14)} ${y}v${-h}h${f(w*.36)}v${h}Z`,'#6d2424');for(let j=-1;j<=1;j++)b+=arch(300+j*w*.29,y-2,w*.16,18,`url(#${k}glow)`);const ry=y-h;b+=P(`M${300-w/2-o} ${ry-6}Q${300-w/2} ${ry+3} ${300-w/2+8} ${ry+3}H${300+w/2-8}Q${300+w/2} ${ry+3} ${300+w/2+o} ${ry-6}Q${300+w*.42} ${ry-9} ${300+w*.38} ${ry-14}H${300-w*.38}Q${300-w*.42} ${ry-9} ${300-w/2-o} ${ry-6}Z`,'#1f4a50')+L(`M${300-w/2-o} ${ry-6}Q${300-w/2} ${ry+3} ${300-w/2+8} ${ry+3}H${300+w/2-8}Q${300+w/2} ${ry+3} ${300+w/2+o} ${ry-6}`,'#f0b95a',1.800);y=ry-13;w*=.86}
 b+=P(`M${300-w*.42} ${y+1}L300 ${y-20}L${300+w*.42} ${y+1}Z`,'#1f4a50')+L(`M300 ${y-16}V${y-44}`,'#f0b95a',3)+`<circle cx="300" cy="${y-28}" r="4" fill="#ffd98c"/>`;
 const house=(x,wd,yy,h)=>{let s=P(`M${x} 565V${yy}h${wd}V565Z`,'#5c2a2a');for(let xx=x+12;xx<x+wd-18;xx+=26)s+=`<rect x="${xx}" y="${yy+14}" width="16" height="26" fill="url(#${k}glow)"/>`+L(`M${xx+8} ${yy+14}v26M${xx} ${yy+27}h16`,'#6b3226',1.300);return s+P(`M${x-20} ${yy-3}Q${x-4} ${yy+6} ${x+6} ${yy+6}H${x+wd-6}Q${x+wd+4} ${yy+6} ${x+wd+20} ${yy-3}Q${x+wd-4} ${yy-h*.5} ${x+wd-14} ${yy-h}H${x+14}Q${x+4} ${yy-h*.5} ${x-20} ${yy-3}Z`,'#17383f')+L(`M${x-20} ${yy-3}Q${x-4} ${yy+6} ${x+6} ${yy+6}H${x+wd-6}Q${x+wd+4} ${yy+6} ${x+wd+20} ${yy-3}`,'#d99a4a',1.500)};
 b+=house(-40,190,388,34)+house(450,190,384,34)+house(84,120,408,28)+house(396,110,410,28)+P('M-5 565V452H605V565Z','#23303a')+P('M210 452H390L470 565H130Z','#d98a52','opacity=".35"');
 // the big lanterns
 const lan=(x,yy,z)=>{const u=x<300?x/305:(x-300)/305,top=f(x<300?q([-5,30],[150,74],[300,40],u)[1]:q([300,40],[450,6],[605,28],u)[1]);let s=L(`M${x} ${top}V${yy-50*z}`,'#e9b75a',1.600)+halo(k,x,yy,92*z,84*z,1.200)+`<g transform="translate(${x} ${yy}) scale(${z})">`+P('M-22 -36Q-54 -30 -54 0T-22 36H22Q54 30 54 0T22 -36Z',`url(#${k}lan)`);for(const w2 of[42,26,9])s+=L(`M${-w2*.42} -36Q${-w2} -26 ${-w2} 0T${-w2*.42} 36M${w2*.42} -36Q${w2} -26 ${w2} 0T${w2*.42} 36`,'#8f1f1f',1.300,'opacity=".65"');
  s+=P('M-24 -44H24V-34H-24ZM-22 34H22V43H-22Z','#e9b34c')+P('M4 -44H24V-34H4ZM4 34H22V43H4Z','#a86f24')+L('M0 -50V-44','#e9b75a',2);
  s+=L('M0 -12V12M-12 0H12M-8.500 -8.500L8.500 8.500M8.500 -8.500L-8.500 8.500','#ffe39a',2.200,'opacity=".85"')+`<circle r="15" fill="none" stroke="#ffe39a" stroke-width="2" opacity=".85"/>`;
  s+=`<circle cy="48" r="4.500" fill="#ffd98c"/>`+P('M-7 52H7L9 84H-9Z','#c9302a');for(const o of[-5,-1.500,2,5.500])s+=L(`M${o} 54L${f(o*1.300)} 84`,'#f0b95a',1);return s+'</g>'};
 b+=L('M-5 30Q150 74 300 40T605 28','#c98a3e',1.500);
 b+=lan(208,112,.52,50)+lan(392,122,.52,36)+lan(156,268,.62,52)+lan(452,276,.6,36)+lan(82,150,1.050,42)+lan(524,176,1.120,30);
 // a branch of plum blossom
 b+=L('M-5 344Q60 326 104 344Q140 356 178 340M58 332Q80 306 110 302M104 344Q120 372 150 380','#3a2226',5,'stroke-linecap="round"');
 b+=`<defs><g id="${k}f">${[0,72,144,216,288].map(a=>`<ellipse cy="-6" rx="4.600" ry="5.600" transform="rotate(${a})"/>`).join('')}<circle r="2.400" fill="#ffd76a"/></g></defs>`;
 for(const [x,yy,z]of[[20,336,1.200],[44,328,.9],[74,316,1.100],[108,300,1.300],[92,340,1],[126,350,1.200],[152,346,.9],[180,338,1.250],[122,368,.9],[150,382,1.150],[6,350,.9]])b+=`<use href="#${k}f" transform="translate(${x} ${yy}) rotate(${x*7%72}) scale(${z})" fill="${x%4?'#f3a9bb':'#fbd3da'}"/>`;
 return wrap(defs(k,[[0,'#151f45'],[.45,'#48476e'],[.75,'#cf6f5c'],[1,'#f3ac74']],`<radialGradient id="${k}lan" cx=".42" cy=".5" r=".62"><stop offset="0" stop-color="#ffc468"/><stop offset=".35" stop-color="#f0563a"/><stop offset="1" stop-color="#a51d24"/></radialGradient>`),b)}

function manaus(){const k='pcz-',r=seeded(140),B=424;
 const PK=`url(#${k}pk)`,WH='#fbf1e2',WS='#c3ada4',GL=`url(#${k}glow)`;
 let b=sky(k)+stars(r,60,220)+moon(k,96,88,18);
 let fr='';for(let i=0;i<34;i++)fr+=leafy(r,i*19-8+r()*8,404,90+r()*46,GRN,'#1b2a24',1.100);b+=fr+halo(k,300,280,310,210,1.200);
 let s='';
 // the dome of green, blue and gold tiles
 s+=P('M236 206V182H364V206Z',WH)+P('M320 206V182H364V206Z',WS);for(let i=0;i<8;i++)s+=arch(247+i*15.200,204,8,17,GL);
 const D='M238 182Q236 112 300 92Q364 112 362 182Z';s+=`<clipPath id="${k}d"><path d="${D}"/></clipPath>`+P(D,'#2f8a6a')+`<g clip-path="url(#${k}d)">`;
 for(let j=0;j<9;j++)for(let i=-6;i<=6;i++){const x=300+(i+(j%2)/2)*11,y=182-j*10.500;s+=P(`M${f(x-5.500)} ${y}L${x} ${y-10}L${f(x+5.500)} ${y}L${x} ${y+4}Z`,['#f0c24a','#2d6fa3','#f0c24a','#1f5f52'][(i+j*2+24)%4])}
 for(const o of[-44,-23,0,23,44])s+=L(`M${300+o*1.350} 184Q${300+o*1.300} 116 300 90`,'#fbe6b0',2);
 s+=P('M300 92Q364 112 362 182H318Q330 124 300 92Z','#0c2030','opacity=".38"')+'</g>'+P('M290 94V78H310V94Z',WH)+arch(300,94,8,12,GL)+P('M286 79Q300 58 314 79Z','#e0a83e')+L('M300 68V54','#f3cd6c',2.400);
 // the body: two floors of columns, wings and the pediment
 s+=P(`M96 ${B}V262H504V${B}Z`,PK)+P(`M90 262H510V252H90Z`,WH)+P(`M420 262H510V252H420Z`,WS);
 for(const [y,h]of[[336,48],[412,52]])for(const x of[118,150,182,418,450,482])s+=arch(x,y,20,h+4,WH)+arch(x,y,13,h-3,GL)+L(`M${x} ${y}V${y-h+6}M${x-6} ${y-18}H${x+6}`,'#a5604e',1);
 s+=`<rect x="92" y="344" width="416" height="8" fill="${WH}"/>`;
 s+=P(`M206 ${B}V222H394V${B}Z`,PK)+P('M198 224H402L300 184Z',WH)+P('M218 219H382L300 192Z','#c9705f')+`<circle cx="300" cy="209" r="7" fill="#f3cd6c"/><rect x="198" y="222" width="204" height="9" fill="${WH}"/>`;
 for(let i=0;i<5;i++){const x=228+i*36;s+=arch(x,322,24,78,'#8a3f3c')+arch(x,322,18,72,GL)+arch(x,412,24,62,'#8a3f3c')+arch(x,412,18,57,GL)}
 for(let i=0;i<6;i++){const x=210+i*36;for(const [y0,y1]of[[232,326],[350,416]])s+=`<rect x="${x-5}" y="${y0}" width="10" height="${y1-y0}" fill="${WH}"/><rect x="${x+1.500}" y="${y0}" width="3.500" height="${y1-y0}" fill="${WS}"/><rect x="${x-8}" y="${y0-1}" width="16" height="5" fill="${WH}"/><rect x="${x-8}" y="${y1-4}" width="16" height="5" fill="${WH}"/>`}
 s+=`<rect x="198" y="326" width="204" height="6" fill="${WH}"/>`;let ba='';for(let x=202;x<400;x+=7)ba+=`M${x} 332h3v11h-3Z`;s+=P(ba,WH)+`<rect x="198" y="343" width="204" height="6" fill="${WH}"/>`;
 for(const x of[100,200,400,500])s+=P(`M${x-5} 252l2 -10q3 -8 6 0l2 10Z`,WH);
 s+=P(`M84 ${B+8}V414H516V${B+8}Z`,'#e6cdbb')+P(`M210 ${B+20}L222 414H378L390 ${B+20}Z`,WH)+L(`M219 ${B-4}H381M216 ${B+4}H384M213 ${B+12}H387`,'#b79c90',1.800);
 b+=s+P(`M-5 565V${B+6}Q300 ${B+26} 605 ${B+6}V565Z`,'#213f3e');
 // the wave pavement of the square
 let wv='';for(let j=0;j<6;j++){const y=450+j*20,a=6+j*2.500,w=42+j*9;wv+=`M${-60-j*13} ${y}`;for(let x=-60-j*13;x<640;x+=w)wv+=`q${f(w/4)} ${-a} ${f(w/2)} 0t${f(w/2)} 0`}b+=L(wv,'#e9d9c2',6,'opacity=".42"');
 b+=palm(44,470,250,'#10261f','#2f6a52',10,11)+palm(556,470,258,'#10261f','#2f6a52',-12,11)+palm(88,452,150,'#10261f','#2f6a52',-8,10)+palm(518,452,146,'#10261f','#2f6a52',8,10);
 return wrap(defs(k,[[0,'#10264a'],[.5,'#4a6d8a'],[.8,'#ee9f86'],[1,'#f8cfa0']],`<linearGradient id="${k}pk"><stop offset="0" stop-color="#eea08c"/><stop offset=".5" stop-color="#d67a6c"/><stop offset="1" stop-color="#93494c"/></linearGradient>`),b)}

function carnival(){const k='pcc-',r=seeded(151);
 let b=sky(k)+stars(r,40,150);
 b+=P('M-5 330Q40 300 70 306Q96 210 128 204Q162 206 178 300Q220 286 260 304T400 300Q440 262 480 286T605 280V565H-5Z','#3a2a63')+P('M128 204Q162 206 178 300L190 330H140Q150 250 128 204Z','#271c4b')+P('M-5 345Q200 318 400 330T605 322V565H-5Z','#1d2a4d')+lights(r,70,0,600,326,352)+halo(k,300,270,330,230,1.300);
 // paper streamers
 const st=(d,c)=>L(d,c,5,'stroke-linecap="round"');
 b+=st('M-5 40Q60 90 120 44T240 50','#f0416c')+st('M610 34Q540 92 480 46T360 52','#2bc4b6')+st('M10 -5Q30 60 6 120T34 214','#f8c53a')+st('M590 -5Q566 60 594 122T566 214','#8f5be8');
 const feather=(L0,a,c,c2,w=15)=>`<g transform="rotate(${a})">`+P(`M0 0C${-w} ${-L0*.35} ${-w} ${-L0*.8} 0 ${-L0}C${w} ${-L0*.8} ${w} ${-L0*.35} 0 0Z`,c)+P(`M0 0C${w} ${-L0*.35} ${w} ${-L0*.8} 0 ${-L0}Z`,'#10122e','opacity=".16"')+`<ellipse cy="${f(-L0*.76)}" rx="${f(w*.52)}" ry="${f(w*.78)}" fill="${c2}"/><ellipse cy="${f(-L0*.75)}" rx="${f(w*.26)}" ry="${f(w*.42)}" fill="#241a4e"/>`+L(`M0 0V${f(-L0*.62)}`,'#fff4d6',1.200,'opacity=".7"')+'</g>';
 const COL=['#f0416c','#f8a532','#2bc4b6','#8f5be8','#3aa0f0','#7bcf4a'];
 // a mask with a fan of feathers: a flat, empty carnival mask
 const mask=(x,y,z,rot,id,cA,cB,off,full)=>{let s=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${z})">`;const n=full?13:9,sp=full?150:110;
  for(let i=0;i<n;i++){const u=i/(n-1)-.5,L1=(full?176:120)-Math.abs(u)*(full?46:30);s+=feather(L1,u*sp,COL[(i+off)%6],COL[(i+off+2)%6],full?16:13)}
  const M='M0 -34C22 -48 62 -52 96 -34C100 -4 82 30 48 32C24 33 10 20 0 6C-10 20 -24 33 -48 32C-82 30 -100 -4 -96 -34C-62 -52 -22 -48 0 -34Z';
  const eye='M22 -6C32 -22 58 -24 72 -12C64 6 34 10 22 -6Z',eyeL='M-22 -6C-32 -22 -58 -24 -72 -12C-64 6 -34 10 -22 -6Z';
  s+=`<path d="${M}${eye}${eyeL}" fill-rule="evenodd" fill="#1a1440" transform="translate(3 5)" opacity=".5"/>`+P(eye+eyeL,'#2a1d52')+`<path d="${M}${eye}${eyeL}" fill="url(#${k}${id})" fill-rule="evenodd" stroke="#ffe08a" stroke-width="3.500"/>`+L(eye+eyeL,'#ffe08a',2.600);
  s+=L('M-88 -28Q-60 -42 -26 -30M88 -28Q60 -42 26 -30M-78 10Q-60 26 -36 22M78 10Q60 26 36 22','#fff4d6',2,'opacity=".85"');
  for(const [a,c]of[[-84,-12],[84,-12],[-14,8],[14,8],[-52,18],[52,18]])s+=`<circle cx="${a}" cy="${c}" r="3.600" fill="#fff4d6"/>`;
  s+=P('M0 -50L12 -32L0 -12L-12 -32Z',cA)+P('M0 -50L12 -32H0Z','#fff','opacity=".5"')+P('M0 -12L-12 -32H0Z','#000','opacity=".18"')+L('M0 -50L12 -32L0 -12L-12 -32Z','#ffe08a',2);
  return s+'</g>'};
 b+=mask(300,250,1.120,0,'m1','#f0416c','',0,true);
 // the samba drums
 const drum=(x,y,w,h,c,c2,cz)=>{const e=w*.16;let s=`<ellipse cx="${x}" cy="${y+e*.6}" rx="${f(w*.62)}" ry="${f(e*1.300)}" fill="#0c1030" opacity=".45"/>`+P(`M${x-w/2} ${y-h}V${y}A${w/2} ${f(e)} 0 0 0 ${x+w/2} ${y}V${y-h}Z`,c);
  const m=8;for(let i=0;i<m;i++){const a0=Math.PI*(i/m),a1=Math.PI*((i+1)/m),am=(a0+a1)/2,X=a=>x-Math.cos(a)*w/2,Y=a=>Math.sin(a)*e;s+=P(`M${f(X(a0))} ${f(y-h+Y(a0)+h*.16)}L${f(X(a1))} ${f(y-h+Y(a1)+h*.16)}L${f(X(am))} ${f(y+Y(am)-h*.14)}Z`,i%2?c2:cz)}
  s+=P(`M${f(x+w*.14)} ${f(y-h+e)}V${f(y+e)}Q${f(x+w/2)} ${f(y+e*.7)} ${x+w/2} ${y}V${y-h}Z`,'#0f1030','opacity=".28"')+P(`M${x-w/2} ${y-h}V${y}Q${f(x-w*.47)} ${f(y+e*.4)} ${f(x-w*.4)} ${f(y+e*.6)}V${f(y-h+e*.6)}Z`,'#fff','opacity=".25"');
  for(const yy of[y-h,y-h*.03])s+=L(`M${x-w/2-2} ${f(yy)}A${w/2+2} ${f(e)} 0 0 0 ${x+w/2+2} ${f(yy)}`,'#8d9bb0',9)+L(`M${x-w/2-2} ${f(yy-1.500)}A${w/2+2} ${f(e)} 0 0 0 ${x+w/2+2} ${f(yy-1.500)}`,'#eef3f6',4);
  for(let i=1;i<6;i++){const a=Math.PI*i/6,X=x-Math.cos(a)*w/2,Y=Math.sin(a)*e;s+=L(`M${f(X)} ${f(y-h+Y+6)}V${f(y+Y-4)}`,'#f3f6f7',1.500,'opacity=".8"')}
  return s+`<ellipse cx="${x}" cy="${y-h}" rx="${w/2+2}" ry="${f(e)}" fill="#eef3f6"/><ellipse cx="${x}" cy="${y-h}" rx="${w/2-4}" ry="${f(e-3)}" fill="#fdf3dc"/><ellipse cx="${f(x+w*.1)}" cy="${y-h+1}" rx="${f(w*.33)}" ry="${f(e*.55)}" fill="#e6cfa8" opacity=".6"/>`};
 b+=P('M-5 565V412Q300 392 605 412V565Z','#2a1c4e')+halo(k,300,440,330,70,1.200);
 b+=drum(114,412,150,112,'#f8a532','#f0416c','#2bc4b6')+drum(488,412,152,116,'#2bc4b6','#8f5be8','#f8c53a')+drum(300,424,122,76,'#f0416c','#f8c53a','#3aa0f0');
 b+=L('M262 350L356 326M340 352L250 322','#e6b06a',5,'stroke-linecap="round"')+`<circle cx="356" cy="326" r="8" fill="#fff4d6"/><circle cx="250" cy="322" r="8" fill="#fff4d6"/>`;
 b+=mask(106,282,.62,-12,'m2','#2bc4b6','',2,false)+mask(496,278,.62,12,'m3','#f8a532','',4,false);
 for(let i=0;i<80;i++){const y=r()*540;b+=`<rect x="${f(r()*600)}" y="${f(y)}" width="${f(4+r()*4)}" height="${f(3+r()*7)}" rx="1" fill="${COL[i%6]}" transform="rotate(${f(r()*40-20)} 300 280)" opacity="${f(.7+r()*.3)}"/>`}
 const gr=(id,a,c,d)=>`<linearGradient id="${k}${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
 return wrap(defs(k,[[0,'#1c1547'],[.4,'#5a2d7c'],[.7,'#d0507a'],[1,'#f9a765']],gr('m1','#ffe08a','#f8a532','#d8406a')+gr('m2','#8ff0dc','#2bb4c4','#3a5bd0')+gr('m3','#ff9fc0','#e0417c','#7a3ac0')),b)}

function pinnacles(){const k='pcp-',r=seeded(162);
 let b=sky(k);
 // the Milky Way
 let g='';for(let i=0;i<9;i++)g+=`<ellipse cx="${f(150+i*46)}" cy="${f(250-i*27)}" rx="${f(60+r()*30)}" ry="${f(22+r()*14)}" transform="rotate(-30 ${f(150+i*46)} ${f(250-i*27)})" fill="${i%2?'#bfe6e6':'#f3c9b4'}" opacity=".14"/>`;b+=`<g filter="url(#${k}blur)">${g}</g>`;
 let sd='';for(let i=0;i<150;i++){const u=r();sd+=circ(110+u*430+(r()-.5)*70,272-u*250+(r()-.5)*70,.5+r()*1.100)}b+=P(sd,'#fffbe8','opacity=".85"')+stars(r,80,260)+moon(k,92,92,18);
 b+=P('M-5 340Q120 306 260 326T605 312V400H-5Z','#7a6a5c')+P('M-5 565V350Q150 330 330 342T605 334V565Z','#d9a552');
 b+=mist(k,300,340,360,16,.5);
 const pil=(x,y,w,h,j)=>{const a=[],n=5;let l=`M${f(x-w/2)} ${y}`;const lf=[],rt=[];for(let i=1;i<=n;i++){const u=i/n,ww=w/2*(1-u*u*.62);lf.push([x-ww+(r()-.5)*w*.12,y-h*u*(i===n?.95:.93)]);rt.push([x+ww+(r()-.5)*w*.12,y-h*u*(i===n?.88:.93)])}
  const tip=[x-w*.06+(r()-.5)*w*.16,y-h];const cv=pp=>pp.map(p=>`L${f(p[0])} ${f(p[1])}`).join('');
  let s=P(`M${f(x-w*.3)} ${y-1}L${f(x+w*.5)} ${y-3}L${f(x+w*.5+h*.95)} ${f(y+h*.2)}L${f(x+h*.8)} ${f(y+h*.24)}Z`,'#8a5a30','opacity=".5"');
  s+=P(l+cv(lf)+`Q${f(tip[0]-w*.12)} ${f(tip[1])} ${f(tip[0])} ${f(tip[1])}Q${f(tip[0]+w*.14)} ${f(tip[1])} `+cv(rt.reverse()).slice(1)+`L${f(x+w*.56)} ${y}Q${x} ${f(y+w*.12)} ${f(x-w/2)} ${y}Z`,'#f0cf94');
  const c=[[x+w*.08,y+w*.05],[x+w*.02,y-h*.25],[x+w*.12,y-h*.48],[x,y-h*.72],[tip[0]+w*.03,tip[1]]];
  s+=P('M'+c.map(p=>p.map(f).join(' ')).join('L')+`Q${f(tip[0]+w*.14)} ${f(tip[1])} `+cv(rt).slice(1)+`L${f(x+w*.56)} ${y}Z`,'#a2703f');
  for(let i=0;i<3;i++){const yy=y-h*(.2+i*.22+r()*.06),ww=w/2*(1-(.2+i*.22)**2*.62)*.92;s+=L(`M${f(x-ww)} ${f(yy)}Q${f(x-ww*.3)} ${f(yy+w*.1)} ${f(x+ww*.02)} ${f(yy+w*.02)}`,'#c99a5a',1.600)+L(`M${f(x+ww*.2)} ${f(yy+w*.04)}L${f(x+ww*.85)} ${f(yy-w*.02)}`,'#7a5030',1.600)}
  s+=P(`M${f(x-w*.72)} ${y+2}Q${x} ${f(y-w*.16)} ${f(x+w*.72)} ${y+2}Q${x} ${f(y+w*.2)} ${f(x-w*.72)} ${y+2}Z`,'#e6b765');
  return s};
 const ps=[];for(let i=0;i<30;i++){const y=350+r()*26,z=(y-335)/60;ps.push([r()*600,y,8+z*16,18+z*52+r()*14])}
 for(const p of[[160,398,42,112],[352,392,38,96],[252,408,34,70],[60,424,60,168],[448,418,64,206],[552,410,46,128],[306,446,46,92],[190,470,56,84],[528,486,72,96]])ps.push(p);
 ps.sort((a,c)=>a[1]-c[1]);for(const p of ps)b+=pil(...p);
 let rp='';for(let i=0;i<26;i++){const y=440+r()*115,x=r()*560;rp+=`M${f(x)} ${f(y)}q${f(16)} -5 ${f(34)} 0t${f(34)} 0`}b+=L(rp,'#b57c3a',1.600,'opacity=".5"');
 return wrap(defs(k,[[0,'#0b1e3c'],[.35,'#2c5f7c'],[.58,'#e59a78'],[1,'#f8cf98']]),b)}

function goldenGate(){const k='pcg-',r=seeded(173),H=366,Y0=352;
 const X=z=>647-457*z,at=(d,h,b=0)=>{const z=1/d;return [X(z)+b*34*z,Y0-h*z-b*5*z]};
 const R1='#d9583a',R2='#a33a2c',R3='#6d2827';
 let b=sky(k)+stars(r,55,190)+moon(k,470,96,19);
 b+=P('M-5 372V316Q60 290 120 306T250 326Q330 340 400 372Z','#3d6a78')+P('M605 372V262Q560 246 520 276T440 322T380 344V372Z','#5a6f5e')+P('M605 372V290Q560 300 520 330T450 372Z','#3a4f4b')+lights(r,46,0,250,322,352);
 b+=`<rect y="${H-6}" width="600" height="210" fill="url(#${k}w)"/>`;
 const line=(d0,d1,h,bk,n=24)=>{let p='';for(let i=0;i<=n;i++){const d=d0+(d1-d0)*i/n;p+=(i?'L':'M')+at(d,h(d),bk).map(f).join(' ')}return p};
 const top=276,deck=74,D1=2.38,D2=3.4,main=d=>{const t=(d-1)/(D1-1);return top-4*(top-deck-10)*t*(1-t)},left=d=>top-(1-d)*430+(1-d)*(1-d)*120,right=d=>top-(top-deck)*(d-D1)/(D2-D1);
 const cables=bk=>{let s='',c=bk?R3:R1,su='';for(let d=.66;d<D2;d+=d<1?.035:.06){const h=d<1?left(d):d<D1?main(d):right(d);if(h>deck+3){const a=at(d,h,bk),e=at(d,deck,bk);su+=`M${f(a[0])} ${f(a[1])}V${f(e[1])}`}}s+=L(su,bk?'#8a3a30':'#e88a63',bk?.8:1.1,'opacity=".8"');
  s+=L(line(.64,1,left,bk),c,bk?3:5)+L(line(1,1.7,main,bk),c,bk?2.6:4)+L(line(1.7,D1,main,bk),c,bk?1.6:2.4)+L(line(D1,D2,right,bk,10),c,bk?1:1.6);return s};
 // a tower: two stepped legs and the cross-beams between them
 const tower=d=>{let s='';const leg=(bk,c,c2)=>{let q2='';const ws=[[-34,deck,12],[deck,150,10.500],[150,214,9],[214,top+8,7.500]];for(const [h0,h1,w]of ws){const a=at(d,h0,bk),e=at(d,h1,bk),z=1/d,ww=w*z;q2+=P(`M${f(a[0]-ww)} ${f(a[1])}V${f(e[1])}H${f(a[0]+ww)}V${f(a[1])}Z`,c)+P(`M${f(a[0]+ww*.25)} ${f(a[1])}V${f(e[1])}H${f(a[0]+ww)}V${f(a[1])}Z`,c2)}return q2};
  s+=leg(1.5,R2,R3);for(const h of[top-6,206,142,deck-2,20]){const a=at(d,h,0),e=at(d,h,1.5),t=16/d;s+=P(`M${f(a[0])} ${f(a[1])}L${f(e[0])} ${f(e[1])}V${f(e[1]+t)}L${f(a[0])} ${f(a[1]+t)}Z`,R2)}
  s+=leg(0,R1,R2);const p=at(d,-30,0),z=1/d;return P(`M${f(p[0]-26*z)} ${f(p[1]+16*z)}v${f(-18*z)}h${f(96*z)}v${f(18*z)}Z`,'#9aa6a2')+P(`M${f(p[0]+22*z)} ${f(p[1]+16*z)}v${f(-18*z)}h${f(48*z)}v${f(18*z)}Z`,'#5d6d6e')+s};
 const deckS=()=>{const a=at(.6,deck,0),e=at(D2,deck,0),a2=at(.6,deck-15,0),e2=at(D2,deck-15,0),bk=at(.6,deck,1.5),bk2=at(D2,deck,1.5);let s=P(`M${bk.map(f).join(' ')}L${bk2.map(f).join(' ')}L${e.map(f).join(' ')}L${a.map(f).join(' ')}Z`,'#7a3a34')+P(`M${a.map(f).join(' ')}L${e.map(f).join(' ')}L${e2.map(f).join(' ')}L${a2.map(f).join(' ')}Z`,R2);let tr='';for(let d=.62;d<D2;d+=.05){const u=at(d,deck-1,0),v=at(d,deck-15,0),w=at(d+.05,deck-1,0);tr+=`M${u.map(f).join(' ')}L${v.map(f).join(' ')}L${w.map(f).join(' ')}`}s+=L(tr,'#f09a70',1,'opacity=".7"')+L(`M${a.map(f).join(' ')}L${e.map(f).join(' ')}`,'#f3a67c',2);for(let d=.66;d<D2;d+=.11){const p=at(d,deck+7,0);s+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(Math.max(1,2.600/d))}" fill="#ffe2a0"/>`}return s};
 const br=cables(1.5)+tower(D1)+cables(0).slice(0,0)+deckS()+tower(1)+cables(0);
 b+=halo(k,230,260,300,200,.9)+clip(k,H-6,`<g opacity=".3" transform="translate(0 ${f(H*1.6)}) scale(1 -.6)"><use href="#${k}m"/></g>`+ripples(r,H,150,56,['#ffcfa0','#a9dedb']))+`<g id="${k}m">${br}</g>`;
 // the fog of the bay
 b+=mist(k,470,352,230,30,1)+mist(k,60,372,240,26,.9)+mist(k,330,384,250,20,.6);
 b+=P('M-5 565V470Q70 440 130 486T250 565Z','#14302f')+P('M605 565V480Q520 470 470 520T400 565Z','#14302f');
 for(const [x,y,h]of[[22,482,90],[60,484,66],[566,500,80]])b+=leafy(r,x,y,h,GRN,'#14211f');
 return wrap(defs(k,[[0,'#132c4a'],[.35,'#48718a'],[.6,'#f0a583'],[1,'#f8d3a0']],lg(k+'w',[0,'#3f8790'],[1,'#0a2c3a'])),b)}

function reef(){const k='pcr-',r=seeded(184),W0=196;
 let b=sky(k)+stars(r,40,120)+moon(k,104,78,18);
 // a small island on the horizon
 b+=P('M300 196Q340 172 400 168T520 184L560 198Z','#e2bd86')+P('M330 186Q400 158 520 186Z','#2b5e4c');b+=palm(372,178,82,'#17382f','#3f7f5f',-14,11)+palm(420,176,98,'#17382f','#3f7f5f',10,11)+palm(462,180,72,'#17382f','#3f7f5f',14,11);
 const surf='M-5 200Q70 186 150 198T310 196T470 200T605 194';
 b+=P(`M-5 192Q100 186 200 191T420 190T605 189V230H-5Z`,'#3b8f9a')+P(surf+'V565H-5Z',`url(#${k}w)`)+L(surf,'#e8fffb',3,'opacity=".9"')+L('M-5 208Q70 194 150 206T310 204T470 208T605 202','#a9f0ea',2,'opacity=".5"');
 b+=`<clipPath id="${k}c"><path d="${surf}V565H-5Z"/></clipPath><g clip-path="url(#${k}c)">`;
 for(const [x,w,d,o]of[[40,46,90,.2],[130,30,110,.16],[220,58,120,.18],[340,34,130,.14],[430,60,150,.16],[540,30,150,.12]])b+=P(`M${x} 190h${w}L${x+w*1.9+d} 540h${-w*1.8}Z`,'#d9fff6',`opacity="${o}"`);
 b+=P('M-5 565V410Q50 360 110 388T230 420T350 396T480 412T605 372V565Z','#1d5f74')+P('M-5 565V440Q110 420 230 444T450 440T605 426V565Z','#174a5e');
 // corals
 const branch=(x,y,h,c,c2,w)=>{const segs=[];const go=(x0,y0,a,l,ww,d)=>{const x1=x0+Math.sin(a)*l,y1=y0-Math.cos(a)*l;segs.push([x0,y0,x1,y1,ww]);if(d>0){const n=d>2?3:2;for(let i=0;i<n;i++)go(x1,y1,a+(i-(n-1)/2)*.62+(r()-.5)*.25,l*(.7+r()*.12),ww*.74,d-1)}};go(x,y,0,h*.3,w,4);const g={};for(const q2 of segs){const w2=f(q2[4]);(g[w2]??=[]).push(q2)}let s='';for(const [col,dx,z]of[[c2,1.6,1],[c,-.6,.78]])for(const w2 in g)s+=L(g[w2].map(q2=>`M${f(q2[0]+dx)} ${f(q2[1])}L${f(q2[2]+dx)} ${f(q2[3])}`).join(''),col,f(w2*z),'stroke-linecap="round"');const tips=segs.filter(q2=>q2[4]<w*.32).map(q2=>[q2[2]-.6,q2[3]]);return s+dots(tips,w*.26,'#fff3df')};
 const fan=(x,y,h,c,c2)=>{let s='',m='';for(let i=0;i<13;i++){const a=(-62+i*10.300)*Math.PI/180;m+=`M${x} ${y}Q${f(x+Math.sin(a)*h*.45)} ${f(y-h*.55)} ${f(x+Math.sin(a)*h*.95)} ${f(y-Math.cos(a)*h)}`}const ed=[];for(let i=0;i<=24;i++){const a=(-64+i*5.350)*Math.PI/180,q2=h*(1.02+(i%2?.05:0));ed.push(`${f(x+Math.sin(a)*q2*.95)} ${f(y-Math.cos(a)*q2)}`)}s+=P(`M${x} ${y}L${ed.join('L')}Z`,c,'opacity=".88"')+L(m,c2,2);for(const u of[.35,.5,.64,.78,.9]){let p='';for(let i=0;i<=12;i++){const a=(-60+i*10)*Math.PI/180;p+=(i?'L':'M')+f(x+Math.sin(a)*h*u*.9)+' '+f(y-Math.cos(a)*h*u*(1+(i%2?.04:0)))}s+=L(p,c2,1.300)}return s+L(`M${x} ${y+10}V${f(y-h*.25)}`,c2,6,'stroke-linecap="round"')};
 const brain=(x,y,w,c,c2,c3)=>{const h=w*.62,id=k+'n'+x;let s=`<clipPath id="${id}"><path d="M${x-w/2} ${y}Q${x-w/2} ${f(y-h)} ${x} ${f(y-h)}T${x+w/2} ${y}Z"/></clipPath>`+P(`M${x-w/2} ${y}Q${x-w/2} ${f(y-h)} ${x} ${f(y-h)}T${x+w/2} ${y}Z`,c)+`<g clip-path="url(#${id})">`;let p='';for(let i=0;i<7;i++){const yy=y-i*h/6.500;p+=`M${x-w/2-4} ${f(yy)}`;for(let j=0;j<9;j++)p+=`q${f(w/36)} ${f(j%2?h*.1:-h*.12)} ${f(w/16)} ${f((r()-.5)*2)}t${f(w/16)} 0`}s+=L(p,c2,w*.03+.8);return s+`<ellipse cx="${f(x-w*.18)}" cy="${f(y-h*.68)}" rx="${f(w*.24)}" ry="${f(h*.2)}" fill="#fff" opacity=".2"/>`+P(`M${x+w*.12} ${y}Q${f(x+w*.3)} ${f(y-h*.6)} ${f(x+w*.05)} ${f(y-h)}H${x+w/2}V${y}Z`,c3,'opacity=".4"')+'</g>'};
 const tubes=(x,y,h,c,c2)=>{let s='';for(const [dx,u,w]of[[-26,.62,17],[24,.7,18],[-10,1,21],[9,.8,19],[36,.44,15],[-38,.4,14]])s+=P(`M${x+dx*.5-w*.36} ${y}L${x+dx-w/2} ${f(y-h*u)}h${w}L${f(x+dx*.5+w*.36)} ${y}Z`,c)+P(`M${x+dx*.5+w*.05} ${y}L${x+dx+w*.12} ${f(y-h*u)}h${f(w*.38)}L${f(x+dx*.5+w*.36)} ${y}Z`,c2)+`<ellipse cx="${x+dx}" cy="${f(y-h*u)}" rx="${w/2}" ry="${f(w*.2)}" fill="#ffe9c4"/><ellipse cx="${x+dx}" cy="${f(y-h*u)}" rx="${f(w*.34)}" ry="${f(w*.12)}" fill="${c2}"/>`;return s};
 const table=(x,y,w,h,c,c2)=>P(`M${x-6} ${y}Q${x-3} ${f(y-h*.6)} ${x-w*.3} ${y-h}H${x+w*.3}Q${x+3} ${f(y-h*.6)} ${x+8} ${y}Z`,c2)+P(`M${x-w/2} ${y-h}Q${x-w*.4} ${y-h+11} ${x} ${y-h+11}T${x+w/2} ${y-h}Z`,c2)+`<ellipse cx="${x}" cy="${y-h}" rx="${w/2}" ry="9" fill="${c}"/>`+dots(inside(r,60,x,y-h-3,w*.47,7),4,'#fff0cf').replace('/>',' opacity=".55"/>');
 b+=fan(70,404,104,'#8f5bc0','#5b3390')+table(180,428,112,72,'#6fd0a8','#2f7f70')+fan(552,392,112,'#e0568a','#96285c')+table(446,430,124,96,'#f0b45a','#a8683a');
 b+=branch(306,436,150,'#ff8a5c','#b8453a',15)+tubes(388,446,104,'#f6c945','#c07f2a')+branch(126,452,118,'#ff7fa0','#a93a68',12)+brain(238,452,92,'#e8925a','#a8543a','#5a2430')+tubes(20,452,82,'#59c9d6','#2b7f96')+branch(500,452,122,'#b58cf0','#6a45a8',12)+brain(566,456,104,'#8fd06a','#4a8f4a','#1d4a3a')+brain(326,462,72,'#d86fb0','#8a3478','#3a1a4a')+brain(66,462,70,'#f2c45c','#b07a30','#5a3a1a');
 b+=P('M-5 565V444Q90 422 190 430T400 432T605 428V565Z','#cda673')+P('M-5 565V482Q150 466 310 484T605 474V565Z','#a97e52');
 let bu='';for(const [x,y,z]of[[210,300,4],[222,276,3],[214,252,5],[470,300,3.500],[480,270,5],[474,244,3],[344,262,3],[350,236,4.500]])bu+=`<circle cx="${x}" cy="${y}" r="${z}"/>`;
 b+=`<g fill="#dffcf6" fill-opacity=".25" stroke="#e8fffb" stroke-width="1.200">${bu}</g></g>`;
 return wrap(defs(k,[[0,'#10294a'],[.2,'#4a7690'],[.33,'#f3b08c'],[1,'#f8d3a0']],lg(k+'w',[0,'#3fb9bd'],[.35,'#1f8398'],[1,'#0a3b55'])),b)}

const all={alaska:glacierBay,'usa-west':goldenGate,'usa-east':centralPark,'canada-west':banff,'canada-central':wheat,'canada-east':maple,'russia-west':basil,'russia-east':baikal,'russia-far-east':kamchatka,'china-west':fort,'china-east':lanterns,'brazil-north':manaus,'brazil-south':carnival,'australia-west':pinnacles,'australia-east':reef};
// Drawn, but waiting for the owner's OK: not written.
const WAITING=['usa-west','australia-east'];
const dir=new URL('../assets/postcards/',import.meta.url);
for(const [id,draw] of Object.entries(all)){
 if(WAITING.includes(id))continue;
 const s=draw().replace(/(\.\d*?[1-9])0+(?=[^\d])/g,'$1');
 writeFileSync(new URL(`${id}.svg`,dir),s);
 console.log(`${id}: ${Math.round(s.length/1024)} KB`);
}
