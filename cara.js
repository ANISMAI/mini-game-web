// Cara main setiap game: [gambar 320x180, tajuk, ayat]. Kelas mv bergerak, ap muncul, di hilang.
const CARA=(()=>{
const K='#1d1a33',L=`stroke="${K}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
const bg=c=>`<path d="M0 0h320v180H0z" fill="${c}"/>`,at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const box=(x,y,w,h,r,c,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${e}/>`;
const txt=(x,y,t,z=18,c=K,e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" dominant-baseline="central" font-weight="400" font-family="Lilita One,Nunito,sans-serif" ${e}>${t}</text>`;
const mv=(x,y,s,e='')=>`<g class="mv" style="--x:${x}px;--y:${y}px;${e}">${s}</g>`,ap=s=>`<g class="ap">${s}</g>`,di=s=>`<g class="di">${s}</g>`;
const hand=`<path d="M0 0v21l5-5 4 9 5-2-4-9h7z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;
const key=(x,y,t,w=34)=>at(x,y,box(-w/2,-14,w,34,9,'#c9c5d6')+box(-w/2,-17,w,33,9,'#fff',L)+txt(0,0,t,15));
const tag=(x,y,t,c='#2f8a4a',w=t.length*8.4+20)=>at(x,y,box(-w/2,-13,w,26,13,c)+txt(0,1,t,14,'#fff'));
const ok=(x,y)=>at(x,y,`<circle r="14" fill="#2f8a4a" stroke="#fff" stroke-width="3"/><path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`);
const no=(x,y)=>at(x,y,'<circle r="14" fill="#d8324a" stroke="#fff" stroke-width="3"/><path d="M-5-5L5 5M5-5L-5 5" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>');
const arrow=(x,y,r=0,c='#fff')=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 0H10M2-8l9 8-9 8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const heart=(x,y,c,k=1)=>at(x,y,`<path d="M0 8C-15-3-7-13 0-5 7-13 15-3 0 8z" fill="${c}"/>`,k);
const star=(x,y,k=1)=>at(x,y,'<path d="M0-13l4 8 9 1-6.500 6 1.500 9-8-4.500L-8 11l1.500-9L-13-4l9-1z" fill="#ffe14d" stroke="#a87400" stroke-width="2" stroke-linejoin="round"/>',k);
const cat=(c='#ffb35c')=>`<path d="M-14-3L-15-17-5-11Q0-13 5-11L15-17 14-3Q15 12 0 13-15 12-14-3z" fill="${c}" ${L}/><circle cx="-6" cy="-1" r="2.300" fill="${K}"/><circle cx="6" cy="-1" r="2.300" fill="${K}"/><path d="M-2.500 3h5L0 5.500z" fill="#e2506a"/><path d="M0 5.500Q-3 9-6 7M0 5.500Q3 9 6 7" fill="none" stroke="${K}" stroke-width="1.700" stroke-linecap="round"/>`;
const rat=`<circle cx="-11" cy="-10" r="7.500" fill="#cfd6ea" ${L}/><circle cx="11" cy="-10" r="7.500" fill="#cfd6ea" ${L}/><path d="M0-10Q15-9 12 3 7 13 0 13-7 13-12 3-15-9 0-10z" fill="#cfd6ea" ${L}/><circle cx="-5" cy="-1" r="2.300" fill="${K}"/><circle cx="5" cy="-1" r="2.300" fill="${K}"/><circle cy="6.500" r="2.800" fill="#e2506a"/>`;
// Ular
const grass=`<path d="M0 0h320v180H0z" fill="#b3e67a"/>${Array.from({length:40},(_,i)=>(i+(i>>3))%2?`<path d="M${i%8*40} ${(i>>3)*36}h40v36h-40z" fill="#a5dc6b"/>`:'').join('')}`;
const snake=(d,x,y)=>`<path d="${d}" fill="none" stroke="#b32b52" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#ff5d83" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>${at(x,y,`<circle r="15" fill="#ff5d83" stroke="#b32b52" stroke-width="2.500"/><circle cx="5" cy="-7" r="5.500" fill="#fff"/><circle cx="5" cy="7" r="5.500" fill="#fff"/><circle cx="7" cy="-7" r="2.800"/><circle cx="7" cy="7" r="2.800"/>`)}`;
const apple=(x,y)=>at(x,y,'<circle r="12" fill="#e8372c"/><circle cx="-4" cy="-4" r="3.500" fill="#fff" opacity=".5"/><path d="M0-10l1-7" stroke="#5a3414" stroke-width="3" stroke-linecap="round"/><path d="M2-13q6-6 11-2-5 5-11 2z" fill="#3f9e55"/>');
// 2048
const NC={2:['#fff3df','#7d1537'],4:['#ffe0b0','#7d1537'],8:['#ffbe5c','#5b1029'],16:['#ff9a3c','#5b1029'],32:['#ff7043','#fff'],64:['#f4412e','#fff'],128:['#38c7b4','#063f39'],256:['#1c9fd8','#fff'],512:['#3b5bdb','#fff'],1024:['#6b3fc9','#fff'],2048:['#ffdd33','#5b1029']};
const til=(x,y,v,z=48)=>box(x,y,z,z,11,NC[v][0])+txt(x+z/2,y+z/2+1,v,v>999?16:v>99?19:25,NC[v][1]);
const row=(y,n=4,x=52)=>box(x-6,y-6,n*54+6,60,15,'#8f1840')+Array.from({length:n},(_,i)=>box(x+i*54,y,48,48,11,'#a92350')).join('');
// Meowdoku
const MC=['#ff9db8','#ffe680','#8cc2ff','#a6dd84'],MG=[0,0,0,1,2,0,1,1,2,2,3,1,2,3,3,3];
const X=(x,y)=>`<path d="M${x-7} ${y-7}l14 14m0-14l-14 14" stroke="#2f1b57" stroke-width="4" stroke-linecap="round"/>`;
const grid=(s='',x=88,z=36)=>`<g transform="translate(${x} 18)">${MG.map((k,i)=>`<path d="M${i%4*z} ${(i>>2)*z}h${z}v${z}h-${z}z" fill="${MC[k]}" stroke="#2f1b57" stroke-width="1.400"/>`).join('')}<path d="M0 0h${4*z}v${4*z}H0z" fill="none" stroke="#2f1b57" stroke-width="3.500"/>${s}</g>`;
const mc=(c,r,k=.88)=>at(c*36+18,r*36+20,cat(),k),mx=(c,r)=>X(c*36+18,r*36+18);
// Pecah Blok
const sky=bg('#4a1259')+[[30,30],[90,90],[250,70],[290,30],[180,110],[50,130],[270,130]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.800" fill="#fff" opacity=".6"/>`).join('');
const brk=(x,y,c,e='')=>box(x,y,44,22,7,c,e)+box(x+5,y+4,34,4,2,'#ffffff80'),pad=(x,w=76)=>box(x-w/2,150,w,15,8,'#ffdc5e')+box(x-w/2,150,13,15,7,'#ff5fa2')+box(x+w/2-13,150,13,15,7,'#ff5fa2'),ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#fff"/>`;
const gift=(x,y,c,s)=>at(x,y,box(-20,-14,40,28,14,'#fff')+box(-16,-10,32,20,10,c)+s);
// Susun Blok
const cel=(x,y,c)=>box(x+1,y+1,22,22,5,c)+box(x+5,y+4,14,4,2,'#ffffff85'),pcs=(l,x,y,c)=>l.map(([a,b])=>cel(x+a*24,y+b*24,c)).join('');
const well=box(66,8,188,164,12,'#16226f')+Array.from({length:42},(_,i)=>box(77+i%7*24,14+Math.floor(i/7)*24+1,22,22,5,'#1e2d86')).join('');
// Takluk Pulau
const sea=bg('#43bccf')+[[20,30],[120,22],[230,34],[40,160],[150,150],[270,158]].map(([a,b])=>`<path d="M${a} ${b}q8-7 16 0t16 0" fill="none" stroke="#7fdbe6" stroke-width="4" stroke-linecap="round"/>`).join('');
const PC=['#f1ead6','#ff6a55','#7a55d9'],PD=['#6b6350','#b83a2a','#4a2f9a'];
const hut=(x,y,c)=>at(x,y,`<path d="M-8 0V-10H8V0z" fill="#fff3d6" ${L}/><path d="M-12-9L0-20 12-9z" fill="${c}" ${L}/>`);
const num=(o,n)=>at(0,28,box(-18,-13,36,27,13,PD[o],'stroke="#fff" stroke-width="2.500"')+txt(0,1,n,18,'#fff'));
const isl=(o,x,y,n,t='hut')=>at(x,y,`<ellipse cy="7" rx="51" ry="41" fill="#8fe3ea"/><ellipse cy="5" rx="43" ry="35" fill="${PD[o]}" ${L}/><ellipse rx="43" ry="35" fill="${PC[o]}" ${L}/><ellipse rx="36" ry="28" fill="#ffe3a0"/><ellipse rx="30" ry="22" fill="${o?'#8fd477':'#b9cf8e'}"/>${t==='fort'?`<path d="M-19 0V-19H-14V-15H-9V-19H-4V-15H4V-19H9V-15H14V-19H19V0z" fill="#dfe4ee" ${L}/><path d="M-4 0V-6Q0-11 4-6V0z" fill="${K}"/>`:t==='big'?hut(-16,-2,PC[o])+hut(16,-2,PC[o])+hut(0,-9,PC[o]):hut(-9,-2,PC[o])+hut(11,-5,PC[o])}${o?`<path d="M-26-4V-36" ${L} fill="none"/><path d="M-26-36q9-5 19 1v13q-10-5-19 0z" fill="${PC[o]}" ${L}/>`:''}${num(o,n)}`);
const boat=(o,n)=>`<path d="M-19 4H19L12 14H-12z" fill="#a8683a" ${L}/><path d="M0 3V-23" ${L}/><path d="M3-22Q20-12 16 0H3z" fill="${PC[o]}" ${L}/><path d="M-3-17Q-15-8-13 0H-3z" fill="#fff" ${L}/>`+at(0,-35,`<circle r="13" fill="${PD[o]}" stroke="#fff" stroke-width="2.500"/>`+txt(0,1,n,15,'#fff')),lane=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="#fff" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/>`;
// Dam
const brd=Array.from({length:32},(_,i)=>{const c=i%8,r=i>>3;return`<path d="M${c*40} ${r*45}h40v45h-40z" fill="${(r+c)%2?'#b9764a':'#ffe9c4'}"/>`}).join('');
const dsc=(p,k)=>`<circle cy="3" r="18" fill="${p?'#a8324a':'#2f4a8a'}"/><circle r="18" fill="${p?'#ff9aa0':'#8fb0f0'}" stroke="${p?'#e85a6a':'#5b7fd0'}" stroke-width="4"/>${at(0,1,p?cat():rat,.78)}${k?`<path d="M-10-10L-13-23-5-17 0-26 5-17 13-23 10-10z" fill="#ffd84a" ${L}/>`:''}`,sq=(c,r,s)=>at(c*40+20,r*45+22,s),dt=(c,r)=>sq(c,r,'<circle r="9" fill="#7dff9a" stroke="#1d6b3a" stroke-width="3"/>');
// Minesweeper
const snd=(x,y)=>box(x+1,y+1,38,38,8,'#d9a852')+box(x+1,y+1,38,34,8,'#ffdf9a'),opn=(x,y,n='')=>box(x+1,y+1,38,38,8,'#fff6df')+(n?txt(x+20,y+21,n,23,{1:'#1c74c7',2:'#2f8a4a'}[n]||'#d8324a'):'');
const flg=(x,y)=>at(x+7,y+6,'<path d="M8 25V3" stroke="#6b3a1e" stroke-width="3.500" stroke-linecap="round"/><path d="M9 3l15 6-15 7z" fill="#e8372c"/><path d="M3 25h11" stroke="#6b3a1e" stroke-width="3.500" stroke-linecap="round"/>');
const bom=(x,y)=>at(x+20,y+20,`<path d="M0-15v30M-15 0h30M-10-10l20 20M10-10l-20 20" stroke="${K}" stroke-width="3.500" stroke-linecap="round"/><circle r="10" fill="${K}"/><circle cx="-4" cy="-4" r="3" fill="#fff"/>`);
const cells=(f,x=100,y=10,w=3,h=4)=>Array.from({length:w*h},(_,i)=>f(x+i%w*40,y+Math.floor(i/w)*40,i)).join('');
// Bangunan
const day=bg('#8fd3f7')+'<path d="M0 162h320v18H0z" fill="#78c95f"/><path d="M0 8h320v6H0z" fill="#ffc22e"/>';
const flr=(x,y,w,c)=>box(x-w/2,y,w,34,2,c)+`<path d="M${x-w/2} ${y+29}h${w}v5h-${w}z" fill="#0002"/>`+Array.from({length:Math.floor((w-6)/24)},(_,i,n=Math.floor((w-6)/24))=>box(x-n*12+i*24+3,y+7,18,17,3,'#fff')+box(x-n*12+i*24+5,y+9,14,13,2,'#8fdcff')).join('');
const rope=(x,y,w)=>box(x-15,10,30,14,5,'#ff6b4a')+`<path d="M${x} 24V${y-14}M${x-w/2+4} ${y}L${x} ${y-14}l${w/2-4} 14" fill="none" stroke="${K}" stroke-width="2.500"/>`;
// Warna
const pic=(a,b,c)=>`<g ${L}><path d="M0 0h130v110H0z" fill="#fff"/><path d="M0 74h130v36H0z" fill="${c||'#fff'}"/><circle cx="100" cy="28" r="17" fill="${a||'#fff'}"/><path d="M20 74V44h46v30z" fill="${b||'#fff'}"/><path d="M13 44l30-25 30 25z" fill="#ff8a7a"/></g>`,pal=(k,y=140)=>['#ffd84a','#6fd0f5','#8fd477'].map((c,i)=>`<circle cx="${110+i*50}" cy="${y}" r="19" fill="${c}" stroke="${i===k?K:'#fff'}" stroke-width="4"/>`+txt(110+i*50,y+1,i+1,18)).join('');
// Kemas
const room=bg('#f4d9c0')+'<path d="M0 60h320v120H0z" fill="#e2b07a"/><path d="M0 60h320M60 60l-20 120M160 60v120M260 60l20 120" stroke="#c9935c" stroke-width="2"/>';
const sht=`<path d="M-9-19L-25-11-19 2-13-1V20H13V-1L19 2 25-11 9-19Q0-10-9-19z" fill="#ff7a6b" ${L}/>`,bll=`<circle r="15" fill="#ffd24f" ${L}/><path d="M-1-15q-9 15 0 30M-13-6q13 7 26 0" fill="none" ${L}/>`,bok=`<path d="M-17-13H17V13H-17z" fill="#4f8cf0" ${L}/><path d="M-10-13V13M-3-4H10" ${L}/>`;
const crt=(x,n,c,s='')=>at(x,122,`<path d="M-42 0H42L36 46H-36z" fill="#3b3560" ${L}/>${s}<path d="M-42 6H42L36 48H-36z" fill="${c}" ${L}/>`+box(-31,16,62,22,8,'#fff')+txt(0,28,n,14));
// Parking
const lot=bg('#4a5068')+Array.from({length:18},(_,i)=>box(40+i%6*40+2,30+Math.floor(i/6)*40+2,36,36,6,'#565d78')).join('')+'<path d="M280 72v36" stroke="#ffd23f" stroke-width="5"/>'+arrow(300,90,0,'#ffd23f');
const car=(x,y,w,h,c,s='')=>box(x+4,y+4,w-8,h-8,10,c,L)+(w>h?box(x+w*.62,y+9,10,h-18,3,'#cfeaff')+box(x+w*.16,y+9,7,h-18,3,'#cfeaff'):box(x+9,y+h*.18,w-18,9,3,'#cfeaff')+box(x+9,y+h*.76,w-18,7,3,'#cfeaff'))+s,red=(x,y)=>car(x,y,80,40,'#f0374a',at(x+38,y+21,cat(),.72));
// Password
const dig=(x,y,d,c='#0d3b3a',f='#9ff5c8')=>box(x,y,42,46,9,c)+txt(x+21,y+24,d,27,f);
// Poker
const crd=(x,y,r,u,e='')=>{const c='♥♦'.includes(u)?'#d8324a':K;return at(x,y,`<g ${e}>`+box(-21,-31,42,62,7,'#fffaf0',L)+txt(0,-10,r,23,c)+`<text y="16" font-size="25" fill="${c}" text-anchor="middle" dominant-baseline="central">${u}</text></g>`)};
const man=(x,y,c,n,l,t)=>at(x,y,`<circle r="22" fill="${c}" ${L}/><circle cx="-7" cy="-3" r="2.800"/><circle cx="7" cy="-3" r="2.800"/><path d="M-6 8q6 5 12 0" fill="none" ${L}/>`+txt(0,35,n,14)+Array.from({length:t},(_,i)=>heart((i-(t-1)/2)*17,54,i<l?'#ea3f33':'#0003',.8)).join(''));
const spc=(x,y,a,b,c)=>at(x,y,box(-43,-34,86,68,11,c,L)+txt(0,-9,a,14.5,'#fff')+txt(0,13,b,15,'#ffe14d'));
return{
ular:[
 [grass+mv(80,0,snake('M40 90H120',120,90))+di(apple(220,90))+key(247,119,'↑')+key(209,158,'←')+key(247,158,'↓')+key(285,158,'→'),'Pusing arah ular','Di phone, swipe ke arah yang kau nak. Di PC, guna anak panah atau tarik dengan mouse.'],
 [grass+snake('M30 60H110',110,60)+apple(150,60)+tag(208,60,'+1')+snake('M30 124H110',110,124)+star(150,124,1.15)+tag(208,124,'+5'),'Makan buah','Buah biasa +1, bintang +5. Setiap kali makan, ular jadi lagi panjang dan laju.'],
 [grass+mv(150,0,snake('M130 90H230',230,90)+snake('M-190 90H-90',-90,90))+arrow(290,50)+arrow(30,50),'Tembus dinding','Keluar di satu sisi, muncul balik di sisi bertentangan. Atas dan bawah pun sama.'],
 [grass+snake('M110 130H220V50H150V104',150,104)+no(188,104),'Jangan gigit badan sendiri','Kena badan sendiri, tamat. Lagi panjang, lagi kena hati-hati.']],
2048:[
 [bg('#c22758')+row(38)+mv(108,0,til(52,38,2))+mv(54,0,til(160,38,8))+key(100,140,'←')+key(140,140,'→')+key(180,140,'↑')+key(220,140,'↓'),'Tolak semua nombor','Tekan anak panah atau tarik dengan mouse. Semua nombor gelongsor serentak.'],
 [bg('#c22758')+row(62)+di(til(214,62,4)+mv(162,0,til(52,62,4)))+ap(til(214,62,8)+tag(238,34,'4 + 4 = 8')),'Nombor sama bergabung','Dua nombor yang sama jadi satu nombor yang lebih besar.'],
 [bg('#c22758')+[128,256,512,1024].map((v,i)=>til(22+i*52,28,v,44)).join('')+arrow(247,50)+til(264,28,2048,46)+box(94,102,132,48,14,'#ffdce6')+txt(160,127,'Undur',21,'#7d1537'),'Kejar 2048','Kalau papan penuh dan tak boleh gerak, tamat. Tersilap? Tekan Undur, boleh sampai 5 langkah.']],
meow:[
 [bg('#b79df2')+grid(mc(1,0)+mc(3,1)+mc(0,2)+mc(2,3))+ok(262,90),'Satu kucing setiap satu','Setiap baris, setiap lajur dan setiap warna ada satu kucing sahaja.'],
 [bg('#b79df2')+grid(mc(1,1)+ap(mc(2,2)+'<path d="M72 72h36v36H72z" fill="none" stroke="#d8324a" stroke-width="5"/>')+[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2]].map(a=>mx(...a)).join(''))+no(262,90),'Kucing tak suka bersentuhan','Kotak sekeliling kucing mesti kosong, menyerong pun sama.'],
 [bg('#b79df2')+[60,136,212].map((x,i)=>box(x,58,52,52,8,'#ffe680','stroke="#2f1b57" stroke-width="3"')+(i===1?X(x+26,84):i===2?at(x+26,86,cat(),1.25):'')).join('')+at(125,84,arrow(0,0,0,'#2f1b57'),.6)+at(201,84,arrow(0,0,0,'#2f1b57'),.6)+tag(162,134,'1 klik','#5a3aa8')+tag(238,134,'2 klik','#5a3aa8'),'Klik untuk tanda','Klik sekali untuk X (tak boleh). Klik lagi sekali untuk letak kucing.'],
 [bg('#b79df2')+box(44,46,60,60,9,'#8cc2ff','stroke="#2f1b57" stroke-width="3.500"')+ap(at(74,79,cat(),1.4))+tag(74,130,'Mula sini')+heart(180,58,'#f0325f',1.7)+heart(222,58,'#f0325f',1.7)+heart(264,58,'#2f1b5740',1.7)+box(156,96,132,42,13,'#fff')+txt(222,118,'Petunjuk (3)',17),'Mula dari kotak tunggal','Warna yang ada satu kotak je, mesti kucing di situ. Tersilap letak, hilang satu nyawa.']],
blok:[
 [sky+mv(120,0,pad(90)+at(82,146,hand))+arrow(160,112,0,'#ffffff90')+key(130,60,'←')+key(170,60,'→'),'Gerakkan papan','Ikut mouse, atau guna anak panah kiri dan kanan.'],
 [sky+brk(90,20,'#ff5a6e')+brk(138,20,'#ffd84a')+di(brk(186,20,'#4cc4ff'))+brk(234,20,'#5fe09a')+brk(138,46,'#ff9640','stroke="#fff" stroke-width="3"')+pad(160)+mv(46,-90,ball(160,140)),'Klik untuk lancar bola','Pecahkan semua blok. Blok bergaris putih perlu dipukul lebih dari sekali.'],
 [sky+pad(110)+mv(30,46,ball(220,120))+heart(130,60,'#ff5a6e',1.6)+heart(166,60,'#ff5a6e',1.6)+heart(202,60,'#ffffff40',1.6),'Jangan bagi bola jatuh','Kau mula dengan 3 nyawa. Bola terakhir jatuh, hilang satu.'],
 [sky+gift(50,60,'#4cc4ff','<circle cx="-7" r="3" fill="#fff"/><circle r="3" fill="#fff"/><circle cx="7" r="3" fill="#fff"/>')+gift(123,60,'#5fe09a',box(-9,-2,18,5,2,'#fff'))+gift(197,60,'#ff7a2f','<path d="M0-8q10 11 0 15-10-4 0-15z" fill="#fff"/>')+gift(270,60,'#ff5a6e',heart(0,2,'#fff',.7))+[['3 bola',50],['Lebar',123],['Bola api',197],['Nyawa',270]].map(([t,x])=>txt(x,92,t,15,'#fff')).join('')+pad(160,110),'Tangkap hadiah','Hadiah yang jatuh bagi kuasa. Bola api pecahkan semua blok yang dia lalu.']],
susun:[
 [bg('#2b3fb8')+well+mv(48,72,pcs([[1,0],[0,1],[1,1],[2,1]],77,14,'#c77dff'))+key(32,60,'←')+key(32,100,'→')+key(288,80,'↑'),'Gerak dan pusing','Anak panah kiri dan kanan untuk gerak. Atas untuk pusing. Butang di bawah pun boleh.'],
 [bg('#2b3fb8')+well+pcs([[0,5],[1,5],[2,5]],77,14,'#ffd23c')+pcs([[4,5],[5,5],[6,5]],77,14,'#52d67a')+mv(0,72,pcs([[3,0],[3,1],[3,2]],77,14,'#38d6f0'))+ap(box(74,132,174,28,7,'#fff')+txt(161,147,'Baris hilang!',17,'#2b3fb8')),'Penuhkan satu baris','Baris yang penuh tanpa lubang akan hilang. Hapus banyak sekali gus, markah lagi tinggi.'],
 [bg('#2b3fb8')+key(80,60,'Space',92)+arrow(80,112,90)+pcs([[0,0],[1,0],[0,1],[1,1]],57,130,'#ffd23c')+key(230,60,'C',44)+box(186,92,88,76,14,'#1c2c8c')+txt(230,108,'Simpan',14,'#c6d0ff')+pcs([[0,0],[1,0],[2,0]],194,126,'#ff9640'),'Jatuh terus atau simpan','Space jatuhkan blok terus. C simpan blok untuk nanti. Sampai ke atas, tamat.']],
pulau:[
 [sea+lane(80,100,240,86)+isl(1,72,92,6)+isl(0,248,80,3)+mv(105,-10,di(boat(1,5)).replace('class="di"','class="di" transform="translate(110 88)"').replace(/^<g/,'<g'))+ap(isl(1,248,80,2)),'Hantar askar','Klik pulau merah kau, lepas tu klik pulau sebelah. Seorang askar mesti tinggal jaga.'],
 [sea+isl(0,86,100,3)+tag(86,42,'Menang')+isl(0,234,100,7)+tag(234,42,'Kurang 3','#b83a2a'),'Tengok tanda dulu','Hijau, pulau tu akan jadi milik kau. Merah, askar belum cukup.'],
 [sea+[[1,60,'hut'],[1,162,'big'],[0,262,'fort']].map(([o,x,t])=>at(x,84,isl(o,0,0,4,t),.9)).join('')+tag(60,154,'+2 askar','#b83a2a',76)+tag(162,154,'+3 askar','#b83a2a',76)+tag(262,154,'Kubu: +2','#58607e',84),'Pilih pulau yang bagus','Banyak rumah, askar tumbuh lagi cepat. Pulau yang ada kubu lagi susah ditakluk.'],
 [sea+isl(2,240,74,5)+isl(1,80,74,8)+arrow(160,72)+box(90,134,140,38,13,'#ff6a55')+txt(160,154,'Tamat giliran',18),'Tamat giliran','Tekan bila dah habis gerak. Askar bertambah, lepas tu lanun pula jalan. Rebut semua pulau ungu untuk menang.']],
dam:[
 [brd+dt(4,1)+dt(2,1)+sq(3,2,mv(40,-45,dsc(1))),'Gerak serong ke depan','Klik kucing bertanda kuning, lepas tu klik titik hijau. Boleh juga seret.'],
 [brd+di(sq(4,1,dsc(0)))+dt(5,0)+sq(3,2,mv(80,-90,dsc(1))),'Lompat untuk makan','Lompat atas tikus untuk makan dia. Kalau boleh makan, wajib makan.'],
 [brd+at(60,30,dsc(1,1))+`<path d="M85 60L215 217" stroke="#7dff9a" stroke-width="6" stroke-dasharray="1 13" stroke-linecap="round"/>`+dt(2,1)+dt(3,2)+dt(4,3),'Jadi raja','Sampai hujung papan, kucing dapat mahkota. Raja boleh gerak jauh, depan dan belakang.'],
 [bg('#7fc8a9')+at(64,76,dsc(1),1.5)+at(128,76,dsc(1),1.5)+at(192,76,dsc(1),1.5)+at(256,76,dsc(0),1.5)+no(282,50)+box(94,122,132,42,14,'#d9f2e6')+txt(160,144,'Petunjuk',19),'Habiskan semua tikus','Menang bila tikus habis atau tak boleh gerak. Buntu? Tekan Petunjuk.']],
bom:[
 [bg('#1c8fc7')+cells((x,y,i)=>i===5?di(snd(x,y))+ap(opn(x,y,1)):[0,1,4].includes(i)?opn(x,y,i===4?2:1):snd(x,y))+mv(0,-14,at(202,86,hand)),'Klik untuk gali','Klik pertama sentiasa selamat. Gali semua kotak yang tak ada bom.'],
 [bg('#1c8fc7')+cells((x,y,i)=>i===4?opn(x,y,2):[0,8].includes(i)?snd(x,y)+bom(x,y):opn(x,y,i%2?1:''),100,30,3,3)+tag(62,90,'2 bom','#1d1a33')+arrow(84,58,-20),'Baca nombor','Nombor tunjuk berapa bom ada dalam 8 kotak di sekeliling dia.'],
 [bg('#1c8fc7')+snd(80,50)+ap(flg(80,50))+at(106,78,hand)+tag(100,120,'Klik kanan','#1d1a33')+box(176,60,122,42,13,'#c9ecff')+txt(237,82,'Letak bendera',16),'Tanda bom dengan bendera','Klik kanan pada kotak yang kau syak. Atau tekan butang Letak bendera dulu.']],
bangunan:[
 [day+flr(160,128,110,'#ff7a59')+mv(0,60,flr(160,60,110,'#ffc83d'))+di(rope(160,60,110))+key(268,100,'Space',66)+at(262,122,hand),'Lepaskan tingkat','Kren berayun kiri kanan. Klik atau tekan Space bila dah betul-betul atas bangunan.'],
 [day+flr(150,128,110,'#ff7a59')+flr(165,94,80,'#ffc83d')+mv(18,60,flr(222,94,30,'#ffc83d'))+no(258,64),'Senget akan terpotong','Bahagian yang terkeluar jatuh, jadi tingkat seterusnya lagi kecil. Tersasar terus, tamat.'],
 [day+flr(150,128,96,'#ff7a59')+flr(150,94,96,'#ffc83d')+flr(150,60,96,'#ff8fb4')+star(250,60)+star(250,95)+star(250,130)+txt(150,40,'TEPAT ×3!',21,'#0d2c4a'),'Tepat dapat bonus','Tepat 3 kali berturut-turut, tingkat jadi lebar balik.']],
warna:[
 [bg('#ffc9dc')+box(66,52,188,76,24,'#fff')+pal(1,90)+at(166,98,hand),'Pilih warna','Warna ada di bawah gambar. Tatal ke tepi untuk warna lain.'],
 [bg('#ffc9dc')+at(95,12,pic('#ffd84a',0,0)+txt(43,60,2,20)+txt(65,93,3,20))+at(95,12,ap(`<path d="M20 74V44h46v30z" fill="#6fd0f5" ${L}/>`))+mv(-46,-62,at(190,140,hand))+pal(1,150),'Klik nombor yang sama','Pilih warna 2, kemudian klik semua kawasan bernombor 2.'],
 [bg('#ffc9dc')+at(30,28,pic('#ffd84a','#6fd0f5','#8fd477'))+ok(160,30)+[['Zum',56],['Petunjuk',106]].map(([t,y])=>box(190,y-19,108,38,13,'#fff')+txt(244,y+1,t,17)).join(''),'Kawasan kecil? Zum','Tekan Zum atau putar roda mouse, lepas tu tarik gambar. Petunjuk akan kelipkan satu kawasan.']],
kemas:[
 [room+crt(80,'Baju','#ff9d8f')+crt(240,'Bola','#ffd24f')+at(230,60,bll)+at(160,96,bok)+mv(-68,60,at(148,50,sht)+at(158,58,hand)),'Tarik masuk kotak','Setiap barang ada kotak dia. Barang yang sama boleh ada banyak.'],
 [room+crt(90,'Baju','#ff9d8f')+crt(230,'Buku','#8fb4ff')+at(90,86,bll)+no(126,72)+at(230,92,bok)+ok(266,72),'Baca nama kotak','Salah kotak, barang tu keluar balik. Tak pasti? Tekan Petunjuk.'],
 [room+crt(160,'Penuh!','#ffc97a',at(-14,-4,sht)+at(16,-2,bll))+star(108,46,1.7)+star(160,38,2)+star(212,46,1.7),'Kemas sampai habis','Tak ada masa, buat santai. Kurang silap, dapat lebih bintang. Ada 6 bilik.']],
parking:[
 [lot+car(40,30,40,80,'#3f8cf0')+mv(80,0,car(80,110,80,40,'#ffc72e')+at(118,132,hand))+arrow(60,130,90,'#ffffffa0'),'Tarik kereta','Kereta gerak ikut arah dia sahaja, ke depan atau ke belakang.'],
 [lot.replace('M280 72','M280 112').replace('translate(300 90)','translate(300 130)')+mv(0,-40,car(160,70,40,80,'#52b36a'))+red(40,110)+car(200,30,80,40,'#ffc72e')+ap(arrow(140,130)),'Bagi laluan','Alihkan kereta yang menghalang jalan kereta merah.'],
 [lot+mv(150,0,red(80,70))+car(40,30,80,40,'#3f8cf0')+car(120,110,80,40,'#52b36a'),'Kereta merah keluar','Bawa kucing keluar di sebelah kanan untuk menang. Tersangkut? Tekan Petunjuk atau Undur.']],
password:[
 [bg('#0b7a77')+[4,7,1,2].map((d,i)=>dig(20+i*47,62,d)).join('')+[1,2,3,4,5,6,7,8,9].map((d,i)=>box(222+i%3*28,34+Math.floor(i/3)*30,25,27,7,'#fff6d2')+txt(234.500+i%3*28,48+Math.floor(i/3)*30,d,16)).join('')+box(222,126,81,28,8,'#ffd35c')+txt(262,141,'Teka',16),'Teka nombor rahsia','Isi digit guna butang atau keyboard, lepas tu tekan Teka atau Enter.'],
 [bg('#0b7a77')+txt(48,48,'Rahsia',15,'#fff')+[4,2,7,1].map((d,i)=>dig(90+i*50,26,d,'#ffd35c',K)).join('')+txt(48,110,'Tekaan',15,'#fff')+[4,7,1,2].map((d,i)=>dig(90+i*50,88,d,i?'#e0912a':'#1f7a48','#fff')).join('')+tag(114,156,'1 tepat','#1f7a48')+tag(226,156,'3 salah tempat','#a85f10'),'Baca petunjuk','Tepat: digit dan tempat betul. Salah tempat: digit ada, tapi duduk di tempat lain.'],
 [bg('#0b7a77')+`<g transform="rotate(-1.500 160 90)">${box(46,30,228,120,5,'#ffdb70')}${Array.from({length:10},(_,i)=>{const x=60+i%5*41,y=44+(i>4?48:0),m=i===3?'#1f7a48':i===5||i===8?'#e5b63d':'#fff6d2';return box(x,y,36,40,8,m)+txt(x+18,y+21,i,20,i===3?'#fff':K)+(m==='#e5b63d'?`<path d="M${x+7} ${y+20}h22" stroke="#d8324a" stroke-width="4"/>`:'')}).join('')}</g>`,'Guna kertas nota','Klik digit untuk ingat: sekali untuk tak ada, dua kali untuk ada. Teka sebelum cubaan habis.']],
poker:[
 [bg('#ffc13d')+crd(52,102,'8','♠')+mv(0,-22,crd(106,102,'K','♥')+crd(160,102,'K','♣'))+crd(214,102,'3','♦')+crd(268,102,'J','♠')+ap(tag(133,28,'Pair!')),'Pilih 1 hingga 5 kad','Cari kad yang sepadan, contohnya dua nombor sama. Kad tak elok? Tukar, 2 kali setiap round.'],
 [bg('#ffc13d')+crd(48,80,'8','♠')+crd(98,80,'8','♥')+box(138,58,56,44,11,'#2745c4')+txt(166,81,'26',24,'#fff')+txt(209,81,'×',25)+box(224,58,40,44,11,'#ea3f33')+txt(244,81,'2',24,'#fff')+txt(166,120,'mata',14)+txt(244,120,'gandaan',14)+ap(tag(205,150,'= 52','#1d1a33',74)),'Skor = mata × gandaan','Tangan yang lagi kuat bagi mata dan gandaan lagi besar.'],
 [bg('#ffc13d')+man(58,66,'#ffe0c2','Kau',3,3)+man(136,66,'#ffb9cf','Kak Ros',2,2)+man(214,66,'#a9d8ff','Din',2,2)+man(284,66,'#c9d2dd','Bot',1,2)+ap(tag(276,24,'−1 nyawa','#b32a20',82)),'Jangan jadi paling rendah','Semua buka kad serentak. Skor paling rendah hilang satu nyawa. Orang terakhir tinggal menang.'],
 [bg('#ffc13d')+spc(62,72,'Kopi Kaw','+4','#2f8a4a')+spc(160,72,'Nasi Lemak','+50','#2745c4')+spc(258,72,'Kopi O','Skor ×2','#b32a20')+txt(111,130,'Kad khas: kekal',16)+txt(258,130,'Sabotaj',16)+txt(258,150,'sekali guna',14),'Kumpul kad khas','Lepas setiap round, pilih satu kad khas. Kad sabotaj guna sekali, satu setiap round. Senarai penuh ada dalam menu tiga garis.']]
}})();
