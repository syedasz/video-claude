"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=58.0;NF=1740
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'rumah',None,[(-.45,1.3,'Kalau *ayah|kita *kaya,'),(2.52,3.35,'dia|*millionaire.')]),
(4.65,'resah','left',[(4.73,5.3,'Dan...'),(6.17,6.75,'kita|*rebah,')]),
(8.35,'resah','left',[(8.42,9.1,'kita|*goyang.')]),
(10.75,'senja','iris',[]),
(15.5,'tahu','left',[(15.58,16.15,'Sebab|*apa?'),(17.85,19.1,'*Sandaran|kita *kuat.')]),
(21.03,'malam','up',[(21.14,22.55,'Kenapa kita|tak *yakin'),(22.62,23.85,'bahawa|*Allah itu|*lebih *kuat?')]),
(24.4,'tenang','left',[(24.75,26.1,'*Sandaran|yang|*lebih *kuat.')]),
(27.28,'senja','left',[(27.34,29.1,'Kenapa kita|tak boleh|*pegang|*macam *tu?')]),
(30.15,'malam','left',[(30.21,30.6,'Dan'),(33.0,33.9,'yang saya|*katakan,')]),
(34.88,'tahu','iris',[(34.95,35.65,'kita|*tahu')]),
(36.58,'marah','left',[(36.68,38.0,'kenapa|kita'),(38.3,39.6,'*tak *mampu|*berpegang'),(39.64,40.8,'dengan apa|yang kita|*tahu.')]),
(41.28,'tenang','iris',[(41.37,42.4,'Dan kita|*tahu')]),
(42.98,'resah','left',[(43.07,45.25,'kenapa kita|*tidak *boleh|*yakin'),(45.31,46.4,'dengan apa|yang kita|*tahu.')]),
(47.4,'tahu','iris',[(47.5,48.5,'Dan kita|*tahu')]),
(48.95,'resah','left',[(49.03,50.12,'kenapa kita|*tak *nak|*grab'),(50.16,51.1,'apa yang|kita *tahu.')]),
(53.78,'senja','iris',[(53.89,55.65,'Dan ini|yang menjadi|*persoalan|*saya.')])]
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
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66));DOWN=((15,-60),(14,-44))
UP=(((-15,-70),(-22,-92)),((15,-70),(22,-92)));KAYU=hx('8A5138');TEH=hx('B5662B');TK=hx('FFF6EA');SAMBAL=hx('C7261B');IKAN=hx('D98A34')
def bayi(g,x,y,k,t):
    with P(g,x,y,.05*sin(t*3),k):g.path((-50,-22),[(-30,-52,60,-44,74,0),(66,40,-20,48,-50,22),(-60,6,-60,-8,-50,-22)],hx('BFE3F7'));g.circ(-38,-4,31,SKIN);g.line([(-50,-2),(-44,2),(-39,-2)],4,INK);g.line([(-33,-2),(-28,2),(-22,-2)],4,INK);g.circ(-36,12,5,RED);g.circ(-38,-33,9,INK)
def bulan(g,x,y,r,co=CREAM):
    c=g.c;g.glow(x,y,r*3.4,co,.4);c.push_group();g.circ(x,y,r,co);c.set_operator(C.OPERATOR_DEST_OUT);g.circ(x+r*.44,y-r*.22,r*.86,(0,0,0));c.set_operator(C.OPERATOR_OVER);c.pop_group_to_source();c.paint()
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def flower(g,x,y,k,co=ROSE,r=0,stem=1):
    with P(g,x,y,r,k):
        if stem:g.line([(0,0),(4,60),(0,120)],9,hx('2F8F5C'));g.circ(22,70,16,hx('3FA86C'),1,1.4,.7)
        for q in range(6):g.circ(26*cos(q*pi/3),26*sin(q*pi/3),20,co)
        g.circ(0,0,17,GOLD)
def ground(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co,a)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def heart(g,x,y,r,co=RED,a=1,rot=0,shine=1):
    with P(g,x,y,rot,r):
        g.path((0,-.38),[(.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)],co,a)
        if shine:g.path((-.72,-.3),[(-.7,-.55,-.5,-.66,-.36,-.62),(-.52,-.5,-.6,-.4,-.58,-.2),(-.62,-.14,-.72,-.18,-.72,-.3)],mix(co,WHITE,.45),a)
def hill(g,y,amp,co,ph=0,f=210):g.poly([(-90,2050)]+[(x,y+amp*sin(x/f+ph)) for x in range(-90,1190,20)]+[(1170,2050)],co)
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def ibu(g,x,y,h,co=hx('8E3B6E'),tud=ROSE,arms=((-15,-58),(-13,-42)),armr=((15,-58),(13,-42))):
    with P(g,x,y,0,h/100):
        g.rr(-6,-4,5,5,2,INK);g.rr(1,-4,5,5,2,INK);g.line([(-8,-70),*arms],6.4,mix(co,INK,.15));g.circ(*arms[-1],3.2,SKIN)
        g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(-6,-1,6,-1,16,-3),(14,-20,13,-50,9,-76)],co);g.line([(8,-70),*armr],6.4,mix(co,WHITE,.12));g.circ(*armr[-1],3.2,SKIN)
        g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],tud);g.circ(0,-88,6.6,SKIN,1,.92,1.08)
def jam(g,x,y,r,h1,m1,sek=None):
    """muka jam; sek=(mula,akhir) sektor masa emas"""
    c=g.c;g.circ(x+10,y+16,r*1.09,INK,.22);g.circ(x,y,r*1.09,GOLD);g.circ(x,y,r,CREAM)
    if sek and sek[1]>sek[0]:c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,sek[0],sek[1]);c.close_path();g.col(hx('FFC93C'),.85);c.fill()
    for q in range(12):b=q*pi/6;s=.8 if q%3==0 else .87;g.line([(x+r*.94*cos(b),y+r*.94*sin(b)),(x+r*s*cos(b),y+r*s*sin(b))],r*.045 if q%3==0 else r*.024,INK)
    g.line([(x,y),(x+r*.5*cos(h1),y+r*.5*sin(h1))],r*.075,INK);g.line([(x,y),(x+r*.76*cos(m1),y+r*.76*sin(m1))],r*.045,INK);g.circ(x,y,r*.07,RED)
def lampu(g,x,y,k,on=1):
    if on:g.glow(x,y+40*k,420*k,LITE,.75*on)
    g.line([(x,y-240*k),(x,y-30*k)],6,INK);g.poly([(x-70*k,y+20*k),(x+70*k,y+20*k),(x+38*k,y-42*k),(x-38*k,y-42*k)],RED);g.circ(x,y+22*k,20*k,CREAM,on,1,.7)
def sit(g,x,y,h,shirt=CORAL,pants=NAVY,up=0):
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*14,-27),(e*8,-4)],8.6,mix(pants,WHITE,.05*(e+1)));g.line([(e*8,-3),(e*12,-2)],5.4,INK)
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt)
        for e in(-1,1):g.line([(e*10,-42),(e*17,-28),(e*3,-19)],6.4,mix(shirt,INK if e<0 else WHITE,.12))
        g.circ(0,-20,3.4,SKIN);Y=-55-4*up;g.line([(0,-48),(0,Y+4)],6,SKIN);g.circ(0,Y,8.2,SKIN,1,.94,1.08);c=g.c;c.new_path();c.arc(0,Y-1.6,9,pi*.92,pi*2.08);c.curve_to(5,Y-4+4*(1-up),-5,Y-4+4*(1-up),-8.6,Y);c.close_path();g.col(INK);c.fill()
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def tangan(g,x,y,k,d,co,r=0):
    """tangan besar; d=1 datang dari kiri, d=-1 dari kanan; (x,y) = tapak tangan"""
    with P(g,x,y,r,k):
        D=mix(SKIN,INK,.14);g.line([(-d*900,150),(-d*150,26)],150,co);g.line([(-d*190,32),(-d*150,26)],162,mix(co,WHITE,.18));g.line([(-d*130,22),(-d*20,8)],84,SKIN)
        for q in(2,1,0):g.line([(d*20,14-q*10),(d*92,20-q*13),(d*158,2-q*15)],30,D if q else SKIN)
        g.circ(d*4,4,52,SKIN,1,1.2,.86);g.line([(-d*18,-22),(d*26,-66),(d*74,-70)],31,SKIN)
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def tree(g,x,y,k,t,co):
    if k<=0:return
    with P(g,x,y,.012*sin(t*1.5),k):
        g.path((-26,0),[(-14,-120,-18,-220,-10,-330),(12,-330),(18,-220,16,-120,30,0)],hx('6E3F2C'));g.line([(0,-190),(74,-300)],16,hx('6E3F2C'));g.line([(0,-230),(-70,-320)],14,hx('6E3F2C'))
        for X,Y,R in((-110,-360,96),(100,-350,104),(0,-440,128),(-52,-330,84),(60,-400,90)):g.circ(X,Y,R,mix(co,INK,.12) if R<100 else co)
        for q in range(9):g.circ(-140+(q*83)%280,-480+(q*61)%190,11,mix(co,WHITE,.35),.7)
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
def wsit(g,x,y,h,co=PURP,tud=ROSE,arm=((-17,-30),(-24,-36))):
    with P(g,x,y,0,h/100):
        g.path((-9,-48),[(-13,-30,-13,-18,-15,-10),(-22,-8,-24,-2,-22,0),(20,0),(20,-12,12,-30,9,-48)],co);g.rr(-20,-3,12,4,2,INK)
        g.line([(8,-42),(13,-28),(3,-20)],6.2,mix(co,WHITE,.12));g.line([(-8,-42),*arm],6.2,mix(co,INK,.15));g.circ(*arm[-1],3.2,SKIN)
        g.path((0,-73),[(11,-73,12,-60,11,-50),(15,-40,12,-34,0,-30),(-12,-34,-15,-40,-11,-50),(-12,-60,-11,-73,0,-73)],tud);g.circ(0,-60,6.6,SKIN,1,.92,1.08)
# ---- alat lukisan projek ini: tali = apa yang kita tahu, tiang = sandaran dunia, tanglung = ilmu
ANAK=CORAL;TALI=hx('F2C14E');TALI_G=hx('B97A24');BATU=hx('D9CDB8');SILANG=(((-15,-63),(5,-60)),((15,-63),(-5,-65)))
def tanglung(g,x,y,k,on=1,t=0):
    g.glow(x,y,(210+14*sin(t*7))*min(k,2.6),hx('FFD98A'),.9*on);g.ring(x,y-44*k,14*k,4*k,INK);g.rr(x-17*k,y-24*k,34*k,48*k,8*k,mix(hx('5A5A70'),LITE,on));g.rr(x-21*k,y-32*k,42*k,10*k,3*k,INK);g.rr(x-21*k,y+22*k,42*k,10*k,3*k,INK)
    if on and k>1:g.path((x,y-14*k),[(x+10*k,y,x+9*k,y+14*k,x,y+16*k),(x-9*k,y+14*k,x-10*k,y,x,y-14*k)],hx('F08A2E'));g.path((x,y-1*k),[(x+5*k,y+6*k,x+4*k,y+14*k,x,y+14*k),(x-4*k,y+14*k,x-5*k,y+6*k,x,y-1*k)],CREAM)
def tali(g,pts,w,cahaya=0,a=1):
    """tali berpintal sepanjang titik-titik rapat"""
    if len(pts)<2:return
    if cahaya:g.line(pts,w*2.6,LITE,.16*cahaya*a);g.line(pts,w*1.8,LITE,.22*cahaya*a)
    g.line(pts,w*1.14,TALI_G,a);g.line(pts,w*.92,TALI,a);d=0
    for (x,y),(p,q) in zip(pts,pts[1:]):
        m=((p-x)**2+(q-y)**2)**.5;d+=m
        if d>w*.62 and m>.01:
            d=0;ux,uy=(p-x)/m,(q-y)/m;g.line([(p-uy*w*.40-ux*w*.26,q+ux*w*.40-uy*w*.26),(p+uy*w*.40+ux*w*.26,q-ux*w*.40+uy*w*.26)],w*.12,TALI_G,a*.9)
def gantung(g,x,y0,y1,w,t,cahaya=1,ay=14,ph=0,simpul=1):
    """tali tergantung dari cahaya di atas"""
    n=max(2,int((y1-y0)/8));L=[(x+ay*sin(t*1.5+ph)*(q/n)**1.5,y0+(y1-y0)*q/n) for q in range(n+1)];tali(g,L,w,cahaya)
    if simpul:X,Y=L[-1];g.circ(X,Y,w*.85,TALI_G);g.circ(X,Y,w*.68,TALI);[g.line([(X+e*w*.3,Y+w*.6),(X+e*w*.55,Y+w*1.5)],w*.2,TALI) for e in(-1,0,1)]
    g.glow(x,y0,190,LITE,.95*cahaya+.05);return L
def sinar(g,t,a=1):
    g.glow(540,800,760,LITE,.75*a)
    for q in range(7):X=540+(q-3)*250;w=46+16*sin(t*1.3+q);g.poly([(540+(q-3)*40-8,790),(540+(q-3)*40+8,790),(X+w,1960),(X-w,1960)],LITE,.10*a)
def ayah(g,x,y,h,arms,lean=0):
    g.man(x,y,h,1,shirt=TEAL,pants=hx('3B3350'),arms=arms,lean=lean)
    with P(g,x,y,lean,h/100):g.rr(-9.4,-103.5,18.8,9.5,2.4,hx('15131F'))
def syiling(g,x,y,r,s=1,a=1):g.circ(x,y,r,hx('C98A1E'),a,max(abs(s),.12));g.circ(x,y,r*.82,GOLD,a,max(abs(s),.1))
def timbun(g,x,y,n):
    for q in range(n):g.rr(x-58+4*sin(q*2.1),y-22-q*23,116,24,10,hx('C98A1E'));g.rr(x-58+4*sin(q*2.1),y-24-q*23,116,17,8,GOLD)
def titian(g,y,r):
    """papan titian; dilukis berpusat di (540,y)"""
    with P(g,540,y,r):
        g.rr(-760,0,1520,34,8,hx('8A5138'))
        for q in range(-9,10):g.rr(q*80-37,-6,72,30,5,hx('B0714B') if q%2 else hx('A3633F'))
def tiang(g,t,v=0):
    """tiang bernama AYAH dan anak yang bersandar"""
    g.rr(480,1660,360,60,10,mix(BATU,INK,.22));g.rr(520,860,280,810,6,BATU)
    for q in range(5):g.rr(545+q*50,880,18,770,9,mix(BATU,INK,.16))
    g.rr(480,810,360,66,12,mix(BATU,WHITE,.25));g.rr(505,872,310,22,6,mix(BATU,INK,.28))
    k=1+.06*sin(min(1,v)*pi)
    with P(g,660,1080,0,k):g.rr(-128,-62,256,124,20,TEAL);txt(g,'AYAH',0,30,82,CREAM)
    g.man(366,1722,640,shirt=ANAK,lean=.20,arms=SILANG)
def jari(g,x,y,k,co):
    """genggaman pada tali menegak di x; lengan dari kiri bawah"""
    D=mix(SKIN,INK,.16)
    with P(g,x,y,0,k):
        g.line([(-760,560),(-210,150)],170,co);g.line([(-250,180),(-205,146)],186,mix(co,WHITE,.18));g.line([(-180,128),(-60,30)],96,SKIN);g.circ(-34,10,88,SKIN,1,1,1.08)
def jari2(g,x,y,k):
    D=mix(SKIN,INK,.16)
    with P(g,x,y,0,k):
        for q in range(4):Y=-66+q*42;g.line([(-46,Y+4),(50,Y)],42,D);g.line([(-46,Y),(50,Y-4)],36,SKIN)
        g.line([(-66,-40),(-18,-92),(30,-98)],36,SKIN)
def buku(g,x,y,k,v,t):
    with P(g,x,y,0,k):
        g.poly([(-60,-20),(60,-20),(330,-620),(-330,-620)],LITE,.28*v);g.glow(0,-60,420,LITE,.8*v)
        for e in(-1,1):
            g.path((0,60),[(e*110,-10,e*250,0,e*360,30),(e*360,-190),(e*250,-226,e*110,-220,0,-150)],hx('8E3B3B'));g.path((0,40),[(e*110,-34,e*240,-24,e*340,8),(e*340,-196),(e*240,-232,e*110,-226,0,-160)],CREAM)
            for q in range(5):g.line([(e*46,-128+q*32+(-14)),(e*170,-168+q*32),(e*296,-152+q*32)],8,hx('B9AE9C'))
        g.line([(0,-156),(0,46)],7,hx('8C8272'))
def art(i,g,t,u,e):
    c=g.c
    if i==0: # ayah kaya
        g.glow(540,1250,720,CREAM,.65);house(g,540,1705,1.75,1);ground(g,1700,hx('C9682F'))
        for q,(X,n) in enumerate(((95,9),(985,12),(215,5),(860,6))):
            m=int(n*cl((t-2.45-q*.1)/.55));timbun(g,X,1760+(q>1)*46,m)
        ayah(g,650,1790,860,(((-15,-60),(-27,-60)),((15,-60),(14,-44))));g.man(330,1800,600,shirt=ANAK,arms=(((-15,-60),(-14,-44)),((14,-62),(12,-52))))
        if t>2.6:
            for q in range(12):d=((t-2.6)*.62+q*.137)%1;X=70+(q*277)%940;syiling(g,X,800+900*d,24,cos(t*5+q),sin(pi*d)**.5*.95)
    elif i==1: # berjalan di titian, kemudian rebah
        for q in range(4):cloud(g,(q*330+t*34)%1500-200,1760+q%2*70,.9,hx('8D6FC0'),.30)
        v=sm((t-6.17)/.5)**1.4;X=300+75*(min(t,6.1)-4.65);wk=min(t,6.1)*1.5;j=8*exp(-5*(t-6.68))*sin((t-6.68)*38) if t>6.68 else 0
        titian(g,1600+j,0);g.man(X,1598+j-18*v,640,shirt=ANAK,walk=wk if v<.02 else None,lean=1.47*v,arms=(((-15,-66),(-24,-74)),((15,-70),(24,-84))) if t>6.0 else (REACH,DOWN))
        if t>6.68:[g.line([(X+300+a*(70+60*w),1580+b*(70+60*w)),(X+300+a*(105+80*w),1580+b*(105+80*w))],10,GOLD,1-w) for w in(cl((t-6.68)/.4),) for a,b in((-.9,-.5),(-.5,-.9),(0,-1),(.5,-.9),(.9,-.5))]
    elif i==2: # titian bergoyang
        for q in range(4):cloud(g,(q*330-t*44)%1500-200,1770+q%2*60,.9,hx('8D6FC0'),.30)
        s=.5+.5*sm((t-8.35)/.3);r=.10*s*sin(t*5.2);titian(g,1600,r);b=.17*s*sin(t*5.2+.7);f=10*sin(t*9)
        g.man(540,1598,680,shirt=ANAK,lean=b,arms=(((-16,-74),(-31,-78+f*.8)),((16,-74),(31,-78-f*.8))))
        for e_ in(-1,1):[g.line([(540+e_*(300+q*46),1130+30*sin(z/6*pi+t*7)*1.0+z*46) for z in range(6)],8,CREAM,.5-.18*q) for q in range(2)]
    elif i==3: # jatuh ke belakang, disambut ayah (tiada teks: sebutan kabur)
        g.glow(430,1150,760,hx('FFD98A'),.6);ground(g,1740,hx('A8451F'));v=sm((t-10.95)/1.0);w=sm((t-13.6)/.5);b=.012*sin(t*2)*w
        ayah(g,270,1790,1120,(((-15,-58),(-6,-46)),((15,-58),(29,-50))))
        g.man(700,1800,760,shirt=ANAK,lean=-.52*v+b,arms=(((-17,-80),(-5,-93)),((17,-80),(5,-93))) if w>.5 else (((-16,-72),(-28,-80)),((16,-72),(28,-80))))
        if v>.96:
          with P(g,270,1790,0,11.2):g.line([(15,-58),(29,-50)],6.4,mix(TEAL,WHITE,.12));g.circ(30,-50,3.5,SKIN)
        if t>12.0:q=cl((t-12.0)/.5);g.ring(480,1180,60+240*q,12*(1-q),CREAM,1-q)
        if t>13.6:drift(g,t,770,1010,4,RED,13.6,60)
    elif i==4: # tiang AYAH, kemudian kamera menjauh
        v=sm((t-17.85)/.6);z=1-.58*sm((t-19.35)/1.6);halo(g,660,1240,t,1.2*v*z);ground(g,1700,hx('15224F'))
        with P(g,540,1700,0,z):
            c.translate(-540,-1700);tiang(g,t,(t-17.9)/.5)
        k=pop(t,15.62)*(1-sm((t-17.5)/.25))
        if k>.01:txt(g,'?',250,1040+8*sin(t*4),230*k,GOLD)
    elif i==5: # langit jauh lebih besar daripada tiang
        stars(g,t,.9,60,1450);v=sm((t-22.5)/1.0);sinar(g,t,.35+.75*v)
        hill(g,1560,60,hx('1B2656'),.6,170);hill(g,1640,34,hx('131B42'),2.2,230);ground(g,1700,hx('0B1230'))
        with P(g,540,1700,0,.42-.04*sm((t-21)/3)):c.translate(-540,-1700);tiang(g,t)
    elif i==6: # tali turun dari cahaya
        v=eo((t-24.45)/1.1);sinar(g,t,.8);hill(g,1660,24,hx('0A3B40'),1,260);gantung(g,640,830,860+620*v,44,t,1,16)
        g.man(420,1800,680,shirt=ANAK,arms=(((-15,-60),(-20,-46)),((15,-62),(24,-58-8*sm((t-25.4)/.6)))))
    elif i==7: # tangan teragak-agak
        g.glow(640,1200,620,LITE,.45);gantung(g,690,830,1740,62,t,1,10);a=sm((t-27.4)/.9);b=sm((t-28.6)/.7);tangan(g,130+270*a-130*b+5*sin(t*23)*a,1290+4*sin(t*19),1.35,1,ANAK,-.04)
    elif i==8: # berjalan dalam kabus dengan tanglung
        bulan(g,850,900,50);stars(g,t,.45,26,1150);ground(g,1720,hx('0A1026'));gantung(g,900,1040,1500,26,t,.7,12)
        X=230+62*(t-30.15);wk=t*1.35;g.man(X,1790-4*abs(sin(wk*pi)),700,shirt=ANAK,walk=wk,arms=(REACH,((15,-62),(23,-60))));tanglung(g,X+23*7,1790-60*7+62,1.35,1,t)
        for q in range(4):cloud(g,(q*400+t*46*(1 if q%2 else -1))%1600-250,1500+q*95,.9,hx('8FA3E0'),.15)
    elif i==9: # kita tahu: tanglung menyala
        v=sm((t-35.0)/.3);halo(g,540,1280,t,1.5*v);g.glow(540,1280,640,LITE,.55*v);tanglung(g,540,1290,8.2*(.8+.2*back((u+.1)/.4)),v,t)
    elif i==10: # genggaman terlucut
        v=sm((t-38.35)/2.0);Y=1090+430*v+5*sin(t*31)*(v<.98);jari(g,600,Y,1.12,ANAK);gantung(g,600,830,1960,66,t,.7,0,0,0);jari2(g,600,Y,1.12)
        if 0<v<1:
            for q in range(5):g.line([(520+q*40,Y-190-q%2*40),(520+q*40,Y-300-q%2*60)],9,CREAM,.6)
        if v>.02:
            for q in range(6):d=((t*1.3)+q/6)%1;g.circ(600+(q-2.5)*46*d*2,Y-110-90*d,7,GOLD,(1-d)*(v<.99))
    elif i==11: # buku bercahaya
        buku(g,540,1470,1.18*(.7+.3*back((u+.1)/.4)),sm((t-41.6)/.5),t)
        for q in range(12):d=(t*.6+q*.137)%1;g.circ(540+(q%5-2)*110*(d+.2),1380-560*d,8,LITE,sin(pi*d))
    elif i==12: # tebing: tali ada di depan, hati ragu
        g.glow(800,1150,480,LITE,.5);gantung(g,790,830,1560,46,t,1,20)
        for q in range(3):cloud(g,(q*420+t*30)%1500-150,1800+q%2*50,.95,hx('8D6FC0'),.3)
        g.path((-90,1620),[(470,1620),(500,1700,420,1760,440,1860),(400,2050),(-90,2050)],hx('1B1238'));g.path((-90,1620),[(470,1620),(490,1650),(-90,1662)],hx('4C3A78'))
        j=3*sin(t*34);q_=sm((t-43.8)/.6);r_=sm((t-45.2)/.6);g.man(330+j,1622,640,shirt=ANAK,lean=.05*q_*(1-r_)-.07*r_,arms=(((-15,-60),(-14,-44)),((16,-66),(17+11*q_*(1-r_),-52-14*q_*(1-r_)))))
        for q,(X,Y,s,z) in enumerate(((130,1050,150,43.5),(500,930,190,44.1),(560,1190,130,44.7))):
            k=pop(t,z)
            if k>.01:txt(g,'?',X,Y+9*sin(t*3+q),s*k,(GOLD,CREAM,hx('FF9F8F'))[q])
    elif i==13: # banyak yang kita tahu
        g.glow(540,1280,640,LITE,.35)
        for q,(X,Y,K) in enumerate(((200,1010,2.0),(540,930,2.3),(880,1010,2.0),(330,1300,2.6),(750,1300,2.6),(170,1610,2.1),(540,1600,2.8),(910,1610,2.1))):
            k=pop(t,47.5+q*.09);m=8*sin(t*1.8+q)
            if k>.01:tanglung(g,X,Y+m,K*k,sm((t-47.55-q*.09)/.2),t+q)
    elif i==14: # tak nak: duduk dengan telefon, tali di sebelah
        ground(g,1700,hx('191336'));g.glow(800,1200,420,LITE,.5);gantung(g,820,830,1520,48,t,1,34);K=9.6;x,y=380,1770
        sit(g,x,y,960,shirt=ANAK,pants=NAVY);g.glow(x+20,y-230,260,hx('8CC8F4'),.65)
        with P(g,x+12,y-215,.06,1):g.rr(-52,-92,104,176,16,INK);g.rr(-43,-80,86,150,8,hx('BFE3F7'));[g.rr(-32,-66+z*46-(t*60)%46,64,30,6,(ROSE,TEAL,GOLD)[int(z+t*60//46)%3],.9) for z in range(1,3)]
        g.circ(x-34,y-186,30,SKIN);g.circ(x+56,y-186,30,SKIN)
        for q in range(3):d=((t-49.2)*.6+q/3)%1;heart(g,x+130+50*sin(d*5+q),y-330-250*d,20,ROSE,sin(pi*d)*.9,0,0) if t>49.3 else None
    else: # tali menjadi tanda soal, tanglung menjadi titiknya
        v=cl((t-53.85)/1.3);g.glow(600,1120,620,LITE,.35+.3*v);ground(g,1740,hx('3C1440'));R=205;cx,cy=600,1060
        L=[(cx+R*cos(pi+q*1.5*pi/70),cy+R*sin(pi+q*1.5*pi/70)) for q in range(71)]+[(cx,cy+R+q*7) for q in range(1,17)];tali(g,L[:max(2,int(len(L)*sm(v)))],58,1)
        k=pop(t,55.05)
        if k>.01:tanglung(g,cx,1520,1.9*k,1,t)
        h=sm((t-55.8)/.8);g.man(250,1800,600,shirt=ANAK,arms=(((-15,-60),(-14,-44)),((15,-62+8*h),(18+7*h,-48-26*h))))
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
    if sys.argv[1]=='cuts':print(*[int(np.ceil(b[0]*FPS-1e-6)) for b in S],NF)
    elif sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for t in map(float,sys.argv[2:] or [k[1][-1][-1][0]+.35 for b in S for k in b[3]]):frame(c,t);s.write_to_png(f'st/{t:05.2f}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
