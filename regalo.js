/* Al abrir una votación en #pantalla: una caja de regalo se abre y sale el nombre de la categoría.
   Los tiempos van a la par del sonido "abrir" de sonidos.js. */
(function(){
const css=`
#gift{position:fixed;inset:0;z-index:4;pointer-events:none;overflow:hidden}
#gift>*{position:absolute}
body.r-s #s .s-main,body.r-s #s .s-qrmini{transition:opacity .55s}
body.gifting #s .s-main,body.gifting #s .s-qrmini{opacity:0;transition:none}
.g-box{left:50%;top:50%;width:44vh;height:44vh;margin:0 0 0 -22vh}
.g-box svg{width:100%;height:100%;display:block;overflow:visible}
.g-box g{transform-box:fill-box;transform-origin:center}
.g-rays{left:50%;top:71%;width:150vh;height:150vh;margin:-75vh;border-radius:50%;opacity:0;background:repeating-conic-gradient(rgba(255,214,110,.42) 0 7deg,transparent 7deg 20deg);-webkit-mask-image:radial-gradient(#000 5%,transparent 62%);mask-image:radial-gradient(#000 5%,transparent 62%)}
.g-glow{left:50%;top:67%;width:70vh;height:70vh;margin:-35vh;border-radius:50%;opacity:0;background:radial-gradient(#fff3c4,rgba(255,207,92,.55) 30%,transparent 68%)}
.g-name{left:5vw;right:5vw;top:9vh;height:32vh;display:flex;align-items:center;justify-content:center;opacity:0}
.g-name span{display:block;font:400 clamp(40px,min(8vw,15vh),150px)/.95 'Bebas Neue',sans-serif;letter-spacing:.04em;text-align:center;color:var(--gold);text-shadow:0 0 34px rgba(255,207,92,.6),0 4px 14px #06101d}
.g-name span.long{font-size:clamp(34px,min(5.4vw,12vh),110px)}
.g-star{left:50%;top:66%;width:2.6vh;height:2.6vh;margin:-1.3vh;opacity:0;clip-path:polygon(50% 0,61% 38%,100% 50%,61% 62%,50% 100%,39% 62%,0 50%,39% 38%)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* tiras de papel con borde rasgado, de x1 a x2 */
const tear=(x,flip)=>{let s='';for(let i=0;i<=14;i++){const j=flip?14-i:i;s+=`L${x+(j%2?7:-7)+(j%3?0:4)+(flip?-1:0)} ${92+j*13.7}`;}return s;};
const strip=(x1,x2,i)=>`<g class="pap" data-i="${i}"><path d="M${x1} 92${x2>270?`L272 92L272 140L260 140L260 284`:tear(x2,false)}L${x1<30?40:x1} 284${x1<30?`L40 140L28 140Z`:tear(x1,true)+'Z'}" fill="url(#gpat)"/></g>`;
const box=`<svg viewBox="0 0 300 300"><defs>
<pattern id="gpat" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#c8102e"/><path d="M12 5v14M5 12h14M7 7l10 10M17 7L7 17" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="34" cy="34" r="4.5" fill="#ffcf5c"/></pattern>
<linearGradient id="gbod" x2="0" y2="1"><stop stop-color="#2f9a63"/><stop offset="1" stop-color="#14583a"/></linearGradient></defs>
<ellipse cx="150" cy="287" rx="132" ry="12" fill="#000" opacity=".35"/>
<path d="M44 138L64 116H236L256 138Z" fill="#0b3322"/>
<path d="M40 138H260V284H40Z" fill="url(#gbod)"/><path d="M40 138H260V152H40Z" fill="#000" opacity=".2"/><path d="M134 138h32v146h-32z" fill="#1d7549"/>
<g class="lid"><rect x="28" y="94" width="244" height="46" rx="5" fill="#38b073"/><rect x="28" y="128" width="244" height="12" rx="5" fill="#23804f"/><path d="M134 94h32v46h-32z" fill="#2a9560"/></g>
${strip(28,112,0)}${strip(112,192,1)}${strip(192,272,2)}
<g class="rib v"><path d="M134 92h32v192h-32z" fill="#ffcf5c"/><path d="M140 92h5v192h-5z" fill="#fff0b8"/></g>
<g class="rib h"><path d="M40 196h220v28H40z" fill="#ffcf5c"/><path d="M40 201h220v5H40z" fill="#fff0b8"/></g>
<g class="bow"><path d="M146 92L112 134L128 132L132 146L154 98ZM154 92L188 134L172 132L168 146L146 98Z" fill="#e0a22e"/><path d="M150 88C112 34 66 46 78 78C86 98 126 98 150 90Z" fill="#ffcf5c"/><path d="M150 88C188 34 234 46 222 78C214 98 174 98 150 90Z" fill="#ffcf5c"/><path d="M142 84C118 58 94 60 98 74C102 86 124 88 142 88ZM158 84C182 58 206 60 202 74C198 86 176 88 158 88Z" fill="#e0a22e"/><rect x="136" y="74" width="28" height="26" rx="9" fill="#fff0b8"/></g></svg>`;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),R=(a,b)=>a+Math.random()*(b-a);
let cur=null;
function cancel(){if(cur){cur.remove();cur=null;}document.body.classList.remove('gifting');}
async function open(name){
  cancel();if(document.hidden)return sound();
  const g=cur=document.createElement('div');g.id='gift';g.setAttribute('aria-hidden','true');
  g.innerHTML='<div class="g-rays"></div><div class="g-glow"></div><div class="g-box">'+box+'</div><div class="g-name"><span></span></div>';
  const q=s=>g.querySelector(s),nm=q('.g-name span');nm.textContent=name;if(name.length>26)nm.className='long';
  document.body.appendChild(g);document.body.classList.add('gifting');
  const A=(e,k,duration,delay=0,easing='ease-out')=>e.animate(k,{duration,delay,easing,fill:'both'}),bx=q('.g-box');
  A(bx,[{transform:'translateY(-105vh) rotate(-9deg)',easing:'ease-in'},{transform:'none',offset:.52},{transform:'scale(1.12,.84) translateY(3.6vh)',offset:.66},{transform:'scale(.96,1.05) translateY(-1vh)',offset:.84},{transform:'none'}],760);
  await wait(720);if(cur!==g)return;
  sound();
  // listón: se jala y el lazo se suelta
  A(q('.bow'),[{transform:'none'},{transform:'scale(1.25,.6)',offset:.5},{transform:'translateY(-190px) rotate(150deg) scale(.5)',opacity:0}],620,60);
  A(q('.rib.h'),[{transform:'none'},{transform:'translateX(330px) scaleX(.3)',opacity:0}],420,170,'ease-in');
  A(q('.rib.v'),[{transform:'none'},{transform:'translateY(-250px) scaleY(.3)',opacity:0}],420,250,'ease-in');
  // papel: tres tirones, con sacudida de la caja
  [[500,-1,300],[860,.25,300],[1120,1,420]].forEach(([d,k,t],i)=>{
    A(q('.pap[data-i="'+i+'"]'),[{transform:'none'},{transform:`translate(${k*50}px,-46px) rotate(${k*16+6}deg)`,offset:.3},{transform:`translate(${k*310}px,250px) rotate(${k*130+70}deg) scale(.7)`,opacity:0}],t+520,d);
    bx.animate([{transform:'none'},{transform:`translateX(${k*-1.6}vh) rotate(${k*-3-1}deg)`},{transform:`translateX(${k*1.1}vh) rotate(${k*2+1}deg)`},{transform:'none'}],{duration:260,delay:d});
  });
  bx.animate([{transform:'none'},{transform:'scale(1.1,.86) translateY(3vh)',offset:.72},{transform:'scale(.95,1.07)',offset:.86},{transform:'none'}],{duration:330,delay:1450});
  await wait(1640);if(cur!==g)return;
  // tapa y sorpresa
  A(q('.lid'),[{transform:'none'},{transform:'translate(70px,-250px) rotate(65deg)',offset:.4},{transform:'translate(300px,240px) rotate(250deg)',opacity:0}],1150);
  A(q('.g-glow'),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1.15)',offset:.25},{opacity:.75,transform:'scale(1)'}],900);
  A(q('.g-rays'),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1) rotate(20deg)',offset:.2},{opacity:.85,transform:'scale(1) rotate(70deg)'}],2900,0,'linear');
  for(let i=0;i<34;i++){const s=document.createElement('i');s.className='g-star';s.style.background=['#ffcf5c','#fff','#ff5a6e','#4be39a'][i%4];q('.g-box').before(s);const a=R(-2.9,-.24),d=R(28,74);A(s,[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:`translate(${Math.cos(a)*d*.8}vh,${Math.sin(a)*d*.7}vh) scale(${R(.8,1.7)}) rotate(90deg)`,offset:.45},{opacity:0,transform:`translate(${Math.cos(a)*d*1.15}vh,${Math.sin(a)*d*.55+16}vh) scale(.3) rotate(260deg)`}],R(1100,2100),R(0,260));}
  if(window.confetti)confetti({particleCount:90,spread:100,startVelocity:46,origin:{x:.5,y:.67},colors:['#ffcf5c','#e0344f','#2fb36d','#fff']});
  const wrap=q('.g-name');
  A(wrap,[{opacity:0,transform:'translateY(48vh) scale(.06)'},{opacity:1,transform:'translateY(-3vh) scale(1.12)',offset:.68},{opacity:1,transform:'none'}],780,70);
  await wait(2150);if(cur!==g)return;
  // el nombre vuela a su sitio y aparece la votación
  const h=document.querySelector('#s .s-cat h2');document.body.classList.remove('gifting');
  let k={opacity:0};
  if(h){const rg=document.createRange();rg.selectNodeContents(h);const b=rg.getBoundingClientRect(),n=nm.getBoundingClientRect(),w=wrap.getBoundingClientRect();
    k={transform:`translate(${b.left+b.width/2-(w.left+w.width/2)}px,${b.top+b.height/2-(w.top+w.height/2)}px) scale(${b.width/n.width})`,opacity:0,easing:'ease-in'};}
  A(wrap,[{transform:'none',opacity:1},Object.assign({},k,{opacity:1,offset:.72}),k],720,0,'ease-in-out');
  A(bx,[{transform:'none',opacity:1},{transform:'translateY(60vh) scale(.7)',opacity:0}],480,0,'ease-in');
  ['.g-rays','.g-glow'].forEach(s=>A(q(s),[{opacity:.8},{opacity:0}],420));
  await wait(760);if(cur===g)cancel();
}
function sound(){if(window.Sonido)try{Sonido.play('abrir');}catch(e){}}
addEventListener('hashchange',cancel);
window.Regalo={open,cancel};
})();
