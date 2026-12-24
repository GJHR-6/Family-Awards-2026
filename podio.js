/* Podio de resultados de #pantalla: top 3 en podio, el resto en lista y Don Carbón con el último lugar.
   Los personajes solo salen con el tema navideño (navidad.js). */
(function(){
const css=`
@media (min-width:901px){#s.res{height:100vh;overflow:hidden}#s.res .s-main{min-height:0;justify-content:flex-start;padding-top:1vh}}
.stage{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:7vw;align-items:end;padding:0 0 1vh 5vw}
.stage.solo{grid-template-columns:minmax(0,1000px);justify-content:center;padding:0 9vw 1vh}
.pod{display:flex;align-items:flex-end;justify-content:center;gap:.8vw;height:100%}
.pc{position:relative;flex:1 1 0;min-width:0;max-width:300px;text-align:center}
.ptop{position:relative;z-index:1;padding-bottom:1vh}
.prize{height:13vh;visibility:hidden}.p1 .prize{height:17vh}.prize svg,.carry svg{height:100%;display:block;margin:0 auto;overflow:visible}
.prize.on{visibility:visible}
.pname{font-weight:800;line-height:1.08;font-size:min(1.9vw,3.8vh);overflow-wrap:anywhere;margin-top:.6vh;text-shadow:0 2px 10px #06101d,0 0 5px #06101d}
.p1 .pname{font-size:min(2.5vw,5vh);color:var(--gold2)}
.pname.no{color:var(--mut);opacity:.6}
.pname .pill{font-size:min(1vw,2vh);color:var(--gold);border-color:var(--gold);display:table;margin:.5vh auto 0;background:rgba(6,16,29,.7)}
.pbase{position:relative;border-radius:14px 14px 0 0;border:2px solid;border-bottom:0;box-shadow:inset 0 8px 0 rgba(255,255,255,.28),0 10px 40px rgba(0,0,0,.4);padding-top:1.3vh;filter:saturate(.45) brightness(.6);transition:filter .5s}
.pc.on .pbase{filter:none}
.pbase::before{content:'';position:absolute;left:-7px;right:-7px;top:-9px;height:14px;border-radius:9px;background:#f4fbff}
.p1 .pbase{height:29vh;background:linear-gradient(180deg,#e8b33c,#97640f);border-color:#ffe39a}
.p2 .pbase{height:22vh;background:linear-gradient(180deg,#b9c8d6,#5c6f82);border-color:#eef5fb}
.p3 .pbase{height:17vh;background:linear-gradient(180deg,#cd8347,#74401b);border-color:#f0b683}
.pbase b{font:400 min(4.4vw,8vh)/1 'Bebas Neue',sans-serif;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.28)}
.pv{display:block;font-weight:700;font-size:min(1.4vw,2.6vh);color:#fff;min-height:1.3em;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.p1.on .ptop::before{content:'';position:absolute;z-index:-1;left:50%;top:8vh;width:58vh;height:58vh;margin:-29vh;border-radius:50%;background:repeating-conic-gradient(rgba(255,207,92,.34) 0 9deg,transparent 9deg 24deg);-webkit-mask-image:radial-gradient(#000 8%,transparent 66%);mask-image:radial-gradient(#000 8%,transparent 66%);animation:prays 24s linear infinite}
@keyframes prays{to{transform:rotate(1turn)}}
.plist{padding-right:0}
.plist .row{min-height:6.4vh;margin:0 0 .9vh;padding:.3vh 1.2vw;gap:1vw;min-width:0;position:relative}
.plist .row .n{font-size:min(2.8vw,4.8vh);line-height:1;width:1.1em}.plist .row .nm{font-size:calc(min(1.7vw,3.3vh)*var(--k,1));line-height:1.1;min-width:0}.plist .row .vt{font-size:min(1.15vw,2.4vh);white-space:nowrap}
.lastw{position:relative;transition:margin-top .6s}.lastw .row{transition:padding-right .6s}.lastw.con{margin-top:4.4vh}.lastw.con .row{padding-right:calc(13vh - 2vw)}
.cast{position:absolute;bottom:0;z-index:3;visibility:hidden;pointer-events:none}
.cast.on{visibility:visible}.cast svg{display:block;height:100%;overflow:visible}
.c-elf{right:-5vw;height:15vh;display:flex}.c-elf>div{height:100%}.c-elf>div+div{margin-left:-1.4vh}
.c-deer{left:-6.6vw;height:20vh}
.c-santa{left:50%;height:15.5vh;margin-left:-7.75vh;width:15.5vh}
.c-gob{position:absolute;right:-3vw;height:13vh}
.pc>.c-gob{height:15vh}.p3>.c-gob{right:-13vw}.p2>.c-gob{right:auto;left:-15vw}
.carry{position:absolute;height:7vh;left:50%;top:-6vh;margin-left:-3.5vh;width:7vh}
.c-deer .carry{left:auto;right:-2vh;top:1vh}.c-santa .carry{left:10.5vh;top:0;margin:0}
.loot,.coal{display:inline-block;height:3.6vh;vertical-align:middle;margin-left:.5vw}.loot svg,.coal svg{height:100%;display:block;overflow:visible}
.plist .loot{height:4.4vh;flex:none;margin:0}
.plist .coal{position:absolute;height:6.4vh;margin:0;right:calc(13vh - 2vw);bottom:calc(100% - .9vh)}
.pc>.pcoal{position:absolute;z-index:4;bottom:.4vh;height:7vh;margin:0}.p3>.pcoal{left:-1vw}.p2>.pcoal{right:-.4vw}
.c-heist{left:calc(50% + 9vh);bottom:41vh;height:16vh}
.c-heist::before{content:'';position:absolute;left:50%;bottom:88%;width:.7vh;height:100vh;margin-left:-.35vh;background:repeating-linear-gradient(-35deg,#c9a26b 0 6px,#8d6a3c 6px 12px);border-radius:4px}
.c-heist .grab{position:absolute;left:-7vh;bottom:1vh;width:9vh;height:9vh}
.say{position:absolute;z-index:6;width:max-content;max-width:min(30vw,54vh);background:#fffaf0;color:#1c1526;border:3px solid #6d5791;border-radius:20px;padding:1.3vh 1.3vw;font-weight:800;font-size:min(1.6vw,3.2vh);line-height:1.2;text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.say::after{content:'';position:absolute;width:18px;height:18px;background:#fffaf0;border:solid #6d5791;border-width:0 3px 3px 0;transform:rotate(45deg);bottom:-11px;left:var(--t,34px)}
.c-heist .say{left:55%;bottom:96%}.c-gob .say{right:0;bottom:104%}.c-gob .say::after{left:auto;right:42px}
.plist .c-gob .say{right:1.8vw}.plist .c-gob .say::after{right:2.4vh}
.p2>.c-gob .say{right:auto;left:0}.p2>.c-gob .say::after{right:auto;left:42px}
.treat{height:4.4vh;flex:none}.treat svg{height:100%;display:block;overflow:visible}html:not(.navidad) .treat{display:none}
html:has(#s.res) .xmoon{opacity:.22;box-shadow:none}
.held{position:absolute;height:4.4vh;left:-1vh;bottom:4vh;visibility:hidden}.held svg{height:100%}
html:not(.navidad) .cast,html:not(.navidad) .loot,html:not(.navidad) .coal{display:none}
.walk .lg{animation:plg .26s ease-in-out infinite alternate}.walk .lg.b{animation-direction:alternate-reverse}
@keyframes plg{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
.hop>*{animation:phop .3s ease-out infinite alternate}@keyframes phop{to{transform:translateY(-14%)}}
.joy>*{animation:phop .42s ease-out infinite alternate}.joy>*:nth-child(2){animation-delay:-.3s}
.c-deer.joy>*{animation-duration:.6s}
.laugh>svg{animation:plgh .16s linear infinite alternate;transform-origin:50% 100%}@keyframes plgh{from{transform:rotate(-1.5deg) scaleY(1)}to{transform:rotate(1.5deg) scaleY(.965)}}
.wv{transform-origin:78px 74px;animation:pwv .4s ease-in-out infinite alternate}@keyframes pwv{from{transform:rotate(-10deg)}to{transform:rotate(16deg)}}
.lt{animation:plt 1s steps(1) infinite}@keyframes plt{50%{opacity:.25}}
@media (max-width:900px){.stage,.stage.solo{grid-template-columns:1fr;gap:3vh;padding:0 8vw}.pname,.p1 .pname{font-size:16px}.plist .row .nm{font-size:calc(18px*var(--k,1))}.plist .row .vt{font-size:14px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---- dibujos ---- */
const cup=(a,b,n)=>`<svg viewBox="0 0 80 90"><path d="M20 16C-2 12 0 46 28 46M60 16C82 12 80 46 52 46" fill="none" stroke="${b}" stroke-width="6"/><path d="M16 8H64C64 40 56 56 40 58C24 56 16 40 16 8Z" fill="${a}"/><path d="M23 13C24 34 28 45 35 51" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/><path d="M36 56H44V70H36Z" fill="${b}"/><rect x="22" y="69" width="36" height="8" rx="2" fill="${a}"/><rect x="16" y="77" width="48" height="11" rx="3" fill="#5a2a1c"/><rect x="13" y="4" width="54" height="7" rx="3.5" fill="${b}"/><text x="40" y="39" text-anchor="middle" font-family="Bebas Neue,sans-serif" font-size="27" fill="#5a3208">${n}</text></svg>`;
const CUP={1:cup('#ffcf5c','#e0a22e',1),2:cup('#dfe8ef','#a3b4c3',2),3:cup('#e09a5f','#b06a35',3)};
const gift='<svg viewBox="0 0 40 40"><rect x="5" y="15" width="30" height="23" rx="2" fill="#2f9a63"/><rect x="3" y="11" width="34" height="8" rx="2" fill="#3ddc84"/><path d="M17 11h6v27h-6z" fill="#d3203c"/><path d="M20 11C8 12 8 0 14 2S20 11 20 11S20 4 26 2S32 12 20 11Z" fill="#d3203c"/></svg>';
const lump=(x,y,k,c,h)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-17 13L-19-2L-9-15L7-17L19-6L17 12L6 17Z" fill="${c}" stroke="#05070a" stroke-width="2"/><path d="M-9-15L-3-3L-19-2ZM-3-3L7-17L19-6Z" fill="${h}"/><path d="M-3-3L6 17" stroke="#05070a" stroke-width="1.5"/><path d="M-7 6L-1 2L4 8" stroke="#ff7a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
// montón de carbón con brasas y su letrero, para que no parezcan piedras
const coal='<svg viewBox="0 0 130 84"><ellipse cx="65" cy="77" rx="60" ry="7" fill="#ff7a2e" opacity=".35"/>'+lump(24,64,1,'#14181e','#3d4753')+lump(104,64,1.05,'#14181e','#3d4753')+lump(64,62,1.15,'#1b2027','#4a5563')+lump(44,44,.95,'#101419','#39424e')+lump(85,43,.95,'#101419','#39424e')+'<path d="M61 14h8v34h-8z" fill="#7a4a28"/><rect x="14" y="2" width="102" height="27" rx="5" fill="#fff3d6" stroke="#7a4a28" stroke-width="3"/><text x="65" y="23" text-anchor="middle" font-family="Bebas Neue,sans-serif" font-size="24" letter-spacing="1.5" fill="#14181e">CARBÓN</text></svg>';
const TREAT=[
 '<svg viewBox="0 0 40 40"><path d="M14 38V14a8 8 0 0 1 16 0v3" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M14 38V14a8 8 0 0 1 16 0v3" fill="none" stroke="#e0243f" stroke-width="8" stroke-dasharray="5 5"/></svg>',
 '<svg viewBox="0 0 52 40"><path d="M14 20L2 9V31ZM38 20L50 9V31Z" fill="#ff9ec4"/><circle cx="26" cy="20" r="14" fill="#ff5a96"/><path d="M26 6a14 14 0 0 1 0 28C18 26 34 14 26 6Z" fill="#fff" opacity=".85"/></svg>',
 '<svg viewBox="0 0 40 40"><path d="M20 24V39" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="15" r="14" fill="#4be39a"/><path d="M20 15a3 3 0 0 1 6 0a7 7 0 0 1-13 2a10 10 0 0 1 17-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 40 40"><rect x="5" y="15" width="30" height="23" rx="2" fill="#3b8fe0"/><rect x="3" y="11" width="34" height="8" rx="2" fill="#6db5f5"/><path d="M17 11h6v27h-6zM20 11C8 12 8 0 14 2S20 11 20 11S20 4 26 2S32 12 20 11Z" fill="#ffcf5c"/></svg>'];
const lg=(x,y,b,s)=>`<g transform="translate(${x} ${y})"><g class="lg${b?' b':''}">${s}</g></g>`;
const elf=(c,h,skin)=>{const L='<path d="M0 0V22" stroke="#fff" stroke-width="9"/><path d="M0 1V22" stroke="#d3203c" stroke-width="9" stroke-dasharray="4 4"/><path d="M-6 20H6Q16 19 17 11Q21 26 8 29H-6Z" fill="'+h+'"/>';
return `<svg viewBox="0 0 90 130">${lg(37,98,0,L)}${lg(53,98,1,L)}<path d="M31 70L18 46M59 70L72 46" stroke="${c}" stroke-width="10" stroke-linecap="round"/><circle cx="17" cy="43" r="6" fill="${skin}"/><circle cx="73" cy="43" r="6" fill="${skin}"/><path d="M30 64H60L69 102L60 97L52 103L45 97L37 103L30 97L21 102Z" fill="${c}"/><rect x="26" y="83" width="38" height="7" fill="#3a2418"/><rect x="40" y="81" width="11" height="11" rx="2" fill="none" stroke="#ffcf5c" stroke-width="3"/><path d="M27 43L8 34L25 53ZM63 43L82 34L65 53Z" fill="${skin}"/><circle cx="45" cy="47" r="20" fill="${skin}"/><path d="M29 63L37 70L45 63L53 70L61 63L57 60H33Z" fill="#ffcf5c"/><circle cx="38" cy="46" r="2.6"/><circle cx="52" cy="46" r="2.6"/><circle cx="32" cy="53" r="4" fill="#f08a7a" opacity=".7"/><circle cx="58" cy="53" r="4" fill="#f08a7a" opacity=".7"/><path d="M37 54Q45 63 53 54Z" fill="#8f1027"/><path d="M23 37C27 14 44 2 70 12C60 14 64 24 67 37Z" fill="${h}"/><rect x="20" y="32" width="50" height="9" rx="4.5" fill="#fff"/><circle cx="72" cy="13" r="5.5" fill="#ffcf5c"/></svg>`;};
const DL='<path d="M0 0L2 20L-1 40" stroke="#8a5c3a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-1 38V43" stroke="#2d1d14" stroke-width="9" stroke-linecap="round"/>';
const deer=`<svg viewBox="0 0 140 150">${lg(38,98,1,DL)}${lg(86,98,0,DL)}<path d="M24 78Q10 70 13 60" stroke="#f1e2cf" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M20 82Q22 62 50 64H76L88 34L112 46L102 82Q98 108 62 107Q22 108 20 82Z" fill="#b5835a"/><path d="M44 105Q72 111 98 92Q76 94 44 105Z" fill="#ecd6b6"/><path d="M82 40Q86 18 106 24L128 40Q134 52 120 54Q100 58 88 50Z" fill="#c49468"/><path d="M88 28L70 20L82 38Z" fill="#94633f"/><path d="M92 26C84 8 94 2 88-8M88 10L74 2M104 24C104 8 114 2 112-8M107 8L121 1" stroke="#ead6b4" stroke-width="5" fill="none" stroke-linecap="round"/>${[[88,-8,'#ff4358'],[74,2,'#3ddc84'],[112,-8,'#58b7ff'],[121,1,'#ffcf5c'],[91,12,'#ffcf5c'],[105,10,'#ff8a3d']].map(([x,y,c],i)=>`<circle class="lt" cx="${x}" cy="${y}" r="4.6" fill="${c}" style="animation-delay:${-i*.3}s"/>`).join('')}<circle cx="104" cy="36" r="3.4"/><circle cx="105" cy="35" r="1.1" fill="#fff"/><ellipse cx="127" cy="44" rx="6" ry="5" fill="#4a2c1b"/><path d="M112 51Q119 53 124 50" stroke="#4a2c1b" stroke-width="2" fill="none"/><path d="M78 52L104 66L100 77L73 64Z" fill="#1f8f8a"/><path d="M80 64L74 92L87 94L91 70Z" fill="#26aba4"/><path d="M75 86L88 88M77 78L90 80" stroke="#fff" stroke-width="3"/>${lg(46,98,0,DL)}${lg(94,98,1,DL)}</svg>`;
const santa=`<svg viewBox="0 0 130 130"><g class="chute"><path d="M65 58L2-34M65 58L128-34M65 58L40-34M65 58L90-34" stroke="#fff" stroke-width="1.6"/><path d="M-4-32C-2-104 132-104 134-32Q123-42 111-32Q100-42 88-32Q77-42 65-32Q53-42 42-32Q30-42 19-32Q8-42-4-32Z" fill="#fff"/><path d="M19-32C22-70 42-86 65-86C52-78 42-60 42-32Q30-42 19-32ZM88-32C88-60 78-78 65-86C88-86 108-70 111-32Q100-42 88-32Z" fill="#d3203c"/></g>
<path d="M48 100V118M82 100V118" stroke="#b5162f" stroke-width="20"/><path d="M36 114H60V128H30Q29 118 36 114ZM70 114H94Q101 118 100 128H70Z" fill="#17212b"/><path d="M34 74L14 92" stroke="#b5162f" stroke-width="17" stroke-linecap="round"/><circle cx="12" cy="95" r="8" fill="#2f9a63"/><path d="M30 104C22 66 42 54 65 54C88 54 108 66 100 104Z" fill="#d3203c"/><path d="M60 56H70V106H60Z" fill="#fff"/><rect x="26" y="88" width="78" height="10" fill="#17212b"/><rect x="55" y="85" width="20" height="16" rx="3" fill="none" stroke="#ffcf5c" stroke-width="5"/><path d="M28 104H102" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
<g class="wv"><path d="M94 72L112 46" stroke="#b5162f" stroke-width="17" stroke-linecap="round"/><circle cx="114" cy="42" r="9" fill="#2f9a63"/></g>
<circle cx="65" cy="38" r="21" fill="#f4c6a5"/><path d="M43 38C38 66 52 78 65 80C78 78 92 66 87 38C80 48 74 47 65 47C56 47 50 48 43 38Z" fill="#fff"/><path d="M65 47Q54 42 48 51Q57 56 65 50Q73 56 82 51Q76 42 65 47Z" fill="#edf4f8"/><path d="M59 55Q65 61 71 55Z" fill="#8f1027"/><circle cx="65" cy="43" r="5" fill="#e98f78"/><circle cx="57" cy="35" r="2.6"/><circle cx="73" cy="35" r="2.6"/><path d="M43 26C44 0 72-10 96 14C86 12 86 20 87 26Z" fill="#d3203c"/><rect x="39" y="20" width="52" height="11" rx="5.5" fill="#fff"/><circle cx="97" cy="17" r="8" fill="#fff"/></svg>`;
/* Don Carbón: personaje original, sentado en su saco */
const gob=`<svg viewBox="0 0 120 130"><path d="M20 128C6 104 22 76 60 76C98 76 114 104 102 128Z" fill="#5b4a3f"/><path d="M30 86L44 98M84 84L74 98M28 112L40 108" stroke="#42342b" stroke-width="3"/><rect x="76" y="104" width="16" height="14" fill="#7c6858" stroke="#c9b8a6" stroke-width="1.5" stroke-dasharray="3 2"/>
<path d="M44 92L26 104L24 118M72 92L84 106L82 120" stroke="#39506b" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 116H32V126H8Q7 119 12 116ZM74 118H94Q99 121 98 128H74Z" fill="#241a26"/>
<path d="M36 96C32 66 44 58 58 58C74 58 84 68 80 96Z" fill="#c08a2c"/><path d="M58 60V95" stroke="#8d6218" stroke-width="2.5"/><rect x="64" y="76" width="12" height="11" fill="#39506b" stroke="#e8d3a2" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M40 70L22 84M76 70L92 82" stroke="#a87620" stroke-width="10" stroke-linecap="round"/><circle cx="19" cy="86" r="6.5" fill="#8f7bb0"/><circle cx="95" cy="84" r="6.5" fill="#8f7bb0"/>
<path d="M36 42Q10 34 2 52Q16 60 36 52ZM80 42Q106 34 114 52Q100 60 80 52Z" fill="#8f7bb0"/><path d="M34 46Q18 42 9 51M82 46Q98 42 107 51" stroke="#c6a3c9" stroke-width="4" fill="none"/>
<path d="M34 40C32 60 44 70 58 70C74 70 84 60 82 40C80 24 36 24 34 40Z" fill="#9c88bd"/><path d="M39 36L54 43L52 47L37 42ZM77 36L62 43L64 47L79 42Z" fill="#dcdce6"/><circle cx="48" cy="48" r="4.4" fill="#fff5c9"/><circle cx="68" cy="48" r="4.4" fill="#fff5c9"/><circle cx="46" cy="49" r="2.1"/><circle cx="66" cy="49" r="2.1"/><ellipse cx="58" cy="53" rx="8" ry="6" fill="#b06c9d"/><path d="M44 61Q58 68 73 59" stroke="#3b2747" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M63 63.5L66 69L69 61.5Z" fill="#fff"/>
<path d="M32 34C34 8 56 0 74 8C96 12 98 30 104 40C92 34 88 26 80 26L84 34Z" fill="#39506b"/><path d="M50 9L56 33M66 6L74 31M85 13L82 27" stroke="#7fa3c4" stroke-width="5"/><rect x="29" y="28" width="58" height="8" rx="4" fill="#c9d6e2"/><circle cx="105" cy="42" r="5" fill="#8b8f96"/></svg>`;

/* ---- secuencia ---- */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const xm=()=>document.documentElement.classList.contains('navidad');
const snd=(n,a)=>{try{if(window.Sonido)Sonido.play(n,a);}catch(e){}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const anim=(el,k,o)=>el.animate(k,Object.assign({fill:'backwards',easing:'ease-out'},o));
const ms=(r,top,robo=true,carbon=true)=>{if(!xm())return r<4?1500:900;return r===1?6400+(top>1?(robo?12600:0)+(carbon?7600:0):0):r<4?4200:900;}; // al final entra Don Carbón
const votes=v=>v+' voto'+(v===1?'':'s');
let S=null;
function mount(box,c){
  const t=c.top,gb='<div class="cast c-gob"><div class="held">'+gift+'</div>'+gob+'</div>';
  const col=r=>'<div class="pc p'+r+'" data-r="'+r+'"><div class="ptop"><div class="prize">'+CUP[r]+'</div><div class="pname no">· · ·</div></div>'+
    '<div class="pbase"><b>'+r+'</b><span class="pv"></span></div>'+
    (r===3?'<div class="cast c-elf"><div>'+elf('#2f9a63','#1d6e46','#f4c6a5')+'</div><div>'+elf('#d3203c','#8f1027','#c68e63')+'</div><div class="carry">'+CUP[3]+'</div></div>':r===2?'<div class="cast c-deer"><div style="height:100%">'+deer+'</div><div class="carry">'+CUP[2]+'</div></div>':'<div class="cast c-santa">'+santa+'<div class="carry">'+CUP[1]+'</div></div><div class="cast c-heist"><div class="grab"></div>'+gob+'</div>')+
    (r===t&&r>1?gb:'')+'</div>';
  let list='';
  for(let r=4;r<=t;r++){const row='<div class="row empty" data-r="'+r+'"><div class="n">'+r+'</div><div class="nm">· · ·</div><div class="vt"></div></div>';list+=r===t?'<div class="lastw">'+row+gb+'</div>':row;}
  box.innerHTML='<div class="pod">'+[2,1,3].filter(r=>r<=t).map(col).join('')+'</div>'+(list?'<div class="plist">'+list+'</div>':'');
  box.className='stage'+(list?'':' solo');
  S={box,id:c.id,top:t,seen:new Set(),q:[],busy:false};
  dispatchEvent(new Event('premios:podio'));if(window.Sonido)Sonido.stop();
}
const el=r=>S.box.querySelector('[data-r="'+r+'"]');
function text(r,d){
  dispatchEvent(new CustomEvent('premios:lugar',{detail:{rank:r,name:d.name}})); // la villa de la gran final lo escucha
  const e=el(r),tie=d.tie?' <span class="pill">EMPATE</span>':'';e.classList.add('on');
  if(r<4){const n=e.querySelector('.pname');n.classList.remove('no');n.innerHTML=esc(d.name)+tie;e.querySelector('.pv').textContent=d.label||votes(d.votes);return n;}
  e.classList.remove('empty');e.querySelector('.nm').innerHTML=esc(d.name)+tie;e.querySelector('.vt').textContent=d.label||votes(d.votes);return e;
}
function toss(node,from,dur){ // node ya está en su sitio final; llega volando desde "from"
  const a=from.getBoundingClientRect(),b=node.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
  return anim(node,[{transform:`translate(${dx}px,${dy}px) scale(.6)`},{transform:`translate(${dx*.45}px,${Math.min(dy,0)*.5-innerHeight*.13}px) scale(1.1) rotate(200deg)`,offset:.55},{transform:'rotate(360deg)'}],{duration:dur,easing:'ease-in-out'}).finished;
}
const slam=n=>anim(n,[{opacity:0,transform:'scale(2.4)'},{opacity:1,transform:'scale(.92)',offset:.7},{transform:'none'}],{duration:520});
function pop(e,n){if(!window.confetti)return;const b=e.getBoundingClientRect();confetti({particleCount:n,spread:80,startVelocity:32,origin:{x:(b.left+b.width/2)/innerWidth,y:b.top/innerHeight},colors:['#ffcf5c','#e0344f','#2fb36d','#fff']});}
// regalito de consolación; el del último es el que Don Carbón se lleva
function giveLoot(r){const e=el(r),l=document.createElement('span');l.className='loot';l.innerHTML=gift;if(r<4)e.querySelector('.pname').appendChild(l);else e.querySelector('.vt').before(l);return l;}
function giveTreat(r){const e=el(r),t=document.createElement('span');t.className='treat';t.innerHTML=TREAT[r%4];e.querySelector('.vt').before(t);return t;}
const consol=r=>{let x;if(xm()&&r!==1&&(r>3||(r===S.top&&S.carbon)))x=r===S.top?giveLoot(r):giveTreat(r);if(r>3)fit(r);return x;};
// achica el nombre hasta que quepa en dos líneas sin partir palabras; el último, contando el lugar que ocupará Don Carbón
function fit(r){
  const e=el(r),nm=e.querySelector('.nm'),w=e.parentNode;let k=1;
  const bad=()=>nm.scrollWidth>nm.clientWidth+1||nm.offsetHeight>parseFloat(getComputedStyle(nm).fontSize)*2.7;
  const go=()=>{while(bad()&&k>.5){k-=.05;nm.style.setProperty('--k',k);}};
  go();
  if(r===S.top&&S.carbon&&xm()){const l=e.querySelector('.loot');e.style.transition='none';w.classList.add('con');if(l)l.style.display='none';go();w.classList.remove('con');if(l)l.style.display='';e.offsetWidth;e.style.transition='';}
  if(bad())nm.style.overflowWrap='anywhere';
}
function goblinEnd(r){
  const e=el(r),g=(r<4?e:e.parentNode).querySelector('.c-gob');if(!g)return null;
  if(r>3)e.parentNode.classList.add('con');
  g.classList.add('on','laugh');g.querySelector('.held').style.visibility='visible';
  const c=document.createElement('span');c.className=r<4?'pcoal coal':'coal';c.innerHTML=coal;
  (r<4?e:e.querySelector('.nm')).appendChild(c);return{g,c};
}
/* ---- el número de Don Carbón: chistes propios, se elige uno al azar sin repetir el anterior ---- */
const JOKES={
  roba:['¿Copa de oro? Perfecta para mi sopa recalentada.','Decomiso oficial por exceso de felicidad. Firme aquí.','¡Qué emotivo! Casi siento algo… ah no, era gastritis.','Tanta alegría me baja la presión. Me llevo la copa como medicina.','No es robo: es reciclaje de trofeos ajenos.'],
  devuelve:['¡Aaachú! Está llena de cariño. ¡Soy alérgico!','Puaj… huele a abrazo de tía. ¡Quédensela!','¡Me salieron ronchas navideñas! Ahí les va.','Pesa más que mi conciencia. Se las devuelvo.'],
  ultimo:['Este regalo sí me lo llevo. Te dejo carbón: sirve para el asado.','Cambio justo: yo regalo, vos carbón. Sin factura.','¡Último lugar, primer cliente! Carbón gratis.','No llorés: el carbón combina con todo.','Tu regalo se va de vacaciones conmigo.']};
const lastJoke={};let mine={}; // mine: los que se escriben en el panel; si un momento no tiene, salen los originales
function joke(k){const l=mine[k]&&mine[k].length?mine[k]:JOKES[k];let i;do i=Math.floor(Math.random()*l.length);while(i===lastJoke[k]&&l.length>1);lastJoke[k]=i;return l[i];}
function say(g,k){const old=g.querySelector('.say');if(old)old.remove();const b=document.createElement('div');b.className='say';b.textContent=joke(k);g.appendChild(b);
  const q=b.getBoundingClientRect(),over=Math.max(0,q.right-innerWidth+16);if(over){b.style.marginLeft=-over+'px';b.style.setProperty('--t',34+over+'px');}
  anim(b,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.08)',offset:.7},{transform:'none'}],{duration:320});snd('hablar');return b;}
async function heist(me){
  const ok=()=>me===S&&me.box.isConnected,e=el(1),g=e.querySelector('.c-heist'),prize=e.querySelector('.prize');
  g.classList.add('on');snd('cuerda');
  await anim(g,[{transform:'translateY(-90vh) rotate(5deg)'},{transform:'translateY(5vh) rotate(-3deg)',offset:.75},{transform:'none'}],{duration:1000}).finished;if(!ok())return;
  let b=say(g,'roba');await wait(3700);if(!ok())return;
  const p=prize.getBoundingClientRect(),h=g.querySelector('.grab').getBoundingClientRect(),to=`translate(${h.left+h.width/2-p.left-p.width/2}px,${h.top+h.height/2-p.top-p.height/2}px)`;
  snd('robo');g.classList.add('laugh');
  const held=anim(prize,[{transform:'none'},{transform:to+' rotate(-14deg) scale(.8)'}],{duration:500,fill:'both'});await held.finished;if(!ok())return;
  b.remove();snd('risa');await wait(2300);if(!ok())return;
  g.classList.remove('laugh');snd('achu');
  anim(g,[{transform:'none'},{transform:'rotate(-9deg) scale(1.05,.95)',offset:.6},{transform:'rotate(13deg)',offset:.72},{transform:'none'}],{duration:900});await wait(620);if(!ok())return;
  b=say(g,'devuelve');
  held.cancel();anim(prize,[{transform:to+' rotate(-14deg) scale(.8)'},{transform:'translateY(-13vh) rotate(190deg) scale(1.1)',offset:.55},{transform:'rotate(360deg)'}],{duration:900,easing:'ease-in-out'});snd('lanzar');
  await wait(900);if(!ok())return;snd('regalo');pop(prize,40);
  await wait(2700);if(!ok())return;b.remove();snd('cuerda');
  await anim(g,[{transform:'none'},{transform:'translateY(3vh)',offset:.25},{transform:'translateY(-95vh)'}],{duration:800,easing:'ease-in'}).finished;
  g.classList.remove('on');
}
async function goblin(r){
  const e=el(r),g=(r<4?e:e.parentNode).querySelector('.c-gob'),side=r===2?-1:1;
  const loot=e.querySelector('.loot')||giveLoot(r);
  if(r>3)e.parentNode.classList.add('con');
  g.classList.add('on','hop');snd('saltos');
  await anim(g,[{transform:`translateX(${side*48}vw)`},{transform:'none'}],{duration:1500,easing:'linear'}).finished;
  g.classList.remove('hop');
  snd('robo');
  const a=loot.getBoundingClientRect(),b=g.querySelector('.held').getBoundingClientRect();
  await anim(loot,[{transform:'none'},{transform:`translate(${(b.left-a.left)*.5}px,${(b.top-a.top)*.5-50}px) rotate(-160deg)`},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) rotate(-360deg)`}],{duration:650}).finished;
  loot.remove();
  const x=goblinEnd(r);if(x){snd('carbon');const b=say(g,'ultimo');await toss(x.c,g,750);await wait(3900);b.remove();snd('risa');}
}
const DOOR={3:['translateX(55vw)','none'],2:['translateX(-60vw)','none'],1:['translateY(-95vh) rotate(-7deg)','none']};
async function award(r,d){
  const e=el(r),cast=e.querySelector('.cast'),prize=e.querySelector('.prize'),carry=cast.querySelector('.carry');
  cast.classList.add('on',r===1?'fall':'walk');
  snd(r===1?'paracaidas':r===2?'cascos':'pasos');
  if(r===1)await anim(cast,[{transform:DOOR[1][0]},{transform:'translateY(-62vh) rotate(7deg)',offset:.33},{transform:'translateY(-30vh) rotate(-6deg)',offset:.66},{transform:'none'}],{duration:2700,easing:'linear'}).finished;
  else await anim(cast,[{transform:DOOR[r][0]},{transform:'none'}],{duration:1900}).finished;
  cast.classList.remove('walk');
  const ch=cast.querySelector('.chute');if(ch){anim(ch,[{opacity:1},{opacity:0,transform:'translateY(26px) scaleY(.4)'}],{duration:450});ch.style.display='none';}
  if(r===1){snd('aterriza');await wait(150);snd('jojojo');await wait(900);}
  prize.classList.add('on');const f=toss(prize,carry,900);snd('lanzar');carry.remove();await f;
  slam(text(r,d));snd(['','oro','plata','bronce'][r]);if(r===1)window.fire&&window.fire();else pop(e,r===2?70:50);
  if(r!==1)cast.classList.add('joy');
}
function still(r,d){
  text(r,d);if(r<4)el(r).querySelector('.prize').classList.add('on');
  if(!xm())return;
  if(r<4){const c=el(r).querySelector('.cast');c.classList.add('on');if(r>1)c.classList.add('joy');c.querySelector('.carry').remove();const h=c.querySelector('.chute');if(h)h.remove();}
  consol(r);if(r===1&&S.top>1&&S.carbon){const l=el(S.top).querySelector('.loot');if(l)l.remove();goblinEnd(S.top);}
}
async function run(){
  const me=S;if(me.busy)return;me.busy=true;
  while(me.q.length&&me===S&&me.box.isConnected){
    const [r,d]=me.q.shift(),t0=Date.now();
    try{
      if(r<4){if(xm())await award(r,d);else{el(r).querySelector('.prize').classList.add('on');slam(el(r).querySelector('.prize'));slam(text(r,d));snd(['','oro','plata','bronce'][r]);if(r===1&&window.fire)window.fire();}}
      else{snd('fila',r);anim(text(r,d),[{opacity:0,transform:'translateY(40px) scale(.94)'},{opacity:1,transform:'none'}],{duration:600});}
      if(me===S){const x=consol(r);if(x){slam(x);if(r===me.top)snd('regalo');}}
      if(me!==S)return;
      if(xm()&&r===1&&me.top>1){await wait(600);if(me===S&&me.box.isConnected&&me.robo)await heist(me);if(me===S&&me.box.isConnected&&me.carbon)await goblin(me.top);}
    }catch(e){if(me===S&&me.box.isConnected)console.error(e);}
    await wait(Math.max(250,ms(r,me.top,me.robo,me.carbon)-(Date.now()-t0)));
  }
  me.busy=false;
}
/* instant: la página se abrió con los resultados ya puestos */
function update(c,instant,robo=true,carbon=true){
  S.robo=robo;S.carbon=carbon; // interruptores del panel
  const map={};c.results.forEach(x=>map[x.rank]=x);
  for(let r=S.top;r>=1;r--)if(map[r]&&!S.seen.has(r)){S.seen.add(r);if(instant)still(r,map[r]);else S.q.push([r,map[r]]);}
  if(!instant)run();
}
window.Podio={JOKES,ART:{coal,treat:r=>TREAT[r%4]},setJokes:j=>{mine=j||{};},ms,mount,update,stale:c=>!S||!S.box.isConnected||S.id!==c.id||S.top!==c.top||S.seen.size>c.reveal,
  total:(from,top,robo=true,carbon=true)=>{let t=0;for(let r=top-from;r>=1;r--)t+=ms(r,top,robo,carbon);return t;}};
})();
