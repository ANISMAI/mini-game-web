// Dropdown kategori. Pasang pada <div data-pilih> yang isinya butang; butang terpilih ada aria-pressed="true"
document.head.insertAdjacentHTML('beforeend',`<style>
.dl{position:relative;flex:none}.dl.open{z-index:8}
.dl.open::before{content:"";position:fixed;inset:0}
.dl .dt{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:124px;min-height:44px;padding:0 13px 0 17px;border-radius:14px;background:var(--panel);color:inherit;box-shadow:0 4px 0 #0003;white-space:nowrap}
.dt svg{flex:none;transition:transform .18s}.open .dt svg{transform:rotate(180deg)}
.dm{position:absolute;left:0;top:calc(100% + 9px);min-width:max(100%,168px);display:flex;flex-direction:column;gap:3px;padding:6px;border-radius:18px;background:#fff;box-shadow:0 6px 0 #0003,0 12px 30px #0004;transform-origin:50% 0;animation:dd .16s ease-out}
.dm[hidden]{display:none}.up .dm{top:auto;bottom:calc(100% + 7px);transform-origin:50% 100%}
.dl .dm button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:44px;padding:0 13px;border-radius:13px;background:none;color:#1d1a33;box-shadow:none;text-align:left;white-space:nowrap}
.dl .dm button:hover{background:#f3f0f8}.dl .dm button[aria-pressed=true]{background:#e6dff3}
.dl .dm button[aria-pressed=true]::after{content:"";width:6px;height:12px;margin-right:4px;border:solid #1d1a33;border-width:0 3px 3px 0;transform:translateY(-2px) rotate(45deg)}
.dl .dm button:focus-visible{outline:3px solid #1d1a33;outline-offset:-3px}
@keyframes dd{from{opacity:0;transform:scale(.92)}}
</style>`);
document.querySelectorAll('[data-pilih]').forEach(m=>{
  const w=document.createElement('div'),t=document.createElement('button'),on=()=>m.querySelector('[aria-pressed=true]');
  w.className='dl';t.className='dt';t.type='button';t.setAttribute('aria-expanded','false');
  t.innerHTML='<span></span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.500l5 5 5-5"/></svg>';
  m.replaceWith(w);w.append(t,m);m.className='dm';m.hidden=true;
  const label=()=>{const n=on()?.textContent||'Tahap';t.firstChild.textContent=n;t.setAttribute('aria-label','Tahap: '+n)};
  const set=o=>{m.hidden=!o;w.classList.toggle('open',o);t.setAttribute('aria-expanded',o);w.classList.remove('up');if(o&&t.getBoundingClientRect().bottom+9+m.offsetHeight>innerHeight-6)w.classList.add('up')};
  new MutationObserver(label).observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});label();
  t.onclick=()=>set(m.hidden);
  // Pilih kategori yang sama cuma tutup senarai, game tak bermula semula
  m.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b===on())e.stopPropagation();set(false)},true);
  document.addEventListener('click',e=>{if(!m.hidden&&!e.target.closest('.dt,.dm'))set(false)});
  addEventListener('keydown',e=>{
    if(m.hidden)return;
    if(e.key==='Escape'){e.stopImmediatePropagation();set(false);t.focus()}
    else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopImmediatePropagation();const b=[...m.children],i=b.indexOf(document.activeElement);b[i<0?Math.max(0,b.indexOf(on())):(i+(e.key==='ArrowDown'?1:-1)+b.length)%b.length]?.focus()}
  },true);
});
