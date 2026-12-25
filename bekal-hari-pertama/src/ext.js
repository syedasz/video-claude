const KD={
 ayah:{R:104,W:172,H:205,skin:'#D9A06B',shirt:'#1FA39A',arm:[104,100],aw:20,hr:17,leg:175,skirt:'url(#kain)',ear:1,ms:1},
 alia:{R:90,W:118,H:128,skin:'#EDB681',shirt:'#FFC62E',arm:[72,70],aw:17,hr:14,leg:112},
 sek:{R:90,W:118,H:128,skin:'#EDB681',shirt:'#FFFFFF',arm:[72,70],aw:17,hr:14,leg:112},
 ibu:{R:100,W:152,H:192,skin:'#E3AC78',shirt:'#D9577A',tud:'#7D4A96',skirt:'#B23F63',arm:[100,96],aw:19,hr:16,leg:175},
 nenek:{R:94,W:154,H:172,skin:'#D8A273',shirt:'#6FA287',tud:'#F3EBDD',skirt:'#3F6B57',arm:[94,90],aw:19,hr:16,leg:150,gl:1}};
function Person(G,kind,pose){
  const c=KD[kind],{R,W,H}=c,T=!!c.tud,kid=kind==='alia'||kind==='sek',sch=kind==='sek',g=E('g',{},G);
  const back=E('g',{},g);let legO,legI,feet;
  if(!pose){if(kid){legO=E('path',L(40),g);legI=E('path',L(24,sch?'#EDB681':'#7B4FA3'),g);feet=E('path',L(26),g);}
    else{feet=E('path',L(30),g);E('path',{d:`M${-W*.46},-14H${W*.46}Q${W*.62},${c.leg*.5} ${W*.6},${c.leg}Q0,${c.leg+18} ${-W*.6},${c.leg}Q${-W*.62},${c.leg*.5} ${-W*.46},-14Z`,fill:c.skirt,...O(12)},g);}}
  const tl=T?40:8;
  const torso=()=>E('path',{d:`M${-W/2-(T?8:0)},${tl} Q${-W/2-6},${-H*.55} ${-W*.36},${-H+6} Q0,${-H-16} ${W*.36},${-H+6} Q${W/2+6},${-H*.55} ${W/2+(T?8:0)},${tl} Z`,fill:c.shirt,...O(12)},g);
  if(sch&&!pose){E('path',{d:'M-54,-8H54L70,74Q0,92 -70,74Z',fill:'#2C4A8A',...O(11)},g);E('path',{d:'M-24,4L-32,78M0,4V82M24,4L32,78',...L(5,'#1B2F5E')},g);}
  torso();if(sch){E('path',{d:`M-30,${-H+2}L0,${-H+30}L30,${-H+2}`,...L(8)},g);E('path',{d:'M-46,-14H46',...L(12,'#2C4A8A')},g);E('rect',{x:20,y:-78,width:22,height:18,rx:4,fill:'#E9574F',...O(4)},g);}
  if(kind==='ayah')E('path',{d:`M-20,${-H}V${-H+62}M20,${-H}V${-H+62}`,...L(6),opacity:.55},g);
  if(kid&&!sch)E('path',{d:'M0,-56c-9,-15 -30,0 0,22c30,-22 9,-37 0,-22Z',fill:'#F25C78',...O(5)},g);
  if(T)for(const[x,y]of[[-38,-34],[34,-52],[0,2],[46,6],[-44,18]])E('circle',{cx:x,cy:y,r:7,fill:'#fff',opacity:.55},g);
  if(pose==='sofa')E('path',{d:'M-104,-34 Q0,-62 104,-34 Q142,40 118,205 Q0,232 -118,205 Q-142,40 -104,-34Z',fill:c.skirt,...O(12)},g),E('path',{d:'M-62,222h-34M62,222h34',...L(30)},g);
  if(pose==='floor')E('path',kid?{d:'M-66,-14Q0,-34 66,-14Q138,20 128,52Q0,82 -128,52Q-138,20 -66,-14Z',fill:'#7B4FA3',...O(12)}:{d:'M-110,-30Q0,-60 110,-30Q210,20 196,66Q0,110 -196,66Q-210,20 -110,-30Z',fill:c.skirt,...O(12)},g);
  if(T)E('path',{d:`M${-R*.86},${-H-26} Q${-W*.72},${-H+62} ${-W*.3},${-H+84} Q0,${-H+122} ${W*.3},${-H+84} Q${W*.72},${-H+62} ${R*.86},${-H-26}Z`,fill:c.tud,...O(12)},g);
  const head=E('g',{},g),tails=[];
  if(kid)for(const s of[-1,1]){const q=E('g',{},head);E('path',{d:`M0,0 Q${s*62},-26 ${s*66},44 Q${s*40},84 ${s*14},40Z`,fill:'#1E1A24',...O(9)},q);E('circle',{r:15,fill:'#F25C78',...O(6)},q);tails.push([q,s]);}
  if(c.ear)for(const s of[-1,1])E('circle',{cx:s*R,cy:10,r:19,fill:c.skin,...O(9)},head);
  const id='k'+uid++,FR=T?R*.82:R;E('circle',{r:FR,cy:T?8:0},E('clipPath',{id},defs));
  if(T)E('circle',{r:R,fill:c.tud,...O(12)},head);
  E('circle',{r:FR,cy:T?8:0,fill:c.skin},head);const inn=E('g',{'clip-path':`url(#${id})`},head);
  const blu=E('circle',{r:R*1.5,cy:R,fill:'url(#blue)',opacity:0},inn),hair=E('path',{fill:'#1E1A24'},inn);
  E('circle',{r:FR,cy:T?8:0,fill:'none',...O(T?8:12)},head);
  const f0=E('g',T?{transform:'translate(0,6) scale(.88)'}:{},head),f=E('g',{},f0),ew=kid?24:25,ex=kid?30:33;
  const eyes=[-1,1].map(s=>({s,w:E('ellipse',{cx:s*ex,rx:ew,ry:ew*1.12,fill:'#fff',...O(6)},f),p:E('circle',{r:10.5,fill:INK},f),h:E('circle',{r:3.6,fill:'#fff'},f),l:E('path',L(8),f),b:E('path',L(8,c.gl?'#8D8D93':INK),f)}));
  if(c.gl){for(const s of[-1,1])E('circle',{cx:s*36,cy:2,r:33,fill:'none',stroke:'#8A5A2B','stroke-width':7},f);E('path',{d:'M-6,0H6',...L(7,'#8A5A2B')},f);E('path',{d:'M-62,40q8,8 4,18M62,40q-8,8 -4,18',...L(4),opacity:.5},f);}
  const ck=[-1,1].map(s=>E('ellipse',{cx:s*(kid?57:62),cy:34,rx:15,ry:10,fill:'#F0705C',opacity:.5},f));
  if(c.ms)E('path',{d:'M-34,40Q-16,22 0,32Q16,22 34,40Q16,42 0,39Q-16,42 -34,40Z',fill:'#1E1A24'},f);
  const mo=E('path',{...O(8)},f),front=E('g',{},g),props=E('g',{},front),arms=E('path',L(c.aw),front),hands=[0,1].map(()=>E('circle',{r:c.hr,fill:c.skin,...O(8)},front)),over=E('g',{},front);
  return{g,back,front,props,over,set(o){const s=o.s||1;tr(g,o.x,o.y,s,o.rot||0);g.setAttribute('opacity',o.op??1);
    const lx=o.look?.[0]||0,ly=o.look?.[1]||0;tr(head,o.hx||0,-H-R*.72+(o.nod||0),1,o.tilt||0);
    tails.forEach(([q,d])=>tr(q,d*(R-6),-18,1,(o.sw||0)*d));
    f.setAttribute('transform',`translate(${lx*(T?14:20)},${ly*(T?11:16)+2})`);
    hair.setAttribute('d',T?'M0,0':!kid?`M-140,-140H140V-10L${R-10+lx*8},-34L${R*.55+lx*14},${-52+ly*10}Q0,${-78+ly*10} ${-R*.6+lx*14},${-50+ly*10}L${-R+10+lx*8},-34L-140,-10Z`:`M-140,-140H140V14L${74+lx*10},-22Q${40+lx*14},${-66+ly*10} ${-6+lx*14},${-60+ly*10}Q${-46+lx*14},${-58+ly*10} ${-74+lx*10},-18L-140,14Z`);
    const bl=o.lid??0,op=1-bl;
    eyes.forEach(e=>{const cx=e.s*ex;S(e.w,{ry:Math.max(1,ew*1.12*op),opacity:op<.15?0:1});S(e.p,{cx:cx+lx*10,cy:ly*12*op,opacity:op<.15?0:1,r:Math.min(10.5,ew*op)});S(e.h,{cx:cx+lx*10+4,cy:ly*12*op-4,opacity:op<.3?0:1});
      S(e.l,{d:o.happy?`M${cx-20},4Q${cx},-20 ${cx+20},4`:`M${cx-20},0H${cx+20}`,opacity:op<.15?1:0});
      const br=o.brow||0,by=-ew-15,z=e.s>0?1:-1;S(e.b,{d:`M${cx-18},${by+z*br*8}Q${cx},${by-7} ${cx+18},${by-z*br*8}`});});
    ck.forEach(q=>q.setAttribute('opacity',o.cheek??.45));blu.setAttribute('opacity',o.blue||0);
    const y=c.ms?54:kid?38:44,M={flat:`M-13,${y}H13`,smile:`M-22,${y-4}Q0,${y+18} 22,${y-4}`,open:`M-24,${y-6}Q0,${y+38} 24,${y-6}Z`,sad:`M-18,${y+10}Q0,${y-10} 18,${y+10}`,o:`M-9,${y+4}a9,11 0 1,0 18,0a9,11 0 1,0 -18,0`,shout:`M-24,${y+16}Q-22,${y-8} 0,${y-8}Q22,${y-8} 24,${y+16}Q0,${y+24} -24,${y+16}Z`},mm=o.mouth||'flat';S(mo,{d:M[mm],fill:/open|^o$|shout/.test(mm)?'#8C2F39':'none'});
    const sh=[[-W*.38,-H+(T?62:34)],[W*.38,-H+(T?62:34)]],hs=[o.hl||[-W*.75,-8],o.hr||[W*.75,-8]],ends=[];let d='';
    hs.forEach((h,i)=>{const r=ik(sh[i],h,c.arm[0],c.arm[1],(i?-1:1)*(o.bend?.[i]??1));ends.push(r.e);d+=`M${pt(sh[i])}L${pt(r.k)}L${pt(r.e)}`;S(hands[i],{cx:r.e[0],cy:r.e[1]});});arms.setAttribute('d',d);this.h=ends;
    if(!pose){const w=o.walk;if(kid){const a=w===undefined?0:Math.sin(w)*34,l=w===undefined?0:Math.max(0,Math.cos(w))*22,m=w===undefined?0:Math.max(0,-Math.cos(w))*22,q=`M-26,0L${-28+a},${112-l}M26,0L${28-a},${112-m}`;legO.setAttribute('d',q);legI.setAttribute('d',q);const z=o.dir||0;feet.setAttribute('d',`M${-28+a},${122-l}h${z?z*20:-12}M${28-a},${122-m}h${z?z*20:12}`);}
      else{const a=w===undefined?0:Math.sin(w)*22;feet.setAttribute('d',`M${-36+a},${c.leg+14}h${(o.dir||-1)*18}M${36-a},${c.leg+14}h${(o.dir||1)*18}`);}}
  }};
}
/* ---- new places and props ---- */
function Kampung(G){
  E('rect',{x:-500,y:-300,width:2200,height:1500,fill:'#B27A48'},G);
  for(let x=-460;x<1700;x+=92)E('path',{d:`M${x},-300V1180`,stroke:'#6E4424',opacity:.55,'stroke-width':7},G);
  E('rect',{x:-500,y:1180,width:2200,height:1300,fill:'#7A4A2A'},G);for(let i=0;i<9;i++)E('path',{d:`M-500,${1235+i*i*11+i*42}H1700`,stroke:'#3D2415','stroke-width':5,opacity:.5},G);
  E('rect',{x:-500,y:1152,width:2200,height:34,fill:'#5C3920',...O(8)},G);
  const id='q'+uid++;E('rect',{x:60,y:430,width:350,height:390},E('clipPath',{id},defs));const w=E('g',{'clip-path':`url(#${id})`},G);
  const sky=E('rect',{x:60,y:430,width:350,height:390,fill:'#F4A259'},w),night=E('rect',{x:60,y:430,width:350,height:390,fill:'#141E45'},w),sun=E('circle',{r:44,fill:'#FFE08A'},w);
  E('path',{d:'M60,770Q180,700 300,760T420,740V830H60Z',fill:'#2F5D3A',...O(6)},w);
  const palm=E('g',{},w);E('path',{d:'M0,0Q-14,-110 14,-200',...L(18,'#4A2E19')},palm);for(const a of[-150,-115,-70,-30,10])E('path',{d:'M0,0Q50,-34 104,10Q50,-8 0,0Z',fill:'#3F7D48',...O(5),transform:`translate(14,-200) rotate(${a})`},palm);
  E('rect',{x:60,y:430,width:350,height:390,fill:'none',...O(26)},G);E('rect',{x:60,y:430,width:350,height:390,fill:'none',stroke:'#E8C48E','stroke-width':14},G);
  for(const s of[-1,1])E('path',{d:s<0?'M46,430L-60,470V800L46,820Z':'M424,430L530,470V800L424,820Z',fill:'#3E8E86',...O(10)},G);
  const pf=E('g',{transform:'translate(800,560)'},G);E('rect',{x:-110,y:-85,width:220,height:170,rx:6,fill:'#F4E7CC',...O(12)},pf);E('circle',{cx:-42,cy:-16,r:22,fill:'#D9A06B',...O(5)},pf);E('circle',{cx:38,cy:-2,r:17,fill:'#EDB681',...O(5)},pf);E('path',{d:'M-72,66q30,-84 60,0M14,66q24,-62 48,0',fill:'#1FA39A',...O(5)},pf);
  const glow=E('circle',{cx:620,cy:470,r:520,fill:'url(#warm)'},G);E('path',{d:'M620,-300V380',...L(8)},G);E('path',{d:'M560,430Q620,330 680,430Z',fill:'#D8503F',...O(10)},G);E('circle',{cx:620,cy:440,r:20,fill:'#FFF1B8',...O(6)},G);
  E('ellipse',{cx:600,cy:1400,rx:600,ry:140,fill:'#C9A25E',...O(9)},G);for(let i=1;i<4;i++)E('ellipse',{cx:600,cy:1400,rx:600-i*120,ry:140-i*28,fill:'none',stroke:i%2?'#8C3B3B':'#2F6B5E','stroke-width':9},G);
  return{set(t,o={}){const n=o.night||0;night.setAttribute('opacity',n);tr(sun,200,mix(560,760,n));tr(palm,330,790,1,Math.sin(t*1.3)*2);glow.setAttribute('opacity',(o.lamp??.5)+Math.sin(t*3)*.02);}};
}
function Rattan(G,x=600,y=1130){const g=E('g',{transform:`translate(${x},${y})`},G);E('path',{d:'M-150,-250Q0,-330 150,-250L170,110H-170Z',fill:'#D9A860',...O(12)},g);for(let i=-3;i<4;i++)E('path',{d:`M${i*40},${-286+Math.abs(i)*8}V0`,...L(5,'#8A5A2B')},g);E('path',{d:'M-170,20Q-215,20 -205,170M170,20Q215,20 205,170',...L(24)},g);E('path',{d:'M-170,20Q-215,20 -205,170M170,20Q215,20 205,170',...L(12,'#B9803F')},g);return g;}
function Chair(G,x,y=1210){E('rect',{x:x-92,y:y-300,width:184,height:330,rx:26,fill:'#9C6237',...O(11)},G);E('path',{d:`M${x-40},${y-270}V${y}M${x},${y-270}V${y}M${x+40},${y-270}V${y}`,...L(8,'#5C3920')},G);}
function Dining(G){const g=E('g',{},G);E('path',{d:'M110,1290V1620M1090,1290V1620',...L(44)},g);E('path',{d:'M110,1290V1620M1090,1290V1620',...L(24,'#7B4A2B')},g);E('path',{d:'M130,1190H1070L1180,1330H20Z',fill:'#C98A54',...O(12)},g);E('path',{d:'M20,1330H1180V1376H20Z',fill:'#8F5A34',...O(12)},g);E('path',{d:'M420,1196H780L820,1324H380Z',fill:'#E9574F',...O(7)},g);E('path',{d:'M432,1214H770M396,1306H806',...L(6,'#FFE3A1')},g);return g;}
function Dish(G,x,y,col,s=1){const g=E('g',{transform:`translate(${x},${y}) scale(${s})`},G);E('ellipse',{rx:78,ry:24,fill:'#fff',...O(8)},g);E('path',{d:'M-54,-6Q-40,-46 0,-46Q40,-46 54,-6Q0,14 -54,-6Z',fill:col,...O(7)},g);return g;}
function Steam(G,x,y){const p=[-24,0,24].map(()=>E('path',L(8,'#fff'),G));return(t,a)=>p.forEach((e,i)=>{const X=x-24+i*24,o=Math.sin(t*3+i)*8;S(e,{d:`M${X},${y}q${10+o},-20 0,-40t0,-40`,opacity:a*(.55+.3*Math.sin(t*2.4+i*2))});});}
function Clothes(G,x,y,s=1){const g=E('g',{transform:`translate(${x},${y}) scale(${s})`},G);const c=['#4DA8DA','#FFC62E','#F25C78','#7FC29B'];const pile=c.map((k,i)=>E('path',{d:`M${-88+i*8},${-40-i*30}Q-20,${-86-i*28} ${84-i*10},${-44-i*30}Q90,${-10-i*28} 0,${-8-i*26}Q-96,${-8-i*28} ${-88+i*8},${-40-i*30}Z`,fill:k,...O(8)},g));E('path',{d:'M-104,-30H104L84,74H-84Z',fill:'#E8D3A6',...O(11)},g);E('path',{d:'M-96,4H96M-90,38H90M-50,-26L-42,70M0,-26V70M50,-26L42,70',...L(5,'#A67C45')},g);return{g,pile};}
function Folded(G,x,y){return['#4DA8DA','#FFC62E','#F25C78','#7FC29B'].map((k,i)=>E('rect',{x:x-62,y:y-28-i*26,width:124,height:26,rx:9,fill:k,...O(7)},G));}
function Cup(G,c='#E9574F'){const g=E('g',{},G);E('path',{d:'M24,-22q30,0 26,20t-30,16',...L(9)},g);E('path',{d:'M-28,-34H28L22,30H-22Z',fill:c,...O(8)},g);E('ellipse',{cy:-34,rx:28,ry:8,fill:'#7A4322',...O(5)},g);return g;}
function Hearts(G,cx,cy,n=8){const h=[...Array(n)].map(()=>E('path',{d:'M0,-6c-12,-22 -42,0 0,32c42,-32 12,-54 0,-32Z',fill:'#F25C78',...O(6)},G));return(t,s)=>h.forEach((e,i)=>{const u=(t-s)*.36+i/n,v=u-Math.floor(u);tr(e,cx+Math.sin(i*2.4+t*.9)*230,cy-v*430,.55+.5*v,Math.sin(t*3+i)*14);e.setAttribute('opacity',t>s+i*.12?Math.sin(Math.PI*v):0);});}
function PhoneP(p,s=.9){const ph=Phone(p.props);return(x,y,a=.85,op=1)=>{tr(ph.g,x,y,s);ph.gl.setAttribute('opacity',a);ph.g.setAttribute('opacity',op);};}
/* captions: [text,start,...] ; ends when the next starts */
function Caps(G,list,end){const els=list.map(([s,a],i)=>{const e=E('text',{'text-anchor':'middle','font-size':84,class:'p',fill:'#fff',stroke:INK,'stroke-width':22,'stroke-linejoin':'round','paint-order':'stroke'},G,s);const w=e.getComputedTextLength();if(w>930)e.setAttribute('font-size',84*930/w);return{a,b:list[i+1]?.[1]??end,e};});return t=>els.forEach(({a,b,e})=>{const on=t>=a&&t<b;e.setAttribute('opacity',on?1:0);if(on)tr(e,540,1500,.84+.16*eb(P(t,a,.22)));});}
{const g=svg.appendChild(document.createElementNS(NS,'g'));}
const inout=(t,a,b)=>eb(P(t,a,.35))*(1-P(t,b,.15));
const EPL=(G,n,title)=>{const g=E('g',{},G);const a=E('text',{x:540,y:205,'text-anchor':'middle','font-size':42,class:'p',fill:'#fff',stroke:INK,'stroke-width':12,'paint-order':'stroke','stroke-linejoin':'round'},g,`KISAH LIDI  •  EP${n}`);return g;};
