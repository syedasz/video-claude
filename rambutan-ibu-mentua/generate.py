"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=48.0;NF=1440
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'kebun':('6DB85A','14522F',CREAM,hx('FFE08A')),'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'batu':('C9824F','5A2A3A',CREAM,hx('FFE08A')),'gua':('1A1F33','05060C',CREAM,GOLD),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: (mula, palet, peralihan, [kad]). kad = 'baris|baris'; * di hadapan perkataan = ditekankan.
S=[(0,'rumah',None,['Setiap kali|hendak *pulang','ke *kampung|isterinya,']),
(2.75,'tenang','left',['seorang|*suami','akan *singgah|di *gerai|*buah.']),
(5.6,'tahu','up',['Dia sudah|*hafal','buah|*kegemaran','ibu|*mentuanya.']),
(8.6,'kebun','iris',['Kalau musim|*rambutan,']),
(10.05,'senja','left',['dialah yang|*paling|*awal']),
(11.4,'malam','iris',['mencari|*rambutan|*lekang']),
(12.58,'rumah','left',['untuk dibawa|*pulang.']),
(13.95,'batu','left',['Bagi *suami,','mungkin itu|cuma','*sebungkus|*buah.']),
(17.25,'sayang','iris',['Bagi *isteri,','ada rasa|*bahagia','yang sukar|*digambarkan']),
(21.1,'senja','up',['apabila|melihat','orang yang|*dicintainya']),
(23.5,'tenang','left',['begitu|*mengambil|*berat']),
(24.89,'malam','iris',['tentang|*ibu','yang|*membesarkannya.']),
(26.9,'tahu','up',['Kita juga|boleh *bermula','dengan|*bertanya|*khabar.']),
(29.75,'rumah','left',['Ingat tarikh|*temu *janji']),
(31.1,'tenang','left',['*ayah|*mentua|di *klinik.']),
(32.75,'senja','up',['*Luangkan|*masa','mendengar|*cerita ibu']),
(35.05,'resah','left',['walaupun kita|pernah','*mendengarnya|dahulu.']),
(37.7,'malam','iris',['Antara *hadiah|*terindah','dalam|*perkahwinan']),
(40.3,'sayang','up',['ialah apabila','*ibu *bapa|kita']),
(42.35,'rumah','left',['terasa|*seolah-olah|mendapat','*seorang|*lagi *anak']),
(45.14,'senja','iris',['yang|*menyayangi|mereka.'])]
# masa mula setiap perkataan (saat), ikut susunan perkataan dalam S
TW=[float(v) for v in """0.27 0.69 0.91 1.25 1.53 1.67 1.99
3.09 3.43 3.85 4.13 4.56 4.67 4.95
5.91 6.02 6.24 6.76 6.99 7.45 7.73
8.94 9.12 9.41
10.37 10.78 10.92 11.08 11.51 11.90 12.32 12.65 12.86 13.24
14.28 14.45
15.36 15.61 15.88 16.13 16.56
17.54 17.81
18.70 18.88 19.12 19.62 19.78 20.32
21.42 21.80 22.24 22.57 22.68
23.81 24.21 24.55 25.01 25.20 25.58 25.78
27.28 27.42 27.61 27.94 28.33 28.56 29.06
30.05 30.31 30.71 30.91 31.22 31.49 31.81 31.91
33.06 33.48 33.86 34.22 34.52
35.35 35.78 36.06 36.34 36.96
38.10 38.40 38.74 39.21 39.54
40.62 40.93 41.30 41.62 41.89
42.68 43.06 43.69 44.11 44.71 44.86 45.28 45.56 45.95""".split()]
assert len(TW)==sum(len(k.replace('|',' ').split()) for q in S for k in q[3])
_it=iter(TW)
def words_of(k):return [[(next(_it),w.lstrip('*'),w[0]=='*') for w in l.split()] for l in k.split('|')]
def cards_of(a,ks):
    o=[]
    for j,k in enumerate(ks):L=words_of(k);o.append((max(a,L[0][0][0]-.1) if j else a,L))
    return o
S=[(a,p,m,cards_of(a,k)) for a,p,m,k in S]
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
def phone(g,k=1,scr=hx('FFF6E6')):
    g.rr(-222,-402,460,830,62,INK,.28);g.rr(-230,-415,460,830,62,INK);g.rr(-208,-393,416,786,44,scr);g.rr(-62,-380,124,26,13,INK)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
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
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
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
def beg(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-62,4,124,88,14,hx('6E3F2C'));g.rr(-62,36,124,10,2,hx('5B3324'));g.ring(0,2,22,9,hx('5B3324'));g.rr(-8,34,16,16,3,GOLD)
def tanya(g,x,y,sz,t,co=CREAM,a=1):
    if sz>2:
        with P(g,x,y,.12*sin(t*3+x)):txt(g,'?',0,sz*.35,sz,co,a)
# ---- alat lukisan projek ini: rambutan, bungkusan, kampung, ibu bapa mentua
RAM=hx('E2342F');TIP=hx('C9D85A');MAK=hx('C46A2E');MT=hx('FFF0D2');ABH=hx('7C9A5E')
def rambutan(g,x,y,r,t=0,rot=0,leaf=0):
    """buah rambutan berbulu; r = jejari isi"""
    if r<=1:return
    with P(g,x,y,rot,r/50):
        if leaf:g.line([(0,-48),(4,-82)],8,hx('6E4A2C'));g.path((4,-80),[(30,-118,76,-112,92,-84),(60,-66,26,-66,4,-80)],hx('4FA85A'))
        for q in range(26):
            a=q*2*pi/26;w=.10*sin(t*4+q);b=a+.16+w;g.line([(44*cos(a),44*sin(a)),(60*cos(a+.05),60*sin(a+.05)),(74*cos(b),74*sin(b))],5,RAM);g.line([(66*cos(b-.03),66*sin(b-.03)),(75*cos(b),75*sin(b))],5,TIP)
        g.circ(0,0,50,RAM);g.circ(6,8,42,hx('B81F2B'),.35)
        for q in range(15):
            a=q*2.4;R=10+q*2.3;X,Y=R*cos(a),R*sin(a);g.line([(X,Y),(X+9*cos(a+.5),Y+9*sin(a+.5))],4,mix(RAM,GOLD,.5))
        g.circ(-16,-20,11,WHITE,.35,1.3,.7)
def lekang(g,x,y,r,p,t):
    """rambutan dibuka: kulit terbelah, isi tertanggal bersih dari biji. p 0..1"""
    with P(g,x,y,0,r/50):
        o=sm(p*1.8);s=sm((p-.5)*2)
        def kulit(up):
            for q in range(14):
                a=(pi if up else 0)+(q+.5)*pi/14;g.line([(46*cos(a),46*sin(a)),(74*cos(a+.14),74*sin(a+.14))],5,RAM);g.line([(67*cos(a+.12),67*sin(a+.12)),(75*cos(a+.14),75*sin(a+.14))],5,TIP)
            c=g.c;c.new_path();c.arc(0,0,50,pi if up else 0,2*pi if up else pi);c.close_path();g.col(RAM);c.fill();g.circ(0,0,50,hx('FFD9CC'),1,1,.2)
        with P(g,-34*o,-88*o,-.55*o):kulit(1)
        with P(g,0,24*o):kulit(0)
        if o>.05:
            if s<.02:g.circ(0,-2,43,hx('F4F1EA'));g.circ(-13,-17,11,WHITE);g.line([(-6,-40),(-12,0),(-4,36)],2.4,hx('D8D2C4'))
            else:
                for e in(-1,1):
                    with P(g,e*46*s,-6-16*s,e*.3*s):
                        c=g.c;c.new_path();c.arc(0,0,43,pi/2 if e<0 else -pi/2,pi*1.5 if e<0 else pi/2);c.close_path();g.col(hx('F4F1EA'));c.fill();g.circ(e*8,0,17,hx('D9D2C2'),s,.6,1.3)
                g.circ(0,2,17,hx('8A5A34'),1,.8,1.35);g.circ(-5,-6,4,WHITE,.4)
def bungkus(g,x,y,k,t,glow=0):
    """beg plastik jernih berisi rambutan, pangkal di (x,y)"""
    if k>.02:
        with P(g,x,y,.03*sin(t*3),k):
            if glow:g.glow(0,-110,330*glow,LITE,.9*glow)
            for e in(-1,1):g.line([(e*66,-196),(e*58,-262),(e*24,-262),(e*20,-196)],15,hx('FF9DB0'))
            g.path((-100,-200),[(-118,-120,-126,-40,-104,0),(104,0),(126,-40,118,-120,100,-200)],hx('FFC4CF'),.55)
            for q,(X,Y) in enumerate(((-62,-38),(2,-32),(64,-40),(-34,-92),(34,-94),(-66,-138),(2,-146),(66,-140))):rambutan(g,X,Y,29,t+q,q)
            g.path((-100,-200),[(-118,-120,-126,-40,-104,0),(104,0),(126,-40,118,-120,100,-200)],hx('FFE3E8'),.26);g.line([(-84,-170),(-98,-60)],9,WHITE,.6)
def kereta(g,x,y,k,t,mv=1):
    with P(g,x,y-3*abs(sin(t*9))*mv,0,k):
        g.circ(0,4,230,INK,.22,1,.09);g.path((-130,-110),[(-100,-190,-70,-204,-20,-204),(60,-204),(110,-204,130,-150,150,-112)],mix(TEAL,INK,.12));g.path((-108,-112),[(-88,-172,-66,-186,-24,-186),(-6,-186),(-6,-112)],hx('CBE8F5'));g.path((14,-112),[(14,-186),(56,-186),(92,-186,108,-150,124,-112)],hx('CBE8F5'))
        g.circ(52,-138,19,SKIN);g.c.new_path();g.c.arc(52,-142,20,pi*.95,pi*2.02);g.c.close_path();g.col(INK);g.c.fill();g.rr(30,-122,46,14,6,CORAL)
        g.rr(-206,-118,420,92,34,TEAL);g.rr(-206,-60,420,14,6,mix(TEAL,INK,.3));g.rr(186,-98,28,24,8,LITE);g.rr(-208,-98,18,24,6,RED);g.rr(-20,-92,30,9,4,CREAM)
        for X in(-122,126):
            g.circ(X,-22,42,INK);g.circ(X,-22,20,hx('D8D2C6'))
            for q in range(3):a=t*14*mv+q*pi/1.5;g.line([(X,-22),(X+18*cos(a),-22+18*sin(a))],5,INK)
def kelapa(g,x,y,k,t):
    with P(g,x,y,.03*sin(t*1.3+x),k):
        g.path((-14,0),[(0,-120,10,-240,26,-340),(42,-340),(30,-230,22,-110,16,0)],hx('8A5F3C'))
        for q in range(7):
            a=pi+q*pi/6;X,Y=34+170*cos(a),-340+90*sin(a)+(60 if q in(0,6) else 20);g.path((34,-344),[(34+90*cos(a),-430,X-10,Y-50,X,Y),(X*.6+20,Y-6,40,-330,34,-344)],hx('2F8F4E') if q%2 else hx('4DB062'))
        for q in(-1,0,1):g.circ(34+q*18,-326,12,hx('B5762E'))
def rumahk(g,x,y,k,lit=1,buka=0):
    """rumah kampung bertiang dengan tangga"""
    with P(g,x,y,0,k):
        g.glow(0,-200,460,LITE,.35*lit)
        for X in(-220,-80,90,214):g.rr(X-9,-90,18,92,3,hx('5B3324'))
        g.rr(-250,-100,500,20,5,hx('6E3F2C'));g.rr(-232,-280,464,184,4,hx('B97A48'))
        for q in range(1,6):g.line([(-232,-280+q*30),(232,-280+q*30)],3,hx('9A6038'))
        g.poly([(-290,-268),(-170,-410),(170,-410),(290,-268)],hx('8E2F2A'));g.poly([(-170,-410),(170,-410),(186,-392),(-186,-392)],hx('B5483A'))
        for X in(-190,110):g.rr(X,-240,82,84,5,mix(hx('3A4468'),hx('FFD98A'),lit));g.line([(X+41,-240),(X+41,-156)],5,hx('6E3F2C'))
        g.rr(-52,-250,104,154,5,mix(hx('6E3F2C'),hx('FFE3A0'),buka))
        for q in range(4):g.rr(-60-q*7,-92+q*24,120+q*14,13,4,hx('8A5138'))
def gerai(g,x,y,k,t):
    """gerai buah dengan awning berjalur"""
    with P(g,x,y,0,k):
        for X in(-262,248):g.rr(X,-560,16,560,4,hx('6E3F2C'))
        g.rr(-280,-190,560,190,8,hx('9A6038'));[g.line([(-280,-190+q*48),(280,-190+q*48)],4,hx('7A4A2C')) for q in range(1,4)]
        for b,(X,f) in enumerate(((-186,0),(0,1),(186,2))):
            for q in range(7):
                XX,YY=X-54+(q%4)*36+(18 if q>3 else 0),-236-(q//4)*34
                if f==1:rambutan(g,XX,YY,21,t+q,q)
                elif f==0:g.circ(XX,YY,23,hx('FFB02E'));g.circ(XX-6,YY-7,6,WHITE,.4)
                else:g.circ(XX,YY,23,hx('5B2A5E'));g.rr(XX-10,YY-27,20,9,4,hx('6FAE4E'))
            g.path((X-84,-222),[(X+84,-222),(X+68,-176),(X-68,-176)],hx('E9C48E'))
        for q in range(8):
            X=-320+q*80;co=RED if q%2==0 else CREAM;g.poly([(X+(20 if q<4 else 8),-660),(X+(88 if q<4 else 76),-660),(X+80,-560),(X,-560)],co);g.circ(X+40,-560,40,co,1,1,.7)
        g.rr(-150,-760,300,86,16,hx('2F6B4A'));txt(g,'BUAH',0,-696,64,CREAM)
def pokokr(g,x,y,k,t,n=14,s0=-9):
    """pokok rambutan sarat buah"""
    tree(g,x,y,k,t,hx('3C9A55'))
    for q in range(n):
        X,Y=x+k*(-170+(q*97)%345),y+k*(-505+(q*71)%215);rambutan(g,X,Y+k*24,k*23*pop(t,s0+q*.05,.3),t+q,q)
A0=((-15,-60),(-14,-44));A1=((15,-60),(14,-44))
def suami(g,x,y,h,arms=(A0,A1),d=1,walk=None):g.man(x,y,h,d=d,arms=arms,walk=walk,shirt=TEAL,pants=NAVY)
def mak(g,x,y,h,l=((-15,-58),(-13,-42)),r=((15,-58),(13,-42))):ibu(g,x,y,h,MAK,MT,l,r)
def abah(g,x,y,h,arms=(A0,A1),d=1,walk=None):
    g.man(x,y,h,d=d,arms=arms,walk=walk,shirt=ABH,pants=hx('5B4A3A'))
    with P(g,x,y,0,d*h/100,h/100):g.path((-9.2,-91),[(-10,-104,10,-104,9.2,-91),(4,-93,-4,-93,-9.2,-91)],WHITE);g.line([(-8.3,-90.5),(-8,-87.5)],2.6,hx('C9C5BC'));g.path((-5,-83.5),[(-2,-80,2,-80,5,-83.5),(3,-78,-3,-78,-5,-83.5)],hx('E8E4DC'))
def fikir(g,x,y,rx,ry,k,co=CREAM):
    if k>.02:
        with P(g,x,y,0,k):
            for q in range(11):a=q*2*pi/11;g.circ(rx*.78*cos(a),ry*.74*sin(a),rx*.32,co)
            g.circ(0,0,rx*.86,co,1,1,ry/rx)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # balik kampung
        g.circ(830,930,100,hx('FFF0C4'));g.glow(830,930,420,LITE,.6);cloud(g,240-10*t,960,.62,WHITE,.85);cloud(g,620+8*t,850,.4,WHITE,.7)
        hill(g,1400,46,hx('7FBF6A'),.3+t*.05,260);hill(g,1500,30,hx('4F9F58'),1.6+t*.12,200)
        v=eo(t/3.0);rumahk(g,1500-700*v,1610,1.0,1);kelapa(g,1150-700*v,1610,1.2,t);kelapa(g,1790-740*v,1600,1.05,t)
        ground(g,1600,hx('3F8A4C'));g.rr(-90,1650,1260,130,0,hx('55506A'))
        for q in range(8):g.rr((q*180-t*420)%1440-180,1708,96,13,5,CREAM)
        kereta(g,60+300*eo((t+.5)/2.4),1712,1.22,t,1-sm((t-2.5)/.5));ground(g,1780,hx('347A42'))
        for q in range(6):flower(g,(q*220-t*420)%1320-120,1790,.45,(ROSE,CREAM,RED)[q%3])
    elif i==1: # gerai buah
        g.glow(640,1200,620,LITE,.35);hill(g,1560,24,hx('1C7A62'),.5);ground(g,1700,hx('0C5148'));gerai(g,690,1735,1.12*(.9+.1*pop(t,2.75,.35)),t)
        v=sm((t-2.8)/1.25);X=-120+330*v;r=sm((t-4.3)/.3);suami(g,X,1775,640,(A0,((15+3*r,-60-6*r),(14+17*r,-44-26*r))),walk=t*2.4 if v<1 else None)
        if t>4.55:k=pop(t,4.6,.3);heart(g,300,1040-20*sm((t-4.6)/.6),46*k,GOLD)
    elif i==2: # senarai kegemaran dalam kepala
        g.glow(540,1050,560,hx('9FBEFF'),.35);ground(g,1740,hx('0D1738'));suami(g,250,1760,560,(A0,((16,-66),(7,-81))))
        for q,(X,Y,r) in enumerate(((330,1240,16),(380,1190,26))):g.circ(X,Y,r*pop(t,5.75+q*.08,.2),CREAM)
        fikir(g,650,1010,330,230,pop(t,5.85,.35))
        don=t>6.95
        for q,X in enumerate((470,650,830)):
            k=pop(t,6.15+q*.16,.25);a=1 if not don or q==1 else .3
            with A(g,a):
                if q==0:g.circ(X,1010,58*k,hx('FFB02E'));g.path((X,1010-54*k),[(X+20,900,X+60,920,X+58,940),(X+40,955,X+10,960,X,1010-54*k)],hx('4FA85A'),min(1,k))
                elif q==2:g.circ(X,1010,56*k,hx('5B2A5E'));g.rr(X-26*k,1010-66*k,52*k,20*k,8*k+.1,hx('6FAE4E'))
                else:rambutan(g,X,1010,(46+(20*pop(t,6.95,.3) if don else 0))*k,t,.1*sin(t*3))
        tick(g,735,1100,1.0*pop(t,7.2,.25))
        k=pop(t,7.35,.35)
        if k>.02:
            with P(g,800,1750,0,k):mak(g,0,0,480,((-15,-58),(-7,-60)),((15,-58),(7,-60)))
            heart(g,800,1210,40*pop(t,7.8,.3),RED)
    elif i==3: # musim rambutan: pokok penuh
        g.glow(540,1150,700,hx('D8F08A'),.4);hill(g,1660,26,hx('1E6B3C'),.8);ground(g,1740,hx('124A2A'));pokokr(g,540,1760,1.85,t,20,8.7)
        for q in range(7):
            d=(t-9.35-q*.09)/.55
            if d>0:X=130+q*137;Y=min(1790,900+890*d*d);b=abs(sin((d-1)*5))*60*exp(-2.6*(d-1)) if d>1 else 0;rambutan(g,X,Y-b,40,t,d*2 if d<1 else 2,1)
    elif i==4: # paling awal: subuh, jam, gerai baru buka
        s=sm((t-10.2)/1.1);g.circ(300,1440-240*s,120,hx('FFF0C4'));g.glow(300,1440-240*s,620,LITE,.8);hill(g,1480,40,hx('8E3B5E'),.2);hill(g,1580,26,hx('5B2550'),1.4);ground(g,1700,hx('33123A'))
        with P(g,770,1010,.05*sin(t*16)*exp(-2*u),pop(t,10.3,.35)):
            for e_ in(-1,1):g.circ(e_*98,-128,46,GOLD);g.line([(e_*84,120),(e_*112,166)],20,INK)
            g.circ(0,0,160,RED);g.circ(0,0,130,CREAM);[g.circ(108*cos(q*pi/6),108*sin(q*pi/6),7,INK) for q in range(12)]
            a=-pi/2+2*pi*(5.4+.6*s)/12;g.line([(0,0),(62*cos(a),62*sin(a))],15,INK);a=-pi/2+2*pi*s*.999;g.line([(0,0),(94*cos(a),94*sin(a))],10,RED);g.circ(0,0,13,INK)
        X=140+230*sm((t-10.2)/.9);suami(g,X,1765,600,(((-15,-60),(-14,-44)),((17,-72),(24,-92)) if t>11.05 else A1),walk=t*2.6 if t<11.1 else None)
        with P(g,790,1765,0,1):g.rr(-170,-150,340,150,8,hx('9A6038'));[rambutan(g,-110+(q%5)*55,-180-(q//5)*46,30,t+q,q) for q in range(10)];g.rr(-184,-170,368,30,8,hx('7A4A2C'))
        k=pop(t,11.1,.3)
        if k>.02:
            with P(g,X+140,1130,.06*sin(t*6),k):g.poly([(-70,20),(-30,110),(-4,72),(4,72),(30,110),(70,20)],RED);g.circ(0,0,78,GOLD);g.circ(0,0,60,hx('FFE08A'));txt(g,'1',0,34,96,INK)
    elif i==5: # rambutan lekang
        g.glow(540,1260,640,hx('FF9A8A'),.45)
        for q in range(12):
            a=q*pi/6+t*.35;g.circ(540+(420+18*sin(t*3+q))*cos(a),1270+(420+18*sin(t*3+q))*sin(a),9,LITE,.6)
        p=cl((t-11.98)/.5);k=pop(t,11.4,.4)
        if p<=0:rambutan(g,540,1340,170*k,t,.08*sin(t*6),1)
        else:lekang(g,540,1385,168,p,t)
        for q in range(4):
            k=pop(t,12.5+q*.05,.2)*(1-sm((t-13)/.3));bintang(g,(250,830,300,800)[q],(1010,1000,1540,1530)[q],34*k,1,t)
    elif i==6: # dibawa pulang ke rumah kampung
        g.circ(540,1180,400,hx('FFF0C4'),.6);hill(g,1480,34,hx('6FB565'),.6,250);kelapa(g,960,1660,1.15,t);rumahk(g,690,1665,1.3,1,sm((t-13.2)/.4));ground(g,1660,hx('3F8A4C'));g.poly([(640,1665),(750,1665),(720,2050),(-60,2050)],hx('EBCB8E'))
        v=sm((t-12.5)/1.5);X=130+230*v;suami(g,X,1800-30*v,610,(A0,((14,-59),(20,-45))),walk=t*2.2 if t<14 else None);bungkus(g,X+128,1800-30*v-55,.92,t)
        if t>13.2:drift(g,t,700,1290,4,RED,13.2,50)
    elif i==7: # bagi suami: cuma sebungkus buah
        ground(g,1700,hx('40202B'));g.rr(420,1560,580,40,14,hx('8A5138'));[g.rr(X,1590,30,220,6,hx('6E3F2C')) for X in(460,930)]
        s=5*abs(sin(t*5))*(t>15.3);suami(g,230,1770,640,(((-19,-58-s*.5),(-28,-64-s)),((19,-58-s*.5),(28,-64-s))) if t>15.3 else (A0,A1))
        k=pop(t,14.55,.35);g.circ(710,1562,150,INK,.2,1,.08);bungkus(g,710,1562,1.55*k,t)
        k=pop(t,16.05,.3)
        if k>.02:
            with P(g,905,1210,.12+.05*sin(t*4),k):g.line([(-60,0),(-110,40)],5,INK);g.rr(-76,-50,190,100,16,CREAM);g.circ(-54,0,9,INK);txt(g,'1 kg',28,20,58,INK)
    elif i==8: # bagi isteri: bahagia
        s=sm((t-18.9)/.6);halo(g,540,1230,t,.8*s);g.glow(540,1230,650,LITE,.45*s);wajah(g,540,1310,1.4,.3+.7*s,.7*(1-s),t,ROSE)
        for q in range(9):
            a=q*2*pi/9+t*.3;k=pop(t,19.1+q*.06);X,Y=540+455*cos(a),1200+400*sin(a)
            if q%3==0:rambutan(g,X,Y,38*k,t,a)
            else:heart(g,X,Y,(34+9*(q%3))*k,(RED,GOLD,CREAM)[q%3],1,.2*sin(t*3+q))
    elif i==9: # dari tingkap: melihat dia salam ibu
        g.glow(540,1200,700,hx('FFD9A0'),.6);hill(g,1540,20,hx('7A2E4A'),.7);ground(g,1640,hx('5B1F47'))
        kelapa(g,150,1650,1.0,t);b=sm((t-22.1)/.5)
        mak(g,700,1700,470,((-15,-60),(-27,-60)));g.man(470,1700,520,lean=.30*b,arms=(A0,((16,-64),(27,-62+6*b))),shirt=TEAL,pants=NAVY);bungkus(g,372,1700,.62,t)
        if t>22.6:drift(g,t,600,1190,5,ROSE,22.6,60)
        W1=hx('6E3F2C');g.poly([(-90,700),(1170,700),(1170,790),(-90,790)],W1);g.rr(-90,700,170,1300,0,W1);g.rr(1000,700,170,1300,0,W1);g.rr(-90,1730,1260,400,0,W1);g.rr(60,1715,960,34,8,hx('9A6038'));[g.rr(X,780,20,950,4,hx('9A6038')) for X in(68,992)]
        for e_ in(0,1):
            X=80 if e_==0 else 1000;d=1 if e_==0 else -1;w=14*sin(t*1.6+e_);g.path((X,785),[(X+d*230,785),(X+d*(200+w),1000,X+d*(60+w),1180,X+d*50,1330),(X,1330)],CREAM,.92);g.rr(X+(0 if d>0 else -70),1180,70,22,10,GOLD)
        with P(g,250,2010,0,7.2):
            g.path((0,-101),[(11,-101,12,-88,11,-78),(17,-66,26,-60,28,-40),(-28,-40),(-26,-60,-17,-66,-11,-78),(-12,-88,-11,-101,0,-101)],ROSE);g.path((3,-99),[(11,-95,12,-86,10,-78),(16,-68,20,-62,22,-50),(12,-60,8,-74,3,-99)],mix(ROSE,INK,.12))
    elif i==10: # suapkan perhatian: rambutan dikupas untuk ibu
        g.glow(540,1300,620,LITE,.35);ground(g,1700,hx('0A3B3E'));sofa(g,650,1735,1.02,hx('E08A4A'));wsit(g,780,1690,560,MAK,MT,((-17,-32),(-29,-40)));lampu(g,140,1060,1.1)
        v=sm((t-23.7)/.5);suami(g,300,1770,640,(A0,((16,-58),(20+12*v,-48-2*v))));lekang(g,300+205+20*v,1462,34,.4,t)
        for q in range(5):rambutan(g,380+q*48,1788-(q%2)*24,28,t+q,q)
        if t>24.2:drift(g,t,560,1330,5,RED,24.2,70)
        k=pop(t,24.5,.35);heart(g,560,980,92*k*(1+.05*sin(t*8)),GOLD)
    elif i==11: # ibu yang membesarkannya: tiga zaman
        stars(g,t,.6,44,1300);g.glow(540,1350,640,LITE,.4);hill(g,1650,18,hx('182250'),.6);ground(g,1720,hx('0D1433'))
        L=(('bayi',215,25.0),('kecil',520,25.4),('besar',850,25.85))
        g.line([(130,1745),(130+830*eo((t-24.9)/1.4),1745)],8,GOLD,.8)
        for s_,X,h in L:
            k=pop(t,h,.35)
            if k<.02:continue
            with P(g,X,1735,0,k):
                if s_=='bayi':
                    mak(g,0,0,520,((-15,-60),(4,-54)),((15,-60),(-4,-52)));g.circ(8,-300,58,CREAM,1,1.25,.75);g.circ(-40,-318,27,SKIN);g.line([(-14,-280),(56,-284)],6,ROSE)
                elif s_=='kecil':
                    mak(g,-56,0,540,A0,((15,-58),(16,-40)));wife(g,92,0,320,(((-13,-58),(-17,-66)),((15,-58),(13,-42))));beg(g,128,-190,.6)
                else:mak(g,-62,0,520,A0,((14,-62),(24,-64)));wife(g,76,0,545,(((-14,-62),(-22,-60)),((15,-58),(13,-42))))
        for q,X in enumerate((215,520,850)):heart(g,X,1090-(q*20),(24+q*12)*pop(t,(25.2,25.6,26.05)[q],.3),(ROSE,GOLD,RED)[q],1,.1*sin(t*3+q))
    elif i==12: # bertanya khabar
        g.glow(540,1270,640,hx('9FBEFF'),.4)
        with P(g,540,1300,.025*sin(t*2),1.08*pop(t,27.0,.4)):
            phone(g);g.rr(-208,-393,416,120,44,hx('2F9F7C'));g.rr(-208,-320,416,50,0,hx('2F9F7C'));g.circ(-150,-316,34,MT);g.circ(-150,-314,20,SKIN);txt(g,'Mak',-60,-300,44,WHITE)
            k=pop(t,28.45,.25)
            if k>.02:
                with P(g,50,-150,0,k):g.rr(-140,-52,280,104,30,hx('BDEBCB'));txt(g,'Mak sihat?',0,16,46,INK)
            k=pop(t,29.1,.25)
            if k>.02:
                with P(g,-40,0,0,k):g.rr(-158,-62,316,124,30,hx('EADBC0'));txt(g,'Alhamdulillah,',0,-8,40,INK);txt(g,'sihat!',0,38,40,INK)
            elif t>28.75:g.rr(-190,-36,130,72,30,hx('EADBC0'));[g.circ(-160+q*34,0-8*max(0,sin(t*14-q)),10,hx('A08F7A')) for q in range(3)]
            k=pop(t,29.4,.3);heart(g,90,150,58*k,RED)
        for q in range(5):
            if t>27.5:p=((t*.6+q/5)%1);g.ring(540,1300,330+330*p,8,CREAM,.25*(1-p))
        suara(g,-20,1720,1100,1720,t,1,60,GOLD,1500,.12,11)
    elif i==13: # tarikh temu janji
        g.circ(540,1250,430,hx('FFF0C4'),.7)
        with P(g,540,1270,.02*sin(t*3),pop(t,29.8,.35)):
            g.rr(-338,-352,690,760,40,INK,.18);g.rr(-350,-370,700,760,40,CREAM);g.rr(-350,-370,700,150,40,RED);g.rr(-350,-280,700,60,0,RED);txt(g,'TEMU JANJI',0,-262,76,CREAM)
            for X in(-200,200):g.rr(X-14,-420,28,100,12,INK)
            for q in range(20):
                X,Y=-264+(q%5)*132,-140+(q//5)*132;h=q==12;g.rr(X-48,Y-48,96,96,18,hx('F1E1C2') if not h else GOLD);txt(g,str(q+8),X,Y+18,50,INK)
            p=eo((t-30.65)/.4);[c.new_path(),g.col(RED),c.set_line_width(15),c.arc(0,124,78,-pi/2,-pi/2+2*pi*p+.001),c.stroke()]
        k=pop(t,30.95,.3)
        if k>.02:
            with P(g,850,900,.22*sin(t*24)*exp(-2.2*(t-30.95)),k):g.path((-66,40),[(-50,10,-60,-70,0,-76),(60,-70,50,10,66,40)],GOLD);g.rr(-78,36,156,20,10,GOLD);g.circ(0,66,17,GOLD);g.circ(0,-82,12,GOLD)
    elif i==14: # temankan ayah mentua ke klinik
        g.glow(700,1200,600,hx('CFF5E4'),.4);ground(g,1700,hx('0A3B3E'))
        with P(g,760,1705,0,1):
            g.rr(-260,-560,520,560,14,hx('F2F6EE'));g.rr(-290,-590,580,60,14,hx('2F6B9A'));g.rr(-160,-500,320,92,18,hx('2F9F7C'));txt(g,'KLINIK',0,-432,70,WHITE);g.rr(-100,-330,200,330,8,hx('9FD3E8'));g.line([(0,-330),(0,0)],7,WHITE);[g.rr(X,-330,96,110,8,hx('BFE3F0')) for X in(-222,126)]
            g.circ(0,-650,62,WHITE);g.rr(-14,-692,28,84,5,RED);g.rr(-42,-664,84,28,5,RED)
        v=sm((t-31.0)/1.7);X=130+220*v;w=t*1.7 if v<1 else None
        abah(g,X+150,1775,570,(((-14,-62),(-21,-56)),((14,-58),(17,-42))),walk=w);suami(g,X-20,1785,620,(A0,((16,-64),(27,-60))),walk=w);g.line([(X+150+97,1540),(X+150+104,1772)],12,hx('8A5138'))
        if t>31.9:drift(g,t,X+70,1140,4,GOLD,31.9,45)
    elif i==15: # mendengar cerita ibu
        g.glow(540,1250,660,LITE,.35);ground(g,1700,hx('3A1440'));sofa(g,540,1745,1.2,hx('2F8F8C'));wsit(g,735,1690,590,MAK,MT,((-17,-34-4*sin(t*5)),(-26,-44-5*sin(t*5))));sit(g,330,1705,590,CORAL if 0 else hx('3FA8A4'),NAVY,1)
        with P(g,170,960,0,pop(t,33.3,.3)):
            g.circ(0,0,112,INK);g.circ(0,0,94,CREAM);[g.circ(76*cos(q*pi/6),76*sin(q*pi/6),5,INK) for q in range(12)];a=t*1.3;g.line([(0,0),(44*cos(a/6),44*sin(a/6))],12,INK);g.line([(0,0),(68*cos(a),68*sin(a))],8,RED)
        k=pop(t,34.05,.35);fikir(g,690,1030,300,190,k)
        if k>.02:
            with P(g,690,1030,0,k):rumahk(g,-50,100,.44,1);kelapa(g,150,104,.5,t);kid(g,96,112,120,co=RED,walk=t*2)
        for q,(X,Y,r) in enumerate(((760,1275,15),(735,1235,24))):g.circ(X,Y,r*k,CREAM)
    elif i==16: # cerita yang sama, masih mendengar
        g.glow(540,1300,600,hx('C9A0FF'),.35);ground(g,1700,hx('1B0F2E'));wsit(g,790,1720,560,MAK,MT,((-17,-34-4*sin(t*6)),(-26,-44-5*sin(t*6))));sit(g,270,1730,560,hx('3FA8A4'),NAVY,1)
        for q in range(3):
            k=pop(t,35.4+q*.5,.3)
            if k>.02:
                with P(g,(810,540,250)[q],(1130,950,1140)[q]+8*sin(t*3+q),(.05,0,-.05)[q],k*.95):
                    bubble(g,0,0,270,190,(CREAM,ROSE,GOLD)[q],1 if q==0 else -1);rumahk(g,-34,64,.27,1);kelapa(g,78,64,.3,t);g.circ(112,-88,44,INK);txt(g,f'{q+1}x',112,-72,44,CREAM)
        k=pop(t,36.95,.35)
        if k>.02:
            with P(g,530,1440,0,k):
                c.new_path();g.col(GOLD);c.set_line_width(18);c.arc(0,0,78,-2.2+t*2,2.6+t*2);c.stroke();a=2.6+t*2;g.poly([(78*cos(a)+34*cos(a),78*sin(a)+34*sin(a)),(44*cos(a),44*sin(a)),(78*cos(a)+46*cos(a+pi/2),78*sin(a)+46*sin(a+pi/2))],GOLD);heart(g,0,2,36,RED)
    elif i==17: # hadiah terindah
        stars(g,t,.6,44,1500);o=sm((t-38.65)/.4);g.glow(540,1330,(300+420*o),LITE,.8*o);halo(g,540,1330,t,o)
        k=pop(t,37.75,.4);sh=.05*sin(t*34)*(1-o)
        with P(g,540,1690,sh,k):
            if o>0:
                heart(g,0,-330-190*o,(165+8*sin(t*6))*o,RED)
                for e_ in(-1,1):g.ring(e_*42,-535,62*pop(t,39.45,.3),17,GOLD)
            g.rr(-230,-320,460,320,16,ROSE);g.rr(-40,-320,80,320,2,GOLD)
            with P(g,-318*o,-320-260*sin(pi*o)+150*o,-1.25*o):g.rr(-256,-70,512,86,16,mix(ROSE,WHITE,.25));g.rr(-40,-70,80,86,2,GOLD);[g.circ(s*66,-104,56,GOLD,1,1.2,.75) for s in(-1,1)];[g.circ(s*66,-104,26,hx('C98F1F'),1,1.2,.7) for s in(-1,1)];g.circ(0,-96,30,hx('E0A62E'))
        for q in range(12):
            p=(t-38.75)/1.2
            if 0<p<1:a=-pi*(q+.5)/12;bintang(g,540+560*eo(p)*cos(a),1330+560*eo(p)*sin(a),26*(1-p),1,t*2)
    elif i==18: # ibu bapa kita
        halo(g,540,1250,t,.8);g.glow(540,1300,600,LITE,.4);ground(g,1720,hx('4A1030'))
        k1,k2=pop(t,41.2,.35),pop(t,41.52,.35);b=pop(t,40.35,.35)
        with P(g,540,1740,0,b):
            with P(g,-135,0,0,.94+.06*k1):mak(g,0,0,790,A0,((14,-62),(18,-52)))
            with P(g,150,0,0,.94+.06*k2):abah(g,0,0,840,(((-14,-62),(-20,-50)),A1))
        heart(g,520,890,66*pop(t,41.8,.3)*(1+.06*sin(t*8)),GOLD)
        for q in range(8):flower(g,(70,170,270,820,920,1010,40,1040)[q],(1720,1760,1800,1800,1760,1720,1830,1830)[q],.6*pop(t,40.5+q*.05),(CREAM,GOLD,ROSE,RED)[q%4],.1*sin(t*2+q))
    elif i==19: # bingkai keluarga: ruang kosong diisi
        g.circ(540,1250,470,hx('FFF0C4'),.6);v=eo((t-43.95)/.5);k=pop(t,42.4,.35)
        with P(g,540,1270,.012*sin(t*2),k):
            g.rr(-442,-392,884,800,26,INK,.2);g.rr(-450,-410,900,800,26,hx('8A5138'));g.rr(-425,-385,850,750,18,GOLD);g.rr(-400,-360,800,700,8,hx('F7E6C4'));c.save();c.rectangle(-400,-360,800,700);c.clip();g.rr(-400,240,800,120,0,hx('D9B98A'))
            mak(g,-265,300,520);abah(g,-85,300,555);wife(g,95,300,500)
            if v<1:
                with A(g,.55*(1-v)):sil(g,lambda:suami(g,275,300,560),hx('A08F7A'),.8);tanya(g,275,-200,120,t,INK)
            if v>0:
                b_=60*abs(sin((t-44.45)*6))*exp(-4*(t-44.45)) if t>44.45 else 0;suami(g,275+420*(1-v),300-b_,560,(((-15,-62),(-22,-56)),((17,-74),(22,-92)) if t>44.7 else A1),walk=t*3 if v<.97 else None)
            c.restore()
            if t>44.6:heart(g,182,-282,36*pop(t,44.7,.3),RED);[g.line([(182+52*cos(a*pi/4),-282+52*sin(a*pi/4)),(182+(52+26*pop(t,44.75,.3))*cos(a*pi/4),-282+(52+26*pop(t,44.75,.3))*sin(a*pi/4))],9,RED,1-cl((t-45)/.3)) for a in range(8)]
    else: # penutup: bawah pokok rambutan, semua bersama
        g.circ(540,1080,250,hx('FFE9A8'),.9);g.glow(540,1080,700,LITE,.7);hill(g,1560,34,hx('8E3B5E'),.5);ground(g,1690,hx('4A1B4E'))
        pokokr(g,890,1730,1.5,t,16,45.0);rumahk(g,170,1650,.95,1,1);g.poly([(150,1690),(930,1690),(1040,1880),(40,1880)],hx('B5483A'),.9)
        mak(g,420,1780,500,A0,((14,-62),(20,-52)));abah(g,560,1780,540,(((-14,-62),(-19,-50)),((14,-62),(20,-54))));wife(g,280,1790,480,(A0,((14,-62),(21,-56))));suami(g,715,1790,560,(((-15,-64),(-23,-60)),A1));bungkus(g,850,1805,.62,t,0)
        drift(g,t,500,1200,8,RED,45.2,55)
        k=pop(t,46.0,.4);heart(g,500,1060,(92+5*sin(t*6))*k,RED)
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
