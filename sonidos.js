/* Sonidos del podio (#pantalla), sintetizados con Web Audio: no usa archivos de audio.
   Los navegadores no dejan sonar nada hasta que alguien toca la página: para eso es el botón. */
(function(){
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
const N=m=>440*Math.pow(2,(m-69)/12); // nota MIDI -> Hz
function kit(cx,out){
  const len=cx.sampleRate*2,buf=cx.createBuffer(1,len,cx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const env=(t,a,dur,v)=>{const g=cx.createGain();g.gain.value=.0001;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);g.connect(out);return g;};
  const osc=(type,t,dur,f,v,o={})=>{const s=cx.createOscillator(),g=env(t,o.a||.006,dur,v);s.type=type;s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.in||dur));
    if(o.vib){const l=cx.createOscillator(),lg=cx.createGain();l.frequency.value=o.vib;lg.gain.value=f*.03;l.connect(lg).connect(s.frequency);l.start(t);l.stop(t+dur);}
    if(o.lp){const q=cx.createBiquadFilter();q.type='lowpass';q.frequency.value=o.lp;s.connect(q).connect(g);}else s.connect(g);s.start(t);s.stop(t+dur+.02);};
  const noise=(t,dur,type,f,v,o={})=>{const s=cx.createBufferSource(),q=cx.createBiquadFilter(),g=env(t,o.a||.004,dur,v);s.buffer=buf;s.loop=true;q.type=type;q.Q.value=o.q||1;q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+dur);s.connect(q).connect(g);s.start(t,Math.random());s.stop(t+dur+.02);};
  const bell=(t,m,v=.16,dur=1.1)=>{const f=N(m);osc('sine',t,dur,f,v);osc('sine',t,dur*.6,f*2.76,v*.4);osc('sine',t,dur*.3,f*5.4,v*.2);};
  const jingle=(t,v=.07)=>{[5200,6700,8300].forEach(f=>osc('sine',t,.13,f*(1+Math.random()*.02),v*.5));noise(t,.09,'highpass',7000,v);};
  const brass=(t,m,dur,v=.1)=>{osc('sawtooth',t,dur,N(m),v,{a:.03,lp:1900,vib:5.5});osc('sawtooth',t,dur,N(m)*1.005,v*.7,{a:.04,lp:1400});};
  const chord=(t,ms,dur,v)=>ms.forEach(m=>brass(t,m,dur,v));
  const thump=(t,v=.5)=>{osc('sine',t,.28,130,v,{to:42});noise(t,.09,'lowpass',420,v*.6);};
  const whoosh=(t,dur=.6,v=.22)=>noise(t,dur,'bandpass',420,v,{a:dur*.45,to:2600,q:1.4});
  const claps=(t,dur,v)=>{for(let i=0;i<dur*34;i++){const u=Math.random()*dur;noise(t+u,.05,'bandpass',900+Math.random()*1500,v*(1-u/dur*.75),{q:.9});}};
  // voz: sierra por dos formantes
  const voice=(t,f,dur,f1,f2,v,to)=>{const s=cx.createOscillator(),g=env(t,.035,dur,v);s.type='sawtooth';s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(to||f*.8,t+dur);[[f1,1],[f2,.45]].forEach(([x,k])=>{const q=cx.createBiquadFilter(),h=cx.createGain();q.type='bandpass';q.frequency.value=x;q.Q.value=6;h.gain.value=k*3;s.connect(q).connect(h).connect(g);});noise(t,.06,'bandpass',f2,v*.35);s.start(t);s.stop(t+dur+.02);};
  return{
    _:{jingle,osc,noise},
    // trineo: pasa de un lado al otro (dir 1 = hacia la derecha), sube al acercarse y baja al irse
    trineo:(t,{dur,dir})=>{const g=cx.createGain(),p=cx.createStereoPanner(),k=kit(cx,g);g.connect(p).connect(out);
      g.gain.value=.0001;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.9,t+dur*.45);g.gain.setValueAtTime(.9,t+dur*.6);g.gain.linearRampToValueAtTime(.0001,t+dur);
      p.pan.value=-dir*.85;p.pan.setValueAtTime(-dir*.85,t);p.pan.linearRampToValueAtTime(dir*.85,t+dur);
      for(let u=.1,i=0;u<dur-.2;u+=.28,i++){k._.jingle(t+u,i%2?.07:.13);[0,.08].forEach((x,j)=>k._.osc('triangle',t+u+x,.05,j?560:740,.09,{to:300}));}
      k.jojojo(t+dur*.48);},
    // abrir un regalo: jalar el listón, rasgar el papel, destapar la caja y la sorpresa
    abrir:t=>{noise(t,.42,'bandpass',700,.3,{a:.3,to:3800,q:2.5});osc('sine',t+.05,.36,380,.07,{to:1200});
      [[.5,.3],[.86,.22],[1.12,.42]].forEach(([x,d],k)=>{noise(t+x,d,'bandpass',1700+k*500,.26,{a:.03,to:4200,q:.7});for(let u=0;u<d;u+=.014+Math.random()*.016)noise(t+x+u,.018,'highpass',2200+Math.random()*3500,.16+Math.random()*.26);});
      osc('sine',t+1.62,.13,210,.45,{to:720});thump(t+1.64,.28);
      [72,76,79,84,88,91,96].forEach((m,i)=>bell(t+1.74+i*.06,m,.12,1.2));chord(t+2.16,[60,67,72,76],.95,.05);noise(t+1.74,1.1,'highpass',6500,.07,{a:.12});},
    hablar:t=>{for(let i=0,u=0;i<11;i++){const d=.08+Math.random()*.07;voice(t+u,215+Math.random()*90,d,520+Math.random()*350,1300+Math.random()*700,.2,190+Math.random()*60);u+=d+.03+(i===5?.16:0);}},
    achu:t=>{voice(t,240,.5,700,1200,.2,420);noise(t+.56,.35,'bandpass',2600,.5,{to:700,q:.6});voice(t+.56,380,.22,400,900,.25,170);},
    cuerda:t=>{osc('sine',t,.75,900,.12,{to:260,vib:8});for(let i=0;i<7;i++)noise(t+i*.1,.05,'bandpass',500+i*60,.14,{q:4});},
    paquete:t=>{osc('sine',t,.7,1500,.05,{a:.05,to:620,vib:7});bell(t+.05,91,.04,.5);},
    // tren de la gran final: silbato, llega frenando, campana, y arranca otra vez
    tren:t=>{const wh=(u,d)=>{[67,71,74,78].forEach(m=>osc('sawtooth',t+u,d,N(m),.05,{a:.08,lp:1500,vib:5}));noise(t+u,d,'bandpass',1500,.07,{a:.06,q:1});},ch=(u,v)=>{noise(t+u,.13,'bandpass',620,v,{q:.8});osc('sine',t+u,.1,85,v*.9,{to:45});};
      wh(.1,.5);wh(.75,1.1);for(let u=.2,g=.17;u<4.3;u+=g,g*=1.055)ch(u,.1+.22*u/4.3);noise(t+4.3,1.1,'highpass',3200,.16,{a:.05});
      [4.8,5.3,5.8,6.3].forEach(u=>bell(t+u,83,.14,1));wh(6.5,.7);for(let u=6.8,g=.46;u<9.6;u+=g,g=Math.max(.13,g*.86))ch(u,.32*(1-(u-6.8)/3.4));},
    elfos:t=>{for(let i=0;i<12;i++){const u=i*.19;osc('sine',t+u,.12,420+i*38,.11,{to:760+i*48});bell(t+u+.05,[72,76,79,84][i%4]+(i>5?12:0),.06,.5);}jingle(t+2.2,.1);jingle(t+2.4,.1);},
    fila:(t,r=5)=>{const m=[84,81,79,76,72][Math.min(4,Math.max(0,r-4))];osc('triangle',t,.3,N(m),.24);bell(t+.05,m+12,.07,.6);},
    regalo:t=>[79,83,86,91].forEach((m,i)=>bell(t+i*.07,m,.1,.5)),
    saltos:t=>[0,.6,1.2].forEach((x,i)=>{osc('sine',t+x,.26,150+i*22,.36,{to:430+i*40,vib:19});thump(t+x+.3,.24);}),
    robo:t=>{osc('sine',t,.5,420,.2,{to:1700,vib:9});whoosh(t+.05,.5,.2);},
    carbon:t=>{whoosh(t,.55,.13);[.66,.75,.86].forEach((x,i)=>{thump(t+x,.36-i*.07);noise(t+x,.07,'bandpass',1500+i*350,.22,{q:3});});},
    risa:t=>[0,.17,.34,.51,.72,.96].forEach((x,i)=>voice(t+x,265-i*17,.14,680,1750,.3,210-i*13)),
    pasos:t=>{for(let i=0;i<14;i++){noise(t+i*.13,.045,'bandpass',i%2?1250:950,.24,{q:2});if(i%2)jingle(t+i*.13,.06);}},
    cascos:t=>{for(let i=0;i<8;i++){const u=t+i*.23;[0,.09].forEach((x,k)=>osc('triangle',u+x,.06,k?620:840,.24,{to:330}));jingle(u,.08);}},
    lanzar:t=>{whoosh(t,.8,.6);osc('sine',t,.8,340,.17,{to:1050});},
    bronce:t=>{bell(t,79,.2);[60,64,67].forEach((m,i)=>brass(t+.05+i*.13,m,.2));chord(t+.44,[60,64,67,72],.75,.055);claps(t+.4,1.3,.11);},
    plata:t=>{bell(t,84,.2);[62,66,69,74].forEach((m,i)=>brass(t+.05+i*.12,m,.19));chord(t+.53,[62,66,69,74],.95,.06);claps(t+.5,1.7,.15);},
    paracaidas:t=>{osc('sine',t,2.6,1250,.17,{a:.2,to:290,vib:4});noise(t,2.7,'bandpass',500,.1,{a:1,q:.8});for(let i=0;i<54;i++)noise(t+i*.05,.075,'bandpass',230,.12+i*.011,{q:1.2});},
    aterriza:t=>{thump(t,.6);jingle(t+.04,.1);},
    jojojo:t=>[0,.36,.72].forEach((x,i)=>voice(t+x,142-i*10,.3,430,800,.36,102-i*7)),
    oro:t=>{noise(t,1.9,'highpass',4500,.18);thump(t,.5);[60,64,67,72].forEach((m,i)=>brass(t+i*.12,m,.18,.12));chord(t+.5,[60,64,67,72],.4,.06);chord(t+.95,[65,69,72,77],.4,.06);chord(t+1.4,[67,72,76,79],1.7,.065);osc('triangle',t+1.4,1.6,N(36),.24);[84,88,91,96,100].forEach((m,i)=>bell(t+1.5+i*.09,m,.1,1.3));claps(t+.4,4,.2);}
  };
}
let cx=null,bus=null,K=null,vol=null,mute=false;try{mute=localStorage.getItem('premios_mudo')==='1';}catch(e){}
const live=()=>!!cx&&cx.state==='running',here=()=>location.hash==='#pantalla';
function newBus(){bus=cx.createGain();bus.connect(vol);K=kit(cx,bus);}
function init(){if(cx)return;cx=new AC();const lim=cx.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;vol=cx.createGain();vol.gain.value=mute?0:.9;vol.connect(lim).connect(cx.destination);newBus();cx.onstatechange=paint;}
const st=document.createElement('style');st.textContent='#snd{position:fixed;left:14px;bottom:12px;z-index:6;border:1px solid var(--gold);border-radius:99px;padding:9px 16px;font-weight:700;font-size:15px;background:#8f1027;color:#fff}#snd.ok{background:rgba(6,16,29,.6);border-color:transparent;padding:6px 9px;opacity:.45}#snd.ok:hover,#snd:focus-visible{opacity:1}body:not(.r-s) #snd{display:none}';document.head.appendChild(st);
const b=document.createElement('button');b.id='snd';document.body.appendChild(b);
function paint(){const on=live();b.className=on?'ok':'';b.textContent=!on?'🔈 Tocá para activar el sonido':mute?'🔇':'🔊';b.setAttribute('aria-label',!on?'Activar sonido':mute?'Quitar silencio':'Silenciar');}
let was=false;
const wake=()=>{was=live();if(!here()||was)return;init();cx.resume().then(()=>{paint();if(!mute)K.regalo(cx.currentTime+.05);});};
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
b.onclick=()=>{if(!was){was=true;return;}mute=!mute;try{localStorage.setItem('premios_mudo',mute?'1':'0');}catch(e){}vol.gain.setTargetAtTime(mute?0:.9,cx.currentTime,.02);paint();};
const auto=()=>{if(here())init();paint();};addEventListener('hashchange',()=>{stop();auto();});
function stop(){if(!live())return;const old=bus;old.gain.setTargetAtTime(0,cx.currentTime,.05);setTimeout(()=>old.disconnect(),500);newBus();}
window.Sonido={kit,stop,play(n,a){if(live()&&here()&&!document.hidden)K[n](cx.currentTime+.02,a);}};
auto();
})();
