// Rangka yang dikongsi: header, skor, menu pause, simpanan, bunyi, canvas dan kesan
const $=i=>document.getElementById(i),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
let calm=false;
const mem={get(k){try{return JSON.parse(localStorage.getItem('hp-'+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem('hp-'+k):localStorage.setItem('hp-'+k,JSON.stringify(v))}catch{}}};
const still=()=>{calm=mem.get('calm')===true||matchMedia('(prefers-reduced-motion:reduce)').matches;document.documentElement.classList.toggle('calm',calm)};still();
const satu=()=>{const c=document.documentElement.classList,w=parent!==self&&!!parent.MG_WEB,p=parent.innerWidth<=500;c.toggle('satu',w&&p);c.toggle('atas',w&&!p)};satu();addEventListener('resize',satu);
const ICON={
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',up:'<path d="M5 15l7-7 7 7"/>',down:'<path d="M5 9l7 7 7-7"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',
 turn:'<path d="M19 12a7 7 0 1 1-2-5M18 2v6h-6"/>',drop:'<path d="M5 5l7 6 7-6M5 12l7 6 7-6M5 22h14"/>'};
const icon=n=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

// Keluar dari game = pusingan tamat, buka semula mula baru. Tukar ke true kalau nak game sambung balik
const SAMBUNG=false;
/* o: id, title, how, rt (masa nyata), start(), save(), load(s), scoreName, bestName, manualBest */
function shell(o){
  const G={running:false,live:false,snd:!!mem.get('snd')};let sc=0,best=mem.get(o.id+'-best')||0,rec=false,ac;
  document.body.insertAdjacentHTML('afterbegin',`<header><h1>${o.title}</h1><div class="st"><b id="sc">0</b>${o.scoreName||'Skor'}</div><div class="st"><b id="bs">0</b>${o.bestName||'Terbaik'}</div><button id="menu" aria-label="Menu">${icon('menu')}</button></header>`);
  document.body.insertAdjacentHTML('beforeend','<div id="ov" hidden><div class="card" role="dialog" aria-modal="true"></div></div>');
  const nf=n=>n.toLocaleString('en-US'),ov=$('ov'),card=ov.firstChild;
  G.best=n=>{if(n!=null){if(o.manualBest&&n>best)parent.tim?.menang(o.id,document.querySelector('#lv [aria-pressed=true]')?.dataset.l);best=n;mem.set(o.id+'-best',n)}$('bs').textContent=best?nf(best):'0';return best};
  G.score=n=>{sc=n;$('sc').textContent=nf(n);if(!o.manualBest)parent.tim?.skor(o.id,n);if(!o.manualBest&&n>best){rec=true;G.best(n)}};
  G.beep=(f,d=.08,t='triangle')=>{if(!G.snd)return;try{ac??=new AudioContext();const a=ac.createOscillator(),g=ac.createGain();a.type=t;a.frequency.value=f;g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);a.connect(g).connect(ac.destination);a.start();a.stop(ac.currentTime+d)}catch{}};
  G.keep=()=>{if(SAMBUNG&&G.live&&o.save)mem.set(o.id+'-save',o.save())};
  const show=(html,wait)=>{card.innerHTML=html;ov.hidden=false;card.style.animation='none';void card.offsetWidth;card.style.animation='';const b=card.querySelector('.pri');if(wait){b.disabled=true;setTimeout(()=>{b.disabled=false;b.focus({focusVisible:false})},500)}else b.focus({focusVisible:false})};
  const run=()=>{ov.hidden=true;document.activeElement?.blur();G.live=G.running=true;o.resume?.()};
  // Syiling dibayar sekali setiap pusingan: bila tamat, mula semula atau keluar
  let dibayar=false;G.bayar=()=>{if(dibayar||o.manualBest||!(sc>0))return;dibayar=true;try{parent.syiling?.skor(o.id,sc)}catch{}};
  const fresh=()=>{G.bayar();dibayar=false;rec=false;mem.set(o.id+'-save',null);G.score(0);parent.tim?.baru(o.id);o.start()};
  G.pause=()=>{if(!ov.hidden)return;G.running=false;G.keep();show(`<h2>Rehat dulu</h2><p>${o.how}</p><button class="pri" data-a="go">Sambung</button>${parent.cara?'<button data-a="how">Cara main</button>':''}<button data-a="new">Mula semula</button><button data-a="snd">Bunyi: ${G.snd?'buka':'tutup'}</button>`)};
  G.over=(title,{text='',next='Main lagi',score=true}={})=>{G.running=G.live=false;G.bayar();mem.set(o.id+'-save',null);setTimeout(()=>show(`<h2>${title}</h2>${score?`<div class="num">${nf(sc)}</div>`:''}${text?`<p>${text}</p>`:''}${rec&&score?'<div class="rec">Rekod baru!</div>':''}<button class="pri" data-a="new">${next}</button>`,true),o.rt?500:900)};
  G.fresh=()=>{fresh();run()};
  G.party=()=>{if(calm)return;for(let i=0;i<60;i++){const b=document.createElement('span');b.className='bit';b.style.cssText=`left:${Math.random()*100}%;background:${['#ff5a4e','#ffdc5e','#fff','#4fc3f7','#7be495'][i%5]};--x:${rnd(160)-80}px;animation-delay:${Math.random()*.7}s`;b.onanimationend=()=>b.remove();document.body.append(b)}};
  card.onclick=e=>{const b=e.target.closest('button'),a=b?.dataset.a;if(a==='go')run();else if(a==='new'){fresh();run()}else if(a==='how')parent.cara();else if(a==='snd'){G.snd=!G.snd;mem.set('snd',G.snd);b.textContent='Bunyi: '+(G.snd?'buka':'tutup');G.beep(660)}};
  $('menu').onclick=G.pause;
  // Setting di home screen ditukar masa game terbuka
  addEventListener('storage',e=>{if(e.key==='hp-calm')still();else if(e.key==='hp-snd'){G.snd=!!mem.get('snd');const b=card.querySelector('[data-a=snd]');if(b)b.textContent='Bunyi: '+(G.snd?'buka':'tutup')}});
  addEventListener('keydown',e=>{if(e.key==='Escape'){if(ov.hidden)G.pause();else card.querySelector('[data-a=go]')?.click()}else if(G.running&&/^(Arrow|\s)/.test(e.key))e.preventDefault()});
  // Klik mouse tak ambil fokus, supaya Space dan Enter kekal untuk game
  addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
  addEventListener('contextmenu',e=>e.preventDefault());
  if(o.rt)addEventListener('blur',()=>{if(G.running)G.pause()});
  addEventListener('pagehide',G.keep);setInterval(()=>{if(G.running)G.keep()},1500);
  G.canvas=(w,h)=>{
    const box=document.querySelector('.cv'),c=document.createElement('canvas'),x=c.getContext('2d');box.append(c);
    const fit=()=>{const s=Math.min(box.clientWidth/w,box.clientHeight/h),d=devicePixelRatio||1;c.style.width=w*s+'px';c.style.height=h*s+'px';c.width=w*s*d;c.height=h*s*d;x.setTransform(s*d,0,0,s*d,0,0)};
    new ResizeObserver(fit).observe(box);fit();
    return{c,x,pos:e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]}};
  };
  G.loop=(up,draw)=>{let l=0;const f=t=>{const d=Math.min(.034,(t-l)/1000||0);l=t;if(G.running)up(d);fx.step(d);draw(t/1000);requestAnimationFrame(f)};requestAnimationFrame(f)};
  G.boot=()=>{
    G.best();const s=SAMBUNG&&o.save&&mem.get(o.id+'-save');
    if(s){o.load(s);G.live=true;if(o.rt)G.pause();else run()}
    else{mem.set(o.id+'-save',null);G.score(0);parent.tim?.baru(o.id);o.start();if(o.rt)show(`<h2>${o.title}</h2><p>${o.how}</p><button class="pri" data-a="go">Main</button>`);else run()}
  };
  return window.G=G;
}
const fx={p:[],
  burst(x,y,c,n=10,v=150){if(calm)return;for(let i=0;i<n;i++){const a=Math.random()*7,s=v*(.3+Math.random());this.p.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,c,l:.6,r:2+Math.random()*3})}},
  text(x,y,t,c='#fff'){this.p.push({x,y,vx:0,vy:-46,t,c,l:.9})},
  step(d){this.p=this.p.filter(p=>{p.x+=p.vx*d;p.y+=p.vy*d;if(!p.t)p.vy+=420*d;return(p.l-=d)>0})},
  draw(x){for(const p of this.p){x.globalAlpha=Math.min(1,p.l*2.4);x.fillStyle=p.c;if(p.t){x.font='400 19px "Lilita One",sans-serif';x.textAlign='center';x.fillText(p.t,p.x,p.y)}else{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}}x.globalAlpha=1}};
const rr=(x,a,b,w,h,r,c)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(c)x.fillStyle=c;x.fill()};
const dot=(x,a,b,r,c)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()};
const swipe=(el,f)=>{let s;el.addEventListener('pointerdown',e=>{s=[e.clientX,e.clientY]});el.addEventListener('pointermove',e=>{if(!s)return;const a=e.clientX-s[0],b=e.clientY-s[1];if(Math.max(Math.abs(a),Math.abs(b))>24){f(Math.abs(a)>Math.abs(b)?(a>0?'right':'left'):(b>0?'down':'up'));s=el.dataset.multi?[e.clientX,e.clientY]:null}});addEventListener('pointerup',()=>s=null)};
const DIR={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
