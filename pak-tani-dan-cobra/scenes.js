const CAP=[[['Seekor cobra',.8,1.6],['tersepit,',1.6,2.75],['di tengah hujan.',2.85,4.4]],[['Pak Tani',.83,1.4],['selamatkannya,',1.4,2.45],['dan membawanya',2.5,3.15],['pulang.',3.15,4.4]],[['Tetapi bila',1,1.7],['sudah kuat,',1.7,2.8],['ia menunjukkan',2.85,3.6],['belangnya.',3.6,5.2]],[['Budi yang baik,',2.93,4.1],['dibalas',4.13,4.6],['dengan bisa.',4.6,5.8]],[['Teruslah',1.24,1.7],['berbuat baik,',1.7,2.65],['tetapi',2.7,3.15],['berhati-hatilah.',3.15,5.4]]];
rad('api','#FFB347',.95);rad('merah','#FF3B30',.55);
lin('hujan','#46566B','#8FA3A8');lin('senja','#F2784B','#FFD98A');lin('papan','#8A5A3A','#5E3A27');lin('lantai','#6B4128','#3A2116');
const SK='#5F7F5A',SK2='#43603F',BL='#F1E2B0';
/* cobra: origin = dasar lingkaran */
function Cobra(G){
  const g=E('g',{},G),sh=E('ellipse',{rx:165,ry:26,cy:30,fill:'#000',opacity:.28},g);
  const bo=E('path',L(80),g),bi=E('path',L(58,SK),g),bs=E('path',{...L(58,SK2),'stroke-dasharray':'20 54','stroke-linecap':'butt',opacity:.75},g);
  const coil=E('g',{},g);E('path',{d:'M90,8Q190,30 236,-14',...L(44)},coil);E('path',{d:'M90,8Q190,30 236,-14',...L(24,SK)},coil);
  [[140,42,0],[114,37,-40],[86,31,-76]].forEach(([a,b,y])=>{E('ellipse',{rx:a,ry:b,cy:y,fill:SK,...O(11)},coil);[-.62,-.1,.42].forEach(k=>E('path',{d:`M${a*k},${y+b*.35}q${a*.12},${b*.4} ${a*.24},0`,...L(11,SK2),opacity:.85},coil));});
  const no=E('path',L(84),g),ni=E('path',L(62,SK),g),nb=E('path',L(30,BL),g);
  const hood=E('g',{},g),hd=E('path',{fill:SK,...O(12)},hood),be=E('path',{fill:BL},hood),st=[0,1,2,3].map(()=>E('path',{...L(6,'#C9B071')},hood)),mk2=[-1,1].map(s=>E('path',{...L(12,SK2)},hood));
  const f=E('g',{},g),ton=E('path',L(7,'#E63946'),f);
  E('path',{d:'M-74,-8C-78,-62 -40,-78 0,-78C40,-78 78,-62 74,-8C72,34 40,58 0,58C-40,58 -72,34 -74,-8Z',fill:SK,...O(12)},f);
  E('path',{d:'M-22,-66L0,-46L22,-66',...L(10,SK2)},f);
  const q=E('g',{},f),sn=E('ellipse',{cy:26,rx:46,ry:24,fill:BL,opacity:.9},q);[-1,1].forEach(s=>E('circle',{cx:s*11,cy:12,r:4,fill:INK},q));
  const mo=E('path',O(7),q),fg=E('path',{fill:'#fff',...O(4)},q);
  const ey=[-1,1].map(s=>({s,w:E('ellipse',{fill:'#FFF3B8',...O(6)},q),p:E('ellipse',{fill:INK},q),h:E('circle',{r:4,fill:'#fff'},q),l:E('path',L(8),q),b:E('path',L(10),q)}));
  return{g,set(o){tr(g,o.x,o.y,o.s||1,0);g.setAttribute('opacity',o.op??1);
    coil.setAttribute('opacity',o.body||o.nocoil?0:1);const h=o.hood||0,nt=o.nt||0,a=nt*Math.PI/180,H=[o.hx||0,o.hy??-330],P0=[H[0]-Math.sin(a)*185,H[1]+Math.cos(a)*185],C=[H[0]-Math.sin(a)*270,H[1]+Math.cos(a)*270];
    if(o.body){sh.setAttribute('opacity',0);[bo,bi,bs].forEach(e=>e.setAttribute('d',o.body));[no,ni,nb].forEach(e=>e.setAttribute('d',''));}
    else{const d=`M0,-84Q${pt(C)} ${pt(P0)}`;[no,ni,nb].forEach(e=>e.setAttribute('d',d));}
    hood.setAttribute('transform',`translate(${pt(H)}) rotate(${nt})`);
    const w=52+92*h,w2=46+76*h;hd.setAttribute('d',`M-40,-40C${-w-20},-40 ${-w2-24},110 -36,205Q0,222 36,205C${w2+24},110 ${w+20},-40 40,-40Z`);
    const v=16+26*h;be.setAttribute('d',`M${-v},20Q${-v-6},120 -15,203Q0,208 15,203Q${v+6},120 ${v},20Z`);
    st.forEach((e,i)=>{const y=76+i*32,k=(v+2)*(1-i*.17);e.setAttribute('d',`M${-k},${y}Q0,${y+12} ${k},${y}`);});
    mk2.forEach((e,i)=>{const s=i?1:-1;S(e,{d:`M${s*(v+18*h+8)},40L${s*(v+42*h+8)},74L${s*(v+14*h+8)},108`,opacity:h>.25?1:0});});
    f.setAttribute('transform',`translate(${pt(H)}) rotate(${o.tilt||0})`);
    const lx=o.look?.[0]||0,ly=o.look?.[1]||0;q.setAttribute('transform',`translate(${lx*16},${ly*8})`);
    const bl=o.lid||0,op=1-bl,br=o.brow||0;
    ey.forEach(e=>{const cx=e.s*36,cy=-20;S(e.w,{cx,cy,rx:21,ry:Math.max(1,23*op),opacity:op<.15?0:1});S(e.p,{cx:cx+lx*8,cy:cy+ly*8*op,rx:br>.4?5.5:10,ry:Math.min(13,21*op),opacity:op<.15?0:1});S(e.h,{cx:cx+lx*8+4,cy:cy+ly*8*op-5,opacity:op<.3?0:1});
      S(e.l,{d:o.happy?`M${cx-18},-14Q${cx},-34 ${cx+18},-14`:`M${cx-18},-18H${cx+18}`,opacity:op<.15?1:0});
      S(e.b,{d:`M${cx-e.s*24},${-46+br*12}L${cx+e.s*22},${-46-br*12}`,opacity:Math.abs(br)>.05?1:0});});
    const M={flat:'M-20,36H20',plea:'M-18,44Q0,18 18,44Q0,64 -18,44Z',smile:'M-26,30Q0,50 26,30',sad:'M-20,42Q0,26 20,42',grin:'M-34,28Q-6,52 36,24',open:'M-40,24Q0,14 40,24Q36,84 0,86Q-36,84 -40,24Z'},m=o.mouth||'flat';
    S(mo,{d:M[m],fill:m==='open'||m==='plea'?'#8C2F39':'none'});S(fg,{d:'M-28,24L-21,50L-13,22ZM28,24L21,50L13,22Z',opacity:m==='open'?1:0});S(sn,{opacity:m==='open'?0:.9});
    const tg=o.tongue||0;S(ton,{d:`M0,52V${56+40*tg}m0,0l-10,16m10,-16l10,16`,opacity:tg>.05?1:0});
    this.head=[o.x+H[0]*(o.s||1),o.y+H[1]*(o.s||1)];}};
}
function Hat(p){const h=E('g',{},p.head);E('path',{d:'M-168,-46Q0,-14 168,-46Q70,-96 0,-176Q-70,-96 -168,-46Z',fill:'#E8C170',...O(12)},h);E('path',{d:'M-118,-60Q0,-34 118,-60M-72,-92Q0,-74 72,-92M-34,-130Q0,-120 34,-130',...L(6,'#B98A3C')},h);return h;}
function Tani(G,pose){const p=Person(G,'ayah',pose);p.hat=Hat(p);return p;}
function Palm(G,x,y,s){const g=E('g',{transform:`translate(${x},${y}) scale(${s})`},G);E('path',{d:'M0,0Q26,-190 -8,-400',...L(46)},g);E('path',{d:'M0,0Q26,-190 -8,-400',...L(26,'#8B6242')},g);
  const lv=E('g',{transform:'translate(-8,-400)'},g);[-200,-160,-118,-62,-20,20].forEach(a=>E('path',{d:'M0,0Q90,-52 205,34Q100,8 0,0Z',fill:'#4C8C4A',...O(9),transform:`rotate(${a+20})`},lv));[-14,14].forEach(c=>E('circle',{cx:c,cy:14,r:17,fill:'#8A5A2B',...O(7)},lv));return t=>lv.setAttribute('transform',`translate(-8,-400) rotate(${Math.sin(t*1.4+x)*3})`);}
function Field(G,sun){
  E('rect',{x:-600,y:-500,width:2400,height:1600,fill:sun?'url(#senja)':'url(#hujan)'},G);
  if(sun){E('circle',{cx:560,cy:830,r:420,fill:'url(#api)'},G);E('circle',{cx:560,cy:850,r:120,fill:'#FFF0B8'},G);}
  const cl=sun?[]:[0,1,2].map(i=>E('path',{d:'M-160,40a60,60 0 0,1 50,-90a90,90 0 0,1 160,-20a70,70 0 0,1 110,110Z',fill:'#5E6E80',stroke:'#3B4756','stroke-width':8},G));
  E('path',{d:'M-600,980Q-200,760 160,930Q480,740 820,920Q1200,760 1800,960V1200H-600Z',fill:sun?'#B0694F':'#5C7577'},G);
  E('path',{d:'M-600,1040Q200,960 1800,1040V1200H-600Z',fill:sun?'#7E8B45':'#4F7358',...O(8)},G);
  const p=[Palm(G,60,1090,.9),Palm(G,1010,1080,1.05)];
  E('rect',{x:-600,y:1080,width:2400,height:120,fill:sun?'#A9B24C':'#6E9A5B',...O(8)},G);
  for(let i=0;i<44;i++)E('path',{d:'M0,0Q-6,-30 -16,-44M0,0Q2,-34 0,-54M0,0Q8,-28 18,-42',...L(6,sun?'#5F7A2C':'#3F6B40'),transform:`translate(${-560+i*52},${1118+(i%3)*28})`},G);
  E('rect',{x:-600,y:1190,width:2400,height:1300,fill:sun?'#B5723F':'#6F4F3A',...O(9)},G);
  for(let i=0;i<14;i++)E('path',{d:`M${-500+i*170},${1290+(i*67)%330}q40,-12 86,0`,...L(7,sun?'#8F5529':'#553A2A')},G);
  const pud=sun?[]:[[250,1420],[860,1370]].map(([x,y])=>E('ellipse',{cx:x,cy:y,rx:130,ry:24,fill:'#8FB0BF',opacity:.7,stroke:'#4C6470','stroke-width':6},G));
  return t=>{p.forEach(f=>f(t));cl.forEach((c,i)=>tr(c,140+i*400+Math.sin(t*.4+i)*20,490+(i%2)*80,1.15));pud.forEach((e,i)=>e.setAttribute('rx',130+Math.sin(t*7+i)*4));};
}
function Rain(G){const r=[...Array(70)].map(()=>E('path',{d:'M0,0L-16,74',stroke:'#D8E8F5','stroke-width':5,opacity:.5,'stroke-linecap':'round'},G));return t=>r.forEach((e,i)=>{const p=(t*1.7+i*.379)%1;e.setAttribute('transform',`translate(${(i*157)%1200-20-p*120},${-100+p*2000})`);});}
function Hut(G){
  E('rect',{x:-600,y:-500,width:2400,height:1700,fill:'url(#papan)'},G);for(let y=-420;y<1180;y+=96)E('path',{d:`M-600,${y}H1800`,...L(7,'#3E2517'),opacity:.55},G);
  [-60,1130].forEach(x=>E('rect',{x:x-34,y:-500,width:68,height:1700,fill:'#4A2D1E',...O(10)},G));
  E('rect',{x:-600,y:1180,width:2400,height:1300,fill:'url(#lantai)',...O(9)},G);for(let i=0;i<8;i++)E('path',{d:`M-600,${1240+i*i*12+i*40}H1800`,...L(5,'#26140C'),opacity:.6},G);
  E('rect',{x:110,y:560,width:270,height:300,fill:'url(#sky)',...O(22)},G);E('circle',{cx:310,cy:640,r:34,fill:'#FFF3C4'},G);E('path',{d:'M110,860V800Q200,740 380,810V860Z',fill:'#122040'},G);E('rect',{x:110,y:560,width:270,height:300,fill:'none',stroke:'#B9865A','stroke-width':12},G);E('path',{d:'M245,566V854',...L(12,'#B9865A')},G);
  const gl=E('circle',{cx:640,cy:700,r:620,fill:'url(#api)'},G);
  E('path',{d:'M640,-500V610',...L(8)},G);E('path',{d:'M596,640Q640,560 684,640Z',fill:'#3D4A52',...O(9)},G);E('path',{d:'M606,640L594,740H686L674,640Z',fill:'#FFE9A8',...O(9)},G);E('rect',{x:584,y:738,width:112,height:26,rx:8,fill:'#3D4A52',...O(9)},G);const fl=E('path',{fill:'#FF8C2E'},G);
  E('path',{d:'M-60,1330H1140L1240,1500H-160Z',fill:'#C98B4E',...O(10)},G);for(let i=0;i<10;i++)E('path',{d:`M${40+i*108},1334L${i*124-20},1496`,...L(8,i%2?'#8B3A2E':'#E9C68A'),opacity:.8},G);
  return(t,k=1)=>{gl.setAttribute('opacity',k*(.62+.05*Math.sin(t*9)));fl.setAttribute('d',`M626,734Q${620+Math.sin(t*13)*4},706 640,${676+Math.sin(t*17)*6}Q${660+Math.sin(t*11)*4},706 654,734Z`);};
}
const hearts=(W,n=6)=>{const a=[...Array(n)].map(()=>E('path',{d:'M0,-6c-12,-22 -42,0 0,32c42,-32 12,-54 0,-32Z',fill:'#F25C78',...O(6)},W));return(x,y,t,on)=>a.forEach((h,i)=>{const u=t*.45+i/n,v=u-Math.floor(u);tr(h,x+Math.sin(i*2.4+t)*110,y-v*300,.5+.4*v);h.setAttribute('opacity',on?Math.sin(Math.PI*v)*on:0);});};

/* 1 hujan */
mk((W,G)=>{const fd=Field(W);const co=Cobra(W);const log=E('g',{},W);E('path',{d:'M590,1210H930V1320H590Z',fill:'#7A4E30',...O(12)},log);E('ellipse',{cx:590,cy:1265,rx:32,ry:55,fill:'#C99A66',...O(12)},log);E('ellipse',{cx:590,cy:1265,rx:15,ry:28,fill:'none',stroke:'#8B5E38','stroke-width':6},log);E('path',{d:'M660,1240H760M790,1285H890M690,1290H730M840,1238H910',...L(8,'#4E2F1B')},log);
 const ta=Tani(W),rn=Rain(G),b=Bubble(W,'Tolong saya...',500,985,-20),n=Note(G,'Pak Tani dan Cobra',290),c=Cap(G,CAP[0]);
 return t=>{fd(t);rn(t);cam(W,mix(560,440,eio(P(t,1.5,3))),mix(1060,1010,eio(t/6)),mix(1.4,1.1,eio(P(t,.8,3))));
  const w=Math.sin(t*5)*5;co.set({x:0,y:0,hx:440,hy:1235+w,nt:-90,tilt:-4+w*.6,look:[mix(.2,-.9,P(t,3,.5)),mix(.2,-.5,P(t,3,.5))],brow:-1,mouth:t>.3&&t<1.5&&Math.floor(t*6)%2?'plea':'sad',lid:Math.max(.25,blink(t)),body:`M610,${1235+w}Q700,1262 800,1262T1040,${1290-w}`});
  const p=eo(P(t,2.6,1.5)),wk=t>2.6&&t<4;ta.set({x:mix(-260,130,p),y:1225,walk:wk?t*11:undefined,dir:1,look:[.9,.55],tilt:6,mouth:t>3.9?'o':'flat',brow:-.8,lid:blink(t),hl:mx2([-129,-8],[-110,-60],P(t,4.1,.4)),hr:mx2([129,-8],[150,-50],eb(P(t,4.1,.4)))});
  b(eb(P(t,.25,.35))*(1-P(t,2.7,.15)));n(1);c(t);};});

/* 2 dirawat */
mk((W,G)=>{const h=Hut(W),ta=Tani(W,'floor'),co=Cobra(W),bk=E('g',{},W);
 E('path',{d:'M-190,-70H190L150,70Q0,96 -150,70Z',fill:'#D9A55B',...O(12)},bk);for(let i=0;i<3;i++)E('path',{d:`M${-178+i*10},${-32+i*34}H${178-i*10}`,...L(7,'#9C6B2E')},bk);for(let i=-4;i<5;i++)E('path',{d:`M${i*40},-64L${i*33},72`,...L(6,'#9C6B2E')},bk);E('path',{d:'M-206,-84Q0,-120 206,-84Q170,-20 96,-46Q30,-6 -40,-44Q-130,-10 -206,-84Z',fill:'#E76F51',...O(11)},bk);
 const bw=E('g',{},W);E('path',{d:'M-60,-22H60Q50,40 0,42Q-50,40 -60,-22Z',fill:'#3A86C8',...O(10)},bw);E('ellipse',{cy:-22,rx:60,ry:14,fill:'#FFFDF5',...O(9)},bw);
 const ht=hearts(W),b=Bubble(W,'Jangan takut, ya.',400,700,-40),c=Cap(G,CAP[1]),ns=['Hari pertama','Hari ke-7','Hari ke-30'].map(s=>Note(G,s,290,'#F4E7CC'));
 return t=>{h(t);cam(W,mix(540,570,t/6),mix(1040,1025,t/6),mix(1.08,1.2,eio(t/6)));const d=t<2.3?0:t<4?1:2,gr=[.72,.86,1][d],k=eb(P(t,[0,2.3,4][d],.4));
  const s=mix([.62,.72,.86][d],gr,k);tr(bk,780,1335);co.set({x:780,y:1330,s,hx:Math.sin(t*2)*10,hy:-300,look:[-.8,.2],brow:d?0:-.8,mouth:d?'smile':'sad',happy:1,lid:d===2?1:blink(t,.5),tilt:Math.sin(t*2)*4,hood:d*.12,nocoil:1});
  const f=eb(P(t,.5,.5));ta.set({x:320,y:1330,look:[.9,.15],tilt:5,mouth:t<2?(Math.floor(t*7)%2?'open':'smile'):'smile',happy:1,lid:d===2?1:blink(t,1),cheek:.7,hl:[-96,-20],hr:[mix(110,196,f),mix(-30,-84,f)+Math.sin(t*3)*4]});tr(bw,...[ta.ends[1][0]+22,ta.ends[1][1]-26]);
  b(eb(P(t,.1,.35))*(1-P(t,2.1,.15)));ns.forEach((q,i)=>q(i===d?Math.max(.6,k):0));ht(600,920,t,P(t,2.5,.5));c(t);};});

/* 3 belang */
mk((W,G,shade)=>{const h=Hut(W),sg=E('g',{style:'filter:brightness(0)',opacity:.34},W),sc=Cobra(sg),rd=E('circle',{cx:790,cy:950,r:420,fill:'url(#merah)'},W),co=Cobra(W),ta=Tani(W,'floor');
 const bk=E('g',{},W);E('path',{d:'M-90,-34H90L70,46Q0,60 -70,46Z',fill:'#D9A55B',...O(10)},bk);E('path',{d:'M-84,-4H84M-76,22H76M-50,-30L-40,48M0,-30V52M50,-30L40,48',...L(6,'#9C6B2E')},bk);
 const gz=Gaze(W,'#FF4D4D',7),c=Cap(G,CAP[2]),n=Note(G,'Dia lupa budi Pak Tani.',290,'#F4E7CC');
 return t=>{h(t,mix(.9,.35,P(t,.5,3)));shade.setAttribute('opacity',.3*P(t,.5,3));const r=eio(P(t,.7,2.2)),k=eb(P(t,3,.5)),z=eio(P(t,2.4,1.6));cam(W,mix(540,560,z),mix(1040,990,z),mix(1.05,1.15,z)*(1+.006*t));
  const o={hx:mix(20,-70,r)+Math.sin(t*2.2)*14,hy:mix(-230,-470,r),nt:mix(0,-6,r),tilt:Math.sin(t*2.2)*4,hood:k,look:[-.9,.35],brow:mix(0,1,P(t,1.6,.6)),lid:Math.max(.12,blink(t,1.3)),mouth:t>3?'grin':'flat',tongue:Math.max(0,Math.sin(t*5))*(Math.sin(t*1.7)>-.2?1:0)};
  co.set({...o,x:830,y:1300});sc.set({...o,x:860,y:1330,s:1.6});rd.setAttribute('opacity',k*(.7+.2*Math.sin(t*6)));
  ta.set({x:300,y:1340,look:[-.5,.95],tilt:-5+Math.sin(t*2)*2,mouth:'smile',lid:Math.max(.25,blink(t)),hl:[-66,-30+Math.sin(t*7)*8],hr:[66,-30-Math.sin(t*7)*8]});tr(bk,300,1312);
  const H=co.head;gz([H[0]-90,H[1]+10],[430,1040],P(t,3.3,.8),t,[1,1]);n(eb(P(t,3.1,.4)));c(t);};});

/* 4 bisa */
mk((W,G,shade)=>{const h=Hut(W),co=Cobra(W),ta=Tani(W),ts=E('g',{},W);
 E('path',{d:'M-165,70Q-150,-60 0,-120Q150,-60 165,70Q0,104 -165,70Z',fill:'#E63946',...O(12)},ts);E('path',{d:'M-140,22Q0,52 140,22M-104,-36Q0,-12 104,-36',...L(9,'#FFD23F')},ts);E('circle',{cy:-128,r:17,fill:'#FFD23F',...O(9)},ts);
 const st=E('path',{d:'M0,-130L28,-46L112,-78L62,-8L132,46L44,44L26,130L-20,56L-104,92L-62,18L-134,-28L-48,-36Z',fill:'#FFD23F',...O(10)},W);
 const b1=Bubble(G,'Mengapa, cobra?',370,500,-40),b2=Bubble(G,'Ini memang sifat saya.',660,440,150),c=Cap(G,CAP[3]),fl=E('rect',{width:1080,height:1920,fill:'#fff',opacity:0},G);
 return t=>{h(t,.45);shade.setAttribute('opacity',.22);const s=eo(P(t,.55,.22)),bk=eio(P(t,.95,.6)),l=s*(1-bk),sk=t>.75&&t<1.15?Math.sin(t*70)*14:0;cam(W,505+sk,mix(1010,990,t/6),1.08+.1*l);
  const calm=P(t,3.9,.5);co.set({x:850,y:1300,hx:mix(-40,-250,l)+Math.sin(t*2)*8,hy:mix(-440,-300,l),nt:mix(-4,52,l),tilt:mix(0,-10,l)+Math.sin(t*2)*3,hood:1,look:[-.9,.1],brow:1,mouth:t>.3&&t<1.2?'open':(t>2.9&&t<4.4&&Math.floor(t*6)%2?'open':'grin'),lid:Math.max(.1,blink(t)),tongue:t>4.6?Math.max(0,Math.sin(t*6)):0});
  const j=eo(P(t,.6,.3)),dn=eio(P(t,1.5,.6));ta.set({x:mix(300,200,j),y:1235-Math.sin(Math.PI*P(t,.6,.4))*50,look:[1,mix(0,.1,dn)],tilt:mix(-6,5,dn),mouth:t<1.5?'o':(t<2.6?(Math.floor(t*7)%2?'o':'sad'):'sad'),brow:-1,lid:t>1.5?blink(t):0,hl:[-129,-8],hr:mx2(mx2([110,-60],[170,-150],j),[140,-40],dn)});
  const e=ta.ends[1];tr(ts,e[0]+mix(50,20,dn),e[1]+mix(-10,40,dn),mix(1,.8,dn),mix(78,20,dn));
  tr(st,500,1060,.9*eb(P(t,.74,.16)),t*30);st.setAttribute('opacity',t>.74&&t<1.15?1:0);fl.setAttribute('opacity',t>.74?.32*(1-P(t,.74,.22)):0);
  b1(eb(P(t,1.45,.3))*(1-P(t,2.75,.15)));b2(eb(P(t,2.95,.3)));c(t);};});

/* 5 senja */
mk((W,G)=>{const fd=Field(W,1),co=Cobra(W),ta=Tani(W),bd=E('g',{},W);
 const wg=E('path',{fill:'#2F7FB5',...O(7)},bd);bd.insertBefore(E('path',{d:'M-40,6L-84,-6L-78,20Z',fill:'#2F7FB5',...O(7)},bd),wg);bd.insertBefore(E('ellipse',{rx:46,ry:38,fill:'#5BB5E8',...O(9)},bd),wg);bd.insertBefore(E('path',{d:'M40,-10L66,0L40,10Z',fill:'#FFB703',...O(6)},bd),wg);E('circle',{cx:20,cy:-10,r:6,fill:INK},bd);
 const ht=hearts(W,5),c=Cap(G,CAP[4]),n=Note(G,'Lepaskan, tanpa dendam.',290,'#F4E7CC'),n2=Note(G,'Baik hati, biarlah bijaksana.',290);
 return t=>{fd(t);const z=eio(P(t,1.8,1.6));cam(W,mix(560,430,z),mix(1040,1010,z),mix(1.05,1.32,z));
  const u=t/6,x=mix(700,1330,eio(P(t,0,4.2))),pts=[];for(let i=0;i<=22;i++)pts.push([x-40-i*17,1215+Math.sin(i*.62+t*6)*17]);
  co.set({x:0,y:0,hx:x,hy:1195+Math.sin(t*6)*8,nt:90,hood:0,look:[.9,0],mouth:'flat',lid:blink(t),body:'M'+pts.map(pt).join('L')});
  const lk=P(t,2.4,.5),wv=1-P(t,2,.4);const L2=eo(P(t,1.9,1.3));
  ta.set({x:330,y:1250,look:mx2([.9,.2],[.8,-.35],lk),tilt:mix(0,5,lk),mouth:lk>.5?'smile':'flat',happy:lk>.5,lid:lk>.9&&t>3.6?1:blink(t),cheek:.6,hl:[-129,-8],hr:mx2([200+Math.sin(t*10)*18*wv,-205],[176,-120],1-wv),bend:[1,wv>.5?-1:1]});
  const e=ta.ends[1],q=[mix(980,e[0]+14,L2),mix(560,e[1]-52,L2)+Math.sin(t*4)*3];tr(bd,q[0],q[1],1,L2<1?-8:0);bd.firstChild&&0;
  bd.setAttribute('transform',`translate(${q[0]},${q[1]}) scale(-1,1)`);const fp=L2<1?Math.sin(t*26):.15;wg.setAttribute('d',`M12,-4Q-10,${-10-52*fp} -44,${-6-44*fp}Q-26,18 12,-4Z`);
  ht(470,900,t,P(t,3.4,.5));n(eb(P(t,.1,.35))*(1-P(t,2.3,.15)));n2(eb(P(t,2.5,.4)));c(t);};});
