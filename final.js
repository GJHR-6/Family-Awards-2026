/* Gran final de #pantalla: villa navideña, tren de vapor y podio con quienes ganaron más medallas en la noche.
   También suma las medallas para la vitrina de los teléfonos. */
(function(){
const PAIR=/\s(y|e|&)\s/i,NOBODY=/^(otr[oa]s?|ningun[oa]|nadie|todos)$/i;
const INTRO=11200,POP=3400;
const css=`
#villa{inset:0;opacity:0;visibility:hidden;transition:opacity 1.2s,visibility 0s 1.2s}
#villa.on{opacity:1;visibility:visible;transition:opacity 1.2s}
body:not(.r-s) #villa{display:none}
/* capas: cada una se mueve distinto (--p) y se acerca distinto (--d), como al mover una cámara */
#villa .vc{position:absolute;inset:-4% -5% 0;width:110%;height:104%;transform-origin:50% 100%;will-change:transform}
#villa.on .vc{animation:vpan 17s ease-in-out infinite alternate,vdolly 13s cubic-bezier(.2,.5,.3,1) both}
@keyframes vpan{from{transform:translateX(calc(var(--p)*-1vw))}to{transform:translateX(calc(var(--p)*1vw))}}
@keyframes vdolly{from{scale:1}to{scale:var(--d)}}
#villa .vfore{filter:blur(7px)}
#villa .vdim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,8,26,.62),rgba(5,8,26,.42) 45%,rgba(5,8,26,.6));opacity:0;transition:opacity 1.4s}#villa.dim .vdim{opacity:1}
#villa .vfl{position:absolute;top:-12vh;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.75),rgba(255,255,255,.12) 62%,transparent 70%);animation:vfl linear infinite}
@keyframes vfl{to{transform:translate(9vw,125vh)}}
#villa .vtrain{filter:drop-shadow(0 1.2vh .8vh rgba(20,24,60,.45))}
/* bloques del podio con volumen, en todas las categorías */
#s .pbase{--c:#4a5a6b;box-shadow:inset 0 8px 0 rgba(255,255,255,.28),1px -0.6px 0 var(--c),2px -1.2px 0 var(--c),3px -1.8px 0 var(--c),4px -2.4px 0 var(--c),5px -3.0px 0 var(--c),6px -3.6px 0 var(--c),7px -4.2px 0 var(--c),8px -4.8px 0 var(--c),9px -5.4px 0 var(--c),10px -6.0px 0 var(--c),11px -6.6px 0 var(--c),12px -7.2px 0 var(--c),13px -7.8px 0 var(--c),14px -8.4px 0 var(--c),15px -9.0px 0 var(--c),16px -9.6px 0 var(--c),22px 10px 34px rgba(0,0,0,.55)}
#s .p1 .pbase{--c:#7a4f0a}#s .p3 .pbase{--c:#5a3013}
#s .pbase::before{box-shadow:1px -0.6px 0 #c3d3ea,2px -1.2px 0 #c3d3ea,3px -1.8px 0 #c3d3ea,4px -2.4px 0 #c3d3ea,5px -3.0px 0 #c3d3ea,6px -3.6px 0 #c3d3ea,7px -4.2px 0 #c3d3ea,8px -4.8px 0 #c3d3ea,9px -5.4px 0 #c3d3ea,10px -6.0px 0 #c3d3ea,11px -6.6px 0 #c3d3ea,12px -7.2px 0 #c3d3ea,13px -7.8px 0 #c3d3ea,14px -8.4px 0 #c3d3ea,15px -9.0px 0 #c3d3ea,16px -9.6px 0 #c3d3ea}
#s .prize svg{filter:drop-shadow(.5vh .8vh .5vh rgba(0,0,0,.5))}
#s .plist .row{box-shadow:0 .7vh 0 rgba(4,22,20,.85),0 1.3vh 1.6vh rgba(0,0,0,.45)}
.vcasa .cs{filter:drop-shadow(.3vh .7vh .4vh rgba(20,24,60,.45))}.vcasa b{box-shadow:0 .4vh 0 #6b4326,0 .8vh .8vh rgba(0,0,0,.4)}
#villa .vtrain{position:absolute;left:0;bottom:2.2vh;height:35vh;visibility:hidden}
#villa .vtrain svg{height:100%;display:block;overflow:visible}
#villa .wh{transform-box:fill-box;transform-origin:center;animation:vwh 1s linear infinite;animation-play-state:paused}
#villa .go .wh{animation-play-state:running}
@keyframes vwh{to{transform:rotate(1turn)}}
#villa .pf{transform-box:fill-box;transform-origin:center;opacity:0;animation:vpf 2.4s ease-out infinite}
@keyframes vpf{0%{opacity:0;transform:scale(.4)}15%{opacity:.8}100%{opacity:0;transform:translate(-110px,-130px) scale(3.6)}}
#villa .mini{animation:vmini 30s linear 14s infinite both}
@keyframes vmini{from{transform:translateX(-340px)}60%,to{transform:translateX(1800px)}}
#villa .vw{animation:xfl 5s infinite}
#villa .vl{animation:xbl 1.6s steps(1) infinite}
.vcalle{position:absolute;inset:0}
.loma{position:absolute;left:0;width:100%;height:9.5vh}
.vcasa{position:absolute;--h:calc(13vh*var(--e,1))}
.vcasa .cs{height:var(--h);display:block;margin:0 auto;overflow:visible}
.vcasa b{display:block;width:max-content;max-width:100%;margin:-.5vh auto 0;position:relative;z-index:2;padding:.25vh .5vw;border-radius:8px;background:#fff8e6;color:#3a2016;border:2px solid #8a5a34;font-size:calc(min(1.05vw,1.95vh)*var(--t,1));line-height:1.05;font-weight:800;text-align:center}
.velf{display:block;overflow:visible}
.vcasa .velf{position:absolute;height:calc(var(--h)*.62);left:52%;top:calc(var(--h)*.4)}
.vcasa .pas{animation:vpas 5s ease-in-out infinite alternate}
@keyframes vpas{0%,25%{transform:translateX(-85%)}75%,100%{transform:translateX(15%)}}
.velf .cu{transform-origin:30px 84px;animation:vhop .55s ease-in-out infinite alternate}
@keyframes vhop{from{transform:scale(1.05,.95)}to{transform:translateY(-5px)}}
.velf .br{transform-origin:43px 50px;animation:vbr .38s ease-in-out infinite alternate}
@keyframes vbr{from{transform:rotate(-14deg)}to{transform:rotate(26deg)}}
.vcasa.up .cu{animation:vup .3s ease-out 8 alternate}
@keyframes vup{to{transform:translateY(-26px)}}
.vcasa.up b,.vcasa.ido b{background:#ffcf5c}
.pelf{position:absolute;z-index:2;height:10.5vh;left:calc(50% - 15.5vh);top:2.5vh}.p1 .pelf{top:6.5vh}
.fin-t{padding-top:7vh}.fin-t h2{font-size:clamp(70px,11vw,210px)!important}
.fin-t .d{display:inline-block;background:rgba(8,12,40,.72);border-radius:99px;padding:.5vh 2vw;color:#fff!important;text-shadow:0 2px 12px #06101d}
#s.finale .s-main{justify-content:flex-start}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const snow='#f1f8ff',C=['#ff4358','#3ddc84','#ffcf5c','#58b7ff','#ff8a3d'];
const pine=(x,y,k,c='#1c5a49')=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-5" y="-8" width="10" height="14" fill="#3a2a22"/>${[[0,32],[-24,26],[-46,19]].map(([t,w])=>`<path d="M${-w} ${t-6}L0 ${t-46}L${w} ${t-6}Z" fill="${c}"/><path d="M${-w*.5} ${t-25}L0 ${t-46}L${w*.5} ${t-25}Q${w*.2} ${t-18} 0 ${t-25}Q${-w*.2} ${t-18} ${-w*.5} ${t-25}Z" fill="${snow}"/><path d="M0 ${t-46}L${w} ${t-6}H${w*.12}Z" fill="#0a1440" opacity=".28"/>`).join('')}</g>`;
// casa: x, suelo, ancho, alto, color, altura del techo
function house(x,y,w,h,c,r,i){
  const n=Math.max(1,Math.floor((w-14)/34)),fl=Math.max(1,Math.floor((h-34)/40));const D=24,U=15;
  let s=`<g transform="translate(${x} ${y})"><path d="M-14 4L${w+D+40} ${-U+4}L${w+D+66} 16L0 20Z" fill="#1b2050" opacity=".3"/><path d="M${w} 0L${w+D} ${-U}V${-h-U}L${w} ${-h}Z" fill="${c}"/><path d="M${w} 0L${w+D} ${-U}V${-h-U}L${w} ${-h}Z" fill="#070b2a" opacity=".48"/><path class="vw" d="M${w+7} ${-h+30}L${w+17} ${-h+24}V${-h+46}L${w+7} ${-h+52}Z" fill="#ffc861"/><path d="M${w/2} ${-h-r}L${w/2+D} ${-h-r-U}L${w+12+D} ${-h+7-U}L${w+12} ${-h+7}Z" fill="#b4c4e6"/><path d="M${w/2} ${-h-r}L${w/2+D} ${-h-r-U}L${w/2+D+7} ${-h-r-U+8}L${w/2+7} ${-h-r+8}Z" fill="#fff"/><rect x="${w*.7}" y="${-h-r*.85}" width="15" height="${r*.7}" fill="#6b3a33"/><rect x="${w*.7-3}" y="${-h-r*.85-5}" width="21" height="8" rx="3" fill="${snow}"/><circle class="xsmoke" cx="${w*.7+8}" cy="${-h-r*.85-10}" r="8" fill="#dfeaf1" style="animation-delay:${-i*.9}s"/><rect y="${-h}" width="${w}" height="${h}" fill="${c}"/><path d="M0 ${-h}L${w/2} ${-h-r+12}L${w} ${-h}Z" fill="${c}"/><rect y="${-h}" width="${w}" height="${h}" fill="url(#vlado)"/><path d="M0 ${-h+13}L${w/2} ${-h-r+17}L${w} ${-h+13}V${-h+22}L${w/2} ${-h-r+27}L0 ${-h+22}Z" fill="#070b2a" opacity=".35"/><path d="M-12 ${-h+7}L${w/2} ${-h-r}L${w+12} ${-h+7}L${w+5} ${-h+13}L${w/2} ${-h-r+17}L-5 ${-h+13}Z" fill="${snow}"/>`;
  for(let f=0;f<fl;f++)for(let k=0;k<n;k++){const wx=(w-n*34)/2+k*34+7,wy=-h+12+f*40;s+=`<rect class="vw" x="${wx}" y="${wy}" width="20" height="24" rx="2" fill="#ffd878" style="animation-delay:${-(k+f*2+i)*.7}s"/><path d="M${wx+10} ${wy}v24M${wx} ${wy+12}h20" stroke="#5c3324" stroke-width="2"/><rect x="${wx-2}" y="${wy+23}" width="24" height="5" rx="2" fill="${snow}"/>`;}
  s+=`<rect x="${w/2-10}" y="-29" width="20" height="29" rx="9" fill="#7a1626"/><circle cx="${w/2}" cy="-18" r="5" fill="none" stroke="#3ddc84" stroke-width="3"/>`;
  for(let k=0;k*13<w;k++)s+=`<circle class="vl" cx="${k*13+4}" cy="${-h+17+(k%2)*3}" r="2.6" fill="${C[(k+i)%5]}" style="animation-delay:${-k*.3}s"/>`;
  return s+`<ellipse cx="${w/2}" cy="7" rx="${w*.46}" ry="10" fill="url(#vgl)"/><path d="M-10 6Q${w*.2} -9 ${w/2-14} 5ZM${w/2+14} 5Q${w*.85} -10 ${w+12} 6Z" fill="${snow}"/></g>`;
}
const lamp=(x,y)=>`<g transform="translate(${x} ${y})"><circle cy="-92" r="46" fill="#ffd878" opacity=".16"/><path d="M0 0V-80" stroke="#1b2733" stroke-width="5"/><path d="M-9-80h18l-3-24H-6Z" fill="#ffe6a0"/><path d="M-12-102L0-114L12-102Z" fill="${snow}"/><path d="M-10-62Q0-52 10-62" stroke="#d3203c" stroke-width="5" fill="none"/></g>`;
let arches='';for(let x=-20;x<1460;x+=74)arches+=`<path d="M${x} 540V446H${x+74}V540H${x+62}V490A25 25 0 0 0 ${x+12} 490V540Z" fill="#4a4a78"/>`;
let tree='';for(let i=0;i<34;i++){const t=(i+1)/35,y=-250+t*236,w=12+t*84;tree+=`<circle class="vl" cx="${(Math.sin(i*2.4)*w*.82).toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${C[i%5]}" style="animation-delay:${-i*.23}s"/>`;}
const mini=`<g class="mini"><g transform="translate(0 446)"><circle class="pf" cx="104" cy="-34" r="6" fill="#fff"/><rect x="66" y="-20" width="44" height="14" rx="7" fill="#1f7a50"/><rect x="58" y="-30" width="18" height="24" fill="#d3203c"/><rect x="99" y="-32" width="7" height="13" fill="#222"/><path d="M112-14L190-32V8Z" fill="#ffe6a0" opacity=".35"/>${[0,1,2].map(i=>`<rect x="${-i*52+2}" y="-26" width="48" height="20" rx="3" fill="${i%2?'#1f7a50':'#a3142e'}"/>${[0,1,2].map(k=>`<rect x="${-i*52+8+k*14}" y="-21" width="9" height="8" fill="#ffd878"/>`).join('')}`).join('')}${[-94,-64,-42,-12,10,40,70,86,102].map(x=>`<circle cx="${x}" cy="-3" r="4" fill="#161c26"/>`).join('')}</g></g>`;
const capa=(p,d,c,x='')=>`<svg class="vc ${x}" style="--p:${p};--d:${d}" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice">${c}</svg>`;
const bruma=(y,o)=>`<rect y="${y}" width="1440" height="${810-y}" fill="url(#vbru)" opacity="${o}"/>`;
const scene=()=>capa(.15,1.01,`<defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".45" stop-color="#2b2a66"/><stop offset=".72" stop-color="#7a4f86"/><stop offset="1" stop-color="#d98a7a"/></linearGradient><radialGradient id="vgl"><stop offset="0" stop-color="#ffd878" stop-opacity=".55"/><stop offset="1" stop-color="#ffd878" stop-opacity="0"/></radialGradient><radialGradient id="vlun" cx=".34" cy=".32" r=".78"><stop offset=".5" stop-color="#a8783f" stop-opacity="0"/><stop offset="1" stop-color="#8a5f3c" stop-opacity=".6"/></radialGradient><linearGradient id="vlado"><stop offset="0" stop-color="#ffdf9a" stop-opacity=".2"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#070b2a" stop-opacity=".34"/></linearGradient><linearGradient id="vbru" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a6d8" stop-opacity="0"/><stop offset=".4" stop-color="#b9a6d8"/><stop offset="1" stop-color="#b9a6d8" stop-opacity=".4"/></linearGradient><linearGradient id="vcil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".22" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#030818" stop-opacity=".62"/></linearGradient><linearGradient id="vcilh"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".28" stop-color="#fff" stop-opacity=".4"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#030818" stop-opacity=".6"/></linearGradient><linearGradient id="vnie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a6bb0" stop-opacity=".55"/></linearGradient></defs><rect width="1440" height="810" fill="url(#vsky)"/>${Array.from({length:60},(_,i)=>`<circle cx="${(i*397)%1440}" cy="${(i*211)%330}" r="${1+i%3*.6}" fill="#fff" opacity="${.4+i%4*.15}"/>`).join('')}
<g transform="translate(1212 236)"><circle r="130" fill="#fff3c8" opacity=".12"/><circle r="80" fill="#fff3c8"/><circle r="80" fill="url(#vlun)"/><circle cx="-26" cy="-22" r="12" fill="#eedda0"/><circle cx="22" cy="20" r="18" fill="#eedda0"/></g>
`)+
capa(.45,1.02,`<path d="M0 470L150 300L250 390L420 230L590 400L720 300L880 420L1040 280L1210 420L1330 330L1440 420V600H0Z" fill="#3c3f78"/><path d="M150 300L108 348L140 340L158 360L182 336L196 341ZM420 230L364 297L400 285L424 312L450 284L482 292ZM720 300L672 339L706 334L726 352L752 330ZM1040 280L982 330L1024 318L1048 344L1076 314L1090 321ZM1330 330L1290 364L1322 358L1340 374L1362 356Z" fill="${snow}" opacity=".9"/>
<path d="M150 300L250 390L290 356L330 600H190L176 420ZM420 230L590 400L640 600H470L452 380ZM720 300L880 420L900 600H770L748 420ZM1040 280L1210 420L1230 600H1100L1074 400ZM1330 330L1440 420V600H1376L1356 420Z" fill="#1c2058" opacity=".42"/>${bruma(330,.4)}`)+
capa(.8,1.03,`${arches}<rect x="-10" y="449" width="1460" height="10" fill="#0a1040" opacity=".35"/><rect x="-10" y="440" width="1460" height="9" fill="${snow}"/>${mini}
${bruma(420,.3)}`)+
capa(1.1,1.04,`<path d="M0 560Q300 490 700 535T1440 520V810H0Z" fill="#8c9fd0"/>${[30,96,300,520,640,985,1120,1300,1400].map((x,i)=>pine(x,560+i%3*8,.9+i%3*.2,'#27506a')).join('')}
<path d="M0 560Q300 490 700 535T1440 520V810H0Z" fill="url(#vnie)"/>${bruma(480,.25)}`)+
capa(1.7,1.06,`<ellipse cx="700" cy="660" rx="760" ry="170" fill="url(#vgl)"/>
${[[20,664,120,92,'#8c3b3b',62],[158,672,96,128,'#3f6b7a',56],[272,664,134,84,'#a8693c',66],[424,672,104,118,'#5b4a86',60],[546,664,126,90,'#2f7a5c',62],[1010,664,118,92,'#a8693c',60],[1146,672,100,126,'#8c3b3b',58],[1262,664,140,88,'#3f6b7a',66]].map((a,i)=>house(...a,i)).join('')}
<g transform="translate(700 668)"><path d="M74 0L100 -16V-226L74 -210Z" fill="#33203c"/><path d="M37-290L63-306L110-222L84-206Z" fill="#b4c4e6"/><rect y="-210" width="74" height="210" fill="#6a4356"/><rect y="-210" width="74" height="210" fill="url(#vlado)"/><path d="M-10-206L37-290L84-206Z" fill="${snow}"/><path d="M8-212L37-264L66-212Z" fill="#6a4356"/><circle cx="37" cy="-168" r="25" fill="#fff6d8" stroke="#ffcf5c" stroke-width="5"/><path d="M37-168V-186M37-168V-184" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M37-168L34-180" stroke="#222" stroke-width="4" stroke-linecap="round"/><rect class="vw" x="26" y="-126" width="22" height="36" rx="11" fill="#ffd878"/><rect class="vw" x="26" y="-76" width="22" height="30" rx="3" fill="#ffd878"/><path d="M22 0V-26A15 15 0 0 1 52-26V0Z" fill="#7a1626"/></g>
<g transform="translate(900 690)"><circle cy="-130" r="180" fill="url(#vgl)"/><rect x="-13" y="-26" width="26" height="34" fill="#4a2f22"/>${[[-20,104],[-78,84],[-134,64],[-186,42]].map(([y,w])=>`<path d="M${-w} ${y}Q0 ${y+20} ${w} ${y}L0 ${y-86}Z" fill="#17694a"/><path d="M${-w} ${y}Q0 ${y+20} ${w} ${y}L${w*.8} ${y-13}Q0 ${y+6} ${-w*.8} ${y-13}Z" fill="${snow}"/>`).join('')}${tree}<path d="M0-312l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3Z" fill="#ffe27a"/></g>
`)+
capa(2.4,1.08,`<path d="M0 676Q360 640 760 672T1440 664V810H0Z" fill="#dfeafa"/>${lamp(215,712)}${lamp(606,716)}${lamp(1080,712)}${lamp(1385,716)}
<path d="M0 676Q360 640 760 672T1440 664V810H0Z" fill="url(#vnie)" opacity=".7"/>${[215,606,1080,1385].map(x=>`<ellipse cx="${x}" cy="716" rx="86" ry="16" fill="url(#vgl)"/>`).join('')}`)+
capa(2.4,1.08,`<path d="M0 742Q500 724 900 742T1440 738V810H0Z" fill="#fff"/>${Array.from({length:49},(_,i)=>`<rect x="${i*30}" y="782" width="14" height="12" rx="2" fill="#6b4a36"/>`).join('')}<path d="M0 782H1440M0 790H1440" stroke="#56616e" stroke-width="4"/>`);
const frente=()=>capa(4.5,1.2,`${pine(-22,812,4.6,'#0d2c3c')}${pine(118,880,3,'#123848')}${pine(1466,812,4.9,'#0d2c3c')}${pine(1330,885,2.8,'#123848')}`,'vfore')+[[6,9,11,0],[22,6,14,-5],[41,11,9.5,-3],[63,7,13,-9],[80,12,10,-6],[93,8,12,-2]].map(([l,z,t,d])=>`<i class="vfl" style="left:${l-6}%;width:${z*.7}vh;height:${z*.7}vh;animation-duration:${t}s;animation-delay:${d}s"></i>`).join('');
/* tren grande: va hacia la derecha, 1180 x 300 */
const wheel=(x,r)=>`<g class="wh"><circle cx="${x}" cy="${290-r}" r="${r}" fill="#1a212c" stroke="#ffcf5c" stroke-width="5"/><path d="M${x-r+5} ${290-r}H${x+r-5}M${x} ${295-r-r}V285" stroke="#d3203c" stroke-width="5"/></g>`;
const face=(x,c,h)=>`<circle cx="${x}" cy="150" r="15" fill="${c}"/><circle cx="${x-5}" cy="149" r="2"/><circle cx="${x+5}" cy="149" r="2"/><path d="M${x-5} 156Q${x} 161 ${x+5} 156" stroke="#7a2a20" stroke-width="2" fill="none"/><path d="M${x-15} 142Q${x} 112 ${x+15} 142Z" fill="${h}"/><circle cx="${x}" cy="124" r="5" fill="#fff"/>`;
const wagon=(x,c,t,cs)=>`<g transform="translate(${x} 0)"><rect x="-22" y="238" width="30" height="9" fill="#333c48"/><rect x="4" y="96" width="336" height="154" rx="14" fill="${c}"/><rect x="4" y="96" width="336" height="154" rx="14" fill="url(#vcil)" opacity=".8"/><path d="M-6 104Q172 58 350 104V90Q172 44-6 90Z" fill="${snow}"/><rect x="4" y="194" width="336" height="8" fill="#ffcf5c"/>${[0,1,2,3].map(i=>`<rect x="${24+i*78}" y="116" width="60" height="62" rx="8" fill="#ffe08a" stroke="#ffcf5c" stroke-width="4"/>`).join('')}${cs.map(([i,f,h])=>face(54+i*78,f,h)).join('')}<text x="172" y="234" text-anchor="middle" font-family="Bebas Neue,sans-serif" font-size="32" letter-spacing="4" fill="#fff3c8">${t}</text>${wheel(64,25)}${wheel(124,25)}${wheel(226,25)}${wheel(286,25)}</g>`;
const train=`<svg viewBox="0 0 1180 300">${wagon(0,'#1f7a50','FAMILY AWARDS',[[0,'#f4c6a5','#d3203c'],[2,'#c68e63','#2f9a63'],[3,'#f4c6a5','#3b8fe0']])}${wagon(362,'#a3142e','GRAN FINAL',[[0,'#c68e63','#2f9a63'],[1,'#f4c6a5','#d3203c'],[3,'#f4c6a5','#e0a22e']])}
<g transform="translate(724 0)">${[0,.6,1.2,1.8].map(d=>`<circle class="pf" cx="320" cy="40" r="22" fill="#fff" style="animation-delay:${-d}s"/>`).join('')}<path d="M432 142L820 60V270Z" fill="#ffe6a0" opacity=".28"/><rect x="-22" y="238" width="40" height="9" fill="#333c48"/><rect x="8" y="78" width="118" height="170" rx="8" fill="#a3142e"/><rect x="8" y="78" width="118" height="170" rx="8" fill="url(#vcilh)" opacity=".7"/><path d="M-6 84Q66 48 140 84V68Q66 32-6 68Z" fill="${snow}"/><rect x="28" y="102" width="76" height="60" rx="8" fill="#ffe08a" stroke="#ffcf5c" stroke-width="4"/>${face(66,'#c68e63','#2f9a63')}
<rect x="120" y="120" width="270" height="108" rx="46" fill="#1f7a50"/><rect x="120" y="120" width="270" height="108" rx="46" fill="url(#vcil)"/><path d="M168 120V228M236 120V228" stroke="#ffcf5c" stroke-width="7"/><path d="M196 120V98A22 22 0 0 1 240 98V120Z" fill="#ffcf5c"/><path d="M296 124L304 60H338L346 124Z" fill="#232c38"/><path d="M296 124L304 60H338L346 124Z" fill="url(#vcilh)"/><path d="M196 120V98A22 22 0 0 1 240 98V120Z" fill="url(#vcilh)"/><rect x="294" y="48" width="54" height="16" rx="6" fill="#d3203c"/><path d="M130 122Q250 104 296 118V126H130Z" fill="${snow}"/>
<circle cx="388" cy="174" r="50" fill="#232c38" stroke="#ffcf5c" stroke-width="6"/><circle cx="388" cy="174" r="33" fill="none" stroke="#2f9a63" stroke-width="15"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${(388+33*Math.cos(i*1.05)).toFixed(1)}" cy="${(174+33*Math.sin(i*1.05)).toFixed(1)}" r="5" fill="#ff4358"/>`).join('')}<path d="M388 208l-18 16v-26ZM388 208l18 16v-26Z" fill="#d3203c"/><circle cx="420" cy="136" r="15" fill="#fff6d8" stroke="#ffcf5c" stroke-width="5"/><path d="M396 236H440L468 284H396Z" fill="#d3203c"/><rect x="8" y="228" width="400" height="20" fill="#232c38"/>${wheel(60,36)}${wheel(150,42)}${wheel(246,42)}${wheel(342,26)}</g></svg>`;

let box=null,tr=null;
function show(on){
  const x=document.getElementById('xmas');if(!x)return;
  if(on&&!box){box=document.createElement('div');box.id='villa';box.innerHTML=scene()+'<div class="vtrain">'+train+'</div>'+frente()+'<div class="vdim"></div>';x.insertBefore(box,x.querySelector('#xsnow'));tr=box.querySelector('.vtrain');box.offsetWidth;}
  if(box){box.classList.toggle('on',!!on);if(!on){box.classList.remove('dim');empty();}}
}
/* ---- la calle de los participantes: una casita y un elfo por persona ---- */
const ROPA=[['#d3203c','#ffcf5c'],['#1f8a55','#ff5a6e'],['#2f7fd0','#ffcf5c'],['#8a4bc0','#7fe0b0'],['#e0742a','#fff'],['#0f8f96','#ffcf5c'],['#c2347e','#9fe0ff'],['#6f8f1f','#ff8a3d']];
const FOTO=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;let nf=0;
function elf(t,i,foto){ // t: 'a' elfa, 'o' elfo, vacío neutro. foto: su cara, si la subieron en el panel
  const f=FOTO.test(foto||'')?'vf'+(++nf):'';
  const [c,h]=ROPA[i%8],p='#efbd95',pelo='#4a2c1c',d=(-(i*.37)%2).toFixed(2);
  return `<svg class="velf" viewBox="0 0 60 88"><g class="cu" style="animation-delay:${d}s">`+
    (t==='a'?`<path d="M14 26Q8 44 13 56M46 26Q52 44 47 56" stroke="${pelo}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="13" cy="57" r="4" fill="${h}"/><circle cx="47" cy="57" r="4" fill="${h}"/>`:'')+
    `<path d="M24 68V80M36 68V80" stroke="${t==='a'?'#fff':'#2c3a4a'}" stroke-width="6"/><path d="M18 84Q18 77 27 79V85H20ZM42 84Q42 77 33 79V85H40Z" fill="${h}"/>`+
    (t==='a'?`<path d="M22 44H38L48 72Q30 78 12 72Z" fill="${c}"/><path d="M12 72Q30 78 48 72" stroke="#fff" stroke-width="4" fill="none"/>`:`<path d="M20 44H40L43 70L36 66L30 71L24 66L17 70Z" fill="${c}"/>`)+
    `<path d="M20 57H40" stroke="#3a2016" stroke-width="4"/><rect x="27" y="54" width="6" height="6" fill="#ffcf5c"/><path d="M21 48L11 60" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="10" cy="61" r="4" fill="${p}"/>
<g class="br" style="animation-delay:${d}s"><path d="M40 48L51 36" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="53" cy="34" r="4" fill="${p}"/></g>
${f?'<g transform="translate(30 46) scale(1.42) translate(-30 -46)">':''}<path d="M16 29L5 24L15 36ZM44 29L55 24L45 36Z" fill="${p}"/><circle cx="30" cy="31" r="15" fill="${p}"/>`+
    (f?`<clipPath id="${f}"><circle cx="30" cy="31" r="16"/></clipPath><image href="${foto}" x="14" y="15" width="32" height="32" preserveAspectRatio="xMidYMid slice" clip-path="url(#${f})"/><circle cx="30" cy="31" r="16" fill="none" stroke="${c}" stroke-width="2"/><path d="M16 20Q22 1 44 -4Q40 5 44 20Q30 13 16 20Z" fill="${c}"/><path d="M15 21Q30 12 45 21" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="45" cy="-3" r="4.5" fill="${h}"/></g></g></svg>`:
    ((t==='o'?`<path d="M15 30Q15 18 24 19L20 30ZM45 30Q45 18 36 19L40 30Z" fill="${pelo}"/>`:t==='a'?`<path d="M15 32Q15 17 30 18Q45 17 45 32Q38 22 30 23Q22 22 15 32Z" fill="${pelo}"/>`:'')+
    `<circle cx="24.5" cy="32" r="2.2"/><circle cx="35.5" cy="32" r="2.2"/>${t==='a'?'<path d="M21 30l-3-2M39 30l3-2" stroke="#000" stroke-width="1.5"/>':''}<circle cx="21" cy="37" r="3" fill="#f58f7d" opacity=".7"/><circle cx="39" cy="37" r="3" fill="#f58f7d" opacity=".7"/><path d="M25 38Q30 43 35 38" stroke="#8a2c20" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M14 23Q22 4 44 0Q40 8 46 23Q30 16 14 23Z" fill="${c}"/><path d="M13 24Q30 15 47 24" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="45" cy="1" r="4.5" fill="${h}"/></g></svg>`));
}
const casita=i=>{const c=['#8c3b3b','#3f6b7a','#a8693c','#5b4a86','#2f7a5c'][i%5];return `<svg class="cs" viewBox="0 0 110 100"><ellipse cx="55" cy="97" rx="60" ry="9" fill="${snow}"/><rect x="74" y="8" width="12" height="26" fill="#6b3a33"/><rect x="71" y="4" width="18" height="7" rx="3" fill="${snow}"/><path d="M96 46L112 38V88L96 96Z" fill="${c}"/><path d="M96 46L112 38V88L96 96Z" fill="#070b2a" opacity=".5"/><path d="M55 6L71 -2L124 42L108 50Z" fill="#b4c4e6"/><path d="M14 46L55 14L96 46V96H14Z" fill="${c}"/><path d="M14 46L55 14L96 46V96H14Z" fill="url(#vlado)"/><path d="M2 50L55 6L108 50L101 56L55 19L9 56Z" fill="${snow}"/><rect class="vw" x="22" y="56" width="20" height="20" rx="2" fill="#ffd878"/><path d="M32 56v20M22 66h20" stroke="#5c3324" stroke-width="2"/><path d="M56 96V70A13 13 0 0 1 82 70V96Z" fill="#ffe08a"/><circle class="vw" cx="55" cy="36" r="6" fill="#ffd878"/>${[0,1,2,3,4,5,6].map(k=>`<circle class="vl" cx="${19+k*12}" cy="${50+k%2*3}" r="2.6" fill="${C[(k+i)%5]}" style="animation-delay:${-k*.3}s"/>`).join('')}</svg>`;};
let calle=null,casas={},quieto=false;
function empty(){if(calle)calle.remove();calle=null;casas={};}
/* Reparte las casas a los lados de la copa del primer lugar, sin taparla */
function people(names,sexo,inst,fotos={}){
  empty();quieto=!!inst;const cup=document.querySelector('.p1 .prize'),n=Math.min(40,names.length);if(!box||!cup||!n)return 0;
  const vh=innerHeight/100,b=cup.getBoundingClientRect(),m=innerWidth*.008,izq=b.left+b.width/2-16*vh,der=b.left+b.width/2+9*vh,filas=n>14?2:1,cab=Math.ceil(n/filas);
  let w=innerWidth*.095;while(Math.floor((izq-m)/w)+Math.floor((innerWidth-m-der)/w)<cab&&w>20)w-=1;
  const nl=Math.max(0,Math.floor((izq-m)/w)),nr=Math.floor((innerWidth-m-der)/w),L=Math.min(nl,Math.max(cab-nr,Math.round(cab*nl/(nl+nr)))),Rr=cab-L,x=[];
  for(let i=0;i<L;i++)x.push(m+(izq-m)*(i+.5)/L-w/2);for(let i=0;i<Rr;i++)x.push(der+(innerWidth-m-der)*(i+.5)/Rr-w/2);
  calle=document.createElement('div');calle.className='vcalle';box.appendChild(calle);
  for(let f=filas-1;f>=0;f--)calle.insertAdjacentHTML('beforeend',`<svg class="loma" style="bottom:${45.4+f*10.5}vh" viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0 34Q180 ${f?26:4} 380 30T760 24T1130 28T1440 18V100H0Z" fill="url(#vlom${f})"/><defs><linearGradient id="vlom${f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f?'#94a4cf':'#c6d4f0'}"/><stop offset=".55" stop-color="${f?'#6d7dab':'#8fa1cc'}"/><stop offset="1" stop-color="#4a5a90" stop-opacity="0"/></linearGradient></defs></svg>`);
  names.slice(0,n).forEach((name,i)=>{
    const d=document.createElement('div'),f=Math.floor(i/cab),e=filas>1?.56:Math.min(1,w*.94/(14.3*vh));d.className='vcasa';
    d.style.cssText=`left:${x[i%cab]}px;width:${w}px;bottom:${49.5+f*10.5}vh;--e:${e};--t:${Math.max(.72,Math.min(1,w/(innerWidth*.075)))}`;
    d.innerHTML=casita(i)+'<div class="pas" style="position:absolute;inset:0;animation-delay:'+(-i*1.3)+'s">'+elf(sexo[name],i,fotos[name])+'</div><b></b>';d.querySelector('b').textContent=name;
    // el paseo se mide sobre el elfo, no sobre la casa
    const p=d.querySelector('.pas'),v=p.querySelector('.velf');p.className='';v.style.animation='vpas '+(4+i%3)+'s ease-in-out '+(-i*1.3)+'s infinite alternate';
    calle.appendChild(d);casas[name]={d,t:sexo[name],i,f:fotos[name]};
    if(!inst){d.animate([{opacity:0,transform:'translateY(5vh) scale(.2)'},{opacity:1,transform:'translateY(-1vh) scale(1.1)',offset:.7},{opacity:1,transform:'none'}],{duration:520,delay:200+i*2200/n,fill:'backwards',easing:'ease-out'});}
  });
  if(!inst&&window.Sonido)Sonido.play('elfos');
  return n;
}
/* Top 3: su elfo salta de la casita al podio. Los demás festejan en su casa. */
addEventListener('premios:lugar',e=>{
  const {rank,name}=e.detail,c=calle&&casas[name];if(!c)return;
  if(rank>3){if(!quieto){c.d.classList.add('up');setTimeout(()=>c.d.classList.remove('up'),2600);}return;}
  const top=document.querySelector('.p'+rank+' .ptop'),v=c.d.querySelector('.velf');if(!top||!v)return;
  const a=v.getBoundingClientRect(),h=document.createElement('div');h.className='pelf';h.innerHTML=elf(c.t,c.i,c.f);h.firstChild.style.height='100%';top.appendChild(h);v.remove();c.d.classList.add('ido');
  if(quieto)return;
  const b=h.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top,k=a.height/b.height;h.style.transformOrigin='0 0';
  h.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`},{transform:`translate(${dx*.5}px,${Math.min(dy,0)-innerHeight*.1}px) scale(${(1+k)/2})`,offset:.5},{transform:'none'}],{duration:1100,easing:'ease-in-out',fill:'backwards'});
});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function ride(ok){ // entra, para en la estación y sigue su viaje
  if(!tr){await wait(INTRO);return;}
  const w=tr.getBoundingClientRect().width,mid=(innerWidth-w)/2+innerWidth*.02,X=x=>({transform:'translateX('+x+'px)'}),t0=Date.now();
  await wait(900);if(!ok())return;
  if(window.Sonido)Sonido.play('tren');
  tr.style.visibility='visible';tr.classList.add('go');
  await tr.animate([X(-w-60),X(mid)],{duration:4400,easing:'cubic-bezier(.2,.6,.3,1)',fill:'forwards'}).finished;tr.classList.remove('go');
  await wait(2300);if(ok()){tr.classList.add('go');await tr.animate([X(mid),X(innerWidth+w*.4)],{duration:2900,easing:'cubic-bezier(.6,0,.8,.5)',fill:'forwards'}).finished;}
  tr.classList.remove('go');tr.style.visibility='hidden';tr.getAnimations().forEach(a=>a.cancel());
  await wait(Math.max(0,INTRO-(Date.now()-t0)));
}
/* Medallero: gana quien tiene más primeros lugares; si empatan, más segundos, terceros y votos. */
function rank(list){
  const m={};
  (list||[]).forEach(c=>c.results.forEach(r=>{if(PAIR.test(r.name)||NOBODY.test(r.name))return;const p=m[r.name]=m[r.name]||{name:r.name,g:[0,0,0],v:0};p.v+=r.votes;if(r.rank<4)p.g[r.rank-1]++;}));
  const same=(a,b)=>a.g.join()===b.g.join();
  const l=Object.values(m).filter(p=>p.g[0]+p.g[1]+p.g[2]).sort((a,b)=>b.g[0]-a.g[0]||b.g[1]-a.g[1]||b.g[2]-a.g[2]||b.v-a.v||a.name.localeCompare(b.name));
  return l.map((p,i)=>({rank:i+1,name:p.name,votes:p.v,tie:l.some(q=>q!==p&&same(p,q)),label:['🥇','🥈','🥉'].map((e,k)=>p.g[k]?e+p.g[k]:'').filter(Boolean).join(' ')}));
}
const top=l=>Math.min(8,l.length);
window.Final={PAIR,NOBODY,INTRO,POP,elf,people,show,ride,rank,top,dim:()=>box&&box.classList.add('dim'),
  total:(l,robo,carbon)=>INTRO+POP+Podio.total(0,top(l),robo,carbon)};
})();
