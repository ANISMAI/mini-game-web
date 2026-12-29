// Takluk Pulau. n: [{x,y,o:0 kosong|1 pemain|2 AI, a:askar, g:tambah setiap giliran, f:kubu, m:dah hantar, r:baru sampai}], e: laluan
const KUBU=2,MAXA=30;
function pulauMap(L,R=Math.random){
  const pairs=[3,4,5][L];
  for(let tr=0;tr<900;tr++){
    const n=[{x:180+(R()-.5)*170,y:462,o:1,a:6,g:2}],ok=(x,y)=>[...n,...n.map(p=>({x:360-p.x,y:520-p.y}))].every(p=>Math.hypot(p.x-x,p.y-y)>89)&&Math.hypot(x-180,y-260)>(L===1?50:89);
    for(let i=0;i<pairs;i++){let done=false;for(let k=0;k<60&&!done;k++){const x=46+R()*268,y=62+R()*396;if(ok(x,y)){n.push({x,y,o:0,a:2+Math.floor(R()*4),g:1});done=true}}if(!done)break}
    if(n.length<pairs+1)continue;n[1].g=2;n[1].a=5;if(L)n[2].f=1;
    const all=[];n.forEach(p=>{p.x=Math.round(p.x);p.y=Math.round(p.y);all.push(p)});n.forEach(p=>all.push({...p,x:360-p.x,y:520-p.y,o:p.o?2:0}));if(L!==1)all.push({x:180,y:260,o:0,a:7,g:3});
    const e=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const A=all[i],B=all[j],mx=(A.x+B.x)/2,my=(A.y+B.y)/2,rr=Math.hypot(A.x-B.x,A.y-B.y)/2;if(rr<118&&all.every((p,k)=>k===i||k===j||Math.hypot(p.x-mx,p.y-my)>rr*1.01+4))e.push([i,j])}
    const seen=new Set([0]),q=[0];while(q.length){const i=q.pop();for(const[a,b]of e){const j=a===i?b:b===i?a:-1;if(j>=0&&!seen.has(j)){seen.add(j);q.push(j)}}}
    const deg=i=>e.filter(v=>v.includes(i)).length;if(seen.size<all.length||deg(0)<2||e.some(v=>v[0]===0&&all[v[1]].o===2))continue;
    all.forEach(p=>{p.m=0;p.r=0;p.f=p.f||0});if(L===2){const h=all.find(p=>p.o===2);h.a+=3}
    return{n:all,e};
  }
  return pulauMap(L,Math.random);
}
const nbr=(s,i)=>s.e.filter(v=>v.includes(i)).map(v=>v[0]===i?v[1]:v[0]);
const free=p=>p.m?0:Math.max(0,p.a-p.r-1);
// Hasil serangan tanpa mengubah papan: {win, left}
const clash=(p,k)=>{const e=k-(p.f?KUBU:0);return e>p.a?{win:true,left:e-p.a}:{win:false,left:p.a-Math.max(0,e)}};
function send(s,i,j,k){const A=s.n[i],B=s.n[j];A.a-=k;A.m=1;if(B.o===A.o){B.a=Math.min(MAXA,B.a+k);B.r=Math.min(B.a,B.r+k);return true}const c=clash(B,k);B.a=c.left;if(c.win){B.o=A.o;B.m=0;B.r=c.left}return c.win}
function grow(s,o){s.n.forEach(p=>{if(p.o===o)p.a=Math.min(MAXA,p.a+p.g);p.m=0;p.r=0})}
const copy=s=>({n:s.n.map(p=>({...p})),e:s.e});
const owns=(s,o)=>s.n.filter(p=>p.o===o).length;
function worth(s,o){
  const N=s.n,E=3-o,adj=N.map((_,i)=>nbr(s,i)),dist=N.map(p=>p.o===o?99:0);for(let k=0;k<N.length;k++)N.forEach((_,i)=>adj[i].forEach(j=>{if(dist[j]+1<dist[i])dist[i]=dist[j]+1}));let v=0;
  if(!owns(s,E))return 1e5;
  N.forEach((p,i)=>{if(!p.o)return;const mine=p.o===o,w=13+8*p.g+(p.f?4:0)+p.a;v+=mine?w:-w;if(mine){v-=p.a*.35*(dist[i]-1);const inc=adj[i].reduce((t,j)=>t+(N[j].o===E?Math.max(0,N[j].a-1):0),0)-(p.f?KUBU:0);if(inc>p.a+p.g)v-=9+6*p.g}});return v;
}
// Satu gerakan AI: senarai [dari, ke, bilangan], atau null kalau dah cukup
function think(s,o,L){
  const now=worth(s,o),opt=[],noise=[13,4,0][L];
  const tryIt=ms=>{const c=copy(s);for(const m of ms)send(c,...m);opt.push([worth(c,o)-now+(Math.random()-.5)*2*noise,ms])};
  s.n.forEach((p,i)=>{if(p.o!==o)return;const k=free(p);if(k<1)return;for(const j of nbr(s,i)){tryIt([[i,j,k]]);if(L&&k>3){tryIt([[i,j,Math.ceil(k/2)]]);const t=s.n[j];if(t.o!==o){const need=t.a+(t.f?KUBU:0)+1;if(need<k)tryIt([[i,j,Math.min(k,need+1)]])}}}});
  if(L)s.n.forEach((t,j)=>{if(t.o===o)return;const from=nbr(s,j).filter(i=>s.n[i].o===o&&free(s.n[i])>(t.f?KUBU:0)).sort((a,b)=>free(s.n[b])-free(s.n[a]));if(from.length>1)for(let k=2;k<=from.length;k++)tryIt(from.slice(0,k).map(i=>[i,j,free(s.n[i])]))});
  opt.sort((a,b)=>b[0]-a[0]);return opt.length&&opt[0][0]>(L?1:3)?opt[0][1]:null;
}
function aiTurn(s,o,L){const all=[];for(let g=0;g<(L?14:3);g++){const m=think(s,o,L);if(!m)break;for(const x of m){if(s.n[x[1]].o===o||free(s.n[x[0]])>=x[2]){send(s,...x);all.push(x)}}if(!owns(s,3-o))break}return all}
if(typeof module!=='undefined')module.exports={pulauMap,send,grow,copy,owns,aiTurn,free,clash,nbr,worth};
