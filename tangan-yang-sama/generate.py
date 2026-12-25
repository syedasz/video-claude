"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=50.6;NF=1518
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'tenang',None,[(.03,.88,'Setiap|*pagi,'),(1.14,2.6,'sepasang|*suami *isteri'),(2.62,3.45,'yang sudah|*berusia,'),(3.47,5.52,'berjalan perlahan|mengelilingi|*taman.')]),
(6.01,'rumah','left',[(6.15,7.41,'Sampai|di satu|*bangku,'),(7.7,9.03,'mereka akan|*berhenti|sekejap.')]),
(9.56,'tahu','left',[(9.7,11.8,'Si *isteri|membuka penutup|*botol *air'),(11.94,13.94,'kerana jari|suaminya sudah|*kurang *kuat.')]),
(14.44,'sayang','left',[(14.58,16.75,'Si *suami pula|menghulurkan|*sapu *tangan'),(16.77,18.22,'untuk isterinya|mengelap|*peluh.')]),
(18.83,'resah','iris',[(18.97,20.18,'*Empat *puluh|*tahun|dahulu,')]),
(20.48,'rumah','left',[(20.62,22.35,'*tangan itulah|yang mengangkat|*barang'),(22.37,24.54,'ketika mereka|berpindah ke|*rumah *pertama.')]),
(25.08,'malam','left',[(25.22,26.95,'*Tangan itu juga|yang *bergilir'),(26.97,28.35,'mendukung anak|ketika *demam.')]),
(28.92,'tenang','iris',[(29.06,29.47,'*Kini,'),(29.81,32.44,'kedua-duanya|*berpaut pada|satu sama lain'),(32.58,33.85,'sewaktu|menuruni|*anak *tangga.')]),
(34.76,'sayang','iris',[(34.9,36.15,'Kalau kita|berhajat untuk'),(36.17,37.05,'*menua|*bersama'),(37.07,38.17,'dengan|penuh *kasih,')]),
(38.49,'rumah','up',[(38.63,39.51,'mulakan|*hari *ini.')]),
(39.97,'senja','left',[(40.11,41.2,'*Perlahankan|langkah'),(41.22,43.51,'apabila *pasangan|kita tertinggal|*di *belakang.')]),
(43.97,'tahu','iris',[(44.11,45.2,'*Hulurkan|*tangan'),(45.22,46.75,'sementara kita|masih *berpeluang'),(46.77,48.14,'*menggenggam|*tangannya.')])]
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
UBAN=hx('EDEAF2');TUD2=hx('F7B7C6')
def lelaki(g,x,y,h,tua=0,lean=0,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),walk=None,d=1,tongkat=0,shirt=None):
    """suami; tua 0..1 = rambut hitam ke putih"""
    c=g.c
    with P(g,x,y,lean,h/100):
        c.scale(d,1)
        if tongkat:g.line([(arms[1][-1][0],arms[1][-1][1]),(arms[1][-1][0]+3,0)],2.2,hx('6E3F2C'));g.line([(arms[1][-1][0]-4,arms[1][-1][1]-1),(arms[1][-1][0]+1,arms[1][-1][1]-3)],2.6,hx('6E3F2C'))
        g.man(0,0,100,arms=arms,shirt=shirt or mix(TEAL,hx('6B8F8C'),.35*tua),pants=mix(NAVY,hx('5E5A66'),.5*tua),walk=walk)
        if tua>0:
            c.new_path();c.arc(-.3,-91.5,9.1,pi*.9,pi*2.02);c.curve_to(5,-94,-3,-95,-8.6,-88);c.close_path();g.col(UBAN,cl(tua));c.fill();g.line([(-4.4,-83.4),(0,-81.8),(4.4,-83.4)],2.4,UBAN,cl(tua))
def isteri(g,x,y,h,tua=0,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42))),lean=0):
    with P(g,x,y,lean,h/100):ibu(g,0,0,100,mix(PURP,hx('8A6E8E'),.35*tua),mix(ROSE,TUD2,tua),*arm)
def duduk(g,x,y,h,tua=1):
    sit(g,x,y,h,mix(TEAL,hx('6B8F8C'),.35*tua),mix(NAVY,hx('5E5A66'),.5*tua),up=1);c=g.c
    with P(g,x,y,0,h/100):c.new_path();c.arc(0,-60.6,9.2,pi*.92,pi*2.08);c.curve_to(5,-63,-5,-63,-8.8,-59);c.close_path();g.col(UBAN,tua);c.fill();g.line([(-4,-52.4),(0,-50.8),(4,-52.4)],2.3,UBAN,tua)
def kedut(g,x,y,k,d,a):
    """garis kedut pada tapak tangan"""
    if a>.02:
        with P(g,x,y,0,k):[g.line([(d*(-30+q*18),-14+q*4),(d*(-27+q*18),0+q*4),(d*(-29+q*18),14+q*4)],3.2,mix(SKIN,INK,.24),a) for q in range(3)]
def genggam(g,x,y,k,v,tua,t):
    """dua tangan; v=0 berjauhan, 1 bergenggam"""
    D=mix(SKIN,INK,.14);s=1-v;L=x-620*s*k;R=x+620*s*k
    with P(g,R,y-20*s,.05*s,k):
        g.line([(760,330),(190,80)],168,mix(PURP,hx('8A6E8E'),.35*tua));g.line([(230,98),(176,74)],182,mix(PURP,WHITE,.2));g.line([(180,74),(60,20)],100,D);g.circ(24,2,78,D,1,1.1,.9)
        for q in range(4):g.line([(10,-34+q*27),(-76,-44+q*29)],33,mix(D,INK,.04*q))
    with P(g,L,y+20*s,-.05*s,k):
        g.line([(-760,330),(-190,80)],176,mix(TEAL,hx('6B8F8C'),.35*tua));g.line([(-230,98),(-176,74)],190,mix(TEAL,WHITE,.2));g.line([(-180,74),(-60,24)],106,SKIN);g.circ(-22,6,82,SKIN,1,1.1,.9)
        g.line([(-34,-42),(28,-92),(84,-76)],36,SKIN)
        for q in range(4):g.line([(4,-22+q*28),(86,-26+q*28)],33,mix(SKIN,INK,.03*q))
        for q in range(4):g.line([(82,-34+q*28),(92,-24+q*28)],12,mix(SKIN,WHITE,.35))
        if tua>.02:
            for q in range(4):g.line([(-72+q*25,-26+q*4),(-56+q*25,-8+q*4),(-44+q*25,16+q*4)],4,mix(SKIN,INK,.2),tua)
            for q in range(4):g.line([(44,-32+q*28),(48,-14+q*28)],4,mix(SKIN,INK,.22),tua)
            [g.circ(-70+q*30,46-(q%2)*12,5,mix(SKIN,INK,.24),tua) for q in range(3)]
def bangku(g,x,y,k):
    with P(g,x,y,0,k):[g.rr(-330,-250+q*46,660,32,10,KAYU) for q in range(3)];g.rr(-350,-100,700,36,12,mix(KAYU,WHITE,.12));[g.rr(X,-250,26,250,6,hx('4A4560')) for X in(-300,274)];[g.rr(X-14,-8,54,14,5,hx('4A4560')) for X in(-300,274)]
def botolair(g,x,y,k,buka=0,t=0,r=0):
    with P(g,x,y,r,k):
        g.rr(-74,-270,148,300,40,hx('BFE3F7'));g.rr(-74,-150+4*sin(t*4),148,180,40,hx('6FB6E8'));g.rr(-74,-190,148,70,4,TEAL);heart(g,0,-154,20,CREAM,1,0,0);g.line([(-50,-240),(-50,-10)],10,WHITE,.6);g.rr(-38,-310,76,50,8,hx('BFE3F7'))
        with P(g,70*buka,-318-150*sin(pi*min(buka,1)*.5),1.9*buka,1):g.rr(-48,-34,96,56,12,GOLD);[g.line([(X,-26),(X,14)],5,mix(GOLD,INK,.25)) for X in(-28,-10,8,26)]
def sapu_tangan(g,x,y,k,t,r=0):
    with P(g,x,y,r,k):g.path((-70,-60),[(-20,-74,30,-50,74,-64),(66,-10,84,30,70,70),(20,58,-30,82,-72,64),(-60,20,-84,-20,-70,-60)],WHITE);g.line([(-56,-46),(58,-50)],5,BLUE);g.line([(-56,52),(56,56)],5,BLUE);flower(g,34,24,.3,ROSE,0,0)
def taman(g,t,x0=0):
    hill(g,1470,26,hx('4FA06B'),.3+x0*.002);ground(g,1600,hx('2F7F62'))
def art(i,g,t,u,e):
    c=g.c
    if i==0: # berjalan perlahan mengelilingi taman
        s=t*62;g.glow(800,1000,460,LITE,.7);g.circ(800,1000,92,hx('FFF1BE'));cloud(g,(300-s*.3)%1400-160,900,.5,WHITE,.6);hill(g,1450,30,hx('3E9A74'),.3+s*.0016);ground(g,1560,hx('2F7F62'))
        for q in range(4):X=(q*400+120-s*1.0)%1600-240;tree(g,X,1590,.95+.12*(q%2),t,(hx('6CC070'),hx('4FB878'))[q%2])
        g.rr(-90,1680,1260,190,2,hx('E9C48E'));[flower(g,(q*230+60-s*1.5)%1380-150,1640,.45,(ROSE,CREAM,GOLD)[q%3]) for q in range(6)];w=t*.85;b=4*abs(sin(w*pi))
        lelaki(g,420,1830-b,590,1,.05,(((-15,-62),(-22,-52)),((15,-62),(20,-49))),w,1,1);isteri(g,620,1834-b*.8,545,1,(((-15,-62),(-25,-58)),((15,-60),(14,-44))),.03)
    elif i==1: # berhenti sekejap di bangku
        g.circ(850,940,80,hx('FFF6DC'));cloud(g,280+14*sin(t),930,.5,WHITE,.8);hill(g,1470,26,hx('7DB36A'),.4);tree(g,150,1640,1.45,t,hx('4FA06B'));ground(g,1610,hx('4F9A68'));bangku(g,600,1760,1.0);s=sm((t-6.1)/1.3);d_=sm((t-7.75)/.4)
        if d_<.5:
            w=t*.9 if s<.99 else None;lelaki(g,-120+600*s,1800,560,1,.04,(((-15,-62),(-22,-52)),((15,-62),(20,-49))),w,1,1);isteri(g,80+600*s,1804,520,1,(((-15,-62),(-25,-58)),((15,-60),(14,-44))),.03)
        else:
            y=1760-18*sin(pi*cl((d_-.5)*2));duduk(g,450,y,545);isteri_=1;wsit(g,740,y+4,520,mix(PURP,hx('8A6E8E'),.35),TUD2,((-17,-32),(-25,-36)));g.line([(640,1500),(664,1760)],12,hx('6E3F2C'))
            if t>8.5:heart(g,595,1150-8*sin(t*4),58*pop(t,8.5),RED)
        for q in range(4):d=(t*.22+q/4)%1;g.circ(150+260*d+40*sin(d*9+q),1080+560*d,12,GOLD,sin(pi*d),1.4,.8)
    elif i==2: # membuka penutup botol
        g.glow(540,1290,600,LITE,.45);v=cl((t-10.4)/1.1);op=sm((t-11.3)/.45);h_=sm((t-12.0)/.5);gg=5*sin(t*26)
        botolair(g,540,1640,1.35,op,t);tw=.10*sin(t*9)*(t<11.3)
        ty=1640-1.35*330;s=sm((t-9.75)/.4)
        if op<.9:tangan(g,690+700*(1-s)+260*op,ty+30-60*op,.86,-1,PURP,tw)
        if h_>0:
            X=290-700*(1-h_);tangan(g,X+gg*.4,1500+gg,.92,1,mix(TEAL,hx('6B8F8C'),.35),.04+.01*gg);kedut(g,X+gg*.4,1500+gg,.92,1,1)
            for q in(-1,1):[g.line([(330+q*150-q*z*22,1370+z*10),(344+q*150-q*z*22,1400+z*10),(330+q*150-q*z*22,1430+z*10)],8,CREAM,.75*h_) for z in range(2)]
        if t>13.1:heart(g,820,1030-8*sin(t*4),60*pop(t,13.1),RED)
    elif i==3: # sapu tangan untuk mengelap peluh
        s=sm((t-16.0)/.5);v=sm((t-16.95)/.5);sm_=.25+.65*sm((t-17.2)/.5);g.glow(620,1260,640,LITE,.35+.3*v);wajah(g,640,1340,1.28,sm_,-1 if t>15.6 else 0,t,TUD2)
        for e_ in(-1,1):[g.line([(640+e_*1.28*(86+q*5),1340-1.28*(24-q*13)),(640+e_*1.28*(106+q*6),1340-1.28*(30-q*18))],5,mix(SKIN,INK,.3)) for q in range(3)];g.line([(640+e_*1.28*46,1340+1.28*34),(640+e_*1.28*60,1340+1.28*66)],5,mix(SKIN,INK,.28))
        for q in range(4):
            X,Y=((560,1215),(716,1210),(520,1300),(764,1296))[q];d=(t*.55+q*.27)%1;g.circ(X,Y+70*d,12,hx('6FB6E8'),(1-v)*(1-d*.6),.8,1.3)
        X=-260+(330)*s+150*v;Y=1560-250*v+(22*sin(t*8) if v>=1 and t<18.1 else 0);sapu_tangan(g,X+150,Y-70,1.15,t,.1*sin(t*5));tangan(g,X,Y,.95,1,mix(TEAL,hx('6B8F8C'),.35),-.12*v);kedut(g,X,Y,.95,1,1)
        if t>17.7:[heart(g,170+q*180,960+30*abs(q-1),40*pop(t,17.7+q*.1),RED if q%2 else CREAM) for q in range(3)]
    elif i==4: # empat puluh tahun dahulu
        v=sm((t-19.0)/1.1);g.glow(540,1250,560,LITE,.45);ground(g,1700,hx('160A26'))
        with P(g,540,1190,0,1):
            for q in range(3):g.ring(0,0,(250+q*70)-30*((t*2)%1),6,GOLD,.35*(1-q*.28))
        jam(g,540,1080,190,-pi/2-4*pi*v,-pi/2-24*pi*v);lelaki(g,330,1780,560,1-v,.04*(1-v),(REACH,((16,-62),(26,-60))));isteri(g,740,1784,525,1-v,(((-15,-62),(-25,-61)),((15,-60),(14,-44))))
        k=pop(t,19.05);n=int(40*v)
        with P(g,540,1395,0,max(k,.01)):g.rr(-190,-52,380,104,24,CREAM);txt(g,f'-{n} tahun',0,20,60,RED)
        for q in range(12):b=q*pi/6-t*3;R=330+60*sin(t*3+q);g.circ(540+R*cos(b),1080+R*.8*sin(b),7,LITE,.7*sin(pi*cl(v*.9+.05)))
    elif i==5: # mengangkat barang ke rumah pertama
        g.circ(170,930,80,hx('FFF6DC'));cloud(g,430+16*sin(t),920,.5,WHITE,.8);hill(g,1480,22,hx('7DB36A'),.4);house(g,790,1620,1.55,sm((t-23.4)/.4));ground(g,1615,hx('4F9A68'));g.rr(-90,1720,1260,160,2,hx('E9C48E'))
        def kotak(x,y,k,s_,co=hx('D9A25E')):
            with P(g,x,y,0,k):g.rr(-100,-140,200,140,6,co);g.rr(-100,-140,200,26,6,mix(co,INK,.12));g.rr(-14,-140,28,140,1,mix(co,WHITE,.35));txt(g,s_,0,-44,38,INK)
        s=sm((t-20.6)/2.4);X=60+330*s;wk=t*1.8 if s<.99 else None;b=8*abs(sin(t*6))*(s<.99)
        isteri(g,X+262,1804-b,525,0,(((-15,-62),(-22,-54)),((15,-62),(22,-54))));lelaki(g,X-30,1800,560,0,0,(((-15,-62),(-4,-55)),((15,-62),(26,-55))),wk);kotak(X+92,1800-.50*560-b,1.05,'DAPUR');kotak(X+92,1800-.50*560-150-b,.72,'BUKU',hx('E9B48E'))
        k=pop(t,23.3)
        if k>0:g.rr(790-225*k,1010,450*k,84,18,RED);txt(g,'Rumah pertama',790,1067,46*k,CREAM)
        if t>23.6:heart(g,480,1130-8*sin(t*5),60*pop(t,23.6),RED);drift(g,t,480,1120,4,RED,23.7,40)
    elif i==6: # bergilir mendukung anak ketika demam
        stars(g,t,.6);g.rr(660,860,320,300,10,hx('3A4F96'));g.rr(676,876,288,268,4,hx('0F1A44'));bulan(g,820,1000,48);ground(g,1700,hx('070B1C'));lampu(g,540,1010,.7,.8);v=sm((t-26.35)/.6);k=pop(t,27.2)
        jam(g,240,1000,118,-pi/2+pi/6*(1+2.2*(t-25)/3.3),-pi/2+2*pi*(t-25)*.75)
        Xm,Xw=360,720;hold=((-15,-62),(-4,-54)),((15,-62),(13,-56));free=((-15,-62),(-25,-58)),((15,-60),(14,-44))
        lelaki(g,Xm,1790,590,0,.04*sin(t*3)*(v<.5),hold if v<.5 else (REACH,((16,-62),(26,-58))));isteri(g,Xw,1794,560,0,hold if v>=.5 else free,.04*sin(t*3)*(v>=.5))
        bx=Xm+12+(Xw-Xm)*v;by=1790-.60*580+26-70*sin(pi*v);bayi(g,bx,by,1.15,t);g.rr(bx-64,by-34,54,20,7,WHITE);[g.circ(bx-46+z*24,by+8,7,RED,.5) for z in range(2)]
        if k>0:
            with P(g,545,1290,-.4,k):g.rr(-24,-130,48,200,24,WHITE);g.circ(0,84,38,RED);g.rr(-9,-90+40*abs(sin(t*2)),18,170-40*abs(sin(t*2)),8,RED);[g.line([(12,-100+q*26),(24,-100+q*26)],5,INK) for q in range(5)]
    elif i==7: # kini, berpaut menuruni anak tangga
        g.glow(300,960,460,LITE,.5);g.circ(250,960,86,hx('FFF1BE'));tree(g,930,1500,1.15,t,hx('6CC070'));n=6;f=max(0,(t-29.9)/.86);z=int(f);d=sm(cl((f-z)*1.5));z=min(z,4);d=d if f<5 else 1
        for q in range(n):g.poly([(-90,1440+q*76),(330+q*125,1440+q*76),(330+q*125,2050),(-90,2050)],mix(hx('B9C7C2'),hx('6E8A84'),q/n));g.rr(-90,1440+q*76,420+q*125,14,3,CREAM,.8)
        pos=lambda s_:(130+125*s_,1440+76*s_);st=min(4,z+d);X,Y=pos(st);b=16*sin(pi*(d if f<5 else 0));st2=min(4,max(0,st-.0));lelaki(g,X,Y-b,500,1,.05,(((-15,-62),(-20,-50)),((15,-62),(25,-57))));isteri(g,X+178,Y+76-b*.6,470,1,(((-15,-64),(-22,-66)),((15,-60),(14,-44))),.03)
        HX,HY=X+.25*500,Y-b-.57*500;g.glow(HX,HY,150,LITE,.9);heart(g,X+95,Y-b-590,46*pop(t,30.4)*(1+.06*sin(t*6)),RED)
    elif i==8: # menua bersama dengan penuh kasih
        v=sm((t-35.7)/1.7);halo(g,540,1200,t,1.0);g.glow(540,1200,600,LITE,.45);ground(g,1700,hx('531436'));cs=(hx('6CC070'),hx('F0A040'),hx('F6B23E'),hx('F2C14E'));tree(g,540,1700,1.75,t,mix(cs[int(v*2.99)],cs[int(v*2.99)+1],(v*2.99)%1))
        for q in range(9):d=((t-34.8)*.45+q/9)%1;g.circ(300+(q*97)%480+50*sin(d*6+q),950+720*d,13,cs[min(3,int(v*3.99))],sin(pi*d),1.4,.8)
        lelaki(g,370,1810,600,v,.03*v,(REACH,((16,-62),(25,-58))));isteri(g,680,1814,560,v,(((-15,-62),(-26,-60)),((15,-60),(14,-44))))
        if t>37.1:heart(g,525,1290-6*sin(t*5),64*pop(t,37.1),RED)
    elif i==9: # mulakan hari ini
        g.glow(540,1230,620,LITE,.5);k=back((u+.05)/.35);v=cl((t-39.1)/.45)
        with P(g,540,1290,.02*sin(t*3),k):
            g.rr(-300,-330,620,660,34,INK,.2);g.rr(-310,-340,620,660,34,WHITE);g.rr(-310,-340,620,150,34,RED);g.rr(-310,-240,620,50,2,RED);txt(g,'HARI INI',0,-238,88,WHITE);[g.circ(X,-340,17,hx('AEB9D0')) for X in(-180,180)];lelaki(g,-90,250,370,0,0,(REACH,((16,-62),(26,-60))));isteri(g,98,252,348,0,(((-15,-62),(-25,-61)),((15,-60),(14,-44))))
            heart(g,4,-90,52*pop(t,39.15),RED)
        tick(g,830,1000,2.2*pop(t,39.25))
    elif i==10: # perlahankan langkah
        y=1080;g.glow(800,y,520,hx('FFD98A'),.7);g.circ(820,y,120,hx('FFF1BE'));s=t*70;hill(g,1430,30,hx('A63F5A'),.5+s*.001);tree(g,140,1600,1.1,t,hx('CF6A50'));ground(g,1590,hx('4A1B4E'));g.rr(-90,1690,1260,180,2,hx('7A2E55'))
        a=sm((t-40.0)/1.0);st=sm((t-41.15)/.3);w=sm((t-41.9)/1.35);Xm=430+370*a-30*w;Xw=150+90*a+320*w;wk=t*2.2 if t<41.1 else None
        lelaki(g,Xm,1820,580,0,0,(REACH,((15,-60),(20,-46))) if st<.5 else (REACH,((16,-62),(27,-58))),wk,1 if st<.5 else -1);isteri(g,Xw,1824-10*abs(sin(t*5))*(w<1),540,0,(((-15,-60),(-14,-44)),((15,-62),(24,-60))) if w>.4 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))),.03)
        for q in range(5):X=Xw+110+q*46;g.circ(X,1846,7,CREAM,.7) if X<Xm-90 and w<.9 else None
        if t>41.2 and w<.9:txt(g,'!',Xm,1180,110*pop(t,41.2),GOLD)
        if w>=1:heart(g,(Xm+Xw)/2+10,1130-8*sin(t*4),58*pop(t,43.25),RED)
    else: # hulurkan tangan
        v=.62*sm((t-44.1)/.9)+.38*sm((t-46.75)/.55);tu=sm((t-48.2)/1.0);halo(g,540,1270,t,.5+.9*sm((t-46.9)/.5));g.glow(540,1270,640,LITE,.4+.35*sm((t-46.9)/.5));gz=sm((t-46.75)/.3);a_=sm((t-44.1)/1.0);dk=330-90*sm((t-45.2)/1.4)+900*(1-a_)
        if gz<.5:tangan(g,540-dk*(1-.5*gz),1345+6*sin(t*2.4),1.12,1,TEAL,-.05);tangan(g,540+dk*(1-.5*gz),1330-6*sin(t*2.4),1.12,-1,PURP,.05)
        else:genggam(g,540,1330+5*sin(t*2),1.08*(.94+.06*back((t-46.9)/.3)),1,tu,t)
        k=pop(t,47.1);heart(g,540,1010-8*sin(t*4),104*k*(1+.05*sin(t*7)),RED)
        if t>47.2:drift(g,t,540,1000,6,RED,47.2,40)
        if tu>0:
            with A(g,tu):lelaki(g,455,1880,270,1,.03,(REACH,((16,-62),(25,-58))));isteri(g,590,1882,252,1,(((-15,-62),(-25,-60)),((15,-60),(14,-44))))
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
