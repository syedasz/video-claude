
const NS='http://www.w3.org/2000/svg',svg=document.getElementById('s'),INK='#17151F';
function E(tag,a={},parent=svg,txt){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!==undefined)e.textContent=txt;parent.appendChild(e);return e;}
const S=(e,o)=>{for(const k in o)e.setAttribute(k,o[k]);};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,s,d)=>clamp((t-s)/d);
const eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eb=x=>x<=0?0:x>=1?1:1+2.9*Math.pow(x-1,3)+1.9*Math.pow(x-1,2);
const mix=(a,b,p)=>a+(b-a)*p,mx2=(a,b,p)=>[mix(a[0],b[0],p),mix(a[1],b[1],p)];
const tr=(e,x,y,s=1,r=0)=>e.setAttribute('transform',`translate(${x},${y}) rotate(${r}) scale(${s})`);
const O=(w=10)=>({stroke:INK,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
const L=(w=10,c=INK)=>({fill:'none',stroke:c,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
const defs=E('defs');
function rad(id,c,o=1){const g=E('radialGradient',{id},defs);E('stop',{offset:0,'stop-color':c,'stop-opacity':o},g);E('stop',{offset:1,'stop-color':c,'stop-opacity':0},g);}
function lin(id,a,b){const g=E('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},defs);E('stop',{offset:0,'stop-color':a},g);E('stop',{offset:1,'stop-color':b},g);}
rad('warm','#FFD27A',.85);rad('blue','#8FD3FF',.9);
lin('wall','#6B5B73','#B98A6A');lin('floor','#8A5638','#4B2D22');lin('sky','#0B1638','#27407A');lin('shade','#000','#000');
{const g=E('linearGradient',{id:'vig',x1:0,y1:0,x2:0,y2:1},defs);[[0,.5],[.22,0],[.62,0],[1,.75]].forEach(([o,a])=>E('stop',{offset:o,'stop-color':'#0B0914','stop-opacity':a},g));}
{const p=E('pattern',{id:'kain',width:44,height:44,patternUnits:'userSpaceOnUse'},defs);E('rect',{width:44,height:44,fill:'#7A3B2E'},p);E('path',{d:'M0,12H44M12,0V44',stroke:'#D9A55B','stroke-width':5},p);E('path',{d:'M0,30H44M30,0V44',stroke:'#4B1F1B','stroke-width':8,opacity:.6},p);}
let uid=0;

/* ---- room ---- */
function Room(G){
  E('rect',{x:-500,y:-300,width:2200,height:1500,fill:'url(#wall)'},G);
  for(let x=-460;x<1700;x+=120)E('path',{d:`M${x},-300V1180`,stroke:'#000',opacity:.05,'stroke-width':6},G);
  E('rect',{x:-500,y:1180,width:2200,height:1300,fill:'url(#floor)'},G);
  for(let i=0;i<9;i++)E('path',{d:`M-500,${1235+i*i*11+i*42}H1700`,stroke:'#2B1712','stroke-width':4,opacity:.45},G);
  E('rect',{x:-500,y:1152,width:2200,height:34,fill:'#E9D8BE',...O(8)},G);
  // window
  const id='w'+uid++;const cp=E('clipPath',{id},defs);E('rect',{x:70,y:430,width:300,height:380},cp);
  const w=E('g',{'clip-path':`url(#${id})`},G);E('rect',{x:70,y:430,width:300,height:380,fill:'url(#sky)'},w);
  E('circle',{cx:290,cy:510,r:34,fill:'#FFF3C4'},w);E('path',{d:'M70,760 L150,700 L230,760 L230,810 L70,810Z M210,810V740H370V810Z',fill:'#101A38'},w);
  E('rect',{x:255,y:760,width:26,height:26,fill:'#FFC861'},w);
  const dayG=E('g',{},w);E('rect',{x:70,y:430,width:300,height:380,fill:'#9ED8F2'},dayG);const sunD=E('circle',{cx:290,cy:520,r:36,fill:'#FFE08A',...O(5)},dayG);E('path',{d:'M110,560q10,-34 44,-26q26,-26 50,4q30,0 26,28Z',fill:'#fff'},dayG);E('path',{d:'M70,770Q160,700 250,752T370,740V810H70Z',fill:'#5FA052',...O(5)},dayG);const rain=[];for(let i=0;i<22;i++)rain.push(E('path',{d:'M0,0L-9,44',stroke:'#C9DCFF','stroke-width':3.5,opacity:.55,'stroke-linecap':'round'},w));
  E('rect',{x:70,y:430,width:300,height:380,fill:'none',...O(24)},G);E('rect',{x:70,y:430,width:300,height:380,fill:'none',stroke:'#E9D8BE','stroke-width':12},G);
  E('path',{d:'M220,430V810M70,620H370',...L(16)},G);E('path',{d:'M220,436V804M76,620H364',...L(7,'#E9D8BE')},G);
  const c1=E('path',{fill:'#C8553D',...O(9)},G),c2=E('path',{fill:'#C8553D',...O(9)},G);E('path',{d:'M10,400H430',...L(16)},G);
  // photo frame + clock
  E('rect',{x:640,y:480,width:200,height:150,rx:6,fill:'#F4E7CC',...O(12)},G);
  E('circle',{cx:700,cy:545,r:20,fill:'#C98F5F',...O(5)},G);E('circle',{cx:780,cy:548,r:20,fill:'#C98F5F',...O(5)},G);E('circle',{cx:740,cy:578,r:15,fill:'#C98F5F',...O(5)},G);E('path',{d:'M676,615q24,-60 48,0M756,615q24,-60 48,0M722,617q18,-36 36,0',fill:'#2A9D8F',...O(5)},G);
  E('circle',{cx:960,cy:540,r:66,fill:'#FFF9EA',...O(12)},G);for(let i=0;i<12;i++)E('path',{d:'M0,-50V-42',...L(5),transform:`translate(960,540) rotate(${i*30})`},G);
  const hh=E('path',{d:'M0,0V-28',...L(9)},G),mh=E('path',{d:'M0,0V-44',...L(6)},G);
  // lamp
  const glow=E('circle',{cx:500,cy:800,r:520,fill:'url(#warm)'},G);
  E('path',{d:'M500,800V1185',...L(14)},G);E('ellipse',{cx:500,cy:1190,rx:52,ry:14,fill:INK},G);
  E('path',{d:'M455,690H545L585,810H415Z',fill:'#FFE3A1',...O(10)},G);
  E('ellipse',{cx:600,cy:1410,rx:620,ry:150,fill:'#355C7D',...O(9)},G);E('ellipse',{cx:600,cy:1410,rx:530,ry:116,fill:'none',stroke:'#F2C078','stroke-width':9,'stroke-dasharray':'34 24'},G);
  return{set(t,o={}){
    rain.forEach((r,i)=>{const p=(t*1.5+i*.37)%1;r.setAttribute('transform',`translate(${80+(i*61)%300},${400+p*430})`);});
    const s=Math.sin(t*1.6)*8;c1.setAttribute('d',`M20,404H120Q${100+s},620 ${74+s},850H14Z`);c2.setAttribute('d',`M420,404H320Q${340+s},620 ${366+s},850H426Z`);
    const h=o.hour??(20+t/3600);hh.setAttribute('transform',`translate(960,540) rotate(${h%12*30})`);mh.setAttribute('transform',`translate(960,540) rotate(${h%1*360})`);
    dayG.setAttribute('opacity',o.day||0);rain.forEach(r=>r.setAttribute('opacity',.55*(1-(o.day||0))));glow.setAttribute('opacity',(o.lamp??.75)+Math.sin(t*3)*.02);
  }};
}
function Sofa(G){
  E('ellipse',{cx:830,cy:1300,rx:360,ry:36,fill:'#000',opacity:.3},G);
  E('rect',{x:560,y:880,width:540,height:330,rx:60,fill:'#D98E4A',...O(12)},G);
  E('path',{d:'M830,900V1110',...L(8)},G);
  E('rect',{x:575,y:1105,width:510,height:140,rx:34,fill:'#E6A25D',...O(12)},G);
  E('path',{d:'M600,1245V1290M1060,1245V1290',...L(20)},G);
  E('rect',{x:505,y:1000,width:110,height:255,rx:46,fill:'#C87B3A',...O(12)},G);E('rect',{x:1045,y:1000,width:110,height:255,rx:46,fill:'#C87B3A',...O(12)},G);
}
function Table(G,x=470,y=1290){const g=E('g',{transform:`translate(${x},${y})`},G);
  E('ellipse',{cx:0,cy:130,rx:150,ry:20,fill:'#000',opacity:.3},g);
  E('path',{d:'M-100,20L-112,128M100,20L112,128',...L(18)},g);E('ellipse',{rx:155,ry:36,cy:10,fill:'#7B4A2B',...O(10)},g);E('ellipse',{rx:155,ry:36,fill:'#B9764A',...O(10)},g);return g;}
function Paper(G){const g=E('g',{},G);
  E('rect',{x:-100,y:-75,width:200,height:150,rx:6,fill:'#FFFDF5',...O(8)},g);
  const k=(x,y,s,c)=>{E('circle',{cx:x,cy:y-34*s,r:14*s,fill:'none',stroke:c,'stroke-width':5},g);E('path',{d:`M${x},${y-20*s}V${y+12*s}M${x-20*s},${y-6*s}H${x+20*s}M${x},${y+12*s}l${-13*s},${26*s}M${x},${y+12*s}l${13*s},${26*s}`,...L(5,c)},g);};
  k(-42,18,1.05,'#1D8A7E');k(28,30,.72,'#E0A100');E('path',{d:'M-6,-24c-10,-16 -28,0 0,20c28,-20 10,-36 0,-20Z',fill:'#E63946'},g);
  E('circle',{cx:74,cy:-48,r:13,fill:'#FFB703'},g);E('path',{d:'M-88,62Q0,48 88,62',...L(6,'#57A639')},g);return g;}
function Phone(G){const g=E('g',{},G);const gl=E('circle',{r:170,cy:-20,fill:'url(#blue)'},g);E('rect',{x:-36,y:-62,width:72,height:124,rx:14,fill:'#2B2D42',...O(8)},g);E('circle',{cx:-14,cy:-40,r:8,fill:'#8D99AE'},g);E('circle',{cx:8,cy:-40,r:8,fill:'#8D99AE'},g);return{g,gl};}

/* ---- people. origin = hip ---- */
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const m=l1+l2-1;if(d>m){dx*=m/d;dy*=m/d;d=m;b=[a[0]+dx,a[1]+dy];}
  const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),A=Math.atan2(dy,dx)+dir*Math.acos(c);return{k:[a[0]+Math.cos(A)*l1,a[1]+Math.sin(A)*l1],e:b};}
const pt=a=>a[0].toFixed(1)+','+a[1].toFixed(1);
function Gaze(G,c,n=9){const a=[];for(let i=0;i<n;i++)a.push(E('path',{d:'M-11,-9L13,0L-11,9Z',fill:c,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'},G));const r=E('ellipse',{fill:'none',stroke:c,'stroke-width':8},G);
  return(A,B,p,t,rr=[50,22])=>{const an=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;a.forEach((e,i)=>{const u=((i/n)+t*.35)%1;const m=mx2(A,B,u);e.setAttribute('transform',`translate(${m}) rotate(${an}) scale(${.75+.45*u})`);e.setAttribute('opacity',u<p?Math.min(1,u*8,(1-u)*8+.2):0);});
    S(r,{cx:B[0],cy:B[1],rx:rr[0]*(1+.07*Math.sin(t*7)),ry:rr[1]*(1+.07*Math.sin(t*7)),opacity:rr[0]<5?0:P(p,.85,.15)});};}
function Bubble(G,txt,x,y,tail){const g=E('g',{},G),pth=E('path',{fill:'#fff',...O(9)},g),tx=E('text',{y:19,'text-anchor':'middle','font-size':58,class:'h',fill:INK},g,txt),w=tx.getComputedTextLength()+90;
 return p=>{const[cx,cy,z]=G._c||[540,900,1],k=Math.min(1,980/(w*z)),hw=w*k/2,lo=cx+(-505)/z+hw,hi=cx+505/z-hw,X=Math.max(lo,Math.min(hi,x)),ymin=cy+(445-900)/z,Y=Math.max(y,ymin),T=clamp((x+tail-X)/k,-w/2+70,w/2-70);
 pth.setAttribute('d',`M${-w/2+40},-56H${w/2-40}Q${w/2},-56 ${w/2},-16V16Q${w/2},56 ${w/2-40},56H${T+26}L${T},104L${T-26},56H${-w/2+40}Q${-w/2},56 ${-w/2},16V-16Q${-w/2},-56 ${-w/2+40},-56Z`);tr(g,X,Y,Math.max(.001,p)*k);g.setAttribute('opacity',p>0?1:0);};}
function Cap(G,list){const els=list.map(([s,a,b])=>({a,b,e:E('text',{'text-anchor':'middle','font-size':88,class:'p',fill:'#fff',stroke:INK,'stroke-width':22,'stroke-linejoin':'round','paint-order':'stroke'},G,s)}));return t=>els.forEach(({a,b,e})=>{const on=t>=a&&t<b;e.setAttribute('opacity',on?1:0);if(on)tr(e,540,1500,.8+.2*eb(P(t,a,.22)));});}
function Note(G,txt,y=300,c='#FFC62E'){const g=E('g',{},G),tx=E('text',{y:22,'text-anchor':'middle','font-size':68,class:'h',fill:INK},g,txt);const w=tx.getComputedTextLength()+100;const r=E('rect',{x:-w/2,y:-58,width:w,height:116,rx:58,fill:c,...O(9)},g);g.insertBefore(r,tx);return p=>{tr(g,540,y,Math.max(.001,p)*Math.min(1,960/w));g.setAttribute('opacity',p>0?1:0);};}
const cam=(g,x,y,z)=>{g._c=[x,y,z];g.setAttribute('transform',`translate(540,900) scale(${z}) translate(${-x},${-y})`);};
const blink=(t,o=0)=>((t+o)%2.9)>2.76?1:0;
/*SCENES*/
const SD=9,scenes=[];
const mk=f=>{const G=E('g'),W=E('g',{},G),shade=E('rect',{width:1080,height:1920,fill:'#0B0914',opacity:0},G);E('rect',{width:1080,height:1920,fill:'url(#vig)'},G);const update=f(W,G,shade);scenes.push({G,update});};

