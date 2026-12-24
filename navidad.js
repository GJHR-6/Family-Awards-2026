/* Tema navideño. Para quitarlo después de las fiestas basta con borrar la etiqueta <script src="navidad.js"> de index.html. */
(function(){
const css=`
:root{--bg:#06101d;--bg2:#0d2033;--gold:#ffcf5c;--gold2:#fff0b8;--red:#c8102e;--text:#fdf8ee;--mut:#b4c5d6;--line:#2b4a66;--ok:#4be39a}
html{background:#06101d}
body{background:none}
#v,#s,#a{position:relative;z-index:1}
#xmas{position:fixed;left:0;right:0;top:0;height:100vh;height:100lvh;z-index:0;overflow:hidden;pointer-events:none;background:linear-gradient(180deg,#050d1c 0%,#0a2038 48%,#143a54 82%,#1b4a62 100%)}
#xmas>*{position:absolute}
.xa{left:-20%;right:-20%;top:-14%;height:60%;filter:blur(46px);opacity:.42;background:radial-gradient(38% 46% at 26% 42%,#1fae76,transparent 70%),radial-gradient(34% 40% at 58% 26%,#1b8f8a,transparent 70%),radial-gradient(30% 44% at 84% 46%,#a3243f,transparent 70%);animation:xaur 19s ease-in-out infinite alternate}
@keyframes xaur{from{transform:translateX(-5%) skewX(-7deg)}to{transform:translateX(6%) skewX(8deg) scaleY(1.18)}}
.xstar{width:3px;height:3px;border-radius:50%;background:#fff;animation:xtw 3s ease-in-out infinite alternate}
@keyframes xtw{from{opacity:.15;transform:scale(.6)}to{opacity:.95;transform:scale(1.15)}}
.xmoon{left:69%;top:8%;width:clamp(64px,7.4vw,130px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 34%,#fffdf0,#ffeeb6 58%,#e8cd86);box-shadow:0 0 50px 12px rgba(255,238,182,.32),0 0 150px 50px rgba(255,238,182,.13);opacity:.9}
.xland{left:0;bottom:0;width:100%;height:27%;min-height:150px}
.xwin{animation:xfl 4s infinite}
@keyframes xfl{0%,100%{opacity:1}42%{opacity:.8}46%{opacity:1}70%{opacity:.88}}
.xsmoke{transform-box:fill-box;transform-origin:center;animation:xsm 6s linear infinite;opacity:0}
@keyframes xsm{0%{opacity:0;transform:translate(0,0) scale(.5)}20%{opacity:.4}100%{opacity:0;transform:translate(24px,-66px) scale(2.5)}}
.xb{animation:xbl 1.6s steps(1) infinite}
@keyframes xbl{0%,55%{opacity:1}56%,100%{opacity:.22}}
#xsnow{left:0;top:0;width:100%;height:100%}
.xlights{left:0;top:0;width:100%;height:46px;overflow:visible}
.xlights .xb{filter:drop-shadow(0 0 6px currentColor)}
#xsled{left:0;top:0;width:clamp(250px,33vw,560px);visibility:hidden;will-change:transform;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}
#xsled svg{display:block;width:100%;overflow:visible}
.xdeer{animation:xbob .56s ease-in-out infinite alternate}
@keyframes xbob{from{transform:translateY(3px)}to{transform:translateY(-4px)}}
.xleg{animation:xgal .56s ease-in-out infinite alternate}
@keyframes xgal{from{transform:rotate(-30deg)}to{transform:rotate(32deg)}}
.xleg.b{animation-direction:alternate-reverse}
.xarm{transform-origin:112px 56px;animation:xwave .5s ease-in-out infinite alternate}
@keyframes xwave{from{transform:rotate(-14deg)}to{transform:rotate(24deg)}}
body.r-a .xmoon{display:none}
body.r-a .xlights,body.r-a .xland{opacity:.35}
@media (max-width:900px){.xmoon{left:66%;top:62%}}
/* interfaz */
.s-lobby .url{background:rgba(6,16,29,.82);border-radius:14px;padding:6px 14px}
.prog p{display:inline-block;background:rgba(6,16,29,.72);border-radius:99px;padding:3px 18px}
.s-cat h2,.brand h1,.cat-h{text-shadow:0 0 22px rgba(255,207,92,.35),0 2px 10px #06101d,0 0 4px #06101d}
.s-cat .k{text-shadow:0 0 6px #06101d,0 0 12px #06101d}
@media (min-width:901px){
.board .row{min-height:6.2vh;padding-top:.2vh;padding-bottom:.2vh;margin-bottom:.7vh}
.board .row .nm{font-size:min(2.6vw,3.9vh)}.board .row .n{font-size:min(3.6vw,5vh);line-height:1}
.board .row.first{min-height:8.6vh}.board .row.first .nm{font-size:min(3.8vw,5.6vh)}.board .crown{font-size:min(4vw,5.6vh)}
}
.gold{text-shadow:0 0 24px rgba(255,207,92,.4),0 2px 0 rgba(0,0,0,.25)}
#v{padding-top:52px}#s{padding-top:max(3vh,48px)}
.card,.ac{background:linear-gradient(180deg,rgba(13,34,54,.9),rgba(9,25,41,.86));border-color:#345a78}
.card{box-shadow:0 14px 44px rgba(0,0,0,.35);border-top:4px solid #f4fbff}
input,textarea,select{background:#081827}
.nom,.rk,.cnt span{background:rgba(9,27,44,.92)}
.nom.sel{background:linear-gradient(90deg,#8f1027,#4c1128);border-color:var(--gold)}
.rk.w{background:linear-gradient(90deg,#8f1027,#3b1428)}
.chip{background:rgba(9,27,44,.82);color:#dbe7f1;border-color:#3b6484}
.chip:nth-child(3n+1){border-color:#b9384d}.chip:nth-child(3n+2){border-color:#2f9a63}
.chip.done{border-color:var(--gold);color:var(--gold)}
.noms div{background:rgba(9,27,44,.86);border-color:#3b6484}
.noms div:nth-child(odd){border-color:#c23a50}.noms div:nth-child(even){border-color:#2f9a63}
.bar{background:#081827;height:20px}
.bar i{background:repeating-linear-gradient(-45deg,#d3203c 0 14px,#fff 14px 28px);background-size:39.6px 100%;animation:xcane 1.4s linear infinite}
@keyframes xcane{to{background-position:39.6px 0}}
.row{background:rgba(9,27,44,.84);border-color:#2f5270}
.row.empty .nm{color:#54758f}
.row.on{background:linear-gradient(90deg,rgba(20,96,62,.94),rgba(10,42,48,.9));border-color:#3aa56d}
.row.first{background:linear-gradient(90deg,#a3142e,#5a1230);border-color:var(--gold)}
.modal>div{background:#0d2136}.toast{background:#8f1027}
.s-cat .d,.s-lobby p,.s-live,.prog p,.note,.cat-d{text-shadow:0 1px 6px #06101d}
.brand h1,.s-top h1{position:relative;display:inline-block}
.brand h1::before,.s-top h1::before{content:'';position:absolute;left:-.42em;top:-.36em;width:.86em;height:.7em;transform:rotate(-20deg);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 86 70'%3E%3Cpath d='M12 54C16 22 38 4 64 14c10 4 14 12 14 22-8-8-14-8-16-4 4 6 6 14 6 22z' fill='%23d3203c'/%3E%3Cpath d='M30 52c0-16 8-28 24-34' stroke='%23a3142e' stroke-width='4' fill='none'/%3E%3Crect x='5' y='50' width='70' height='16' rx='8' fill='%23fff'/%3E%3Ccircle cx='78' cy='40' r='8' fill='%23fff'/%3E%3C/svg%3E") center/contain no-repeat}
.s-top h1{margin-left:.3em}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);document.documentElement.classList.add('navidad');

const COL=['#ff4358','#3ddc84','#ffcf5c','#58b7ff','#ff8a3d'];
const R=(a,b)=>a+Math.random()*(b-a);
const root=document.createElement('div');root.id='xmas';root.setAttribute('aria-hidden','true');

/* ---- paisaje ---- */
const pine=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-4" y="-8" width="8" height="12" fill="#3a2a22"/>${[[0,30],[-22,25],[-42,19]].map(([t,w])=>`<path d="M${-w} ${t-6}L0 ${t-42}L${w} ${t-6}Z" fill="${c}"/><path d="M${-w*.45} ${t-26}L0 ${t-42}L${w*.45} ${t-26}Q${w*.2} ${t-20} 0 ${t-26}Q${-w*.2} ${t-20} ${-w*.45} ${t-26}Z" fill="#dcecf5" opacity=".85"/>`).join('')}</g>`;
let far='',near='';
for(let x=20;x<1440;x+=R(38,70))far+=pine(x,150+Math.sin(x/170)*14,R(.5,.8),'#12374a');
[40,120,205,330,440,985,1070,1190,1290,1395].forEach(x=>near+=pine(x,205+Math.sin(x/210)*10,R(1,1.5),'#0f4a3a'));
let tree='';[[0,-28],[-14,-40],[13,-48],[-6,-60],[10,-70],[-20,-24],[20,-26],[-1,-84]].forEach(([x,y],i)=>tree+=`<circle class="xb" cx="${x}" cy="${y}" r="3.4" fill="${COL[i%5]}" style="animation-delay:${-i*.37}s"/>`);
const land=`<svg class="xland" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice">
<path d="M0 150Q220 90 470 142T930 128T1440 146V260H0Z" fill="#2a5a75"/>${far}
<path d="M0 206Q260 150 560 194T1080 188T1440 200V260H0Z" fill="#8fb6cc"/>${near}
<g transform="translate(610 196)"><circle class="xsmoke" cx="72" cy="-84" r="8" fill="#dfeaf1"/><circle class="xsmoke" cx="72" cy="-84" r="8" fill="#dfeaf1" style="animation-delay:-2s"/><circle class="xsmoke" cx="72" cy="-84" r="8" fill="#dfeaf1" style="animation-delay:-4s"/>
<rect x="64" y="-80" width="16" height="30" fill="#7a3b32"/><rect x="61" y="-84" width="22" height="7" rx="3" fill="#f4fbff"/><rect x="0" y="-42" width="96" height="46" fill="#6b3a2a"/><path d="M0-30H96M0-18H96M0-6H96" stroke="#55291d" stroke-width="2"/><path d="M-12-38L48-82L108-38Z" fill="#f4fbff"/><path d="M4-40L48-70L92-40Z" fill="#6b3a2a"/>
<rect x="40" y="-28" width="18" height="32" rx="2" fill="#a3142e"/><circle cx="49" cy="-18" r="5" fill="none" stroke="#3ddc84" stroke-width="3"/><g class="xwin"><rect x="10" y="-28" width="20" height="17" fill="#ffd878"/><rect x="68" y="-28" width="20" height="17" fill="#ffd878"/><circle cx="48" cy="-52" r="6" fill="#ffd878"/></g><path d="M20-28V-11M10-20H30M78-28V-11M68-20H88" stroke="#55291d" stroke-width="2"/></g>
<g transform="translate(775 206)">${pine(0,0,1.5,'#14603e')}${tree}<path d="M0-140l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z" transform="translate(0 32)" fill="#ffcf5c"/></g>
<g transform="translate(872 214)"><circle cy="-13" r="17" fill="#f4fbff"/><circle cy="-38" r="12" fill="#f4fbff"/><circle cy="-56" r="9" fill="#f4fbff"/><path d="M-9-47Q0-42 9-47L10-43Q0-38-10-43Z" fill="#d3203c"/><path d="M6-44l5 14 5-2-6-13Z" fill="#d3203c"/><rect x="-10" y="-66" width="20" height="3" fill="#17212b"/><rect x="-6" y="-78" width="12" height="13" fill="#17212b"/><circle cx="-3" cy="-58" r="1.3"/><circle cx="4" cy="-58" r="1.3"/><path d="M0-55l11 2-11 2Z" fill="#ff8a3d"/><path d="M-11-40L-28-52M11-40L27-50" stroke="#55382b" stroke-width="2.5"/></g>
<path d="M0 236Q330 200 720 226T1440 224V260H0Z" fill="#e4f1f8"/></svg>`;

/* ---- trineo ---- */
const leg=(x,b,d)=>`<g transform="translate(${x} 50)"><g class="xleg${b?' b':''}" style="animation-delay:${d}s"><path d="M0 0L2 15L-3 29" fill="none" stroke="${b?'#7d5233':'#94633f'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 28v3" stroke="#2d1d14" stroke-width="6" stroke-linecap="round"/></g></g>`;
const deer=(x,y,d)=>`<g transform="translate(${x} ${y})"><g class="xdeer" style="animation-delay:${d}s">${leg(27,1,d)}${leg(60,1,d)}<path d="M20 40Q12 34 13 28" stroke="#f1e2cf" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M20 40Q22 28 42 31Q58 32 64 24L74 12L86 22L76 40Q70 56 50 55Q22 58 20 40Z" fill="#a9744a"/><path d="M34 54Q52 58 68 50Q56 50 34 54Z" fill="#e6cda9"/><path d="M72 18Q78 6 90 12L103 21Q105 28 96 28Q84 30 76 24Z" fill="#b57f53"/><path d="M77 11L68 6L72 15Z" fill="#94633f"/><path d="M80 9C76-2 82-8 78-16M79-2L70-9M80-8L88-14M85 9C86 0 92-4 91-12M87 1L96-4" fill="none" stroke="#e9d3ae" stroke-width="3" stroke-linecap="round"/><circle cx="89" cy="17" r="1.9" fill="#1a1210"/><circle cx="103" cy="22" r="3" fill="#2d1d14"/><path d="M65 24L80 37" stroke="#d3203c" stroke-width="5"/><circle cx="78" cy="38" r="3.4" fill="#ffcf5c"/><path d="M42 30V56" stroke="#d3203c" stroke-width="4"/>${leg(33,0,d)}${leg(68,0,d)}</g></g>`;
const sled=document.createElement('div');sled.id='xsled';
sled.innerHTML=`<svg viewBox="0 0 520 150"><path d="M122 64Q300 62 482 58M122 70Q250 80 390 66" fill="none" stroke="#ffcf5c" stroke-width="2"/>
<path d="M28 78C14 40 34 14 58 18C84 20 92 52 84 84Z" fill="#8a5a34"/><path d="M44 21Q58 12 70 22L64 29H50Z" fill="#a9744a"/><path d="M47 27H67" stroke="#ffcf5c" stroke-width="3"/><rect x="22" y="38" width="20" height="20" fill="#2f9a63" transform="rotate(-14 32 48)"/><path d="M31 36L35 58M22 50L42 45" stroke="#fff" stroke-width="3"/><rect x="64" y="34" width="17" height="19" fill="#58b7ff" transform="rotate(10 72 44)"/><path d="M73 34L70 54" stroke="#ffcf5c" stroke-width="3"/>
<path d="M80 92C74 58 88 44 104 44C122 46 128 68 124 94Z" fill="#d3203c"/><path d="M79 76H126V83H79Z" fill="#17212b"/><rect x="99" y="74" width="11" height="11" rx="2" fill="none" stroke="#ffcf5c" stroke-width="3"/>
<circle cx="104" cy="32" r="13" fill="#f4c6a5"/><path d="M90 32C88 52 96 60 106 60C118 58 121 44 118 33C112 40 98 40 90 32Z" fill="#fff"/><path d="M103 36Q108 33 112 36Q108 40 103 36Z" fill="#fff"/><circle cx="115" cy="32" r="3.2" fill="#e98f78"/><circle cx="108" cy="27" r="1.7" fill="#1a1210"/><path d="M90 24C90 6 104-2 116 20Z" fill="#d3203c"/><path d="M96 8Q82 4 74 16" stroke="#d3203c" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="73" cy="18" r="6" fill="#fff"/><rect x="87" y="18" width="33" height="8" rx="4" fill="#fff"/>
<g class="xarm"><path d="M112 58L132 34" stroke="#b5162f" stroke-width="12" stroke-linecap="round"/><circle cx="133" cy="32" r="7" fill="#fff"/><circle cx="137" cy="25" r="6" fill="#2f9a63"/></g>
<path d="M10 60C4 46 22 42 24 58C28 74 44 80 66 80H112C134 80 140 66 148 54C156 44 170 52 164 64C156 92 144 112 116 112H52C24 112 14 88 10 60Z" fill="#b5162f"/><path d="M10 60C4 46 22 42 24 58C28 74 44 80 66 80H112C134 80 140 66 148 54" fill="none" stroke="#ffcf5c" stroke-width="5" stroke-linecap="round"/><path d="M50 97Q62 86 74 97T98 97T122 95" stroke="#ffcf5c" stroke-width="3" fill="none"/>
<path d="M50 112V126M112 112V126" stroke="#e0a93a" stroke-width="5"/><path d="M18 127H146C172 127 178 106 164 100" fill="none" stroke="#ffcf5c" stroke-width="5" stroke-linecap="round"/>
${deer(182,38,0)}${deer(280,33,-.2)}${deer(382,28,-.4)}</svg>`;

root.innerHTML='<div class="xa"></div>'+Array.from({length:46},()=>`<i class="xstar" style="left:${R(0,100)}%;top:${R(0,58)}%;animation-delay:${-R(0,5)}s;animation-duration:${R(1.6,4.5)}s"></i>`).join('')+'<div class="xmoon"></div>'+land;
const cv=document.createElement('canvas');cv.id='xsnow';root.appendChild(cv);
const lights=document.createElement('div');lights.className='xlights';root.appendChild(lights);
root.appendChild(sled);document.body.prepend(root);

/* ---- animación ---- */
const cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,dpr=1,flakes=[],bits=[],gifts=[],pass=null,nextPass=0,dir=1,last=0,wind=0;
const mode=()=>{const h=location.hash;return h==='#pantalla'?'s':h==='#admin'?'a':'v';};
const calm=()=>still.matches&&mode()!=='s';
const sprite=document.createElement('canvas');sprite.width=sprite.height=32;{const g=sprite.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.45,'rgba(255,255,255,.85)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);}
const star=document.createElement('canvas');star.width=star.height=48;{const g=star.getContext('2d');g.translate(24,24);g.strokeStyle='#fff';g.lineWidth=2.4;g.lineCap='round';for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-20);g.moveTo(0,-11);g.lineTo(-6,-17);g.moveTo(0,-11);g.lineTo(6,-17);g.stroke();}}
const flake=y=>{const z=Math.random();return{x:R(0,W),y:y==null?R(-20,H):y,z,r:1.4+z*z*4.4,v:22+z*62,p:R(0,6.3),s:R(.4,1.3),c:z>.86,a:R(0,6.3)};};
function size(){
  W=root.clientWidth;H=root.clientHeight;dpr=Math.min(devicePixelRatio||1,W>900?1.25:2);
  cv.width=W*dpr;cv.height=H*dpr;
  const n=Math.round(Math.min(W>900?230:90,W*H/5200)*(mode()==='a'?.35:1));
  flakes=Array.from({length:n},()=>flake());
  const k=Math.max(3,Math.round(W/230)),w=W/k;let d='M0 4',b='';
  for(let i=0;i<k;i++){d+=`Q${(i+.5)*w} 48 ${(i+1)*w} 4`;for(let j=1;j<6;j++){const t=j/6,y=4+88*t*(1-t),c=COL[(i*5+j)%5];b+=`<g transform="translate(${(i+t)*w} ${y})"><rect x="-2.5" y="-1" width="5" height="5" fill="#2b4a3a"/><ellipse class="xb" cy="9" rx="4.4" ry="6.6" fill="${c}" style="color:${c};animation-delay:${-((i*5+j)%4)*.4}s"/></g>`;}}
  lights.innerHTML=`<svg width="${W}" height="46" style="overflow:visible"><path d="${d}" fill="none" stroke="#1d5a3f" stroke-width="3"/>${b}</svg>`;
  if(calm()){step(0);}
}
function santa(){
  if(pass||mode()==='a'||calm()||document.hidden||document.querySelector('.stage,#gift'))return; // en el podio Santa llega en paracaídas
  const w=sled.offsetWidth;dir=-dir;
  const vh=document.getElementById('v').offsetHeight,low=mode()==='v'&&W<=900&&vh<H*.78; // en el teléfono pasa debajo de la tarjeta
  pass={t:0,w,dur:W>900?11:8,y:low?vh-10+H*.075:H*R(.13,.2),amp:H*(low?.015:R(.03,.06)),drop:[.25,.45,.66,.8].map(v=>v+R(-.05,.05))};
}
const snd=(n,a)=>{try{if(window.Sonido)Sonido.play(n,a);}catch(e){}};
function flyer(dt){
  if(!pass)return;
  const p=pass;if(!p.t)snd('trineo',{dur:p.dur,dir});p.t+=dt/p.dur;
  if(p.t>=1){pass=null;sled.style.visibility='hidden';nextPass=performance.now()+R(22000,40000);return;}
  const h=p.w*150/520,span=W+p.w*2,f=u=>p.y-Math.sin(u*Math.PI)*H*.06+Math.sin(u*9)*p.amp;
  const x=dir>0?-p.w+span*p.t-p.w*.5:W+p.w*.5-span*p.t,y=f(p.t);
  const ang=Math.atan2(f(p.t+.01)-y,span*.01)*180/Math.PI*dir;
  sled.style.visibility='visible';
  sled.style.transform=`translate3d(${x}px,${y}px,0) rotate(${ang}deg) scaleX(${dir})`;
  const tx=dir>0?x+p.w*.03:x+p.w*.97,ty=y+h*.78;
  for(let i=0;i<3;i++)if(bits.length<260)bits.push({x:tx+R(-8,8),y:ty+R(-10,10),vx:-dir*R(10,60),vy:R(-14,34),l:1,d:R(.45,1),r:R(1.6,4.6),c:Math.random()<.6?'#ffcf5c':Math.random()<.5?'#fff':'#ff5a6e'});
  if(p.drop.length&&p.t>p.drop[0]){p.drop.shift();snd('paquete');gifts.push({x:dir>0?x+p.w*.14:x+p.w*.86,y:ty,p:R(0,6),c:COL[Math.floor(R(0,5))],s:W>900?1.25:.85,l:1});}
}
function drawGift(g,dt,now){
  const floor=H-H*.05;
  if(g.y<floor){g.y+=58*dt;g.x+=Math.sin(now/700+g.p)*22*dt;}else g.l-=dt/2.5;
  if(g.l<=0)return false;
  cx.save();cx.globalAlpha=Math.min(1,g.l);cx.translate(g.x,g.y);cx.rotate(g.y<floor?Math.sin(now/700+g.p)*.22:0);cx.scale(g.s,g.s);
  if(g.y<floor){cx.fillStyle='#fdf8ee';cx.beginPath();cx.arc(0,-34,18,Math.PI,0);cx.fill();cx.fillStyle='#d3203c';cx.beginPath();cx.moveTo(-7,-34);cx.quadraticCurveTo(-6,-50,0,-52);cx.quadraticCurveTo(6,-50,7,-34);cx.fill();cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1;cx.beginPath();cx.moveTo(-18,-34);cx.lineTo(0,-9);cx.lineTo(18,-34);cx.stroke();}
  cx.fillStyle=g.c;cx.fillRect(-10,-9,20,18);cx.fillStyle=g.c==='#ffcf5c'?'#c8102e':'#fff';cx.fillRect(-2,-9,4,18);cx.fillRect(-10,-2,20,4);
  cx.lineWidth=2.4;cx.strokeStyle=cx.fillStyle;cx.beginPath();cx.ellipse(-5,-12,5,3,.5,0,7);cx.ellipse(5,-12,5,3,-.5,0,7);cx.stroke();cx.restore();return true;
}
function step(dt){
  const now=performance.now();
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  wind=Math.sin(now/7000)*16+Math.sin(now/2300)*7;
  for(const f of flakes){
    f.y+=f.v*dt;f.x+=(wind*(.4+f.z)+Math.sin(now/1000*f.s+f.p)*14)*dt;
    if(f.y>H+14)Object.assign(f,flake(-14));
    if(f.x>W+14)f.x=-14;else if(f.x<-14)f.x=W+14;
    cx.globalAlpha=.35+f.z*.55;
    if(f.c){f.a+=dt*.5;cx.save();cx.translate(f.x,f.y);cx.rotate(f.a);const r=f.r*1.7;cx.drawImage(star,-r,-r,r*2,r*2);cx.restore();}
    else cx.drawImage(sprite,f.x-f.r,f.y-f.r,f.r*2,f.r*2);
  }
  bits=bits.filter(b=>{b.l-=dt*b.d;if(b.l<=0)return false;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(b.g||0)*dt;cx.globalAlpha=b.l;cx.fillStyle=b.c;const r=b.r*(.6+.4*Math.sin(now/60+b.x));cx.beginPath();cx.moveTo(b.x,b.y-r*1.7);cx.lineTo(b.x+r*.5,b.y-r*.5);cx.lineTo(b.x+r*1.7,b.y);cx.lineTo(b.x+r*.5,b.y+r*.5);cx.lineTo(b.x,b.y+r*1.7);cx.lineTo(b.x-r*.5,b.y+r*.5);cx.lineTo(b.x-r*1.7,b.y);cx.lineTo(b.x-r*.5,b.y-r*.5);cx.fill();return true;});
  cx.globalAlpha=1;gifts=gifts.filter(g=>drawGift(g,dt,now));
}
function loop(now){
  requestAnimationFrame(loop);
  if(document.hidden||calm()){last=now;return;}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(now>nextPass&&!pass)santa();
  flyer(dt);step(dt);
}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(root.clientWidth!==W||root.clientHeight!==H)size();},150);});
addEventListener('hashchange',()=>{pass=null;sled.style.visibility='hidden';size();});
addEventListener('premios:podio',()=>{pass=null;sled.style.visibility='hidden';nextPass=0;});
addEventListener('premios:voto',()=>{if(calm())return;for(let i=0;i<70;i++)bits.push({x:W/2+R(-W*.3,W*.3),y:H*.55,vx:R(-150,150),vy:R(-340,-90),g:330,l:1,d:R(.45,.8),r:R(2,5.5),c:COL[i%5]});});
size();nextPass=performance.now()+3500;requestAnimationFrame(loop);
})();
