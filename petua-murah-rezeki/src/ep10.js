/* ---- prop EP10 ---- */
lin('pagi','#86CBEE','#FFE6B0');rad('mentari','#FFF0B0',1);
function Bil(G,s=1,r=0,x=0,y=0){const g=E('g',{transform:`translate(${x},${y}) rotate(${r}) scale(${s})`},G);E('path',{d:'M-60,-80H60V80L40,68L20,80L0,68L-20,80L-40,68L-60,80Z',fill:'#FFFDF5',...O(8)},g);E('text',{y:-32,'text-anchor':'middle','font-size':46,class:'p',fill:'#D83A3A'},g,'BIL');E('path',{d:'M-38,-10H38M-38,12H20M-38,34H30',...L(6,'#9AA3B2')},g);return g;}
function Kira(G){const g=E('g',{},G);E('rect',{x:-48,y:-66,width:96,height:132,rx:14,fill:'#4B5570',...O(9)},g);E('rect',{x:-34,y:-52,width:68,height:32,rx:5,fill:'#BFE3C0',...O(5)},g);for(let r=0;r<3;r++)for(let c=0;c<3;c++)E('rect',{x:-33+c*25,y:-8+r*22,width:16,height:14,rx:4,fill:r===2&&c===2?'#FFB703':'#F4F1E8'},g);return g;}
function Tel(G,x,y,s=1){const g=E('g',{transform:`translate(${x},${y}) scale(${s})`},G);const gl=E('circle',{r:170,fill:'url(#blue)'},g);E('rect',{x:-62,y:-96,width:124,height:192,rx:20,fill:'#2B2D42',...O(9)},g);E('rect',{x:-48,y:-78,width:96,height:156,rx:8,fill:'#F7FAFF'},g);E('text',{y:-26,'text-anchor':'middle','font-size':38,class:'p',fill:INK},g,'Ibu');E('path',{d:'M-24,14c10,30 26,44 50,48l10,-16l-18,-12l-9,8c-8,-6 -14,-13 -18,-22l9,-8l-9,-18Z',fill:'#E63946',...O(4)},g);const b=E('g',{},g);E('circle',{r:27,fill:'#E63946',...O(7)},b);E('text',{y:13,'text-anchor':'middle','font-size':36,class:'p',fill:'#fff'},b,'3');return t=>{gl.setAttribute('opacity',.6+.25*Math.sin(t*5));tr(b,60,-90,1+.12*Math.max(0,Math.sin(t*5)));};}
function Jam(G,x,y){const g=E('g',{transform:`translate(${x},${y})`},G);E('circle',{r:62,fill:'#FFF9EA',...O(12)},g);for(let i=0;i<12;i++)E('path',{d:'M0,-47V-40',...L(5),transform:`rotate(${i*30})`},g);E('path',{d:'M0,0V-26',...L(8),transform:'rotate(300)'},g);const m=E('path',{d:'M0,0V-40',...L(5)},g),s=E('path',{d:'M0,8V-42',...L(3,'#E63946')},g);return t=>{const k=Math.floor(t*2),f=eb(P(t*2-k,0,.25));s.setAttribute('transform',`rotate(${(k+f)*6})`);m.setAttribute('transform',`rotate(${60+t*2})`);};}
function Tingkat(G){const g=E('g',{},G);E('path',{d:'M-44,14V-8Q-44,-34 0,-34Q44,-34 44,-8V14',...L(10)},g);for(let i=0;i<3;i++)E('rect',{x:-40,y:4+i*32,width:80,height:32,rx:7,fill:['#F25C78','#FFC62E','#4DA8DA'][i],...O(7)},g);E('path',{d:'M-46,4H46',...L(9)},g);return g;}
function Luar(G){
  E('rect',{x:-600,y:-500,width:2400,height:1800,fill:'url(#pagi)'},G);const gl=E('circle',{cx:250,cy:560,r:330,fill:'url(#mentari)'},G);E('circle',{cx:250,cy:560,r:70,fill:'#FFD65C',...O(10)},G);
  const aw=[[430,470,1],[60,400,.8]].map(([x,y,s])=>[E('path',{d:'M-90,20Q-100,-20 -56,-22Q-40,-66 6,-48Q46,-70 62,-24Q104,-18 92,20Z',fill:'#fff',...O(8)},G),x,y,s]);
  E('path',{d:'M-600,1010Q-200,820 120,960T760,930T1800,980V1400H-600Z',fill:'#7DB46C',...O(8)},G);
  const pl=E('g',{},G);E('path',{d:'M0,0Q-26,-190 26,-360',...L(40)},pl);E('path',{d:'M0,0Q-26,-190 26,-360',...L(24,'#8A5A33')},pl);for(const a of[-165,-125,-75,-35,8])E('path',{d:'M0,0Q90,-60 185,18Q90,-14 0,0Z',fill:'#3F8F4E',...O(8),transform:`translate(26,-360) rotate(${a})`},pl);
  // rumah kampung
  E('path',{d:'M720,1080V1290M1130,1080V1290M930,1080V1280',...L(38)},G);E('path',{d:'M720,1080V1290M1130,1080V1290M930,1080V1280',...L(20,'#7B4A2B')},G);
  E('rect',{x:660,y:640,width:640,height:430,fill:'#C58A55',...O(12)},G);for(let y=690;y<1060;y+=50)E('path',{d:`M664,${y}H1296`,stroke:'#8A5630','stroke-width':5,opacity:.6},G);
  E('rect',{x:640,y:1062,width:680,height:34,fill:'#6E4424',...O(10)},G);
  E('rect',{x:885,y:720,width:150,height:342,fill:'#4B2D1C',...O(11)},G);E('path',{d:'M885,720L835,745V1062H885Z',fill:'#3E8E86',...O(9)},G);
  E('path',{d:'M570,660L720,440H1400V660Z',fill:'#B5483A',...O(13)},G);for(let i=0;i<5;i++)E('path',{d:`M${595+i*28},${625-i*41}H1400`,stroke:'#7E2C24','stroke-width':6,opacity:.55},G);
  E('path',{d:'M-600,1200Q300,1150 1800,1210V2500H-600Z',fill:'#8CC46F',...O(9)},G);E('path',{d:'M-600,1390Q400,1300 1800,1400V1520Q400,1440 -600,1530Z',fill:'#E3C58A',opacity:.9},G);
  for(let i=0;i<16;i++)E('path',{d:'M-12,0Q-10,-20 -18,-32M0,0V-38M12,0Q10,-20 18,-32',...L(6,'#4E8F45'),transform:`translate(${-60+i*83},${1262+(i*37)%50+(i%2)*330})`},G);
  const bd=[0,1,2].map(()=>E('path',L(7),G));
  return t=>{gl.setAttribute('opacity',.75+.1*Math.sin(t*2));aw.forEach(([e,x,y,s],i)=>tr(e,x+t*(8+i*5),y,s));tr(pl,20,1215,1,Math.sin(t*1.3)*2);bd.forEach((e,i)=>{const w=Math.sin(t*13+i*2)*14;S(e,{d:`M-26,${-w}Q-10,-10 0,4Q10,-10 26,${-w}`});tr(e,360+i*62+t*40,640-i*42-t*14,1);});};
}
const talk=(t,a,b,x='smile')=>t>a&&t<b?(Math.floor(t*6)%2?'open':x):x;

/* 1. Situasi */
mk((W,G)=>{const room=Room(W);Sofa(W);const al=Person(W,'alia'),ay=Person(W,'ayah','sofa');Table(W,500,1300);Bil(W,.62,-14,440,1262);Bil(W,.62,9,555,1262);const h=Bil(ay.props,.78),b=Bubble(W,'Ayah, kenapa termenung?',330,672,-60),n=Note(G,'Petua murah rezeki',290),c=Caps(G,[['Rezeki terasa',.4],['sempit bulan ini?',1.83]],2.95);
 return t=>{cam(W,mix(600,615,t/6),mix(985,965,t/6),mix(1,1.14,eio(t/6)));room.set(t,{hour:21,lamp:.65});const u=eio(P(t,3.3,.5));
  ay.set({x:820,y:1130,look:[mix(-.1,-.8,u),mix(.9,.2,u)],mouth:u>.5?'flat':'sad',brow:-1,lid:.12+.88*blink(t,1),tilt:mix(5,-4,u)+Math.sin(t*1.3)*2,nod:4,hl:[-52,-44],hr:[52,-44]});tr(h,0,-78,.8,Math.sin(t*1.3)*2);
  const p=eo(P(t,1.5,1.3)),w=t>1.5&&t<2.8;al.set({x:mix(-180,250,p),y:1240,walk:w?t*13:undefined,dir:1,look:[1,-.6],mouth:talk(t,3.0,5.0,'flat'),brow:-.6,lid:blink(t),tilt:6,sw:Math.sin(t*(w?13:3))*6});
  b(inout(t,2.95,5.7));n(1);c(t);};});

/* 2. Masalah */
mk((W,G)=>{const room=Room(W);Sofa(W);const al=Person(W,'alia'),ay=Person(W,'ayah','sofa');Table(W,480,1300);Bil(W,.62,8,585,1262);const te=Tel(W,425,1215,.95),k=Kira(ay.props),g1=Gaze(W,'#FF4D4D',7),g2=Gaze(W,'#FFD23F',5),n=Note(G,'3 panggilan tidak dijawab',290),c=Caps(G,[['Kita sibuk mengira,',1],['terlupa',2.64],['bertanya khabar.',3.12]],4.25);
 return t=>{const m=eio(P(t,2.3,1.2));cam(W,mix(760,545,m),mix(1000,1050,m),mix(1.35,1.36,m)*(1+.008*t));room.set(t+6,{hour:21.3,lamp:.6});te(t);
  ay.set({x:820,y:1130,look:[-.55,.95],mouth:t<2.4&&Math.floor(t*3)%2?'o':'flat',brow:-.7,lid:.15+.85*blink(t),tilt:-5,hl:[-46,-58],hr:[34+Math.sin(t*11)*12,-62+Math.abs(Math.sin(t*14))*16]});tr(k,-8,-74,.95,-4);
  al.set({x:230,y:1240,look:[.95,.75],mouth:t>2.6?'sad':'flat',brow:-1*P(t,2.4,.4),lid:blink(t,.8),tilt:7,sw:Math.sin(t*2)*3,hr:[78,-52]});
  g1([738,905],[600,1195],eo(P(t,.5,.8)),t,[1,1]);g2([292,1110],[372,1170],eo(P(t,3.3,.7)),t,[1,1]);n(eb(P(t,2.9,.4)));c(t);};});

/* 3. Akibat */
mk((W,G,shade)=>{const k=Kampung(W),jm=Jam(W,1010,560);Rattan(W);const p=Person(W,'nenek','sofa'),ph=PhoneP(p,.8);Table(W,935,1300);const c1=Cup(W,'#E9574F'),c2=Cup(W,'#4DA8DA');tr(c1,890,1270,1.1);tr(c2,980,1270,1.1);const st=Steam(W,890,1225),g=Gaze(W,'#FFD23F',6),n=Note(G,'Yang dirindui, suara kita.',290,'#F4E7CC'),c=Caps(G,[['Di kampung,',1],['ibu masih menanti',2.07],['panggilan kita.',3.2]],4.35);
 return t=>{cam(W,mix(640,640,eio(t/6)),mix(985,945,eio(t/6)),mix(1.08,1.3,eio(t/6)));k.set(t+12,{night:1,lamp:mix(.55,.28,t/6)});jm(t);st(t,.6*(1-t/6));shade.setAttribute('opacity',.08+.16*t/6);const u=eio(P(t,3.5,.6))*(1-eio(P(t,5,.5)));
  p.set({x:600,y:1135,rot:Math.sin(t*1.1)*1.2,look:[mix(.05,-.95,u),mix(.95,-.2,u)],mouth:'sad',brow:-1,lid:.12+.88*blink(t),tilt:mix(4,-4,u),cheek:.3,hl:[-32,-40],hr:[36,-42]});ph(0,-56,.35+.1*Math.sin(t*3));
  g([600,985],[600,1066],eo(P(t,1.2,.6))*(1-P(t,3.4,.2)),t,[56,20]);n(eb(P(t,3.9,.4)));c(t);};});

/* 4. Ajakan: panggilan video, skrin berbelah dua */
mk((W,G)=>{const pane=(y,h,dy)=>{const id='pn'+uid++;E('rect',{x:-10,y,width:1100,height:h},E('clipPath',{id},defs));const o=E('g',{'clip-path':`url(#${id})`},W),s=E('g',{transform:`translate(0,${dy})`},o);return E('g',{},s);};
 const A=pane(-10,950,-178),B=pane(940,1000,420),k=Kampung(A);Rattan(A);const ne=Person(A,'nenek','sofa'),p1=PhoneP(ne,.85);const room=Room(B);Sofa(B);const ay=Person(B,'ayah','sofa'),al=Person(B,'alia','floor'),p2=PhoneP(ay,.85);
 E('path',{d:'M-20,940H1100',...L(30)},W);E('path',{d:'M-20,940H1100',...L(12,'#FFC62E')},W);const g=Gaze(W,'#3DDC84',9);
 const ins=E('g',{},W);E('circle',{r:142,fill:'#FFE9B8',...O(13)},ins);E('path',{d:'M-58,-22H58L64,72Q64,96 40,96H-40Q-64,96 -64,72Z',fill:'#CDEBF5',opacity:.95,...O(9)},ins);const lv=E('path',{fill:'#FFC62E',...O(5)},ins);E('rect',{x:-68,y:-44,width:136,height:26,rx:8,fill:'#1FA39A',...O(8)},ins);E('path',{d:'M-24,-44H24',...L(9)},ins);E('rect',{x:-56,y:8,width:112,height:38,rx:6,fill:'#fff',...O(5)},ins);E('text',{y:35,'text-anchor':'middle','font-size':24,class:'p',fill:INK},ins,'Sedekah');const co=E('g',{},ins);E('circle',{r:19,fill:'#FFC62E',...O(6)},co);E('path',{d:'M0,-8V8',...L(5)},co);
 const b1=Bubble(G,'Alhamdulillah, ibu sihat.',650,425,-100),n=Note(G,'Satu panggilan, satu kebaikan',290),c=Caps(G,[['Malam ini,',1],['hubungi ibu',2.06],['dan hulurkan sedekah.',2.85]],4.3);
 return t=>{cam(A,600,mix(960,945,t/6),mix(1.12,1.2,t/6));cam(B,825,mix(965,955,t/6),mix(1.12,1.2,t/6));k.set(t+18,{night:1,lamp:.8});room.set(t+18,{hour:21.6,lamp:.9});const on=eio(P(t,.7,.5)),bob=Math.sin(t*4)*2*on;
  ne.set({x:600,y:1135+bob,look:[mix(.6,.35,on),mix(.8,.6,on)],mouth:on<.5?'o':talk(t,1.4,4.4),brow:-.7*(1-on),happy:1,lid:on>.9&&(t%2.4)>1.9?1:blink(t),cheek:.8,tilt:-4+Math.sin(t*2)*2,hr:[118,-96],hl:[-60,-30],bend:[1,1]});p1(ne.h[1][0]+4,ne.h[1][1]-30,.45);
  ay.set({x:940,y:1130-bob,look:[-.35,-.75],mouth:talk(t,.6,1.5),lid:blink(t,.6),cheek:.7,tilt:-5,hr:[122,-120],hl:[-60,-30],happy:1});p2(ay.h[1][0]+2,ay.h[1][1]-34,.45);
  const w=Math.sin(t*11)*14;al.set({x:690,y:1140+bob,look:[.2,-.85],mouth:'open',happy:1,lid:t%3>2.6?1:blink(t),cheek:.8,tilt:5,sw:Math.sin(t*6)*6,hl:[-104+w,-150],hr:[60,-20],bend:[-1,1]});
  g([610,1085],[570,800],eo(P(t,.9,.6)),t,[1,1]);const z=eb(P(t,2.75,.4));tr(ins,168,960,Math.max(.001,z));const d=P((t-3.1)%1,0,.6),q=t>3.1&&t<5.9;tr(co,0,mix(-112,-52,d*d),1);co.setAttribute('opacity',q&&d<1?1:0);const f=mix(62,50,P(t,3.6,2));S(lv,{d:`M-58,${f}H58L60,72Q60,90 40,90H-40Q-60,90 -60,72Z`});
  b1(inout(t,1.4,4.6));n(eb(P(t,.1,.35)));c(t);};});

/* 5. Penutup */
mk((W,G)=>{const lu=Luar(W),al=Person(W,'alia'),tk=Tingkat(al.props),ne=Person(W,'nenek'),ay=Person(W,'ayah'),h=Hearts(W,560,800),g=Gaze(W,'#3DDC84',4),n=Note(G,'Silaturahim meluaskan rezeki',290),n2=Note(G,'Maksud hadis, al-Bukhari dan Muslim',412,'#F4E7CC'),c=Caps(G,[['Eratkan silaturahim,',.8],['semoga Allah',2.41],['luaskan rezeki kita.',3.2]],4.9);
 G.children[2].setAttribute('opacity',.3);
 return t=>{cam(W,mix(570,500,eio(t/5)),mix(1010,985,eio(t/5)),mix(1.28,1.02,eio(t/5)));lu(t);const s=eio(P(t,.25,.5))*(1-eio(P(t,2.5,.7))),r=eio(P(t,2.6,.6)),l=Math.sin(t*4)*2;
  ne.set({x:765,y:1165+l,look:[-.9,mix(-.05,.25,s)],mouth:r>.4?'open':'smile',happy:1,lid:s>.8&&t<2.2?1:blink(t,.5),cheek:.9,tilt:-6*s+Math.sin(t*2)*2,hl:[-165,-82-s*22],hr:mx2([96,-20],[-60,-196],0),bend:[1,1]});
  ay.set({x:430,y:1140,look:[.9,mix(-.05,.7,s)],mouth:'smile',happy:1,lid:s>.6?1:blink(t),cheek:.8,tilt:26*s,nod:44*s,hx:58*s,hr:[168,-60-s*20],hl:mx2([-104,-10],[-80,-20],s),bend:[1,-1]});
  al.set({x:180,y:1203+Math.abs(Math.sin(t*5))*-8*r,look:[.95,-.35],mouth:'open',happy:1,lid:t%3>2.5?1:blink(t),cheek:.8,tilt:5,sw:Math.sin(t*5)*6,hr:[84,-10],hl:r>.5?[-92+Math.sin(t*11)*10,-140]:[-62,-14],bend:[-1,1]});tr(tk,al.h[1][0],al.h[1][1]+26,.82,Math.sin(t*3)*3);
  g([545,872],[668,912],r,t,[1,1]);h(t,2.9);n(eb(P(t,2.6,.4)));n2(eb(P(t,2.9,.4)));c(t);};});
