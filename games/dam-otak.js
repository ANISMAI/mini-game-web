// Dam 8x8. Papan: 64 petak, 1 kucing (pemain, gerak ke atas), -1 tikus (AI, ke bawah), 2/-2 raja (gerak jauh)
const DIRS=[[-1,-1],[-1,1],[1,-1],[1,1]];
const damStart=()=>Array.from({length:64},(_,i)=>{const r=i>>3,c=i&7;return(r+c)%2===0?0:r<3?-1:r>4?1:0});
// Semua gerakan sah: {p:[petak...], x:[dimakan...]}. Wajib makan kalau boleh.
function damMoves(b,s){
  const out=[],cap=[];
  for(let i=0;i<64;i++){const v=b[i];if(v*s<=0)continue;const king=Math.abs(v)===2,r=i>>3,c=i&7;
    const hop=(r,c,path,x)=>{let more=false;for(const[dr,dc]of DIRS){if(!king&&dr!==-s)continue;let R=r+dr,C=c+dc;if(king)while(R>=0&&R<8&&C>=0&&C<8&&!b[R*8+C]){R+=dr;C+=dc}
        if(R<0||R>7||C<0||C>7)continue;const m=R*8+C;if(b[m]*s>=0||x.includes(m))continue;let a=R+dr,e=C+dc;while(a>=0&&a<8&&e>=0&&e<8&&!b[a*8+e]){more=true;hop(a,e,[...path,a*8+e],[...x,m]);if(!king)break;a+=dr;e+=dc}}
      if(!more&&x.length)cap.push({p:path,x})};
    b[i]=0;hop(r,c,[i],[]);b[i]=v;if(cap.length)continue;
    for(const[dr,dc]of DIRS){if(!king&&dr!==-s)continue;let R=r+dr,C=c+dc;while(R>=0&&R<8&&C>=0&&C<8&&!b[R*8+C]){out.push({p:[i,R*8+C],x:[]});if(!king)break;R+=dr;C+=dc}}}
  return cap.length?cap:out;
}
function damPlay(b,m){const n=b.slice(),v=n[m.p[0]],t=m.p[m.p.length-1];n[m.p[0]]=0;for(const x of m.x)n[x]=0;n[t]=v===1&&t<8?2:v===-1&&t>55?-2:v;return n}
function damEval(b,s){let v=0,n=0;for(let i=0;i<64;i++){const p=b[i];if(!p)continue;n++;const o=p>0?1:-1,r=i>>3,c=i&7;let w;if(p===2||p===-2)w=310+(c>1&&c<6&&r>1&&r<6?12:0);else{const adv=o>0?7-r:r;w=100+adv*adv*.9+(c>1&&c<6?4:0)+(adv===0?9:0)}v+=o*w}return v*s*(1+(24-n)*.012)}
function damBest(b,s,depth,ms=450,noise=0){
  const t0=Date.now();let stop=false,root=damMoves(b,s);if(!root.length)return null;if(root.length===1&&!noise)return root[0];
  const ab=(b,s,d,A,B)=>{if(Date.now()-t0>ms){stop=true;return 0}const m=damMoves(b,s);if(!m.length)return-9000-d;if(d<=0&&!m[0].x.length||d<-8)return damEval(b,s);m.sort((a,b)=>b.x.length-a.x.length);for(const q of m){const v=-ab(damPlay(b,q),-s,d-1,-B,-A);if(stop)return 0;if(v>=B)return v;if(v>A)A=v}return A};
  let best=root[0],ord=root.map(m=>({m,v:0}));
  for(let d=1;d<=depth;d++){let A=-1e9;const r=[];for(const o of ord){const v=-ab(damPlay(b,o.m),-s,d-1,-1e9,noise?1e9:-A+1);if(stop)break;r.push({m:o.m,v});if(v>A)A=v}if(stop&&r.length<ord.length)break;ord=r.sort((a,b)=>b.v-a.v);best=ord[0].m}
  if(noise){const k=ord.map(o=>({m:o.m,v:o.v+(Math.random()-.5)*2*noise})).sort((a,b)=>b.v-a.v);best=k[0].m}
  return best;
}
if(typeof module!=='undefined')module.exports={damStart,damMoves,damPlay,damBest,damEval};
