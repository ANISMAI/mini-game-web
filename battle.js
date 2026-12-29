// Battle: markah mingguan team. Simpan di sini dulu, kemudian hantar ke papan markah Google Sheet
const tim=(()=>{
const get=k=>{try{return JSON.parse(localStorage.getItem('hp-tim'+k))}catch{return null}},set=(k,v)=>{try{localStorage.setItem('hp-tim'+k,JSON.stringify(v))}catch{}};
const S=['ular','2048','blok','susun','bangunan','poker'],GM=[...S,'meow','pulau','dam','bom','parking','password'];
const esc=t=>String(t).replace(/[<>&"'`]/g,c=>'&#'+c.charCodeAt(0)+';'),nf=n=>n.toLocaleString('en-US');
const week=(o=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+o*7);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const url=()=>window.TIM_URL||get('')?.u||'',ready=()=>!!(url()&&get('')?.n),pub=()=>(get('')?.id||'').slice(0,6);
// Link web: #t= papan markah team, #p= pemain yang sama di peranti lain
const good=u=>/^https:\/\/script\.google\.com\/\S+\/exec$/.test(u)||location.hostname==='127.0.0.1'&&/^http:\/\/127\.0\.0\.1:/.test(u);
const nice=n=>String(n||'').replace(/[<>&"'`\\]/g,'').replace(/^[=+\-@\s]+/,'').trim().slice(0,12);
const base=()=>window.WEB_URL||(window.MG_WEB?location.origin+location.pathname:'');
const link=t=>{const m=/[#&]t=([\w-]{20,150})/.exec(t);return m?`https://script.google.com/macros/s/${m[1]}/exec`:''};
const player=t=>{try{const m=/[#&]p=([\w-]+)/.exec(t);if(!m)return null;const d=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));return good(d.u)&&/^[a-z0-9]{12}$/.test(d.id)&&nice(d.n)?{u:d.u,id:d.id,n:nice(d.n),c:Math.min(7,Math.max(0,d.c|0))}:null}catch{return null}};
const team=()=>{const m=/^https:\/\/script\.google\.com\/macros\/s\/([\w-]+)\/exec$/.exec(url());return base()&&m?base()+'#t='+m[1]:url()};
const self=()=>{const{u,id,n,c}=get('');return base()+'#p='+btoa(unescape(encodeURIComponent(JSON.stringify({u:u||url(),id,n,c})))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const wipe=(...k)=>k.forEach(k=>localStorage.removeItem('hp-tim'+k));
function join(p){const me=get('');if(p.id===me?.id)return true;if(me?.n){if(!confirm(`Peranti ini guna nama "${me.n}". Tukar kepada "${p.n}"?`))return false;wipe('-m')}wipe('-r','-b');set('',p);return true}
function hash(t){const p=player(t),me=get('');if(p)join(p);else if(!me?.u&&link(t))set('',{...me,u:link(t)})}
let hook={},apps=[],form=false,sel='ular',busy=false,again=false,err='',timer=0;
const name=k=>apps.find(a=>a.id===k)?.n||k;
// Markah aku: minggu ini dan minggu lepas, supaya markah yang belum sempat dihantar tak hilang
function mine(){let m=get('-m');const w=week();if(!m||m.w!==w){m={w,s:{},p:m&&m.w===week(-1)?{w:m.w,s:m.s}:null};set('-m',m)}return m}
function put(k,f){if(!GM.includes(k))return;const m=mine(),o=m.s[k]||0,v=f(o);if(v<=o)return;m.s[k]=v;set('-m',m);if(ready()){clearTimeout(timer);timer=setTimeout(sync,4000)}}
const baru=k=>set('-j',{...get('-j'),[k]:week()});
const skor=(k,n)=>{if(n>0&&(k==='poker'||get('-j')?.[k]===week()))put(k,()=>Math.floor(n))};
const menang=(k,l=0)=>put(k,o=>o+1+(+l||0));
const clean=r=>(Array.isArray(r)?r:[]).filter(x=>x&&/^\d{4}-\d\d-\d\d$/.test(x.w)&&x.n).map(x=>({w:x.w,i:String(x.i),n:String(x.n).slice(0,12),c:Math.min(7,Math.max(0,x.c|0)),s:Object.fromEntries(GM.map(k=>[k,Math.floor(+x.s?.[k])||0]).filter(a=>a[1]>0))}));
function rows(w,src){
  const r=(src||get('-r')||[]).filter(x=>x.w===w).map(x=>({...x,s:{...x.s}})),me=get('');
  if(!src&&me?.n){const m=mine(),q=w===m.w?m.s:m.p?.w===w?m.p.s:null;let x=r.find(x=>x.i===pub());if(!x&&w===m.w)r.push(x={w,i:pub(),n:me.n,c:me.c,s:{}});if(x){if(w===m.w){x.n=me.n;x.c=me.c}for(const k in q||{})x.s[k]=Math.max(x.s[k]||0,q[k])}}
  return r;
}
const board=(r,k)=>{const l=r.filter(x=>x.s[k]>0).sort((a,b)=>b.s[k]-a.s[k]);return l.map(x=>({...x,v:x.s[k],k:1+l.filter(y=>y.s[k]>x.s[k]).length}))};
function total(r){
  const t=r.map(x=>({...x,v:0,g:0}));for(const k of GM)for(const x of board(r,k))if(x.k<4){const y=t.find(y=>y.i===x.i);y.v+=4-x.k;if(x.k===1)y.g++}
  const up=(a,b)=>b.v-a.v||b.g-a.g;t.sort(up);return t.map(x=>({...x,k:1+t.filter(y=>up(x,y)>0).length}));
}
const champs=r=>[...new Set(r.map(x=>x.w))].filter(w=>w<week()).sort().reverse().map(w=>[w,total(rows(w)).filter(x=>x.k===1&&x.v>0)]).filter(a=>a[1].length);
// Berita: banding papan lama dengan yang baru
function news(old,now){
  const w=week(),i=pub(),a=old.filter(x=>x.w===w),b=now.filter(x=>x.w===w),o=[],me=a.find(x=>x.i===i),me2=b.find(x=>x.i===i);
  for(const x of b){if(x.i===i)continue;const y=a.find(y=>y.i===x.i);for(const k of GM){const m=me?.s[k]||0,m2=me2?.s[k]||0,p=y?.s[k]||0,q=x.s[k]||0;
    if(m&&m>=p&&q>m2)o.push(`${x.n} baru potong kau dalam ${name(k)}!`);else if(m2&&p>=m&&p&&m2>q)o.push(`Kau dah potong ${x.n} dalam ${name(k)}!`);
    else if(q&&board(b,k)[0].i===x.i&&board(a,k)[0]?.i!==x.i)o.push(`${x.n} sekarang nombor 1 dalam ${name(k)}.`)}}
  for(const x of b)if(x.i!==i&&!old.some(y=>y.i===x.i))o.unshift(`${x.n} dah masuk battle!`);
  const lw=week(-1);if(old.length&&get('-h')!==lw){const c=total(now.filter(x=>x.w===lw)).filter(x=>x.k===1&&x.v>0);if(c.length){set('-h',lw);o.unshift(`Juara minggu lepas: ${c.map(x=>x.n).join(' dan ')}!`)}}
  return o;
}
async function sync(){
  if(!ready())return false;if(busy){again=true;return false}busy=true;clearTimeout(timer);
  const me=get(''),m=mine(),l=[...(m.p&&Object.keys(m.p.s).length?[m.p]:[]),{w:m.w,s:m.s}],c=new AbortController(),t=setTimeout(()=>c.abort(),20000);let ok=false;
  try{
    const d=JSON.parse(await(await fetch(url(),{method:'POST',body:JSON.stringify({id:me.id,n:me.n,c:me.c,l}),signal:c.signal})).text());if(!d.ok)throw Error(d.ralat);
    const now=clean(d.r),old=get('-r'),my=now.find(x=>x.w===m.w&&x.i===pub());set('-r',now);if(my){const q=mine();if(q.w===my.w){for(const k in my.s)q.s[k]=Math.max(q.s[k]||0,my.s[k]);set('-m',q)}}err='';ok=true;
    if(old){const o=news(old,now);if(o.length){const b=get('-b')||{l:[],n:0};set('-b',{l:[...o,...b.l].slice(0,6),n:b.n+o.length});hook.news?.(o)}}
  }catch{err='Tak dapat sambung ke papan markah. Markah kau selamat, nanti dihantar semula.'}
  clearTimeout(t);busy=false;hook.draw?.();if(again){again=false;setTimeout(sync,500)}return ok;
}
// Paparan
const CC=[['#ff9d45','#ffe3a3'],['#8a8fa8','#cfe6ff'],['#fff','#ff9db8'],['#4a4468','#b9f0c9'],['#f7d9a8','#8cc2ff'],['#a8683c','#ffd84a'],['#ffc9dc','#c9b3ff'],['#9fd8c8','#ffb38f']];
const face=(c,z=44)=>`<svg class="av" width="${z}" height="${z}" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${CC[c][1]}"/><path d="M9 21L8 6l10 6q6-2 12 0L40 6l-1 15q2 18-15 19Q7 39 9 21z" fill="${CC[c][0]}" stroke="#2a1a33" stroke-width="2.4" stroke-linejoin="round"/><circle cx="18" cy="24" r="2.800" fill="${c===3?'#ffe14d':'#2a1a33'}"/><circle cx="30" cy="24" r="2.800" fill="${c===3?'#ffe14d':'#2a1a33'}"/><path d="M21.500 29h5L24 32z" fill="#e2506a"/><path d="M24 32q-3 4-6 2M24 32q3 4 6 2" fill="none" stroke="${c===3?'#fff':'#2a1a33'}" stroke-width="1.800" stroke-linecap="round"/></svg>`;
const crown='<svg class="cr" width="38" height="28" viewBox="0 0 38 28" aria-hidden="true"><path d="M4 25L1 7l9 6 9-12 9 12 9-6-3 18z" fill="#ffd84a" stroke="#2a1a33" stroke-width="2.400" stroke-linejoin="round"/></svg>';
const line=(x,u)=>`<li class="${x.i===pub()?'me':''}"><b>${x.k}</b>${face(x.c,38)}<span>${esc(x.n)}${x.i===pub()?' <small>(kau)</small>':''}</span><strong>${nf(x.v)}<small> ${u}</small></strong></li>`;
const day=w=>{const[y,m,d]=w.split('-');return +d+' '+['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'][m-1]};
function setup(){
  const me=get('')||{};return`<div class="mk bt" tabindex="-1"><h1>Battle</h1><form class="bf" id="bf"><h2>${me.n?'Tukar nama':'Masuk battle team'}</h2>
   ${window.TIM_URL?'':me.u&&!me.n?`<input id="bu" type="hidden" value="${esc(me.u)}">`:`<label for="bu">Link papan markah</label><input id="bu" autocomplete="off" spellcheck="false" placeholder="Tampal link dari team kau" value="${esc(me.u||'')}">`}
   <label for="bn">Nama samaran</label><input id="bn" maxlength="12" autocomplete="off" spellcheck="false" placeholder="Contoh: Mat Kopi" value="${esc(me.n||'')}">
   <fieldset><legend>Pilih kucing</legend>${CC.map((_,i)=>`<label><input type="radio" name="bc" value="${i}" ${i===(me.c||0)?'checked':''} aria-label="Kucing ${i+1}">${face(i,56)}</label>`).join('')}</fieldset>
   <p id="be" role="alert"></p><button class="go">${me.n?'Simpan':'Jom battle!'}</button>${me.n?'<button type="button" class="alt" data-b="x">Batal</button>':''}</form>
   <p class="nt">Yang dihantar cuma nama samaran, pilihan kucing dan markah battle kau.</p></div>`;
}
function page(ic){
  if(form||!ready())return setup();
  const w=week(),r=rows(w),t=total(r),win=t.filter(x=>x.v>0),nol=t.filter(x=>!x.v),b=get('-b')||{l:[]},g=board(r,sel),h=champs(get('-r')||[]),lf=7-(new Date().getDay()+6)%7,p=[win[1],win[0],win[2]];
  return`<div class="mk bt" tabindex="-1"><div class="bh"><h1>Battle</h1><span>${lf===1?'Hari terakhir!':'Tinggal '+lf+' hari'}</span></div>${err?`<p class="er" role="status">${err}</p>`:''}
   <div class="pd">${p.map((x,i)=>`<div class="p${[2,1,3][i]}">${x?`${x.k===1?crown:''}${face(x.c,i===1?74:58)}<strong>${esc(x.n)}</strong><i><b>${x.k}</b>${x.v} mata</i>`:'<strong>Kosong</strong><i><b>?</b></i>'}</div>`).join('')}</div>
   ${win.length>3?`<ol class="rk">${win.slice(3).map(x=>line(x,'mata')).join('')}</ol>`:''}
   ${nol.length?`<div class="jn"><h3>${win.length?'Belum masuk ranking':'Dah masuk battle'}</h3><ul>${nol.map(x=>`<li class="${x.i===pub()?'me':''}">${face(x.c,34)}<span>${esc(x.n)}${x.i===pub()?' (kau)':''}</span></li>`).join('')}</ul></div>`:''}
   <p class="nt">Setiap game: nombor 1 dapat 3 mata, nombor 2 dapat 2, nombor 3 dapat 1.</p>
   ${b.l.length?`<h2>Berita panas</h2><ul class="nw">${b.l.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   <h2>Ranking game</h2><div class="gs" id="gs">${GM.map(k=>`<button data-g="${k}" aria-label="${name(k)}" aria-pressed="${k===sel}">${ic(apps.find(a=>a.id===k))}</button>`).join('')}</div>
   <div class="gb"><h3>${name(sel)}</h3>${S.includes(sel)?'':'<small>Menang Senang +1, Biasa +2, Susah +3</small>'}${g.length?`<ol class="rk">${g.map(x=>line(x,S.includes(sel)?'':'mata')).join('')}</ol>`:'<p>Belum ada markah minggu ini. Jadi yang pertama!</p>'}<button class="go" data-b="p">Main ${name(sel)}</button></div>
   ${h.length?`<h2>Hall of Fame</h2><ol class="hf">${h.map(([w,l])=>`<li>${face(l[0].c,46)}<strong>${l.map(x=>esc(x.n)).join(', ')}</strong><small>Minggu ${day(w)}</small></li>`).join('')}</ol>`:''}
   <div class="bb"><button data-b="r">Refresh</button><button data-b="n">Tukar nama</button><button data-b="c">Salin link team</button>${base()?'<button data-b="m">Main di peranti lain</button>':''}</div>${base()?'<p class="nt">"Main di peranti lain" salin link untuk kau sahaja. Buka di phone atau PC kau, markah masuk nama yang sama. Jangan bagi orang lain.</p>':''}</div>`;
}
function wire(root,ic,play){
  let last='';const draw=()=>{const html=page(ic);if(html===last&&root.querySelector('.bt'))return;last=html;const o=root.firstChild,y=o?.scrollTop||0,x=root.querySelector('#gs')?.scrollLeft||0;root.innerHTML=html;root.firstChild.scrollTop=y;const g=root.querySelector('#gs');if(g){g.scrollLeft=x;g.onwheel=e=>{e.preventDefault();g.scrollLeft+=e.deltaY||e.deltaX}}
    const f=root.querySelector('#bf');if(f)f.onsubmit=async e=>{e.preventDefault();
      const n=nice(f.querySelector('#bn').value),v=window.TIM_URL||f.querySelector('#bu').value.trim(),q=player(v),u=link(v)||v,E=f.querySelector('#be'),B=f.querySelector('.go');
      if(q){if(join(q)){form=false;draw();sync()}return}
      if(!good(u))return E.textContent='Link tak betul. Minta team kau tekan "Salin link" dalam Battle, dan tampal di sini.';
      if(!n)return E.textContent='Letak nama dulu.';
      const was=get(''),id=was?.id||Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>'abcdefghijklmnopqrstuvwxyz012345'[v%32]).join('');
      if(was?.u!==u){localStorage.removeItem('hp-tim-r');localStorage.removeItem('hp-tim-b')}
      set('',{u,id,n,c:+f.querySelector('[name=bc]:checked').value});B.disabled=true;B.textContent='Menyambung...';E.textContent='';form=true;hook.draw=null;const ok=await sync();hook.draw=live;
      if(!ok&&!was?.n){const q=get('');delete q.n;set('',q);B.disabled=false;B.textContent='Jom battle!';E.textContent='Tak dapat sambung. Semak internet, dan pastikan Web app dibuka kepada "Anyone".';return}
      form=false;draw()}};
  const live=()=>{if(root.querySelector('.bt')&&!root.querySelector('#bf'))draw()};
  hook.draw=live;draw();const b=get('-b');if(b?.n)set('-b',{...b,n:0});
  root.onclick=e=>{const g=e.target.closest('[data-g]'),b=e.target.closest('[data-b]')?.dataset.b;if(g&&root.querySelector('#gs')){sel=g.dataset.g;draw()}else if(b==='p')play(sel);else if(b==='r'){const t=e.target;t.textContent='Sekejap...';t.disabled=true;sync().then(()=>{last='';live()})}else if(b==='n'){form=true;draw();root.firstChild.scrollTop=0}else if(b==='x'){form=false;draw()}else if(b==='c'||b==='m'){const t=e.target;navigator.clipboard.writeText(b==='c'?team():self()).then(()=>t.textContent='Dah disalin!',()=>t.textContent='Tak dapat salin')}};
  clearInterval(poll);poll=setInterval(()=>{if(hook.draw&&!document.hidden&&!root.querySelector('#bf'))sync()},20000);sync();
}
let poll=0;
return{baru,skor,menang,sync,wire,off(){hook.draw=null;clearInterval(poll);form=false},news:()=>get('-b')?.n||0,init(a,f,v){apps=a;hook.news=f;hash(location.hash);if(url()&&!get('')?.n&&!window.TIM_URL)v?.();setTimeout(sync,1500);setInterval(sync,180000)}};
})();
window.tim=tim;
