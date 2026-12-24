"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=54.9;NF=1647
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(.03,1.62,'Ada *kebaikan|seorang isteri'),(1.66,3.4,'yang hanya|*Allah *tahu.')]),
(3.9,'senja','left',[(4.03,5.05,'Saat suaminya|*keluar'),(5.08,6.08,'mencari|*rezeki,')]),
(6.3,'sayang','iris',[(6.45,7.6,'dia menjaga|*amanah'),(7.62,8.59,'yang mereka|sepakati.')]),
(9.08,'tahu','left',[(9.24,10.22,'Ketika|*berjauhan,'),(10.59,12.12,'dia memelihara|*kepercayaan.')]),
(12.62,'malam','iris',[(12.78,13.65,'Dalam|*doanya,'),(13.97,15.4,'dia memohon|agar *Allah'),(15.42,16.4,'*menjaga|suaminya')]),
(16.42,'tahu','up',[(16.46,18.0,'di mana sahaja|dia *berada.')]),
(20.05,'rumah','left',[(20.2,21.77,'Seorang isteri|yang *solehah'),(21.9,23.2,'*taat kepada|suaminya'),(23.22,24.42,'dalam perkara|yang *baik.')]),
(24.86,'resah','left',[(25.01,25.99,'Jika suami|*tersilap,'),(26.4,27.75,'dia juga berani|*menasihati'),(27.78,28.8,'dengan *penuh|*kasih.')]),
(29.33,'tenang','left',[(29.49,31.0,'Indahnya|apabila suami'),(31.02,31.9,'sudi|*mendengar')]),
(32.12,'rumah','left',[(32.27,33.7,'lalu mengucapkan|*terima *kasih'),(33.74,34.72,'kerana|*diingatkan.')]),
(36.58,'sayang','iris',[(36.74,37.76,'Buat para|*isteri,')]),
(38.04,'resah','left',[(38.19,39.42,'ada hari|*pengorbananmu'),(39.45,40.14,'mungkin|*terlepas'),(40.29,41.82,'daripada|pandangan|*manusia.')]),
(42.28,'tahu','up',[(42.42,43.88,'Teruslah|*mengharap|*reda *Allah.')]),
(44.36,'malam','iris',[(44.5,46.45,'Semoga setiap|*amanah|yang dijaga,'),(46.81,48.28,'setiap *nasihat|yang ikhlas'),(48.52,50.38,'dan setiap *doa|yang dipanjatkan')]),
(50.53,'malam','up',[(50.68,52.35,'mendapat|sebaik-baik|*balasan'),(52.38,53.05,'di *sisi-Nya.')])]
def words_of(c):
    a,b,s=c;L=[[(w.lstrip('*'),w[0]=='*') for w in l.split()] for l in s.split('|')];n=[len(w)+1.5 for l in L for w,_ in l];T=sum(n);o=[];p=0;k=0
    for l in L:
        r=[]
        for w,e in l:r.append((a+(b-a)*p/T,w,e));p+=n[k];k+=1
        o.append(r)
    return o
S=[(a,p,m,[(max(a,c[0]-.1) if j else a,words_of(c)) for j,c in enumerate(k)]) for a,p,m,k in S]
N=len(S);HITS=sorted(w[0] for s in S for k in s[3] for l in k[1] for w in l if w[2])
def hit(t,k=7):return max([exp(-k*(t-h)) for h in HITS if 0<=t-h<1] or [0])
def pop(t,s,d=.35):return back((t-s)/d) if t>s else 0
_b={}
def bg(i):
    k=S[i][1]
    if k not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/980,(y-1180)/1200),0,1)[...,None];a,b=[np.array(hx(q))*255 for q in PAL[k][:2]];o=np.zeros((H,W,4),np.uint8)
        o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(3).normal(0,3,(H,W,1)),0,255)[...,::-1];_b[k]=C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(o.tobytes()),W*4)
    return _b[k]
def txt(g,s,x,y,sz,co,a=1):
    c=g.c;c.select_font_face(F,0,1);c.set_font_size(sz);w=c.text_extents(s)[4];g.col(co,a);c.move_to(x-w/2,y);c.show_text(s)
class P:
    def __init__(s,g,x,y,r=0,k=1,ky=None):s.g,s.a=g,(x,y,r,k,k if ky is None else ky)
    def __enter__(s):
        c=s.g.c;x,y,r,k,ky=s.a;f=lambda v:v if abs(v)>.001 else .001;c.save();c.translate(x,y);c.rotate(r);c.scale(f(k),f(ky))
    def __exit__(s,*_):s.g.c.restore()
class A:
    """lapisan separa lut sinar"""
    def __init__(s,g,a):s.g,s.a=g,a
    def __enter__(s):s.g.c.push_group()
    def __exit__(s,*_):s.g.c.pop_group_to_source();s.g.c.paint_with_alpha(cl(s.a))
# ---- alat lukisan
def heart(g,x,y,r,co=RED,a=1,rot=0,shine=1):
    with P(g,x,y,rot,r):
        g.path((0,-.38),[(.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)],co,a)
        if shine:g.path((-.72,-.3),[(-.7,-.55,-.5,-.66,-.36,-.62),(-.52,-.5,-.6,-.4,-.58,-.2),(-.62,-.14,-.72,-.18,-.72,-.3)],mix(co,WHITE,.45),a)
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def ibu(g,x,y,h,co=hx('8E3B6E'),tud=ROSE,arms=((-15,-58),(-13,-42)),armr=((15,-58),(13,-42))):
    with P(g,x,y,0,h/100):
        g.rr(-6,-4,5,5,2,INK);g.rr(1,-4,5,5,2,INK);g.line([(-8,-70),*arms],6.4,mix(co,INK,.15));g.circ(*arms[-1],3.2,SKIN)
        g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(-6,-1,6,-1,16,-3),(14,-20,13,-50,9,-76)],co);g.line([(8,-70),*armr],6.4,mix(co,WHITE,.12));g.circ(*armr[-1],3.2,SKIN)
        g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],tud);g.circ(0,-88,6.6,SKIN,1,.92,1.08)
def sit(g,x,y,h,shirt=CORAL,pants=NAVY,up=0):
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*14,-27),(e*8,-4)],8.6,mix(pants,WHITE,.05*(e+1)));g.line([(e*8,-3),(e*12,-2)],5.4,INK)
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt)
        for e in(-1,1):g.line([(e*10,-42),(e*17,-28),(e*3,-19)],6.4,mix(shirt,INK if e<0 else WHITE,.12))
        g.circ(0,-20,3.4,SKIN);Y=-55-4*up;g.line([(0,-48),(0,Y+4)],6,SKIN);g.circ(0,Y,8.2,SKIN,1,.94,1.08);c=g.c;c.new_path();c.arc(0,Y-1.6,9,pi*.92,pi*2.08);c.curve_to(5,Y-4+4*(1-up),-5,Y-4+4*(1-up),-8.6,Y);c.close_path();g.col(INK);c.fill()
def ground(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co,a)
def hill(g,y,amp,co,ph=0,f=210):g.poly([(-90,2050)]+[(x,y+amp*sin(x/f+ph)) for x in range(-90,1190,20)]+[(1170,2050)],co)
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def beam(g,x,w0,w1,y1,a,co=hx('FFE9A8')):
    if a<=0:return
    gr=C.LinearGradient(0,720,0,y1);gr.add_color_stop_rgba(0,*co,0);gr.add_color_stop_rgba(.25,*co,a*.55);gr.add_color_stop_rgba(.8,*co,a*.16);gr.add_color_stop_rgba(1,*co,0);c=g.c;c.set_source(gr);c.new_path()
    for p in((x-w0,720),(x+w0,720),(x+w1,y1),(x-w1,y1)):c.line_to(*p)
    c.fill()
def phone(g,k=1,scr=hx('FFF6E6')):
    g.rr(-222,-402,460,830,62,INK,.28);g.rr(-230,-415,460,830,62,INK);g.rr(-208,-393,416,786,44,scr);g.rr(-62,-380,124,26,13,INK)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def bowl(g,x,y,k,fill=1,t=0,steam=1):
    with P(g,x,y,0,k):
        if fill>.03:g.c.save();g.c.rectangle(-200,-200,400,200);g.c.clip();g.circ(0,0,112*(.55+.45*fill),WHITE,1,1,.62*fill);[g.circ((q*47)%150-75,-(16+(q*13)%28)*fill,8,hx('5DBB8A') if q%2 else RED) for q in range(8)];g.c.restore()
        g.path((-140,-4),[(-130,96,-60,112,0,112),(60,112,130,96,140,-4)],hx('3F7FC4'));g.rr(-150,-16,300,24,12,hx('7FB0E8'));g.rr(-50,104,100,18,8,hx('2F609A'))
        if steam:
            for q in(-1,0,1):g.line([(q*46+10*sin(t*3+q+v*.9),-100-v*16) for v in range(6)],8,WHITE,.5)
def sofa(g,x,y,k,co=hx('7C4FA0')):
    with P(g,x,y,0,k):
        g.rr(-390,-300,780,250,60,mix(co,INK,.25));g.rr(-350,-150,700,110,36,co)
        for s in(-1,1):g.rr(s*370-60,-200,120,190,48,mix(co,WHITE,.12));g.rr(s*320-16,-20,32,34,6,INK)
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
def kid(g,x,y,h,arm=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),co=GOLD,walk=None,d=1):g.man(x,y,h,d=d,arms=arm,shirt=co,pants=hx('7A2E4A'),walk=walk)
def bubble(g,x,y,w,h,co=CREAM,tail=-1,a=1,k=1):
    if k>.01:
        with P(g,x,y,0,k):
            with A(g,a):g.poly([(tail*w*.18,h*.36),(tail*w*.36,h*.36),(tail*w*.42,h*.8)],co);g.rr(-w/2,-h/2,w,h,min(w,h)*.38,co)
def cup(g,x,y,k,t):
    with P(g,x,y,0,k):
        g.ring(66,14,30,13,WHITE);g.rr(-64,-38,128,104,28,WHITE);g.circ(0,-34,58,hx('7A4A2E'),1,1,.2)
        for q in(-1,1):g.line([(q*22+8*sin(t*3+v+q),-66-v*14) for v in range(5)],8,hx('B9A58C'),.8)
def rain(g,t,x0,x1,y0,y1,n=26,a=.55,co=hx('BFD6FF')):
    for q in range(n):
        d=(t*1.5+q*.618)%1;x=x0+(x1-x0)*((q*.377)%1);y=y0+(y1-y0)*d;g.line([(x,y),(x-7,y+40)],6,co,a*min(1,5*d,5*(1-d)))
def city(g,y,co,lit=0):
    for q in range(9):
        h=180+(q*97)%230;x=-40+q*130;g.rr(x,y-h,112,h+20,4,co)
        for v in range(int(h//62)):
            for w in(0,1):g.rr(x+22+w*42,y-h+24+v*56,24,28,3,LITE,.18+.55*lit*(((q*7+v*3+w)%3)>0))
def face(g,x,y,k,t=0):
    """potret ayah"""
    c=g.c
    with P(g,x,y,0,k):
        g.path((-17,-76),[(-24,-60,-22,-40,-22,-10),(22,-10),(22,-40,24,-60,17,-76),(8,-83,-8,-83,-17,-76)],TEAL);g.line([(0,-78),(0,-85)],9,SKIN);g.path((-6,-80),[(0,-72),(6,-80),(4,-81.5,-4,-81.5,-6,-80)],SKIN);g.circ(0,-94,9.4,SKIN,1,.94,1.08)
        c.new_path();c.arc(-.3,-95.6,10.2,pi*.9,pi*2.02);c.curve_to(6,-98,-3,-99.5,-9.6,-92);c.close_path();g.col(INK);c.fill()
        for s in(-1,1):g.circ(s*3.6,-94,1.5,WHITE);g.circ(s*3.6+.4,-94,.95,INK,1,1,.15 if t%2.1<.12 else 1);g.line([(s*2,-96.9),(s*5,-97.2)],.8,INK)
        g.line([(0,-92.4),(1,-90.4),(-.2,-90)],.7,mix(SKIN,INK,.3));[g.circ(e*6,-89.6,2.2,RED,.22) for e in(-1,1)]
        g.path((-3.2,-88.2),[(-1.6,-87.6,1.6,-87.6,3.2,-88.2),(2.4,-85.2,-2.4,-85.2,-3.2,-88.2)],hx('8E3A36'));g.path((-2.4,-87.9),[(-1.2,-87.5,1.2,-87.5,2.4,-87.9),(1.6,-86.9,-1.6,-86.9,-2.4,-87.9)],WHITE)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def table(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-150,-130,300,26,12,hx('8A5138'));[g.rr(X,-110,20,112,6,hx('6E3F2C')) for X in(-120,100)]
# ---- alat lukisan projek ini
def ev(t):return ENV[int(t*FPS)] if 0<=t*FPS<len(ENV) else 0
def suara(g,x0,y0,x1,y1,t,grow=1,amp=70,co=GOLD,sp=1500,idle=.10,w=11,fade=1):
    """gelombang suara: kekuatan voiceover sebenar bergerak dari (x0,y0) ke (x1,y1)"""
    if grow<=0:return
    D=((x1-x0)**2+(y1-y0)**2)**.5;n=int(D*min(grow,1)/9);ux,uy=(x1-x0)/D,(y1-y0)/D
    for q,(k,a,cc) in enumerate(((1,.95,co),(-.62,.5,mix(co,WHITE,.45)),(.34,.38,CREAM))):
        pts=[]
        for v in range(n+1):
            d=v*9;m=(idle+ev(t-d/sp))*amp*k*sin(pi*cl(d/D))**.55*sin(d*.026-t*15+q*.9);pts.append((x0+ux*d-uy*m,y0+uy*d+ux*m))
        if len(pts)>1:g.line(pts,w-q*3,cc,a*fade)
def sil(g,fn,co,a):
    """bayang-bayang sewarna"""
    c=g.c;c.push_group();fn();p=c.pop_group();c.set_source_rgba(*co,a);c.mask(p)
def wajah(g,x,y,k,s,look,t,tud=ROSE):
    """potret isteri; s = senyuman 0..1, look = arah mata"""
    with P(g,x,y,.03*sin(t*1.6)*s,k):
        D=mix(tud,INK,.22)
        g.path((0,-222),[(150,-222,206,-120,190,20),(186,120,330,190,380,620),(-380,620),(-330,190,-186,120,-190,20),(-206,-120,-150,-222,0,-222)],tud)
        g.path((-150,110),[(-90,250,90,250,150,110),(200,240,90,350,-30,360),(-120,350,-190,230,-150,110)],mix(tud,INK,.12));g.line([(-150,250),(-40,330),(90,310)],7,D,.5)
        g.circ(0,-6,142,D,1,.97,1.16);g.circ(0,0,130,SKIN,1,.95,1.15);g.circ(0,-28,18,mix(SKIN,WHITE,.18),.0)
        for e in(-1,1):
            g.circ(e*78,52,34,RED,.34*s);b=1 if t%2.7>.13 else .1;h=cl((s-.75)*4)
            g.line([(e*84,-66-12*s+6*(1-s)),(e*56,-78-12*s+4*(1-s)),(e*28,-74-(1-s)*8)],8,INK)
            if h<.5:g.circ(e*54,-18,25,WHITE,1,1,.82*b);g.circ(e*54+look*10,-18,14,INK,1,1,b);g.circ(e*54+look*10+5,-24,4.5,WHITE,b)
            else:g.line([(e*54+26*cos(q*pi/8),-8-24*sin(q*pi/8)) for q in range(9)],9,INK)
        g.line([(0,2),(8,30),(-4,34)],5,mix(SKIN,INK,.3))
        if s<.5:g.line([(-34+q*6.8,80+(s*30-4*(1-s*2))*sin(q*pi/10)) for q in range(11)],8,hx('8E3A36'))
        else:
            o=cl((s-.5)*2);g.path((-52*o-20*(1-o),70),[(-30,74,30,74,52*o+20*(1-o),70),(44,70+66*o,-44,70+66*o,-52*o-20*(1-o),70)],hx('8E3A36'));g.path((-40*o,75),[(-20,78,20,78,40*o,75),(30,75+20*o,-30,75+20*o,-40*o,75)],WHITE)
def door(g,x,y,w,h,op,co=hx('8A5138'),lit=1):
    """pintu; op 0 tutup .. 1 buka"""
    g.rr(x-w/2-26,y-h-26,w+52,h+26,10,hx('5B3324'));g.rr(x-w/2,y-h,w,h,3,mix(hx('3A2A4A'),hx('FFDC8C'),lit))
    if op<.98:
        ww=w*(1-op*.86);X=x-w/2;sk=34*op;D=mix(co,INK,.25)
        g.poly([(X,y-h),(X+ww,y-h-sk),(X+ww,y+sk),(X,y)],co)
        for a,b in((.08,.46),(.54,.92)):g.poly([(X+ww*.16,y-h+h*a),(X+ww*.84,y-h+h*a),(X+ww*.84,y-h+h*b),(X+ww*.16,y-h+h*b)],D)
        g.circ(X+ww*.9,y-h*.48,11,GOLD)
def wsit(g,x,y,h,co=PURP,tud=ROSE,arm=((-17,-30),(-24,-36))):
    with P(g,x,y,0,h/100):
        g.path((-9,-48),[(-13,-30,-13,-18,-15,-10),(-22,-8,-24,-2,-22,0),(20,0),(20,-12,12,-30,9,-48)],co);g.rr(-20,-3,12,4,2,INK)
        g.line([(8,-42),(13,-28),(3,-20)],6.2,mix(co,WHITE,.12));g.line([(-8,-42),*arm],6.2,mix(co,INK,.15));g.circ(*arm[-1],3.2,SKIN)
        g.path((0,-73),[(11,-73,12,-60,11,-50),(15,-40,12,-34,0,-30),(-12,-34,-15,-40,-11,-50),(-12,-60,-11,-73,0,-73)],tud);g.circ(0,-60,6.6,SKIN,1,.92,1.08)
def flower(g,x,y,k,co=ROSE,r=0,stem=1):
    with P(g,x,y,r,k):
        if stem:g.line([(0,0),(4,60),(0,120)],9,hx('2F8F5C'));g.circ(22,70,16,hx('3FA86C'),1,1.4,.7)
        for q in range(6):g.circ(26*cos(q*pi/3),26*sin(q*pi/3),20,co)
        g.circ(0,0,17,GOLD)
def lampu(g,x,y,k,on=1):
    if on:g.glow(x,y+40*k,420*k,LITE,.75*on)
    g.line([(x,y-240*k),(x,y-30*k)],6,INK);g.poly([(x-70*k,y+20*k),(x+70*k,y+20*k),(x+38*k,y-42*k),(x-38*k,y-42*k)],RED);g.circ(x,y+22*k,20*k,CREAM,on,1,.7)
def tree(g,x,y,k,t,co):
    if k<=0:return
    with P(g,x,y,.012*sin(t*1.5),k):
        g.path((-26,0),[(-14,-120,-18,-220,-10,-330),(12,-330),(18,-220,16,-120,30,0)],hx('6E3F2C'));g.line([(0,-190),(74,-300)],16,hx('6E3F2C'));g.line([(0,-230),(-70,-320)],14,hx('6E3F2C'))
        for X,Y,R in((-110,-360,96),(100,-350,104),(0,-440,128),(-52,-330,84),(60,-400,90)):g.circ(X,Y,R,mix(co,INK,.12) if R<100 else co)
        for q in range(9):g.circ(-140+(q*83)%280,-480+(q*61)%190,11,mix(co,WHITE,.35),.7)
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66))
def salam(g,x,y,k,tail=-1):
    if k>.02:
        with P(g,x,y,0,k):bubble(g,0,0,470,130,CREAM,tail);txt(g,'Assalamualaikum',0,16,46,INK)
# titik lengkung hati pada jarak sekata
_h=[(16*sin(v*pi/500)**3,13*cos(v*pi/500)-5*cos(v*pi/250)-2*cos(3*v*pi/500)-cos(4*v*pi/500)) for v in range(1001)]
_d=[0]
for _p,_q in zip(_h,_h[1:]):_d.append(_d[-1]+((_p[0]-_q[0])**2+(_p[1]-_q[1])**2)**.5)
HB=[next(v for v in range(1001) if _d[v]>=q*_d[-1]/22)*pi/500 for q in range(22)]
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang kebaikan"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def naik(g,t,s,x0,y0,x1,y1,r,d=.9):
    """bintang naik dari tangan ke langit, dengan ekor"""
    v=(t-s)/d
    if v<=0:return
    f=lambda v:(x0+(x1-x0)*sm(v)+60*sin(pi*cl(v)),y0+(y1-y0)*sm(v))
    if v<1.25:
        for q in range(1,12):
            w=v-q*.035
            if 0<w<1:X,Y=f(w);g.circ(X,Y,r*.42*(1-q/13),LITE,.7*(1-q/12))
    X,Y=f(min(v,1));bintang(g,X,Y,r*min(1,back(v*3))*(1+.07*sin(t*5+x1)),1,.12*sin(t*2+x1))
def langit(g,n,t,a=1):
    """bintang yang sudah terkumpul"""
    for q in range(n):bintang(g,90+(q*337)%900,830+(q*197)%330,17+(q*7)%13,a*(.75+.25*sin(t*3+q*1.9)),.2*sin(t+q),.7)
TK=hx('FFF6EA')
def solat(g,x,y,h,u=1):
    """isteri bertelekung menadah tangan"""
    with P(g,x,y,0,h/100):
        D=hx('E3D3C4');g.path((-13,-44),[(-18,-24,-30,-10,-31,0),(31,0),(30,-10,18,-24,13,-44)],TK);g.path((-9,-14),[(-4,-20,4,-20,9,-14),(6,0),(-6,0)],D,.55)
        g.path((0,-76),[(12,-76,13.5,-62,12.5,-52),(17,-42,14,-34,0,-29),(-14,-34,-17,-42,-12.5,-52),(-13.5,-62,-12,-76,0,-76)],TK);g.circ(0,-61,7.3,D);g.circ(0,-60.6,6.5,SKIN,1,.92,1.08)
        for s in(-1,1):g.line([(s*13,-38),(s*18,-28),(s*(7+1*u),-34-6*u)],7.6,mix(TK,D,.55 if s<0 else .25));g.circ(s*(6.4+u),-37.5-6*u,3.3,SKIN)
def lentera(g,x,y,k,t,r=0):
    g.glow(x,y+40*k,330*k,LITE,.6)
    with P(g,x,y,r+.05*sin(t*3),k):g.ring(0,-12,20,7,INK);g.rr(-30,4,60,14,6,INK);g.rr(-26,18,52,66,8,hx('FFE08A'));g.circ(0,54,15*(1+.1*sin(t*13)),WHITE,1,.8,1.3);g.rr(-32,82,64,12,5,INK);[g.line([(X,16),(X,84)],5,INK) for X in(-27,27)]
def papan(g,x,y,k,s,co,d=1):
    if k>.02:
        with P(g,x,y,0,k):g.rr(-10,-20,20,330,4,hx('5B3324'));W_=150;g.poly([(-W_*d,-84),(W_*d*.82,-84),(W_*d*1.2,-32),(W_*d*.82,20),(-W_*d,20)],co);txt(g,s,0,-12,58,CREAM)
def beg(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-62,4,124,88,14,hx('6E3F2C'));g.rr(-62,36,124,10,2,hx('5B3324'));g.ring(0,2,22,9,hx('5B3324'));g.rr(-8,34,16,16,3,GOLD)
def periuk(g,x,y,k,t):
    with P(g,x,y,0,k):[g.line([(q*30+8*sin(t*4+q+v),-60-v*15) for v in range(5)],8,WHITE,.6) for q in(-1,0,1)];g.rr(-84,-40,168,110,26,hx('8FA6D9'));g.rr(-94,-50,188,24,12,hx('6F86BD'));g.circ(0,-58,13,INK);[g.rr(s*104-20,-20,40,18,8,INK) for s in(-1,1)]
def bakul(g,x,y,k):
    with P(g,x,y,0,k):[g.rr(X,Y,96,54,20,c_) for X,Y,c_ in((-84,-62,BLUE),(-6,-70,ROSE),(-46,-96,GOLD))];g.path((-104,-26),[(104,-26),(84,74),(-84,74)],hx('E9C48E'));[g.line([(-90+q*4,-4+q*24),(90-q*4,-4+q*24)],5,hx('B5865A')) for q in range(3)]
def sapu(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.line([(0,-110),(0,30)],12,hx('8A5138'));g.path((-14,24),[(14,24),(46,100),(-46,100)],GOLD);g.rr(-18,18,36,14,5,RED)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # kebaikan yang tak nampak: malam, semua tidur
        stars(g,t,.7,40,1200);ground(g,1700,hx('0A0F26'));g.poly([(40,1130),(540,880),(1040,1130)],hx('5B3A5E'));g.rr(100,1120,880,580,6,hx('3A4A80'));g.rr(124,1144,832,540,4,hx('26325F'));g.rr(124,1640,832,46,2,hx('5B3324'))
        lampu(g,760,1270,.55,.7);g.rr(180,1530,400,112,18,hx('6E3F2C'));g.rr(160,1430,34,216,10,hx('5B3324'));g.rr(196,1500,376,60,22,CREAM);g.circ(262,1482,40,SKIN);c.new_path();c.arc(258,1474,43,pi*.75,pi*1.95);c.close_path();g.col(INK);c.fill()
        b=sm((t-.5)/.9);g.path((580-280*b,1486),[(584,1476),(590,1590),(300+280*(1-b),1590)],BLUE);[txt(g,'z',300+q*34,1420-q*34-14*((t*.6)%1),40+q*10,CREAM,.75) for q in range(3)]
        wife(g,690-20*b,1652,430,(((-15,-60),(-25,-52+6*sin(t*4)*(1-b))),((15,-58),(13,-42))))
        naik(g,t,1.5,650,1380,560,880,40,1.15)
        if t>2.7:halo(g,560,880,t,cl((t-2.7)*2)*.8,10,420)
    elif i==1: # suami keluar mencari rezeki
        g.glow(860,1010,480,hx('FFD98A'),.8);g.circ(860,1010-30*u,110,hx('FFF1BE'));hill(g,1380,40,hx('A63F5A'),.4);hill(g,1500,26,hx('7A2E55'),2,170);ground(g,1600,hx('4A1B4E'));g.path((45,1614),[(500,1610,760,1540,870,1470),(905,1480),(880,1610,620,1800,300,1790),(120,1780,60,1700,45,1614)],hx('6E2F55'))
        g.rr(-60,1000,330,610,6,hx('F4DDBB'));g.poly([(-90,1010),(100,850),(310,1010)],hx('B5483A'));door(g,130,1612,170,420,1)
        wife(g,250,1650,470,(((-15,-58),(-13,-42)),((15,-66),(22,-88+4*sin(t*9)))));v=sm(u/2.6);X,Y,H_=440+330*v,1740-190*v,560-250*v
        g.man(X,Y,H_,shirt=TEAL,walk=t*2,arms=(((-15,-62),(-14+6*sin(t*6),-46)),((14,-62),(16,-44))));beg(g,X+.17*H_,Y-.44*H_,H_/620)
        k=pop(t,5.3)
        for q in range(3):
            d=((t-5.2)*.6+q/3)%1
            if t>5.2:heart(g,320+300*d,1330-90*sin(pi*d),30*sin(pi*d)**.6,RED,1,.2*sin(t*5),0)
    elif i==2: # amanah
        halo(g,540,1200,t,1.2);g.glow(540,1170,560,LITE,.5);ground(g,1720,hx('531436'));k=pop(t,6.5);y=1210-10*sin(t*2.4)
        g.circ(540,y-60,250*k,WHITE,.16);g.ring(540,y-60,250*k,10,WHITE,.65);house(g,540,y+70,.98*k,1)
        g.line([(540-205*cos(z),y-60-205*sin(z)) for z in[.35+.1*q for q in range(7)]],12,WHITE,.7*cl(k))
        wife(g,540,1730,460,(((-20,-74),(-24,-98)),((20,-74),(24,-98))))
        for q,s in enumerate((6.95,7.2,7.45,7.7)):
            b=t*2+q*pi/2;X,Y=(165,915,150,930)[q],(960,960,1330,1330)[q]+12*sin(b);k=pop(t,s)
            if k>0:
                with P(g,X,Y,0,k*1.12):
                    g.circ(0,0,74,CREAM)
                    if q==0:g.ring(-18,0,20,11,GOLD);g.line([(2,0),(42,0)],11,GOLD);g.line([(36,0),(36,16)],10,GOLD)
                    elif q==1:g.man(0,52,104,shirt=GOLD)
                    elif q==2:g.rr(-34,-8,68,48,9,TEAL);g.ring(0,-10,20,9,INK);g.circ(0,14,8,CREAM)
                    else:bowl(g,0,-8,.33,1,t,0)
        naik(g,t,8.0,540,1090,840,860,30,.7)
    elif i==3: # berjauhan, dihubungkan kepercayaan
        stars(g,t,.7);g.glow(540,1150,500,LITE,.25);hill(g,1560,30,hx('1B2A60'),.7);ground(g,1650,hx('0B1430'))
        with P(g,-250,565,0,.62):city(g,1750,hx('0F1A44'),1)
        d=sm((t-9.3)/.7);X0,X1=330-150*d,760+130*d;house(g,930,1655,.95,1);g.man(X0,1690,480,shirt=TEAL,arms=(REACH,((15,-64),(9,-80)) if 0 else ((16,-62),(22,-68))));wife(g,X1-60,1694,450,(((-15,-60),(-21,-66)),((15,-58),(13,-42))))
        a,b=X0+106,X1-154;pts=[(a+(b-a)*v/40,1366+(70*(1-sm((t-10.5)/.4))+14)*sin(pi*v/40)+(8+22*ev(t-v*.004))*sin(v*.5-t*9)*sin(pi*v/40)) for v in range(41)];g.glow((a+b)/2,1370,260,LITE,.4*d);g.line(pts,13,GOLD);g.line(pts,5,CREAM)
        k=pop(t,10.7)
        if k>0:
            X,Y=(a+b)/2,1385;g.glow(X,Y-20,250*k,LITE,.8)
            with P(g,X,Y,0,1.25*k):
                o=1-sm((t-11.3)/.25);g.ring(0,-58-18*o,40,16,CREAM);heart(g,0,4,78,RED);g.circ(0,-2,13,CREAM);g.rr(-6,2,12,28,4,CREAM)
            for q in range(4):
                v=(t-10.95-q*.27)/.75
                if 0<v<1:
                    z=q%2*2-1;D=430-250*sm(v*1.6) if v<.62 else 180+330*(v-.62)
                    with P(g,X+z*D*.8,960+90*(q//2)+(v>.62)*200*(v-.62)+130*min(v,.62),z*v*2*(v>.62),.9*(1-max(0,v-.62)*2)):bubble(g,0,0,150,110,hx('8E84B0'),-z);txt(g,'?',0,28,84,CREAM)
        naik(g,t,11.75,540,1270,540,850,30,.8)
    elif i==4: # doa
        langit(g,4,t);stars(g,t,.8);g.glow(540,1330,620,LITE,.5+.2*sin(t*2));beam(g,540,90,330,1720,.8);ground(g,1700,hx('0A0F26'));g.path((250,1790),[(330,1660),(750,1660),(830,1790)],hx('2C8F7A'));g.path((290,1776),[(352,1674),(728,1674),(790,1776)],hx('3FAE92'));g.circ(540,1722,40,GOLD,.6,1.8,.4)
        for q in range(8):
            d=((t-13.5)*.42+q*.125)%1
            if t>13.5+q*.12:g.circ(540+((q*53)%9-4)*36*d+18*sin(d*8+q),1400-560*d,13*(1-d*.4),LITE,sin(pi*d));(bintang(g,540+((q*31)%7-3)*48*d,1400-560*d,20,sin(pi*d),t+q,.6) if q%3==0 else 0)
        solat(g,540,1740,720,sm((t-12.7)/.5)*(.85+.15*sin(t*2)))
        if t>15.4:
            k=pop(t,15.45);g.circ(540,985,150*k,hx('F6EBD2'),.94);g.ring(540,985,150*k,10,GOLD);c.save();c.new_path();c.arc(540,985,max(145*k,1),0,2*pi);c.clip();g.rr(390,1080,300,80,2,hx('7FA9C9'));g.man(540,1096,196,shirt=TEAL,walk=t*2);g.ring(540,1000,112,8,GOLD,.8);c.restore()
    elif i==5: # di mana sahaja dia berada
        z=(t-16.4)/.92;j=min(3,int(z));f=cl((z-j)/.25) if j<3 else cl((z-3)/.25)
        def tempat(j):
            if j==0:city(g,1650,hx('16245A'),1)
            elif j==1:hill(g,1360,120,hx('2B4B9A'),.9,150);hill(g,1500,60,hx('1D3672'),2.2,120)
            elif j==2:cloud(g,280,900,.9,hx('4A5A90'));cloud(g,800,860,1,hx('3A4A80'));rain(g,t,0,1080,960,1640,40,.6)
            else:g.glow(900,1450,420,LITE,.6);house(g,900,1655,1.25,1);wife(g,800,1690,380,(((-15,-66),(-22,-88+4*sin(t*9))),((15,-58),(13,-42))))
        stars(g,t,.8)
        if j and f<1:
            with A(g,1-f):tempat(j-1)
        with A(g,f if j else 1):tempat(j)
        ground(g,1645,hx('0B1430'));[g.rr(((q*230-t*260*(t<18.9))%1380)-150,1755,120,12,6,hx('3A4F96')) for q in range(6)]
        X=430;g.glow(X,1400,460,LITE,.5);g.circ(X,1420,330,LITE,.13);g.ring(X,1420,330+8*sin(t*3),9,GOLD,.9)
        for q in range(8):b=t*.8+q*pi/4;g.circ(X+330*cos(b),1420+330*sin(b),8,CREAM)
        g.man(X,1690,520,shirt=TEAL,walk=t*2 if t<19.0 else None,arms=(((-15,-62),(-14,-46)),((14,-62),(16,-44))) if t<19.1 else (REACH,((16,-68),(24,-90+3*sin(t*9)))));(beg(g,X+88,1690-230,.8) if t<19.1 else beg(g,X-110,1600,.8));bintang(g,X,1030,40*(1+.06*sin(t*4)),1,.1*sin(t*2))
        if t>19.2:drift(g,t,650,1320,5,RED,19.2,80)
    elif i==6: # taat dalam perkara yang baik
        halo(g,800,1150,t,1.1);g.glow(830,1150,520,WHITE,.7);g.circ(830,1150,96,hx('FFF6DC'));hill(g,1440,34,hx('7DB36A'),.3);hill(g,1540,20,hx('4F9A68'),2,190);ground(g,1610,hx('2F7F62'));g.path((40,1900),[(300,1720,640,1640,790,1500),(850,1500),(850,1660,760,1800,700,1900)],hx('F4DDBB'))
        for q in range(7):flower(g,(60,170,960,880,1010,30,930)[q],(1660,1580,1640,1570,1780,1790,1880)[q],.42*pop(t,20.3+q*.08),(ROSE,CREAM,RED)[q%3],.1*sin(t*2+q))
        X=285+30*u;st=t<23.3 or t>23.75;g.man(X,1730,540,shirt=TEAL,walk=t*1.7 if st else None,arms=(REACH,((14,-60),(20,-46))));wife(g,X+190,1734+3*sin(t*10),500,(((-14,-60),(-19,-48)),((15,-58),(13,-42))))
        papan(g,915,1330,pop(t,23.2),'BAIK',hx('2F8F5C'));tick(g,915,1165,1.25*pop(t,23.75))
        k=pop(t,20.9);heart(g,X+95,1130,54*k*(1+.07*sin(t*7)),RED)
        for q in range(3):bintang(g,X+190+(q-1)*62,1070+abs(q-1)*16-30,24*pop(t,21.15+q*.12),1,0,.7)
    elif i==7: # tersilap, dinasihati
        s=sm((t-26.35)/.5);stars(g,t,.5);ground(g,1650,hx('160A26'));v=sm((t-24.9)/1.2)
        g.poly([(760,1650),(1170,1650),(1170,2050),(840,2050)],hx('05030C'));[g.poly([(790+q*95,1652),(836+q*95,1652),(818+q*95,1720+12*(q%2))],hx('2B1A40')) for q in range(4)]
        papan(g,900,1300,pop(t,25.35),'SILAP',RED,1);X=430+210*v-190*sm((t-27.75)/.7);tu=t>26.6
        g.man(X,1696,560,shirt=mix(hx('4A5A70'),TEAL,.35+.65*s),d=-1 if tu else 1,walk=t*2 if t<26.1 or 27.75<t<28.5 else None,arms=(REACH,((16,-62),(24,-58)) if tu else ((14,-60),(14,-44))))
        W_=-60+270*sm((t-26.2)/.55)-90*sm((t-27.75)/.7)
        if t>26.15:wife(g,W_,1700,520,(((-15,-58),(-13,-42)),((16,-66),(24,-80))));lentera(g,W_+128,1700-440,.95,t)
        if t>26.9:suara(g,W_+70,1235,X-50,1225,t,sm((t-26.9)/.3),40,ROSE,sp=900,w=10)
        k=pop(t,26.0)*(t<26.7)
        if k>0:txt(g,'!',X+20,1080,150*k,GOLD)
        if t>27.8:heart(g,(W_+X)/2+20,1080,64*pop(t,27.85)*(1+.07*sin(t*8)),RED);naik(g,t,28.2,W_+128,1270,300,860,34,.7)
    elif i==8: # sudi mendengar
        g.glow(540,1200,640,LITE,.4);face(g,820,2010,8.6,t);wajah(g,285,1365,.92,.62+.3*sm((t-31)/.5),1,t)
        suara(g,410,1280,700,1222,t,sm((t-29.6)/.4),44,ROSE,sp=800,w=10)
        for r in range(3):
            v=((t-29.9)*.9+r/3)%1
            if t>29.9:g.ring(716,1212,62-42*v,7,GOLD,.95*sin(pi*v))
        for q in range(3):
            k=pop(t,30.2+q*.45)
            if k>0:heart(g,560+(q-1)*110,980-abs(q-1)*-36+10*sin(t*3+q),(34,46,34)[q]*k,RED if q!=1 else CREAM)
        tick(g,905,985,1.2*pop(t,31.4))
    elif i==9: # terima kasih
        ground(g,1690,hx('C9652B'));g.rr(70,860,940,840,12,hx('FFEBC4'));g.rr(70,1640,940,62,2,hx('B5703F'));g.rr(690,930,220,170,8,hx('8A5138'));g.rr(704,944,192,142,4,hx('26325F'));bintang(g,800,1010,30*pop(t,34.6),1,.1*sin(t*2),.9)
        n=sm((t-34.75)/.5);X0,X1=340+70*n,740-70*n;gv=sm((t-32.7)/.4);jy=-18*abs(sin((t-33.6)*7))*(t>33.6)*exp(-1.8*max(0,t-33.6));g.glow(540,1330,420,LITE,.6)
        g.man(X0,1690,560,shirt=TEAL,arms=(REACH,((16,-62),(27*gv+14*(1-gv),-66*gv-46*(1-gv)))) if n<.5 else (REACH,((17,-68),(28,-70))),lean=.03*n)
        wife(g,X1,1694+jy,520,(TAKE,((15,-58),(13,-42))) if n<.5 else (((-16,-62),(-24,-60)),((15,-58),(13,-42))))
        if n<.6:flower(g,540-6,1235,1.0*pop(t,32.75),RED,.08*sin(t*3))
        k=pop(t,33.0)*(1-sm((t-34.9)/.3))
        if k>.02:
            with P(g,375,960,0,k):bubble(g,0,0,460,140,hx('CF4C70'),-1);txt(g,'Terima kasih',0,20,62,CREAM)
        if t>33.6:drift(g,t,540,1240,8,RED,33.6,90)
        if t>34.8:heart(g,540,1075-8*sin(t*4),92*pop(t,34.95)*(1+.06*sin(t*7)),RED);kid(g,900-60*sm((t-35.1)/.5),1704-44*abs(sin(t*6)),290*pop(t,35.1),(((-15,-70),(-22,-92)),((15,-70),(22,-92))),d=-1)
    elif i==10: # buat para isteri: surat
        halo(g,540,1250,t,1.4);g.glow(540,1250,560,LITE,.45);k=pop(t,36.62);o=sm((t-36.9)/.35)
        with P(g,540,1380,.02*sin(t*3),max(k,.01)*1.08):
            g.rr(-300,-170,600,400,24,hx('E9B48E'))
            if o>0:g.poly([(-300,-150),(0,-150-250*o),(300,-150)],hx('D9976E'))
            with P(g,0,-70-250*o,0,1):g.rr(-250,-160,500,440,14,CREAM);[g.rr(-190,-84+q*46,(380,330,360,220)[q],14,7,hx('E3C9B4')) for q in range(4)];heart(g,150,-110,34,RED)
            g.poly([(-300,-150),(0,60),(300,-150),(300,206),(-300,206)],hx('F4C9A4'));g.rr(-300,160,600,70,24,hx('F4C9A4'));g.line([(-290,220),(0,40),(290,220)],6,hx('D9976E'))
            if o<1:g.poly([(-300,-156),(0,90*(1-o)-150*o),(300,-156)],hx('E9B48E'));heart(g,0,40-190*o,54*(1-o),RED) if o<.95 else 0
        for q in range(6):
            kk=pop(t,37.0+q*.07)
            if kk>0:flower(g,(110,970,150,930,540,80)[q],(960,980,1620,1600,1730,1290)[q],1.0*kk,(CREAM,GOLD,ROSE)[q%3],.2*sin(t*1.5+q),0)
    elif i==11: # pengorbanan yang terlepas pandang
        ground(g,1690,hx('160A26'));p=sm((t-39.45)/.5);g.glow(540,1290,480,LITE,.5*(1-.3*p));w=.03*sin(t*8)
        wife(g,540,1660,560,(((-18,-70),(-25,-86+5*sin(t*8))),((18,-70),(25,-86-5*sin(t*8)))))
        for q,s in enumerate((38.2,38.38,38.56,38.74,38.92)):
            k=pop(t,s);b=-pi*.5+(q-2)*.62;X,Y=540+370*sin((q-2)*.72),1230-330*cos((q-2)*.72)+12*sin(t*4+q)
            if k>0:
                with P(g,X,Y,w,k):
                    g.circ(0,0,92,CREAM,.95)
                    if q==0:periuk(g,0,14,.58,t)
                    elif q==1:bakul(g,0,14,.62)
                    elif q==2:kid(g,0,72,146)
                    elif q==3:sapu(g,0,2,.66,.25*sin(t*6))
                    else:txt(g,'BIL',0,22,58,RED)
        for q in range(3):d=(t*1.3+q/3)%1;g.circ(610+44*d,1130-60*sin(d*2.6)+60*d,10,hx('9CC4FF'),1-d,.8,1.25)
        if p>0:
            for q in range(5):
                z=q%2*2-1;X=(q*290+z*(t-39.3)*250)%1500-210;H_=640-(q*53)%110
                sil(g,lambda:g.man(X,1850,H_,d=z,walk=t*1.8+q*.4,arms=(((-15,-62),(-14,-46)),((13,-62),(9,-74)))),hx('0D0618'),.93*p);g.rr(X+z*.09*H_-13,1850-.80*H_,26,44,6,hx('CFE4FF'),.85*p)
        for q in range(3):naik(g,t,40.3+q*.42,540+(q-1)*120,1050,(210,860,540)[q],(850,870,790)[q],(28,30,34)[q],.8)
    elif i==12: # mengharap reda Allah
        s=sm((t-42.6)/.8);stars(g,t,.9,40,1300);beam(g,540,160,520,1760,1.0*s);g.glow(540,900,700,LITE,.6*s);hill(g,1600,40,hx('1B2A60'),1.2);ground(g,1680,hx('0B1430'))
        for q in range(7):k=pop(t,42.35+q*.1);W_=420-q*44;g.rr(540-W_/2,1700-q*0+q*0+0-(q*26),W_,20,8,mix(hx('3A4F96'),LITE,q/7*s),cl(k))
        wife(g,540,1570,480,(((-20,-72),(-29,-88)),((20,-72),(29,-88))));langit(g,9,t,s)
        for q in range(12):d=((t-42.6)*.4+q/12)%1;g.circ(540+((q*67)%11-5)*62,820+780*d,8,LITE,s*sin(pi*d))
    elif i==13: # amanah, nasihat, doa menjadi bintang
        langit(g,9,t,.8);ground(g,1700,hx('0A0F26'))
        for q,(s,X) in enumerate(((44.55,200),(46.85,540),(48.56,880))):
            k=pop(t,s);on=t>=s and (q==2 or t<(46.8,48.5)[q]);g.glow(X,1420,300,LITE,(.65 if on else .28)*cl(k));lf=.0
            if k<=0:continue
            with P(g,X,1690,0,k*(1.06 if on else .94)):
                g.rr(-140,-70,280,80,16,hx('3A4F96'));g.rr(-150,-90,300,34,14,hx('5C74C4'))
                if q==0:house(g,0,-92,.78,1);wife(g,0,-92,0.6)
                elif q==1:wife(g,-20,-92,300,(((-15,-58),(-13,-42)),((16,-66),(24,-82))));lentera(g,52,-352,.62,t)
                else:solat(g,0,-92,350,.9+.1*sin(t*2))
            naik(g,t,s+(1.0,.75,.85)[q],X+(0,70,0)[q],1330,(230,540,850)[q],(960,870,960)[q],62,.75)
        if t>49.9:
            f=cl((t-49.95)/.4);P0=[(230,960),(540,870),(850,960)]
            g.line([(P0[0][0]+(P0[1][0]-P0[0][0])*min(1,f*2),960-90*min(1,f*2))]+[P0[0]],6,GOLD,.9);(g.line([P0[1],(540+310*(f*2-1),870+90*(f*2-1))],6,GOLD,.9) if f>.5 else 0)
    else: # sebaik-baik balasan
        s=sm((t-50.8)/1.0);stars(g,t,1,60,1500);g.glow(540,1050,760,LITE,.5*s);beam(g,540,240,560,1740,.7*s)
        n=22
        for q in range(n):
            b=HB[q];hxx=16*sin(b)**3;hy=-(13*cos(b)-5*cos(2*b)-2*cos(3*b)-cos(4*b));X,Y=540+hxx*18.5,985+hy*13.6;v=sm((t-50.6-q*.03)/.7);x0,y0=90+(q*337)%900,760+(q*197)%420
            bintang(g,x0+(X-x0)*v,y0+(Y-y0)*v,(18+8*v+3*sin(t*4+q)),1,.15*sin(t*2+q),.75)
        hill(g,1590,30,hx('1F5A52'),.8);hill(g,1670,18,hx('0C3B3E'),2.3,240)
        for q in range(16):
            X=30+q*68;k=pop(t,51.3+abs(X-540)/900);Y=1690+(q*37)%150
            if abs(X-540)>250 or Y>1770:flower(g,X,Y,(.5+.05*(q%4))*k,(ROSE,CREAM,GOLD,RED)[q%4],.12*sin(t*2+q))
        fm=sm((t-52.3)/.5);wife(g,540+0*fm,1720,480,(((-20,-72),(-28,-86)),((20,-72),(28,-86))) if fm<.5 else (((-16,-62),(-24,-54)),((16,-60),(21,-48))))
        if fm>0:g.man(540-190-260*(1-fm),1722,520,shirt=TEAL,walk=t*2 if fm<1 else None,arms=(REACH,((15,-62),(17,-52))));kid(g,540+160+300*(1-fm),1726,270,(((-15,-66),(-20,-84)),((15,-60),(14,-44))),walk=t*3 if fm<1 else None,d=1)
        for q in range(12):
            d=((t-51.5)*.33+q/12)%1
            if t>51.5+q*.05:g.circ(60+(q*181)%960+24*sin(d*7+q),1160+520*d,9,LITE,sin(pi*d))
        if t>53:drift(g,t,540,1220,5,RED,53,60)
def words(i,g,t):
    _,k,_,cards=S[i];co,em=PAL[k][2:];act=[q for q in cards if t>=q[0]-1e-6]
    if not act:return
    cd=act[-1]
    if len(act)>1 and t-cd[0]<.1:card(g,act[-2],t,co,em,1-(t-cd[0])/.1)
    card(g,cd,t,co,em,1)
def card(g,cd,t,co,em,al):
    c=g.c;L=cd[1];c.select_font_face(F,0,1);c.set_font_size(100);sp=27;sz=[]
    for l in L:w=sum(c.text_extents(q[1])[4] for q in l)+sp*(len(l)-1);sz.append(min(100*900/w,190 if any(q[2] for q in l) else 116))
    tot=sum(sz)*1.12;f=min(1,540/tot);y=205+max(0,(520-tot*f)/2)
    for l,s in zip(L,sz):
        s*=f;y+=s*.86;c.set_font_size(s);ws=[c.text_extents(q[1])[4] for q in l];x=540-(sum(ws)+sp*s/100*(len(l)-1))/2
        for (h,z,e),w in zip(l,ws):
            d=t-h+.06
            if d>0:
                q=back(d/.26);k=(.72+.28*q)*(1+.018*ENV[min(len(ENV)-1,int(t*FPS))]*e);dy=(1-eo(d/.22))*s*.3;a=al*cl(d*10)
                with P(g,x+w/2,y-s*.34+dy,0,k):
                    c.select_font_face(F,0,1);c.set_font_size(s)
                    if co!=INK:g.col(INK,.3*a);c.move_to(-w/2+s*.025,s*.34+s*.035);c.show_text(z)
                    g.col(em if e else co,a);c.move_to(-w/2,s*.34);c.show_text(z)
            x+=w+sp*s/100
        y+=s*.26
def scene(g,i,t):
    c=g.c;e=ENV[min(len(ENV)-1,int(t*FPS))];u=t-S[i][0];c.set_source_surface(bg(i));c.paint();z=1.01+.004*u+.006*hit(t);c.save();c.translate(540,1300);c.scale(z,z);c.translate(-540,-1300);art(i,g,t,u,e);c.restore();words(i,g,t)
def frame(c,t):
    g=G(c);i=max(q for q in range(N) if t>=S[q][0]-1e-6);u=t-S[i][0];m=S[i][2];T=.27
    if i and u<T and m!='cut':
        f=sm((u+.02)/T);ex=S[i][0]-.001
        if m=='iris':scene(g,i-1,ex);c.save();c.new_path();c.arc(540,1250,1500*f,0,2*pi);c.clip();scene(g,i,t);c.restore()
        else:
            X,Y={'left':(-W,0),'up':(0,-H),'down':(0,H)}[m]
            for j,tt,q in((i-1,ex,f),(i,t,f-1)):c.save();c.translate(X*q,Y*q);c.rectangle(0,0,W,H);c.clip();scene(g,j,tt);c.restore()
    else:scene(g,i,t)
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for t in map(float,sys.argv[2:] or [k[1][-1][-1][0]+.35 for b in S for k in b[3]]):frame(c,t);s.write_to_png(f'st/{t:05.2f}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
