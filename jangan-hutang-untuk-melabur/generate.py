"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=42.0;NF=1260
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(-1.5,-.1,'*Untung|belum pasti...'),(2.0,3.7,'tapi *hutang,|*sudah *pasti.')]),
(4.4,'senja','left',[(4.48,6.1,'Bila kita|*berhutang|untuk melabur,')]),
(6.45,'tahu','left',[(6.53,7.5,'kita mula|*mendaki...'),(7.93,9.0,'dengan *batu|di *bahu.')]),
(9.53,'tenang','left',[(9.61,10.5,'Kalau pelaburan|*naik,'),(10.93,12.5,'ansuran *tetap|perlu dibayar.')]),
(12.94,'marah','left',[(13.02,13.95,'Kalau pelaburan|*turun,'),(14.37,15.4,'ansuran|*tetap *datang.')]),
(15.79,'malam','up',[(15.87,16.6,'*Bulan|*depan...'),(17.01,18.0,'dan bulan|*seterusnya.')]),
(18.45,'resah','left',[(18.54,20.3,'Yang menanggung|*bukan *kita|*seorang.')]),
(20.66,'malam','left',[(20.74,21.9,'*Pasangan|turut risau.')]),
(22.28,'resah','left',[(22.37,23.35,'*Anak|turut terasa.')]),
(23.8,'tenang','iris',[(23.88,25.7,'Jadi, *jangan|*terburu-buru.')]),
(26.1,'senja','left',[(26.19,27.9,'*Langsaikan|*hutang yang|membebankan.')]),
(28.24,'rumah','left',[(28.32,29.7,'*Kumpul|sedikit|demi sedikit.')]),
(30.12,'tahu','left',[(30.2,31.1,'*Faham|*dulu,'),(31.3,32.0,'baru|*melabur.')]),
(32.37,'tenang','iris',[(32.45,33.0,'Biar|*lambat...'),(33.4,34.4,'asalkan|*ringan.')]),
(34.83,'malam','left',[(34.91,36.95,'Kerana sampai|ke *puncak|tak bermakna...')]),
(37.39,'resah','up',[(37.47,39.25,'kalau *keluarga|tertinggal|di belakang.')]),
(39.75,'rumah','iris',[])]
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
ANAK=CORAL;HIJAU=hx('3FA86C');TANAH=hx('7A4A30');GONI=hx('D8B483');HUJAN=hx('9DB4EE')
TEPI=((-15,-60),(-14,-44));TEPI2=((15,-60),(14,-44))
def ayah(g,x,y,h,arms=(TEPI,TEPI2),lean=0,walk=None):
    g.man(x,y,h,1,shirt=TEAL,pants=hx('3B3350'),arms=arms,lean=lean,walk=walk)
    with P(g,x,y,lean,h/100):g.rr(-9.4,-103.5,18.8,9.5,2.4,hx('15131F'))
def syiling(g,x,y,r,s=1,a=1,rot=0):
    with P(g,x,y,rot,1):
        g.circ(0,0,r,hx('C98A1E'),a,max(abs(s),.14));g.circ(0,0,r*.84,GOLD,a,max(abs(s),.12))
        if abs(s)>.5 and r>26:
            with P(g,0,0,0,abs(s),1):txt(g,'RM',0,r*.25,r*.72,hx('A8701A'),a)
def meja(g,y,co=KAYU):
    g.rr(60,y,960,54,16,mix(co,WHITE,.14));g.rr(90,y+50,900,26,4,mix(co,INK,.2));[g.rr(X,y+60,52,420,6,mix(co,INK,.1)) for X in(130,898)]
def pokok(g,x,y,k,v,t,rot=0,duit=5):
    """pokok pelaburan; v = pertumbuhan 0..1"""
    if v<=0:return
    with P(g,x,y,rot+.015*sin(t*1.7),k):
        h=430*v;g.path((-20*v-5,0),[(-10,-h*.4,-9,-h*.7,-5,-h),(6,-h),(9,-h*.7,10,-h*.4,20*v+5,0)],TANAH)
        if v<.72:
            for e in(-1,1):
                with P(g,0,-h,e*.5,(.5+v)*1.1):g.path((0,0),[(e*20,-60,e*90,-70,e*120,-40),(e*90,0,e*40,14,0,0)],HIJAU)
        if v>.45:
            w=sm((v-.4)/.6)
            for X,Y,R in((-100,-20,88),(100,-16,92),(0,-110,118),(-46,-10,80),(56,-60,84)):g.circ(X*w,-h+Y*w,R*w,mix(HIJAU,INK,.14) if R<90 else HIJAU)
            for q in range(duit):a=q*2*pi/max(duit,1)+.4;syiling(g,92*w*cos(a),-h-46*w+74*w*sin(a),30*w,1)
def palang(g,x,y,k):
    if k>.01:
        with P(g,x,y,0,k):[g.line([(-e*78,-78),(e*78,78)],50,WHITE) for e in(-1,1)];[g.line([(-e*78,-78),(e*78,78)],32,RED) for e in(-1,1)]
def buku(g,x,y,k,v,t):
    with P(g,x,y,0,k):
        g.poly([(-60,-20),(60,-20),(330,-620),(-330,-620)],LITE,.28*v);g.glow(0,-60,420,LITE,.8*v)
        for e in(-1,1):
            g.path((0,60),[(e*110,-10,e*250,0,e*360,30),(e*360,-190),(e*250,-226,e*110,-220,0,-150)],hx('8E3B3B'));g.path((0,40),[(e*110,-34,e*240,-24,e*340,8),(e*340,-196),(e*240,-232,e*110,-226,0,-160)],CREAM)
            for q in range(5):g.line([(e*46,-128+q*32+(-14)),(e*170,-168+q*32),(e*296,-152+q*32)],8,hx('B9AE9C'))
        g.line([(0,-156),(0,46)],7,hx('8C8272'))
# ---- alat lukisan projek ini: batu = hutang/ansuran, beg = beban, bukit = perjalanan kewangan
BATU=hx('8A8FA3');PUNG=((-15,-66),(-5,-74))
def batu(g,x,y,k,label='',rot=0,a=1,co=BATU):
    """batu; (x,y) = tengah tapak"""
    with P(g,x,y,rot,k):
        g.poly([(-150,0),(-178,-90),(-120,-190),(-20,-226),(90,-206),(168,-120),(160,-20),(120,0)],co,a)
        g.poly([(-120,-190),(-20,-226),(90,-206),(40,-160),(-70,-150)],mix(co,WHITE,.3),a);g.poly([(168,-120),(160,-20),(120,0),(70,0),(110,-90),(90,-206)],mix(co,INK,.2),a)
        if label:txt(g,label,-14,-62,min(64,400/len(label)),WHITE,a)
def beg(g,x,y,h,n,lean=0):
    """beg galas di belakang badan dengan n batu (watak menghadap kanan)"""
    with P(g,x,y,lean,h/100):
        for q in range(n):batu(g,-22+(q%2)*7-(q//2)*2,-76-9*(q//2)-3*(q%2),.062,'',.3*(-1)**q)
        g.rr(-34,-80,26,36,8,hx('B5662B'));g.rr(-31,-62,18,15,4,hx('8A4A1E'));g.rr(-34,-80,26,10,5,hx('CF8243'))
def daki(g,x,y,h,n,wk,lean=.13,arms=None):
    beg(g,x,y,h,n,lean);ayah(g,x,y,h,arms or (((-15,-62),(-8,-50)),((16,-62),(25,-58))),lean,wk)
    with P(g,x,y,lean,h/100):
        if n>=0:g.line([(1,-78),(-3,-68),(-8,-58)],3.2,hx('8A4A1E'))
def cerun(g,co,m=.30,y0=1690,co2=None):
    """cerun naik ke kanan; y pada x = y0-m*(x-540)"""
    g.poly([(-90,y0+m*630),(1170,y0-m*630),(1170,2050),(-90,2050)],co);g.line([(-90,y0+m*630),(1170,y0-m*630)],14,co2 or mix(co,WHITE,.14))
def kalendar(g,x,y,k,bl,bayar=0,rot=0):
    with P(g,x,y,rot,k):
        g.rr(-142,-150,300,320,22,INK,.22);g.rr(-150,-160,300,320,22,CREAM);g.rr(-150,-160,300,92,22,RED);g.rr(-150,-100,300,32,2,RED);txt(g,bl,0,-94,50,WHITE)
        for q in range(12):g.rr(-122+(q%4)*64,-44+(q//4)*62,50,46,8,mix(CREAM,INK,.13))
        if bayar>0:
            with P(g,0,46,-.12,bayar):g.rr(-166,-44,332,88,16,RED);g.rr(-157,-35,314,70,12,CREAM);txt(g,'ANSURAN',0,20,58,RED)
def panah(g,x,y,k,d,co):
    """anak panah besar; d=1 naik, -1 turun"""
    with P(g,x,y,0,k,k*d):g.poly([(0,-210),(150,-40),(66,-40),(66,200),(-66,200),(-66,-40),(-150,-40)],co);g.poly([(0,-210),(0,200),(-66,200),(-66,-40),(-150,-40)],mix(co,WHITE,.16))
def gunung(g,x,y,w,co,sal=1):
    """gunung berpuncak di (x,y)"""
    b=1980;g.poly([(x-w,b),(x-w*.45,y+(b-y)*.5),(x-46,y),(x+46,y),(x+w*.5,y+(b-y)*.45),(x+w,b)],co);g.poly([(x+46,y),(x+w*.5,y+(b-y)*.45),(x+w,b),(x+w*.2,b),(x+60,y+(b-y)*.5)],mix(co,INK,.22))
    if sal:g.poly([(x-46,y),(x+46,y),(x+104,y+100),(x+40,y+70),(x-10,y+120),(x-60,y+66),(x-100,y+92)],hx('DDE6FA'))
def bendera(g,x,y,t):
    g.line([(x,y),(x,y-190)],9,CREAM);g.path((x,y-190),[(x+50,y-215+10*sin(t*5),x+80,y-165-10*sin(t*5),x+130,y-180),(x+130,y-110),(x+80,y-95-10*sin(t*5),x+50,y-145+10*sin(t*5),x,y-115)],GOLD)
def bola(g,x,y,k):
    with P(g,x,y,0,k):
        g.path((-90,0),[(-104,-60,-60,-84,-20,-62),(6,-46,40,-88,76,-62),(112,-36,100,0,86,0)],WHITE);[g.circ(X,Y,15,INK,1,1.2,.8) for X,Y in((-54,-38),(50,-42),(0,-18))]
def helang(g,x,y,k,t):g.line([(x-50*k,y-(18+12*sin(t*6))*k),(x-16*k,y-20*k),(x,y),(x+16*k,y-20*k),(x+50*k,y-(18+12*sin(t*6))*k)],8*k,CREAM,.8)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # untung samar, hutang pejal
        stars(g,t,.5,30,1300);gy=12*exp(-6*(t-2.42))*sin((t-2.42)*50) if t>2.42 else 0;ground(g,1700+gy,hx('0A1026'))
        g.glow(290,1240,300,GOLD,.35+.1*sin(t*3));a_=.36+.14*sin(t*4);g.circ(290,1250+18*sin(t*2),150,hx('C98A1E'),a_);g.circ(290,1250+18*sin(t*2),124,GOLD,a_);txt(g,'?',290,1318+18*sin(t*2),200,CREAM,.95)
        v=cl((t-2.0)/.42)**2
        if t>2.0:batu(g,745,600+1130*v+gy,1.62,'HUTANG')
        if t>2.42:
            o=eo((t-2.42)/.5)
            for q in range(6):g.circ(500+q*100,1715,(54+q%2*20)*(1+o*.5),hx('8FA3E0'),.4*(1-o))
    elif i==1: # menerima pinjaman
        g.glow(620,1250,620,LITE,.5);ground(g,1740,hx('5A2145'));v=sm((t-4.9)/.45);n=2 if t>5.95 else 0
        beg(g,345,1800,880,n);ayah(g,345,1800,880,(((-15,-60),(-14,-44)),((15,-62),(27,-60))))
        X=900-110*v;tangan(g,X,1330,1.0,-1,NAVY)
        if t<5.55:
            with P(g,X-120,1310,0,1):g.path((-90,0),[(-130,-100,-60,-150,-34,-170),(34,-170),(60,-150,130,-100,90,0)],hx('B97A24'));g.rr(-46,-190,92,28,10,hx('7A4A1E'));txt(g,'RM',0,-52,76,LITE)
        d=cl((t-5.5)/.45)
        if 0<d<1:batu(g,X-120-(X-360)*d,1290-380*sin(pi*d*.8)+20*d,.42,'',d*4)
    elif i==2: # mendaki dengan batu
        gunung(g,860,960,700,hx('27458C'));cerun(g,hx('15224F'));n=int(cl((t-8.15)/.6)*4.99) if t>8.15 else 2;n=max(2,n+2 if t>8.15 else 2)
        p=min(t,7.95)-6.45+(max(t-8.6,0))*.45;X=330+62*p;Y=1690-.30*(X-540)+8;daki(g,X,Y,720,min(n,6),p*1.5,.13+.13*sm((t-8.2)/.6))
        for q in range(4):
            d=cl((t-8.02-q*.15)/.24)
            if 0<d<1:batu(g,X-120,900+(Y-560-900)*d,.45)
    elif i in(3,4): # naik atau turun, ansuran tetap ada
        up=i==3;s=(10.33,13.66)[i-3];b=(11.45,14.81)[i-3];co=hx('52C98A') if up else hx('FF8A70');v=eo((t-s+.1)/.5);w=sm((t-b+.55)/.35)
        ground(g,1740,hx('0A3B40') if up else hx('4A0B17'));panah(g,300,(1420-170*v) if up else (1130+170*v),1.15,1 if up else -1,co)
        syiling(g,300,(1420-170*v-330 if up else 1130+170*v+340)+8*sin(t*5),62)
        if w>0:kalendar(g,760,1230+500*(1-w),1.3,'BULAN INI',pop(t,b,.25))
        if t>b:batu(g,760,1150+590*cl((t-b)/.28)**2,.75)
    elif i==5: # bulan demi bulan
        ground(g,1740,hx('0A1026'));N_=('BULAN 2','BULAN 3','BULAN 4','BULAN 5','BULAN 6');T=(15.95,17.1,17.33,17.56,17.79)
        for q in range(4,-1,-1):
            k=pop(t,T[q],.3)
            if k>.01:kalendar(g,300+q*118,1120-(q%2)*26,.98*k,N_[q],pop(t,T[q]+.12,.2) if q==0 else 0,-.06+.03*q)
        for q,(X,Y) in enumerate(((300,1750),(590,1750),(850,1750),(450,1590),(725,1590))):
            d=cl((t-T[q]-.1)/.28)**2
            if d>0:batu(g,X,700+(Y-700)*d,.82,'',.04*(-1)**q) if d>.25 else None
    elif i==6: # seluruh keluarga menanggung
        ground(g,1760,hx('191336'));v=sm((t-19.2)/.4);j=3*sin(t*26);X=540-165*v
        batu(g,552,1122+j-8*v,1.25,'HUTANG');ATAS=(((-14,-84),(-15,-106)),((14,-84),(15,-106)))
        if v>0:
            with A(g,v):ibu(g,730,1800,650,arms=((-15,-84),(-14,-108)),armr=((15,-84),(14,-108)));g.man(553,1800,450,shirt=ANAK,arms=UP)
        ayah(g,X,1800,655,ATAS)
    elif i==7: # isteri mengira bil
        lampu(g,540,960,1.1,1);bulan(g,930,900,34);ibu(g,540,1900,860,arms=((-20,-62),(-9,-82)),armr=((17,-58),(13,-45)));meja(g,1590)
        for q in range(4):
            with P(g,210+q*205,1560+(q%2)*8,-.12+.09*q,1):g.rr(-70,-96,140,120,8,CREAM);g.rr(-54,-82,78,13,4,RED);[g.rr(-54,-56+z*20,108-(z%2)*26,8,3,hx('B9AE9C')) for z in range(3)]
        for q,(X,Y,s) in enumerate(((270,1120,130),(820,1130,150),(890,1340,100))):
            k=pop(t,20.95+q*.25)
            if k>.01:txt(g,'?',X,Y+9*sin(t*3+q),s*k,(ROSE,GOLD,CREAM)[q])
    elif i==8: # anak menunggu
        g.glow(360,1450,440,hx('FF9F8F'),.35);ground(g,1700,hx('191336'));p=(t-22.28);X=790+40*p;daki(g,X,1712,520,6,p*1.1,.26)
        sit(g,330,1800,820,shirt=ANAK);bola(g,610,1810,1.25)
    elif i==9: # berhenti di simpang
        ground(g,1740,hx('0A3B40'));p=min(t,24.72)-23.8;v=t>24.72;X=130+205*eo(p/.92);ayah(g,X,1800,820,(((-15,-62),(-22,-72)),((16,-62),(25,-74))) if not v else (TEPI,((15,-60),(9,-74))),.16*(1-sm((t-24.6)/.2)),p*3.2 if not v else None)
        if not v:[g.line([(X-190-q*30,1250+q*130),(X-330-q*30,1250+q*130)],9,CREAM,.5) for q in range(3)]
        g.rr(757,1010,34,740,8,KAYU)
        for q,(l,Y,co,d,s) in enumerate((('LAJU',1100,hx('C9543F'),1,24.2),('PERLAHAN',1290,hx('2F9F7C'),1,25.1))):
            k=pop(t,s-.3);
            with P(g,774,Y,-.03+.06*q,k):g.poly([(-210,-66),(190,-66),(256,0),(190,66),(-210,66)],co);txt(g,l,-8,24,70 if q==0 else 62,WHITE)
        palang(g,774,1100,.85*pop(t,24.85));tick(g,1000,1210,1.25*pop(t,25.45))
    elif i==10: # memecahkan batu hutang
        ground(g,1740,hx('5A2145'));H_=(26.8,27.3,27.75);n=sum(t>h for h in H_);l=min([t-h for h in H_ if t>h] or [9]);k=(1.55,1.2,.86,.5)[n]
        batu(g,720,1750,k*(1+.05*exp(-9*l)),'HUTANG')
        nx=[h-t for h in H_ if h>t];z=sm(1-nx[0]/.28) if nx and nx[0]<.28 else (1-sm(l/.2) if l<.2 else 0);a=-.25+2.05*z
        hx_,hy=18+9*z,-84+(34+5*n)*z;ayah(g,290,1800,820,(TEPI,((16,-74),(hx_,hy))),.12*z)
        with P(g,290+8.2*hx_,1800+8.2*hy,a,1):g.line([(0,40),(0,-210)],20,KAYU);g.rr(-50,-270,130,76,12,hx('4A4F63'))
        for q in range(9):
            if l<.6:batu(g,690+(q-4)*190*l*1.6,1450-500*l*(1+q%3*.4)+1500*l*l,.15,'',q+l*6,1-l/.6)
    elif i==11: # syiling bertambah
        g.glow(540,1250,680,CREAM,.6);ground(g,1700,hx('C9682F'))
        for q in range(5):
            n=(2,4,7,10,14)[q];m=int(n*cl((t-28.32-q*.24)/.3));X=170+q*185
            for z in range(m):g.rr(X-74,1690-34*(z+1),148,31,13,hx('C98A1E'));g.rr(X-74,1687-34*(z+1),148,23,10,GOLD)
            d=(t-28.3-q*.24)/.3
            if 0<d<1:syiling(g,X,820+(1640-34*n-820)*d,54)
        v=pop(t,29.55)
        if v>.01:g.glow(910,1120,200,LITE,.7);heart(g,910,1130,56*v,RED)
    elif i==12: # faham dulu
        v=sm((t-30.25)/.4);buku(g,540,1640,1.2*(.7+.3*back((u+.1)/.4)),v,t)
        for q,s in enumerate((30.5,30.68,30.86)):
            k=pop(t,s)*(1-sm((t-31.25)/.2))
            if k>.01:tick(g,300+q*240,1120-(q%2)*60,1.5*k)
        if t>31.3:pokok(g,540,1460,1.05,eo((t-31.3)/.65),t,0,5)
    elif i==13: # lambat tetapi ringan
        g.glow(820,980,420,LITE,.8);g.circ(820,980,84,LITE);[helang(g,250+q*120+t*16-660,890+q*50,.9,t+q) for q in range(3)];cerun(g,hx('0A3B40'))
        p=t-32.37;X=390+58*p;Y=1690-.30*(X-540)+8;daki(g,X,Y,760,0,p*.95,.05)
        for q in range(3):x=170+q*370;flower(g,x,1690-.30*(x-540)-70,.7,(ROSE,GOLD,CORAL)[q],.1*sin(t*2+q))
    elif i==14: # seorang di puncak
        stars(g,t,.9,60,1400);bulan(g,220,930,48);gunung(g,620,1400,760,hx('33407A'));bendera(g,668,1402,t);ayah(g,590,1408,430,(TEPI,TEPI2))
        for q in range(4):g.line([(100+(q*310+t*260)%1000,1080+q*70),(220+(q*310+t*260)%1000,1080+q*70)],6,CREAM,.25)
    elif i==15: # keluarga jauh di bawah
        gunung(g,800,1010,820,hx('4C3A78'));bendera(g,826,1012,t);ayah(g,776,1016,200,(TEPI,TEPI2));ground(g,1760,hx('191336'));v=sm((t-37.7)/.5)
        g.glow(260,1560,330,LITE,.55*v);ibu(g,180,1820,520,armr=((16,-74),(20,-98+4*sin(t*7))));g.man(350,1825,350,shirt=ANAK,arms=(((-15,-60),(-16,-46)),((15,-70),(22,-92+4*sin(t*7+1)))))
        L=[(420+q*26,1600-q*36) for q in range(13)];[g.circ(x,y,7,CREAM,.7*cl((t-38.2-q*.05)*6)) for q,(x,y) in enumerate(L)]
    else: # mendaki bersama
        g.glow(760,1000,620,LITE,.9);halo(g,760,1010,t,1.2);g.circ(760,1010,120,LITE);cerun(g,hx('C9682F'),.22,1720);p=t-39.75;dx=26*p;wk=p*.9
        f=lambda x:1720-.22*(x-540)+10
        x=205+dx;ibu(g,x,f(x),720,armr=((15,-58),(24,-50)));x=480+dx;g.man(x,f(x),480,shirt=ANAK,walk=wk,arms=(((-15,-66),(-26,-72)),((15,-66),(26,-76))));x=830+dx;beg(g,x,f(x),800,0,.03);ayah(g,x,f(x),800,(((-15,-60),(-22,-46)),((15,-62),(18,-48))),.03,wk)
        drift(g,t,440,1180,4,RED,39.9,50)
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
