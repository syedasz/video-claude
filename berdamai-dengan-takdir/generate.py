"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=82.0;NF=2460
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(.1,1.75,'Apa pun jadi|dalam|*hidup *kau,'),(1.84,3.2,'*semua *orang|akan melalui|*kesakitan,'),(3.24,3.96,'bukan kau|*sorang saja.')]),
(4.15,'tenang','left',[(4.2,6.8,'Yang penting,|*jangan|*berputus *asa'),(6.82,8.6,'dengan setiap|*nikmat yang|*Allah bagi.')]),
(8.62,'tahu','left',[(8.66,10.1,'Itu saya cakap,|*ramai *orang'),(10.41,11.35,'dia tulis|kat *Threads:'),(11.37,12.6,'*berdamai|*dengan *takdir,'),(12.63,13.8,'*berdamai|*dengan *takdir.')]),
(13.82,'resah','left',[(13.85,15.0,'Tapi *tak *ramai|orang yang'),(15.03,16.05,'*mempraktikkan.')]),
(16.62,'malam','iris',[(16.72,18.5,'Apakah itu|*berdamai|*dengan *takdir?')]),
(18.52,'tahu','up',[(18.58,19.45,'Kalau kita|nak *sembang'),(19.46,20.7,'tentang|*berdamai|dengan *takdir ni,'),(20.86,21.66,'ada *dua|*elemen'),(21.68,23.3,'yang kita kena|*praktikkan.')]),
(23.52,'tenang','iris',[(23.61,23.96,'*Satu,'),(24.58,25.85,'belajar|*menerima'),(25.91,27.0,'*takdir|yang terjadi'),(27.05,28.2,'dengan *hati|yang *terbuka.')]),
(28.26,'senja','left',[(28.33,29.0,'Yang|*kedua,'),(29.07,30.6,'kena belajar|*bersangka|*baik'),(30.67,32.0,'dengan takdir|*seterusnya.')]),
(32.02,'resah','left',[(32.07,33.5,'Kalau kau|*ditinggalkan'),(33.88,35.28,'ataupun kau|*dikhianati'),(35.32,36.6,'oleh jantan|*tak *guna,')]),
(36.66,'malam','left',[(36.7,38.3,'bukannya kau|kena minta *doa|dekat *Allah,'),(38.32,40.05,'"Ya Allah,|*matikan *rasa|dalam hati aku ni."'),(40.1,40.5,'*Bukan.')]),
(40.92,'tenang','iris',[(41.02,42.5,'Cara dia,|kau kena belajar|*terima.')]),
(42.72,'malam','left',[(42.81,44.1,'walaupun|dalam keadaan|*sedih,'),(44.19,45.4,'walaupun|dalam keadaan|*sakit,'),(45.81,47.1,'walaupun|dalam keadaan|*kecewa.')]),
(47.42,'senja','iris',[(47.51,49.2,'Dan kau kena|*bersangka|*baik'),(49.21,50.8,'dengan takdir|*Allah|seterusnya.')]),
(50.82,'resah','left',[(50.85,53.1,'Kalaupun Allah|dah *pisahkan|kau'),(53.14,54.45,'daripada jantan|*tak *guna tu,')]),
(54.47,'sayang','iris',[(54.5,55.75,'itu satu bentuk|*rahmat,'),(55.8,56.6,'*kasih *sayang|*Allah.')]),
(56.82,'tahu','up',[(56.89,57.55,'Sebab Allah|*nampak'),(57.61,58.25,'dan Allah|*tahu.')]),
(58.32,'marah','left',[(58.41,60.65,'Kalau kau|*teruskan lagi|hubungan ni,'),(60.71,61.8,'silap-silap|kau akan *hilang'),(61.81,62.5,'*kewarasan|*akal.')]),
(64.12,'malam','iris',[(64.19,65.0,'So Allah|*nampak dah.'),(65.05,66.0,'Jadi Allah nak|*selamatkan|*kau.')]),
(66.34,'tenang','left',[(66.43,67.55,'Dan itulah|maksud saya'),(67.57,68.2,'*bersangka|*baik.')]),
(68.32,'malam','up',[(68.4,70.4,'*Bersangka *baik|dengan takdir|*seterusnya.'),(70.48,72.3,'*Pasti Allah|akan *aturkan')]),
(72.62,'sayang','left',[(72.74,73.95,'orang yang|jauh *lebih|*baik'),(74.0,75.5,'daripada orang|yang kau|*bertemu tu.')]),
(75.82,'senja','iris',[(75.92,76.9,'*Satu *hari|*nanti,'),(77.02,79.3,'barulah betul|kita *berdamai|dengan *takdir.'),(79.5,79.9,'*Amin.')])]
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
# ---- alat lukisan projek ini
JT=hx('4A4F66');KULIT_K=hx('A9A3B8')
LAUT={'malam':(hx('24408F'),hx('16296A'),hx('0B1742')),'tenang':(hx('3FBBA6'),hx('1C8A80'),hx('0C5558')),'tahu':(hx('4C86DE'),hx('2C5DB4'),hx('173A80')),'resah':(hx('5A5AA6'),hx('3A3A7C'),hx('1E2050')),'senja':(hx('F59A5B'),hx('B9486A'),hx('5C2358')),'sayang':(hx('E9718C'),hx('B03C66'),hx('6A1C46'))}
def ombak(g,y,t,amp,co,ph=0,f=150,sp=1.4):
    g.poly([(-90,2050)]+[(x,y+amp*(.7*sin(x/f+t*sp+ph)+.3*sin(x/(f*.43)-t*sp*1.3+ph*2))) for x in range(-90,1190,15)]+[(1170,2050)],co)
def naik(x,y,t,amp,ph=0,f=150,sp=1.4):
    q=lambda X:y+amp*(.7*sin(X/f+t*sp+ph)+.3*sin(X/(f*.43)-t*sp*1.3+ph*2));return q(x),(q(x+60)-q(x-60))/120
def hujan(g,t,a=.5,n=60,co=hx('BFD4FF')):
    for q in range(n):
        x=(q*173.3)%1240-60;y=780+((q*97.7+t*1300*(1+.3*(q%3)))%1180);g.line([(x,y),(x-10,y+44)],4,co,a)
def tanglung(g,x,y,k,on=1,t=0):
    g.glow(x,y,(210+14*sin(t*7))*k,hx('FFD98A'),.95*on);g.rr(x-17*k,y-24*k,34*k,48*k,8*k,mix(hx('5A5A70'),LITE,on));g.rr(x-21*k,y-32*k,42*k,10*k,3*k,INK);g.rr(x-21*k,y+22*k,42*k,10*k,3*k,INK)
def perahu(g,x,y,k,t,r=0,siapa='dia',lamp=1,hull=hx('9A4F34'),d=1,dayung=0,arm=((-17,-30),(-24,-36))):
    """perahu kecil; (x,y) = garis air"""
    with P(g,x,y,r,k):
        g.c.scale(d,1)
        g.line([(168,-30),(168,-235),(140,-262)],9,hx('5E3322'));tanglung(g,138,-222,.95,lamp,t)
        if siapa=='dia':wsit(g,-30,-8,330,PURP,ROSE,arm)
        elif siapa=='jt':g.man(-30,42,330,shirt=JT,pants=INK)
        elif siapa=='baik':
            g.man(-30,42,330,shirt=hx('F4EBD8'),pants=hx('F4EBD8'),arms=(((-15,-60),(-14,-44)),((15,-60),(4,-64))));g.rr(-60,-290,60,30,8,INK)
        elif siapa=='orang':g.man(-30,42,300,shirt=TEAL,pants=NAVY)
        if dayung:
            for e in(0,1):b=sin(t*2.4+e*.4)*.22;xx=-70+e*120;g.line([(xx,-34),(xx-120*cos(.75+b),-34+150*sin(.75+b))],11,mix(KAYU,WHITE,.25));g.circ(xx-126*cos(.75+b),-34+158*sin(.75+b),22,mix(KAYU,WHITE,.25),1,.8,1.4)
        g.path((-225,-62),[(-120,-34,120,-34,232,-74),(212,0,170,58,110,64),(-110,64),(-170,58,-208,0,-225,-62)],hull);g.path((-225,-62),[(-120,-34,120,-34,232,-74),(228,-52),(120,-12,-120,-12,-218,-40)],mix(hull,WHITE,.28));g.line([(-190,14),(-60,26),(80,26),(196,10)],5,mix(hull,INK,.3))
def terapung(g,x,y,k,t,amp,ph,**z):
    a,b=naik(x,y,t,amp,ph);perahu(g,x,a-34*k,k,t,b*.75,**z)
def laut(g,k,y,t,amp,lap=0):
    """lap 0 = belakang perahu, 1 = depan perahu"""
    c=LAUT[k]
    if lap==0:ombak(g,y-46,t,amp*.7,c[0],2.1,190,1.0);ombak(g,y,t,amp,c[1],0)
    else:ombak(g,y+62,t,amp*.9,mix(c[1],c[2],.55),1.3,170,1.7);ombak(g,y+190,t,amp*.8,c[2],.4,210,1.2)
def mentari(g,x,y,r,t,a=1):
    halo(g,x,y,t,.9*a,14,1500);g.glow(x,y,r*4,LITE,.8*a);g.circ(x,y,r,hx('FFF1BE'))
def pantul(g,x,y,t,n=7,co=LITE):
    for q in range(n):w=(150-q*13)*(1+.18*sin(t*3+q));g.rr(x-w/2+9*sin(t*2+q*1.4),y+q*34,w,10,5,co,.6-.06*q)
def retak(g,x,y,r,v,co=RED,t=0):
    """hati terbelah; v 0..1"""
    c=g.c;Z=[(0,-.45),(.12,-.2),(-.12,.1),(.1,.4),(0,1.1)]
    for e in(-1,1):
        with P(g,x+e*r*.34*v,y+r*.08*v,e*.2*v,1):
            c.save();c.new_path();[c.line_to(a*r,b*r) for a,b in Z];c.line_to(e*r*1.5,r*1.3);c.line_to(e*r*1.5,-r*1.3);c.line_to(0,-r*1.3);c.close_path();c.clip();heart(g,0,0,r,co,1,0,e<0);c.restore()
def kotakno(g,x,y,k,s,co=GOLD):
    if k>.01:
        with P(g,x,y,0,k):g.circ(5,8,62,INK,.25);g.circ(0,0,62,co);txt(g,s,0,28,80,INK)
def lebar(g,s,z):g.c.select_font_face(F,0,1);g.c.set_font_size(z);return g.c.text_extents(s)[4]
def dayungb(g,x,y,k,r,t,t0,lab,co):
    """dayung besar berlabel"""
    if k>.01:
        with P(g,x,y,r,k):
            W_=mix(KAYU,WHITE,.3);g.line([(0,-330),(0,250)],34,W_);g.rr(-60,-362,120,34,17,KAYU);g.path((-28,180),[(-96,240,-104,420,-70,520),(-40,566,40,566,70,520),(104,420,96,240,28,180)],co);g.line([(0,230),(0,520)],7,mix(co,INK,.2))
        K=pop(t,t0+.3);w=lebar(g,lab,50)/2+36;x+=-30 if x<540 else 30
        with P(g,x,1180,0,max(K,.01)):g.rr(-w+5,-41,2*w,96,30,INK,.25);g.rr(-w,-48,2*w,96,30,CREAM);txt(g,lab,0,18,50,INK)
def pangkah(g,x,y,k):
    if k>.01:
        with P(g,x,y,0,k):
            for e in(-1,1):g.line([(-150*e,-150),(150*e,150)],58,CREAM)
            for e in(-1,1):g.line([(-150*e,-150),(150*e,150)],38,RED)
def telefon(g,x,y,k,t):
    c=g.c
    with P(g,x,y,.02*sin(t*2),k):
        g.rr(-292,-512,620,1064,70,INK,.25);g.rr(-310,-530,620,1060,70,INK);g.rr(-284,-504,568,1008,48,hx('F6F1E6'));c.save();c.new_path();c.rectangle(-284,-470,568,974);c.clip()
        sc=118*max(0,t-10.2);cs=(ROSE,TEAL,GOLD,BLUE,PURP)
        for q in range(9):
            Y=-440+q*236-sc
            if Y>560 or Y<-760:continue
            k2=back((t-8.7-q*.16)/.35)
            with P(g,0,Y+100,0,max(k2,.01)):
                g.rr(-258,-100,516,212,26,WHITE);g.circ(-204,-48,32,cs[q%5]);g.circ(-204,-56,12,CREAM);g.circ(-204,-30,20,CREAM,1,1,.6);g.rr(-156,-62,170,18,9,hx('C9C4D4'))
                txt(g,'berdamai dengan takdir',-4,30,37,INK);heart(g,-216,80,15,RED,1,0,0);g.rr(-190,72,60,14,7,hx('D9D4E2'));g.circ(-96,79,13,hx('D9D4E2'));g.rr(-74,72,60,14,7,hx('D9D4E2'))
        c.restore();g.rr(-70,-492,140,26,13,INK)
def kusut(g,x,y,k,v,co,t):
    """benang kusut di atas kepala"""
    n=int(240*v)
    if n>2:g.line([(x+k*(150*sin(q*.21+.3)*cos(q*.047)+40*sin(q*.5)),y+k*(110*cos(q*.17)*sin(q*.061+1)+34*cos(q*.43+t))) for q in range(n)],8,co)
def titis(g,x,y,k,co=hx('8CC8F4'),a=1):g.path((x,y-22*k),[(x+4*k,y-8*k,x+15*k,y,x+15*k,y+10*k),(x+15*k,y+30*k,x-15*k,y+30*k,x-15*k,y+10*k),(x-15*k,y,x-4*k,y-8*k,x,y-22*k)],co,a)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # semua orang melalui kesakitan: satu perahu, kemudian ramai
        stars(g,t,.5,30,1150);v=sm((t-1.75)/1.1);c.save();z=1.38-.38*v;c.translate(540,1400);c.scale(z,z);c.translate(-540,-1400)
        ombak(g,1180,t,16,mix(LAUT['malam'][0],hx('8FA3E0'),.12),3,190,1);k=sm((t-1.9)/.5)
        for q,(X,Y,K,h) in enumerate(((180,1205,.30,TEAL),(470,1195,.26,GOLD),(790,1208,.31,CORAL),(980,1200,.24,PURP))):
            if k>0:
                with A(g,cl((t-1.85-q*.14)/.3)):terapung(g,X,Y,K,t+q,12,q,siapa=('orang','dia')[q%2],hull=h)
        laut(g,'malam',1290,t,24)
        for q,(X,Y,K) in enumerate(((150,1345,.50),(925,1335,.54))):
            if t>2.2+q*.2:
                with A(g,cl((t-2.2-q*.2)/.3)):terapung(g,X,Y,K,t+q*2,20,q*2,siapa=('dia','orang')[q%2],hull=(hx('4F6FA8'),hx('5F8F78'))[q])
        ombak(g,1440,t,24,mix(*LAUT['malam'][1:],.3),1.0);terapung(g,540,1560,1.12,t,26,1.0,siapa='dia');ombak(g,1625,t,24,LAUT['malam'][2],2.2);c.restore();hujan(g,t,.34,56)
    elif i==1: # jangan putus asa: tunas tumbuh di tanah merekah
        v=sm((t-5.0)/2.6);g.glow(540,1250,300+360*v,LITE,.35+.4*v);ground(g,1590,hx('7A4A36'));ground(g,1602,hx('5D3529'))
        for X,Y,r in((180,1680,1),(420,1760,-1),(760,1700,1),(930,1800,-1),(300,1850,1),(620,1860,1)):
            with A(g,1-.55*v):g.line([(X-70,Y),(X-20,Y+14*r),(X+15,Y-12),(X+80,Y+12*r)],8,hx('3A1F1A'))
        H_=470*v;sw=14*sin(t*1.8)*v;pt=lambda f:(540+sw*f*f+26*sin(f*3)*v,1596-H_*f);g.line([pt(q/12) for q in range(13)],20,hx('3FA86C'))
        for q,(f,e_) in enumerate(((.28,1),(.45,-1),(.63,1),(.8,-1))):
            K=pop(t,5.5+q*.42,.5);x,y=pt(f)
            if K>0:
                with P(g,x,y,e_*-.35+.05*sin(t*2+q),K):g.path((0,0),[(e_*40,-70,e_*130,-70,e_*170,-20),(e_*120,20,e_*40,26,0,0)],hx('6CC070') if q%2 else hx('4FB878'));g.line([(e_*8,-4),(e_*130,-26)],5,hx('2F8F5C'))
        if t>7.2:x,y=pt(1);flower(g,x,y-10,2.0*pop(t,7.2,.5),ROSE,.1*sin(t*2),0)
        for q in range(12):
            d=(t*.5+q*.137)%1;X=130+(q*233)%830
            if t>6.6:g.glow(X,840+720*d,42,LITE,.9*sin(pi*d));g.circ(X,840+720*d,10,GOLD,sin(pi*d))
    elif i==2: # ramai orang tulis: berdamai dengan takdir
        g.glow(540,1300,620,LITE,.28);telefon(g,540,1360,.98*(.5+.5*back((u+.1)/.4)),t);drift(g,t,960,1500,4,RED,11.4,90)
    elif i==3: # tak ramai yang mempraktikkan
        ground(g,1640,hx('171A3E'));v=sm((t-15.0)/.5)
        for q in range(5):
            X=(120,300,780,960,480)[q];s=(480,520,520,480,0)[q]
            if s:
                with A(g,1-.45*v):
                    (g.man(X,1640+q%2*30,s,shirt=hx('5E608C'),pants=hx('34365E'),arms=(REACH,((13,-60),(5,-66)))) if q%2 else ibu(g,X,1640+q%2*30,s,hx('5E608C'),hx('8184B0'),((-15,-58),(-13,-42)),((13,-58),(5,-64))));g.rr(X+4,1640+q%2*30-s*.72,34,54,6,hx('BFE3F7'),.9)
        g.glow(540,1420,560*v+1,LITE,.75*v);ibu(g,540,1770-40*v*0,690,PURP,ROSE,((-15,-60),(-22,-66)),((15,-60),(18,-74)) if v>.3 else ((15,-58),(13,-42)))
        if v>.3:tanglung(g,540+18*6.9+14,1770-.74*690+30,1.35*pop(t,15.12),1,t)
    elif i==4: # apakah itu? perahu dalam kabus
        g.glow(540,1060,420,LITE,.3);k=pop(t,16.75,.45);txt(g,'?',540,1130+10*sin(t*3),380*max(k,.01),mix(CREAM,GOLD,.25));laut(g,'malam',1430,t,46);terapung(g,540,1490,1.1,t,46,0);laut(g,'malam',1430,t,46,1)
        for q in range(4):cloud(g,(q*380+t*60*(1 if q%2 else -1))%1500-200,1300+q*150,.9,hx('8FA3E0'),.16)
    elif i==5: # dua elemen = dua dayung
        if t<20.8:
            g.glow(540,1150,460,LITE,.45);laut(g,'tahu',1420,t,28);terapung(g,540+30*sin(t),1480,1.5,t,28,0,dayung=0);laut(g,'tahu',1420,t,28,1)
        else:
            v=sm((t-21.9)/.5);halo(g,540,1300,t,.8);dayungb(g,330,1270,pop(t,20.92)*.98,-.10-.12*v,t,20.92,'TERIMA',TEAL);dayungb(g,750,1270,pop(t,21.2)*.98,.10+.12*v,t,21.2,'SANGKA BAIK',CORAL);kotakno(g,330,880,pop(t,21.0),'1');kotakno(g,750,880,pop(t,21.3),'2',ROSE)
    elif i==6: # hati yang terbuka
        v=sm((t-27.3)/.8);p=1+.04*sin(t*5)*(1-v);g.glow(540,1330,350+420*v,LITE,.25+.7*v);halo(g,540,1330,t,1.3*v)
        if v<.02:heart(g,540,1330,330*p,RED)
        else:
            heart(g,540,1330,330,hx('8E1F2A'),1,0,0);heart(g,540,1335,292,hx('FFE9A8'),1,0,0)
            c.save();c.translate(540,1330);c.scale(330,330);c.new_path();c.move_to(0,-.38);c.curve_to(.12,-.95,1.02,-.92,1,-.2);c.curve_to(.98,.35,.35,.6,0,.98);c.curve_to(-.35,.6,-.98,.35,-1,-.2);c.curve_to(-1.02,-.92,-.12,-.95,0,-.38);c.restore()
            for e_ in(-1,1):
                c.save();c.translate(540+e_*330,1330);c.scale(max(.12,1-.88*v),1+.06*v);c.translate(-540-e_*330,-1330);c.new_path();c.rectangle(540 if e_>0 else 100,900,440,900);c.clip();heart(g,540,1330,330,RED,1,0,0);c.restore()
            for q in range(9):d=((t-27.3)*.6+q/9)%1;b=q*2.4;g.circ(540+420*d*cos(b),1330+420*d*sin(b)*.9-120*d,11,GOLD,sin(pi*d)*v)
            ibu(g,540,1530,330*sm((t-27.6)/.4)+1,PURP,ROSE,((-15,-66),(-26,-76)),((15,-66),(26,-76)))
        if v<.5:
            a=1-2*v;lk=sm((t-26.2)/.5);g.ring(540,1318-lk*36,54,20,hx('C9CEDD'),a);g.rr(470,1330,140,118,20,GOLD,a);g.circ(540,1378,17,INK,a);g.line([(540,1380),(540,1412)],11,INK,a)
            if 24.6<t<26.4:s=sm((t-24.7)/.9);X=940-330*s;g.ring(X+150,1385,40,18,CREAM);g.line([(X+110,1385),(X-28,1385)],18,CREAM);[g.line([(X-20+z*34,1385),(X-20+z*34,1420)],16,CREAM) for z in range(2)]
        kotakno(g,190,900,pop(t,23.6)*1.25,'1')
    elif i==7: # bersangka baik dengan takdir seterusnya
        v=sm((t-29.8)/1.3);mentari(g,540,1240-120*v,130,t,.35+.65*v)
        for e_ in(-1,1):cloud(g,540+e_*(120+330*v),1080,1.0,mix(hx('8C6A8E'),CREAM,.35*v),.95);cloud(g,540+e_*(40+420*v),1190,.8,mix(hx('745878'),CREAM,.3*v),.95)
        laut(g,'senja',1360,t,20);pantul(g,540,1390,t,6);terapung(g,540,1520-30*v,1.0,t,20,0);laut(g,'senja',1400,t,20,1);kotakno(g,190,900,pop(t,28.6)*1.25,'2',ROSE)
    elif i==8: # ditinggalkan / dikhianati
        ground(g,1700,hx('1A1C44'));g.glow(300,1300,420,LITE,.22);s=max(0,t-32.3);X=560+s*95;wk=t*1.7;v=sm((t-34.4)/.35)
        g.man(X,1790-5*abs(sin(wk*pi)),640,1,shirt=JT,pants=INK,walk=wk,lean=.03);ibu(g,270,1800,610,PURP,ROSE,((-15,-60),(-14,-46)),((15,-62),(27,-64)) if t<34.4 else ((12,-60),(3,-68)))
        if t<34.4:heart(g,450,1130+6*sin(t*4),82,RED)
        else:retak(g,450,1130+60*sm((t-34.4)/1.5),88*(1+.25*exp(-6*(t-34.4))),v,mix(RED,hx('7A7488'),.35*v))
        for q in range(4):
            if t>34.9:d=(t*.8+q*.25)%1;titis(g,232+q%2*66,1290+300*d,1.0,hx('8CC8F4'),(1-d)*.9)
        for q in range(6):x=X-140-q*70;g.circ(x,1812+8*(q%2),9,CREAM,.35*(1-q/6)) if x>380 else None
    elif i==9: # bukannya minta matikan rasa
        bulan(g,860,900,56);stars(g,t,.5,30,1250);ground(g,1700,hx('070B1C'));v=sm((t-38.6)/1.2);x_=pop(t,40.1,.3)
        ibu(g,330,1800,680,PURP,ROSE,((-16,-62),(-13,-76)),((16,-62),(13,-76)))
        for q in range(3):g.circ(470+q*52,1240-q*44,12+q*8,CREAM,.9)
        g.circ(760,1210,226,CREAM);p=1+.06*sin(t*6)*(1-v);g.glow(760,1210,200,hx('FF9F8F'),.6*(1-v));heart(g,760,1215,118*p,mix(RED,hx('9A96A8'),v),1,0,v<.7)
        with P(g,760,1090,.08*sin(t*7)*(1-v),1-.98*v):g.path((0,-86),[(40,-40,42,0,0,14),(-42,0,-40,-40,0,-86)],GOLD);g.path((0,-44),[(20,-20,20,0,0,8),(-20,0,-20,-20,0,-44)],hx('FF8A3D'))
        if v>.8:[g.circ(760+18*sin(t*3+q),1060-q*30,14+q*4,hx('B9B4C6'),.5-.12*q) for q in range(3)]
        pangkah(g,760,1210,x_)
    elif i==10: # belajar terima: dua tapak tangan menyambut
        s=back((t-41.0)/.5);g.glow(540,1330,560,LITE,.75);halo(g,540,1300,t,.8);v=sm((t-42.0)/.5)
        yh=1010+250*sm((t-41.0)/.9);heart(g,540,yh,128,RED);g.line([(540,yh-46),(556,yh-20),(526,yh+8),(552,yh+44),(540,yh+88)],9,mix(hx('8E1F2A'),GOLD,v))
        if v>0:g.glow(540,yh,240*v,LITE,.6)
        for e_ in(1,-1):tangan(g,540-e_*(120+500*(1-min(s,1))),1500+6*sin(t*2),1.25,e_,PURP,-e_*.10)
        g.poly([(-90,1900),(1170,1900),(1170,2050),(-90,2050)],LAUT['tenang'][2],.0)
    elif i==11: # sedih, sakit, kecewa
        cloud(g,540+16*sin(t),950,.85,hx('5F6EA8'),.9);hujan(g,t,.30,50);j=0 if t<44.15 else 1 if t<45.7 else 2;wajah(g,540,1420,1.12,(.18,.10,.14)[j],(0,-1,1)[j],t)
        for e_ in(-1,1):d=(t*.7+(e_>0)*.45)%1;titis(g,540+e_*66,1440+170*d,1.25,hx('8CC8F4'),1-d*.8)
        K=pop(t,(43.77,45.03,46.63)[j]);X,Y=885,1190
        if K>0:
            with P(g,X,Y,.05*sin(t*4),K):
                g.circ(6,10,120,INK,.25);g.circ(0,0,120,CREAM)
                if j==0:titis(g,0,-12,3.0,BLUE)
                elif j==1:
                    heart(g,0,2,74,RED,1,0,0)
                    with P(g,0,0,-.6):g.rr(-78,-20,156,40,18,hx('F2C9A0'));g.rr(-24,-20,48,40,4,hx('E3AE7E'))
                else:retak(g,0,0,72,.8,hx('8A7F9C'))
    elif i==12: # sangka baik pada takdir Allah
        v=sm((t-47.5)/2.6);mentari(g,800,1200-150*v,110,t,.5+.5*v);hill(g,1370,18,hx('C9566A'),1.0,300);laut(g,'senja',1390,t,22);pantul(g,800,1410,t,5);terapung(g,250+240*sm((t-47.4)/3.6),1480,1.2,t,22,0,dayung=1);laut(g,'senja',1400,t,22,1)
        for q in range(4):X=(q*150+t*55)%1300-100;Y=930+q%2*50+14*sin(t*2+q);f=14*sin(t*7+q);g.line([(X-30,Y-f),(X,Y),(X+30,Y-f)],7,CREAM)
    elif i==13: # tali terputus, perahunya hanyut ke ribut
        s=sm((t-52.3)/.25);d_=max(0,t-52.3);cloud(g,890,930,1.1,hx('2A2C55'),.95);g.glow(230,1180,420,LITE,.25+.45*s)
        if d_>0 and (t*1.7)%1<.13:g.line([(1010,960),(980,1020),(1020,1028),(985,1100)],11,GOLD)
        laut(g,'resah',1430,t,34);X1=300-20*s;X2=760+min(190,70*d_);y1=naik(X1,1480,t,34)[0];y2=naik(X2,1480,t,34)[0]
        terapung(g,X2,1480,.92,t,34,0,siapa='jt',hull=hx('4A4560'),lamp=.0,d=1);terapung(g,X1,1480,.92,t,34,0)
        a,b=(X1+205,y1-92),(X2-200,y2-88)
        if s<.02:g.line([a,((a[0]+b[0])/2,(a[1]+b[1])/2+28),b],13,hx('E9C48E'))
        else:g.line([a,(a[0]+34,a[1]+50+20*sin(t*6))],13,hx('E9C48E'));g.line([b,(b[0]-24,b[1]+56)],13,hx('E9C48E'));[g.line([(a[0]+45+30*cos(q),a[1]+30*sin(q)),(a[0]+45+(30+70*s)*cos(q),a[1]+(30+70*s)*sin(q))],8,GOLD,cl(1-d_*2)) for q in range(0,7)]
        laut(g,'resah',1430,t,34,1)
        with A(g,.8):c.save();c.rectangle(700,700,460,1300);c.clip();hujan(g,t,.5,50);c.restore()
    elif i==14: # rahmat: hujan cahaya dan bunga
        g.glow(540,1250,640,LITE,.6);halo(g,540,860,t,.9);ground(g,1700,hx('531436'))
        for q in range(9):K=pop(t,54.7+q*.13,.45);flower(g,90+q*114,1730+(q%3)*46,.95*K,(ROSE,CREAM,GOLD)[q%3],.08*sin(t*2+q)) if K>0 and not 3<q<5 else None
        ibu(g,540,1790,690,PURP,ROSE,((-16,-68),(-27,-80)),((16,-68),(27,-80)))
        for q in range(26):d=(t*.55+q*.137)%1;X=70+(q*163)%950;titis(g,X,820+820*d,.95,GOLD,sin(pi*d));
        k=pop(t,55.85)
        if k>0:heart(g,540,955-8*sin(t*4),78*k*(1+.05*sin(t*7)),RED)
    elif i==15: # peta dari atas: dua jalan
        with P(g,540,1340,-.02,.6+.4*back((u+.1)/.35)):
            g.rr(-416,-476,860,980,30,INK,.25);g.rr(-430,-490,860,980,30,hx('F3E3BF'));[g.line([(X,-490),(X,490)],4,hx('E0CB9C')) for X in(-143,143)]
            J=[(0,400),(0,230),(-30,120)];Ka=J+[(-150,20),(-250,-90),(-250,-230)];Kb=J+[(90,30),(210,-60),(190,-190),(250,-300)]
            for L in(Ka,Kb):g.line(L,46,hx('D9BD86'))
            v=cl((t-57.0)/.9);n=len(Kb)-1;f=v*n;z=min(int(f),n-1);p_=(Kb[z][0]+(Kb[z+1][0]-Kb[z][0])*(f-z),Kb[z][1]+(Kb[z+1][1]-Kb[z][1])*(f-z));g.line(Kb[:z+1]+[p_],26,hx('2F9F7C'))
            cloud(g,-250,-300,.55,hx('4A4560'));g.line([(-240,-260),(-268,-205),(-232,-205),(-262,-145)],12,GOLD);k=pop(t,57.25);[g.line([(-250-44*e_*k,-60-44*k),(-250+44*e_*k,-60+44*k)],20,RED) for e_ in(-1,1)] if k>0 else None
            g.glow(250,-330,190,GOLD,.9*v);g.circ(250,-330,58,GOLD);[g.line([(250+76*cos(q*pi/4+t),-330+76*sin(q*pi/4+t)),(250+102*cos(q*pi/4+t),-330+102*sin(q*pi/4+t))],10,GOLD) for q in range(8)]
            ibu(g,0,440,230);[tree(g,X,Y,.24,t,hx('6CB070')) for X,Y in((-320,330),(300,330),(330,120),(-330,150))]
    elif i==16: # diteruskan: fikiran makin kusut
        v=cl((t-58.5)/4.2);g.glow(540,1500,520,hx('FFB08A'),.3);wajah(g,540,1500,1.0,.12,0,t);kusut(g,540,1010,1.55+.25*v,.08+.92*v,CREAM,t);kusut(g,540,1010,1.2+.3*v,.9*v,GOLD,t+2)
    elif i==17: # cahaya menyelamatkan perahu dalam ribut
        cloud(g,250,930,.9,hx('27356E'),.95);cloud(g,620,910,.7,hx('1D2858'),.95);v=sm((t-64.9)/.6);amp=52-24*v;laut(g,'malam',1430,t,amp)
        g.path((800,1480),[(820,1370,900,1340,1000,1350),(1180,1360),(1180,1500)],hx('0B1026'));g.poly([(880,1360),(1000,1360),(976,1000),(904,1000)],CREAM);[g.poly([(904-4*q*2.0-3,1080+q*110),(976+8*q+3,1080+q*110),(980+8*q+3,1130+q*110),(900-8*q-3,1130+q*110)],RED) for q in range(3)];g.rr(890,925,100,76,8,hx('3A4468'));g.poly([(876,928),(1004,928),(940,868)],RED);g.glow(940,962,230,LITE,1);g.circ(940,962,24,WHITE)
        X=330;Y=naik(X,1490,t,amp)[0];T_=mix((200,820,0),(X,Y-120,0),v);dx,dy=T_[0]-940,T_[1]-962;m=(dx*dx+dy*dy)**.5;nx,ny=-dy/m,dx/m;w=190
        g.poly([(940+nx*10,962+ny*10),(T_[0]+dx*.35+nx*w,T_[1]+dy*.35+ny*w),(T_[0]+dx*.35-nx*w,T_[1]+dy*.35-ny*w),(940-nx*10,962-ny*10)],LITE,.34)
        terapung(g,X,1490,1.05,t,amp,0,lamp=.3+.7*v,arm=((-17,-34),(-24,-50)) if v>.5 else ((-17,-30),(-24,-36)));laut(g,'malam',1430,t,amp,1);hujan(g,t,.42*(1-.6*v),50)
        if v>.8:g.glow(X,Y-120,300,LITE,.5)
    elif i==18: # awan beralih, matahari muncul
        v=sm((t-67.4)/.6);mentari(g,540,1130,170,t,.2+.8*v);cloud(g,540-560*v,1150,1.45,mix(hx('5D7C84'),WHITE,.5*v),1);cloud(g,560+520*v,1230,1.2,mix(hx('4B6A74'),WHITE,.5*v),1);laut(g,'tenang',1530,t,16);pantul(g,540,1560,t,5);terapung(g,540,1590,.8,t,16,0,dayung=0);laut(g,'tenang',1530,t,16,1)
    elif i==19: # bintang disusun menjadi laluan
        v=sm((t-70.4)/1.1);stars(g,t,.6,44,1300);L=[(150,1280),(250,1200),(380,1100),(520,1140),(650,1040),(780,1080),(880,960)];R=[(160,900),(700,850),(110,1220),(930,1220),(420,890),(560,1300),(300,1010)]
        Q=[(a+(p-a)*v+10*sin(t*1.3+q)*(1-v),b+(r-b)*v) for q,((a,b),(p,r)) in enumerate(zip(R,L))]
        if v>.05:g.line(Q[:max(2,int(1+6*cl((t-70.7)/1.0)+.999))],7,LITE,.75*v)
        for q,(X,Y) in enumerate(Q):
            r=(20+5*sin(t*4+q))*(1+.5*v);g.glow(X,Y,r*4,LITE,.8);g.poly([(X+(r if z%2==0 else r*.42)*cos(z*pi/5-pi/2),Y+(r if z%2==0 else r*.42)*sin(z*pi/5-pi/2)) for z in range(10)],GOLD)
        laut(g,'malam',1480,t,18);terapung(g,330,1545,1.05,t,18,0,dayung=0);laut(g,'malam',1480,t,18,1)
        if t>71.6:g.glow(880,960,260*pop(t,71.6),LITE,.8)
    elif i==20: # orang yang jauh lebih baik
        v=sm((t-72.7)/1.9);g.glow(620,1100,560,LITE,.55);g.circ(560,1130,120,hx('FFF1BE'));laut(g,'sayang',1420,t,18);pantul(g,560,1440,t,3)
        terapung(g,1300-445*v,1470,.92,t,18,0,siapa='baik',hull=hx('F2C14E'),d=-1);terapung(g,280,1470,.92,t,18,0,arm=((-17,-30),(-24,-36)));laut(g,'sayang',1420,t,18,1)
        if t>74.4:heart(g,560,900-8*sin(t*4),80*pop(t,74.4),RED);drift(g,t,560,960,5,ROSE,74.6,30)
    else: # berdamai: laut tenang, matahari terbit
        v=sm((t-76.0)/3.2);mentari(g,540,1230-170*v,140,t,1);hill(g,1370,16,hx('D7646A'),.4,260)
        for q in range(5):X=(q*170+t*48)%1350-120;Y=900+q%3*46+12*sin(t*2+q);f=14*sin(t*6+q);g.line([(X-28,Y-f),(X,Y),(X+28,Y-f)],7,CREAM)
        laut(g,'senja',1390,t,9);pantul(g,540,1410,t,6);k=sm((t-79.4)/.4);terapung(g,540,1500,1.3,t,9,0,arm=((-17,-34),(-20,-50)) if k>.5 else ((-17,-30),(-24,-36)));laut(g,'senja',1400,t,9,1)
        for q in range(8):d=((t-75.8)*.35+q/8)%1;g.circ(120+(q*131)%860,1650-560*d,8,LITE,sin(pi*d)*.9)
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
