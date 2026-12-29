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
const team=()=>{if(window.TIM_URL&&base())return base();const m=/^https:\/\/script\.google\.com\/macros\/s\/([\w-]+)\/exec$/.exec(url());return base()&&m?base()+'#t='+m[1]:url()};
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
const OUT='(keluar)'; // nama pemain yang dah reset, disorok dari semua paparan
const clean=r=>(Array.isArray(r)?r:[]).filter(x=>x&&/^\d{4}-\d\d-\d\d$/.test(x.w)&&x.n&&x.n!==OUT).map(x=>({w:x.w,i:String(x.i),n:String(x.n).slice(0,12),c:Math.min(7,Math.max(0,x.c|0)),s:Object.fromEntries(GM.map(k=>[k,Math.floor(+x.s?.[k])||0]).filter(a=>a[1]>0))}));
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
// Reset: tanda keluar di papan markah dulu, dan padam di sini hanya bila papan sahkan nama dah hilang. Pulangkan teks ralat kalau gagal
async function keluar(){
  for(let i=0;busy&&i<100;i++)await new Promise(r=>setTimeout(r,250));if(busy)return 'Papan markah tengah sibuk. Cuba sekejap lagi.';
  busy=true;clearTimeout(timer);const me=get(''),m=mine(),l=[...(m.p&&Object.keys(m.p.s).length?[m.p]:[]),{w:m.w,s:m.s}],c=new AbortController(),t=setTimeout(()=>c.abort(),20000);let e='';
  try{const d=JSON.parse(await(await fetch(url(),{method:'POST',body:JSON.stringify({id:me.id,n:OUT,c:me.c,l,x:1}),signal:c.signal})).text());if(!d.ok)throw 0;if(clean(d.r).some(x=>x.w===m.w&&x.i===pub()))e='Papan markah tak benarkan nama dipadam. Nama kau masih ada.'}
  catch{e='Tak dapat sambung ke papan markah. Semak internet dan cuba lagi.'}
  clearTimeout(t);busy=again=false;if(e)return e;
  wipe('-m','-r','-b','-j','-h');set('',{u:me.u||url(),x:1});err='';form=false;return ''
}
// Paparan
// Watak profil. Susunan jangan diubah, sebab nombor watak disimpan di papan markah
const eyes=(a,b,y,r=3.6)=>[a,b].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.15}" fill="#2a1a33" stroke="none"/><circle cx="${x+r*.35}" cy="${y-r*.42}" r="${r*.4}" fill="#fff" stroke="none"/><circle cx="${x-r*.35}" cy="${y+r*.5}" r="${r*.2}" fill="#fff" stroke="none"/>`).join('');
const pipi=(a,b,y,f='#ff7f94')=>`<g fill="${f}" stroke="none" opacity=".6"><ellipse cx="${a}" cy="${y}" rx="4" ry="2.600"/><ellipse cx="${b}" cy="${y}" rx="4" ry="2.600"/></g>`;
const senyum=(y,w=5)=>`<path d="M${32-w} ${y}q${w/2} ${w*.8} ${w} 0q${w/2} ${w*.8} ${w} 0" fill="none" stroke-width="2"/>`;
const CC=[
 ['Kucing','#ffe3a3','<path d="M12 32V11q0-3 3-1l13 9zM52 32V11q0-3-3-1l-13 9z" fill="#ff9d45"/><path d="M16 24v-8l7 5zM48 24v-8l-7 5z" fill="#ff9aa8" stroke="none"/><ellipse cx="32" cy="37" rx="22" ry="18.500" fill="#ff9d45"/><path d="M32 20v7M26 21v4.500M38 21v4.500" stroke="#d96a18" stroke-width="3"/><ellipse cx="32" cy="45.500" rx="10" ry="6.800" fill="#fff4e2" stroke="none"/>'+eyes(22,42,36)+pipi(16.5,47.5,43)+'<path d="M29.500 41.500h5L32 44.500z" fill="#e2506a" stroke="#e2506a" stroke-width="1.500"/>'+senyum(45.5)],
 ['Panda','#bfe3ff','<circle cx="14" cy="18" r="7.500" fill="#3a2f4d"/><circle cx="50" cy="18" r="7.500" fill="#3a2f4d"/><ellipse cx="32" cy="36" rx="23" ry="20" fill="#fff"/><g fill="#3a2f4d" stroke="none"><ellipse cx="21.500" cy="35" rx="6.500" ry="8" transform="rotate(28 21.500 35)"/><ellipse cx="42.500" cy="35" rx="6.500" ry="8" transform="rotate(-28 42.500 35)"/></g><g fill="#fff" stroke="none"><circle cx="23" cy="34" r="3.600"/><circle cx="41" cy="34" r="3.600"/></g><g fill="#2a1a33" stroke="none"><circle cx="23.300" cy="34.400" r="2.400"/><circle cx="40.700" cy="34.400" r="2.400"/></g><g fill="#fff" stroke="none"><circle cx="24.200" cy="33.400" r="1"/><circle cx="41.600" cy="33.400" r="1"/></g>'+pipi(15.5,48.5,45)+'<ellipse cx="32" cy="42.500" rx="3.200" ry="2.200" fill="#2a1a33" stroke="none"/>'+senyum(46,4.5)],
 ['Arnab','#ffb3cb','<ellipse cx="22" cy="17" rx="6.500" ry="15" fill="#fff" transform="rotate(-9 22 17)"/><ellipse cx="42" cy="17" rx="6.500" ry="15" fill="#fff" transform="rotate(9 42 17)"/><ellipse cx="22.300" cy="18" rx="2.800" ry="10" fill="#ff9db8" stroke="none" transform="rotate(-9 22 17)"/><ellipse cx="41.700" cy="18" rx="2.800" ry="10" fill="#ff9db8" stroke="none" transform="rotate(9 42 17)"/><ellipse cx="32" cy="42" rx="20.500" ry="17" fill="#fff"/>'+eyes(23,41,40)+pipi(17,47,47)+'<path d="M29 50h6v5.500q-3 1.500-6 0z" fill="#fff" stroke-width="1.600"/><path d="M32 50v5" stroke-width="1.300"/><path d="M29.700 44.500h4.600L32 47z" fill="#ff6f93" stroke="#ff6f93" stroke-width="1.500"/>'+senyum(48.5,4.5)],
 ['Penguin','#a8eed0','<path d="M29 15q-1-7 4-8-1 3 1 4 3-3 5-1-3 1-4 5z" fill="#3b4a8c"/><ellipse cx="32" cy="36" rx="22.500" ry="21.500" fill="#3b4a8c"/><path d="M32 28q-4-7-10-5-8 3-7 14 1 17 17 17t17-17q1-11-7-14-6-2-10 5z" fill="#fff" stroke="none"/>'+eyes(23,41,35)+pipi(18.5,45.5,43)+'<path d="M26 41q6-5 12 0-2 6-6 6t-6-6z" fill="#ffb02e"/><path d="M27 41.700q5 1.800 10 0" fill="none" stroke-width="1.500"/>'],
 ['Harimau','#9fd0ff','<circle cx="14.500" cy="18" r="7.500" fill="#ffb52e"/><circle cx="49.500" cy="18" r="7.500" fill="#ffb52e"/><circle cx="15" cy="18.500" r="3.500" fill="#fff4e2" stroke="none"/><circle cx="49" cy="18.500" r="3.500" fill="#fff4e2" stroke="none"/><ellipse cx="32" cy="36.500" rx="23" ry="19.500" fill="#ffb52e"/><g fill="#2a1a33" stroke="none"><path d="M29.500 17h5L32 28zM21 19l5-1.500-.5 7.500zM43 19l-5-1.500.5 7.500zM9.500 32l8 2.500-8 2zM54.500 32l-8 2.500 8 2zM10.500 41l6.500.5-5 3.500zM53.500 41l-6.500.5 5 3.500z"/></g><g fill="#fff4e2" stroke="none"><circle cx="27" cy="46" r="6.500"/><circle cx="37" cy="46" r="6.500"/></g>'+eyes(23,41,35.5)+'<path d="M28.500 40.500h7L32 44.500z" fill="#e2506a" stroke="#e2506a" stroke-width="1.500"/>'+senyum(46.5)],
 ['Monyet','#ffe066','<circle cx="10.500" cy="35" r="7.500" fill="#9a5b34"/><circle cx="53.500" cy="35" r="7.500" fill="#9a5b34"/><circle cx="11" cy="35" r="3.600" fill="#ffd6ac" stroke="none"/><circle cx="53" cy="35" r="3.600" fill="#ffd6ac" stroke="none"/><path d="M27 17q-1-8 5-10 0 4 5 3 0 5-3 8z" fill="#9a5b34"/><ellipse cx="32" cy="35.500" rx="20.500" ry="20" fill="#9a5b34"/><path d="M32 26q-5-5-10-2-6 4-3 12-3 3-2 7 3 10 15 10t15-10q1-4-2-7 3-8-3-12-5-3-10 2z" fill="#ffd6ac" stroke="none"/>'+eyes(25,39,33.5)+pipi(21,43,41.5)+'<path d="M30 39.500h.1M34 39.500h.1" stroke-width="2.200"/><path d="M25 44q7 1.500 14 0-1.500 7-7 7t-7-7z" fill="#a62b45" stroke-width="2"/><path d="M28 48.800q4-2 8 0-1.500 2.200-4 2.200t-4-2.200z" fill="#ff8b9c" stroke="none"/>'],
 ['Axolotl','#cdbbff','<g fill="#ff6fa0"><path d="M15 29Q8 21 4 23q0 6 9 11zM13 36Q4 32 2 36q2 5 11 5zM15 43q-9 1-9 5 4 4 12 0zM49 29q7-8 11-6 0 6-9 11zM51 36q9-4 11 0-2 5-11 5zM49 43q9 1 9 5-4 4-12 0z"/></g><path d="M32 17q20 0 20 20 0 16-20 16T12 37q0-20 20-20z" fill="#ffc4da"/><g fill="#ff9dc0" stroke="none"><circle cx="27" cy="23" r="1.500"/><circle cx="32" cy="25" r="1.500"/><circle cx="37" cy="23" r="1.500"/></g>'+eyes(21,43,36)+pipi(20,44,43.5)+'<path d="M25 41q7 7 14 0" fill="none" stroke-width="2.200"/>'],
 ['Katak','#ffc59e','<circle cx="19" cy="19" r="9.500" fill="#6fd07a"/><circle cx="45" cy="19" r="9.500" fill="#6fd07a"/><ellipse cx="32" cy="38" rx="24" ry="17.500" fill="#6fd07a"/><path d="M12.500 24q3 5 8 5M51.500 24q-3 5-8 5" fill="none" stroke="#6fd07a" stroke-width="5"/><g fill="#fff" stroke="none"><circle cx="19" cy="19.500" r="6.500"/><circle cx="45" cy="19.500" r="6.500"/></g>'+eyes(20,44,20,3.9)+pipi(15.5,48.5,40)+'<path d="M29.500 33.500h.1M34.500 33.500h.1" stroke-width="2"/><path d="M19 39.500q13 12 26 0" fill="none" stroke-width="2.500"/>']];
const face=(c,z=44)=>`<svg class="av" width="${z}" height="${z}" viewBox="0 0 64 64" stroke="#2a1a33" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${CC[c][1]}" stroke="none"/>${CC[c][2]}</svg>`;
const crown='<svg class="cr" width="38" height="28" viewBox="0 0 38 28" aria-hidden="true"><path d="M4 25L1 7l9 6 9-12 9 12 9-6-3 18z" fill="#ffd84a" stroke="#2a1a33" stroke-width="2.400" stroke-linejoin="round"/></svg>';
const line=(x,u)=>`<li class="${x.i===pub()?'me':''}"><b>${x.k}</b>${face(x.c,38)}<span>${esc(x.n)}${x.i===pub()?' <small>(kau)</small>':''}</span><strong>${nf(x.v)}<small> ${u}</small></strong></li>`;
// Papan orang ramai boleh jadi panjang: tunjuk yang teratas, dan aku kalau di bawah
const atas=(l,n=10)=>l.slice(0,n).concat(l.slice(n).filter(x=>x.i===pub()));
const day=w=>{const[y,m,d]=w.split('-');return +d+' '+['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'][m-1]};
function setup(){
  const me=get('')||{};return`<div class="mk bt" tabindex="-1"><h1>Battle</h1><form class="bf" id="bf"><h2>${me.n?'Tukar nama':window.TIM_URL?'Masuk battle':'Masuk battle team'}</h2>
   ${window.TIM_URL?'':me.u&&!me.n&&!me.x?`<input id="bu" type="hidden" value="${esc(me.u)}">`:`<label for="bu">Link papan markah</label><input id="bu" autocomplete="off" spellcheck="false" placeholder="Tampal link dari team kau" value="${esc(me.u||'')}">`}
   <label for="bn">Nama samaran</label><input id="bn" maxlength="12" autocomplete="off" spellcheck="false" placeholder="Contoh: Mat Kopi" value="${esc(me.n||'')}">
   <fieldset><legend>Pilih watak</legend>${CC.map((w,i)=>`<label><input type="radio" name="bc" value="${i}" ${i===(me.c||0)?'checked':''} aria-label="${w[0]}">${face(i,56)}</label>`).join('')}</fieldset>
   <p id="be" role="alert"></p><button class="go">${me.n?'Simpan':'Jom battle!'}</button>${me.n?'<button type="button" class="alt" data-b="x">Batal</button>':''}</form>
   <p class="nt">Yang dihantar cuma nama samaran, watak dan markah battle kau.</p></div>`;
}
function page(ic){
  if(form||!ready())return setup();
  const w=week(),r=rows(w),t=total(r),win=t.filter(x=>x.v>0),nol=t.filter(x=>!x.v),b=get('-b')||{l:[]},g=board(r,sel),h=champs(get('-r')||[]),lf=7-(new Date().getDay()+6)%7,p=[win[1],win[0],win[2]];
  return`<div class="mk bt" tabindex="-1"><div class="bh"><h1>Battle</h1><span>${lf===1?'Hari terakhir!':'Tinggal '+lf+' hari'}</span></div>${err?`<p class="er" role="status">${err}</p>`:''}
   <div class="pd">${p.map((x,i)=>`<div class="p${[2,1,3][i]}">${x?`${x.k===1?crown:''}${face(x.c,i===1?74:58)}<strong>${esc(x.n)}</strong><i><b>${x.k}</b>${x.v} mata</i>`:'<strong>Kosong</strong><i><b>?</b></i>'}</div>`).join('')}</div>
   ${win.length>3?`<ol class="rk">${atas(win).slice(3).map(x=>line(x,'mata')).join('')}</ol>`:''}
   ${nol.length?`<div class="jn"><h3>${win.length?'Belum masuk ranking':'Dah masuk battle'}</h3><ul>${atas([...nol].sort((a,b)=>(b.i===pub())-(a.i===pub())),8).map(x=>`<li class="${x.i===pub()?'me':''}">${face(x.c,34)}<span>${esc(x.n)}${x.i===pub()?' (kau)':''}</span></li>`).join('')}${nol.length>8?`<li><span>+${nol.length-8} lagi</span></li>`:''}</ul></div>`:''}
   <p class="nt">Setiap game: nombor 1 dapat 3 mata, nombor 2 dapat 2, nombor 3 dapat 1.</p>
   ${b.l.length?`<h2>Berita panas</h2><ul class="nw">${b.l.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   <h2>Ranking game</h2><div class="gs" id="gs">${GM.map(k=>`<button data-g="${k}" aria-label="${name(k)}" aria-pressed="${k===sel}">${ic(apps.find(a=>a.id===k))}</button>`).join('')}</div>
   <div class="gb"><h3>${name(sel)}</h3>${S.includes(sel)?'':'<small>Menang Senang +1, Biasa +2, Susah +3</small>'}${g.length?`<ol class="rk">${atas(g).map(x=>line(x,S.includes(sel)?'':'mata')).join('')}</ol>`:'<p>Belum ada markah minggu ini. Jadi yang pertama!</p>'}<button class="go" data-b="p">Main ${name(sel)}</button></div>
   ${h.length?`<h2>Hall of Fame</h2><ol class="hf">${h.map(([w,l])=>`<li>${face(l[0].c,46)}<strong>${l.map(x=>esc(x.n)).join(', ')}</strong><small>Minggu ${day(w)}</small></li>`).join('')}</ol>`:''}
   <div class="bb"><button data-b="r">Refresh</button><button data-b="n">Tukar nama</button><button data-b="k">Reset aku</button><button data-b="c">${window.TIM_URL?'Ajak kawan':'Salin link team'}</button>${base()?'<button data-b="m">Main di peranti lain</button>':''}</div>${base()?'<p class="nt">"Main di peranti lain" salin link untuk kau sahaja. Buka di phone atau PC kau, markah masuk nama yang sama. Jangan bagi orang lain.</p>':''}</div>`;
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
  root.onclick=e=>{const g=e.target.closest('[data-g]'),b=e.target.closest('[data-b]')?.dataset.b;if(g&&root.querySelector('#gs')){sel=g.dataset.g;draw()}else if(b==='p')play(sel);else if(b==='r'){const t=e.target;t.textContent='Sekejap...';t.disabled=true;sync().then(()=>{last='';live()})}else if(b==='n'){form=true;draw();root.firstChild.scrollTop=0}else if(b==='x'){form=false;draw()}else if(b==='k')window.tanya('Reset battle kau?','Nama dan markah battle kau akan hilang dari ranking, dan tak boleh dapat balik. Rekod dalam game kau kekal.','Ya, reset',async()=>{const e=await keluar();if(!e){sel='ular';last='';if(root.querySelector('.bt')){draw();root.firstChild.scrollTop=0}}return e});else if(b==='c'||b==='m'){const t=e.target;navigator.clipboard.writeText(b==='c'?team():self()).then(()=>t.textContent=b==='c'&&window.TIM_URL?'Link game disalin!':'Dah disalin!',()=>t.textContent='Tak dapat salin')}};
  clearInterval(poll);poll=setInterval(()=>{if(hook.draw&&!document.hidden&&!root.querySelector('#bf'))sync()},window.TIM_URL?60000:20000);sync();
}
let poll=0;
return{baru,skor,menang,sync,wire,nama:()=>get('')?.n||'',muka:z=>face(get('')?.c||0,z),tukar(){form=true},off(){hook.draw=null;clearInterval(poll);form=false},news:()=>get('-b')?.n||0,init(a,f,v){apps=a;hook.news=f;hash(location.hash);if(url()&&!get('')?.n&&!window.TIM_URL)v?.();setTimeout(sync,1500);setInterval(sync,window.TIM_URL?600000:180000)}};
})();
window.tim=tim;
