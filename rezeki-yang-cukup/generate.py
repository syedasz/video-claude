"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=45.0;NF=1350
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(-1.6,-.1,'Kita selalu|nampak'),(1.0,2.4,'*rumah *orang|lebih *terang...')]),
(2.81,'tahu','left',[(2.89,3.7,'sampai|*terlupa,'),(4.22,5.7,'*lampu|*rumah *kita|pun menyala.')]),
(6.23,'senja','left',[(6.31,7.6,'Kawan tukar|*kereta|*baharu.')]),
(8.03,'tenang','left',[(8.12,9.35,'Jiran|*ubah *suai|rumah.')]),
(9.79,'resah','left',[(9.87,10.9,'Kita belek|*telefon...')]),
(11.24,'malam','up',[(11.31,12.7,'lalu rasa diri|*ketinggalan.')]),
(13.24,'tahu','iris',[(13.32,15.0,'Tapi cuba|*toleh|ke belakang.')]),
(15.35,'rumah','left',[(15.43,16.7,'Ada *nasi|di atas meja.')]),
(17.05,'sayang','left',[(17.13,18.75,'Ada *anak|yang berlari|ke pintu.')]),
(19.09,'senja','left',[(19.17,21.2,'Ada *pasangan|yang menunggu|kita pulang.')]),
(21.64,'malam','up',[(21.72,22.3,'*Dahulu,'),(22.77,24.9,'semua ini pernah|kita *minta|dalam *doa.')]),
(25.41,'tenang','iris',[(25.49,25.9,'*Cukup'),(26.19,28.0,'*bukan bermakna|berhenti|*berusaha.')]),
(28.38,'senja','left',[(28.46,30.35,'*Cukup ialah...|kita *berusaha,'),(30.65,32.0,'tanpa lupa|*bersyukur.')]),
(32.31,'malam','left',[(32.39,33.95,'Malam ini,|sebelum *tidur,')]),
(34.17,'tahu','left',[(34.25,36.0,'sebut|*tiga *nikmat|yang kita ada.')]),
(36.38,'tenang','iris',[(36.46,37.45,'*Alhamdulillah.')]),
(37.86,'malam','left',[(37.94,39.8,'Rezeki *orang,|kita *doakan.')]),
(40.15,'rumah','iris',[(40.23,42.0,'Rezeki *kita...|kita|*syukuri.')])]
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
def mangkuk(g,x,y,k,nasi=0):
    with P(g,x,y,0,k):
        if nasi>0:g.circ(0,-62,72*nasi,WHITE,1,1.15,.72);[g.circ(-56+(q*37)%112,-74-(q*17)%30*nasi,6,hx('E4DCCB'),nasi,1.5,.8) for q in range(9)]
        g.path((-100,-66),[(-94,20,-40,30,0,30),(40,30,94,20,100,-66)],hx('3E7CC4'));g.rr(-106,-76,212,20,10,hx('6BA3E3'));g.rr(-44,24,88,16,6,hx('2E5F9B'))
def wap(g,x,y,t,a=1):
    for e in(-1,0,1):g.line([(x+e*44+14*sin(z*.8+t*3+e),y-z*17) for z in range(8)],9,WHITE,.5*a)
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
# ---- alat lukisan projek ini: tingkap = apa yang kita pilih untuk pandang
KAYU2=hx('F3E3C4')
def tingkap(g,x,y,w,h,isi,co=KAYU2,lat=hx('10183A'),tiang_=1,langsir=None):
    """tingkap; (x,y) = pusat; isi() dilukis di dalam bukaan"""
    c=g.c;g.rr(x-w/2-34,y-h/2-34,w+68,h+68,22,mix(co,INK,.18));g.rr(x-w/2-28,y-h/2-34,w+56,h+56,20,co)
    c.save();c.new_path();c.rectangle(x-w/2,y-h/2,w,h);c.clip();g.rr(x-w/2-20,y-h/2-20,w+40,h+40,1,lat);isi();c.restore()
    if langsir:
        for e in(-1,1):g.path((x+e*w/2,y-h/2),[(x+e*w*.22,y-h/2),(x+e*w*.26,y-h*.1,x+e*w*.44,y+h*.1,x+e*w*.42,y+h/2),(x+e*w/2,y+h/2)],langsir)
    if tiang_:g.line([(x,y-h/2),(x,y+h/2)],14,co);g.line([(x-w/2,y),(x+w/2,y)],14,co)
    g.rr(x-w/2-60,y+h/2+26,w+120,30,8,mix(co,WHITE,.25))
def kereta(g,x,y,k,t,co=CORAL):
    with P(g,x,y,0,k):
        g.path((-210,-60),[(-214,-130,-150,-130,-120,-134),(-84,-206,-60,-214,0,-214),(70,-214,90,-190,124,-136),(200,-130,222,-110,216,-60),(210,-36,-204,-36,-210,-60)],co)
        g.path((-92,-136),[(-66,-186,-50,-194,-10,-194),(-10,-136)],hx('CFE6FA'));g.path((8,-136),[(8,-194),(56,-194,68,-178,94,-136)],hx('CFE6FA'));g.circ(206,-98,13,LITE)
        for X in(-122,126):g.circ(X,-40,44,INK);g.circ(X,-40,21,hx('C8CCDA'))
def kilau(g,x,y,r,a=1):g.poly([(x,y-r),(x+r*.2,y-r*.2),(x+r,y),(x+r*.2,y+r*.2),(x,y+r),(x-r*.2,y+r*.2),(x-r,y),(x-r*.2,y-r*.2)],LITE,a)
def telefon(g,x,y,k,t,rot=0):
    c=g.c
    with P(g,x,y,rot,k):
        g.rr(-218,-430,452,880,56,INK,.25);g.rr(-226,-440,452,880,56,INK);c.save();c.new_path();c.rectangle(-198,-392,396,784);c.clip();g.rr(-198,-392,396,784,1,hx('EEF2FB'))
        s=(t-9.79)*520
        for q in range(7):
            Y=-380+q*330-s%330-330*0;n=int(s//330)+q
            g.rr(-176,Y,352,300,24,(hx('F7C9A8'),hx('BFE3F7'),hx('CDEBD3'))[n%3])
            if n%3==0:kereta(g,0,Y+250,.72,t,(CORAL,TEAL)[n%2])
            elif n%3==1:house(g,0,Y+268,.68,.3)
            else:g.circ(0,Y+116,58,GOLD);g.poly([(-46,Y+160),(46,Y+160),(26,Y+236),(-26,Y+236)],hx('C98A1E'));g.rr(-60,Y+232,120,24,6,hx('7A4A1E'))
            heart(g,-140,Y+30,22,RED)
        c.restore();g.rr(-60,-422,120,16,8,hx('3A3A52'))
def duduk_doa(g,x,y,h,shirt=TEAL,pants=hx('3B3350')):
    """duduk menadah tangan"""
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*18,-16),(e*6,-4)],8.6,mix(pants,WHITE,.05*(e+1)))
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt);g.line([(0,-48),(0,-53)],6,SKIN)
        g.circ(0,-59,8.2,SKIN,1,.94,1.08);g.rr(-9.2,-72.5,18.4,9.5,2.4,hx('15131F'))
        for e in(-1,1):g.line([(e*10,-42),(e*15,-27),(e*5,-33)],6.4,mix(shirt,INK if e<0 else WHITE,.12));g.circ(e*4.4,-35,3.6,SKIN,1,1.1,.8)
def isteri_anak(g,x,y,k):ibu(g,x+70*k,y,560*k,arms=((-15,-58),(-25,-52)));g.man(x-90*k,y+4,370*k,shirt=ANAK)
def ikon(g,q,x,y,k,t):
    """tiga nikmat: nasi, anak, pasangan"""
    if q==0:mangkuk(g,x,y+30*k,1.25*k,1);wap(g,x,y-120*k,t,.8)
    elif q==1:g.man(x,y+210*k,330*k,shirt=ANAK,arms=UP)
    else:ibu(g,x,y+300*k,440*k)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # memandang rumah orang
        stars(g,t,.6,40,1300);ground(g,1700,hx('0A1026'));v=sm((t-.9)/.8);g.glow(720,1380,640,LITE,.35+.55*v);house(g,720,1705,1.75,.55+.45*v)
        for q in range(4):kilau(g,(500,930,860,560)[q],(1010,1090,930,1250)[q],(26+14*sin(t*5+q*2))*v,.9)
        ayah(g,210,1800,640,(TEPI,TEPI2))
    elif i==1: # lampu rumah kita pun menyala
        v=sm((t-4.25)/.35);stars(g,t,.4,26,1200);ground(g,1700,hx('0F1A40'));house(g,370,1705,1.5,v);g.glow(370,1420,560,LITE,.6*v)
        ayah(g,800,1800,700,(TEPI,TEPI2));txt(g,'?',950,1100+8*sin(t*4),150*pop(t,3.1)*(1-sm((t-4.2)/.2)),GOLD) if 3.1<t<4.4 else None
    elif i==2: # kereta baharu melalui tingkap
        def isi():
            g.glow(540,1200,500,LITE,.6);g.rr(0,1450,1080,400,1,hx('6B4A8A'));X=-120+720*eo((t-6.35)/.9);kereta(g,X,1510,1.45,t)
            for q in range(4):kilau(g,X-250+q*160,1150-(q%2)*80,(30+12*sin(t*7+q*2))*sm((t-7.1)/.3))
        tingkap(g,540,1240,760,660,isi,lat=hx('F29A5B'));ayah(g,190,2330,980,(TEPI,TEPI2))
    elif i==3: # jiran ubah suai
        def isi():
            g.glow(560,1200,500,LITE,.5);g.rr(0,1480,1080,400,1,hx('3E8E5A'));k=eo((t-8.55)/.45);Y=1485
            g.rr(400,Y-170,330,170,6,hx('F4DDBB'));g.rr(535,Y-116,62,116,6,hx('7A3E2C'));[g.rr(X,Y-130,64,62,5,hx('FFD25E')) for X in(430,640)]
            d=-420*(1-k);g.rr(420,Y-310+d,290,140,6,hx('E9C79B'));[g.rr(X,Y-276+d,64,62,5,hx('FFD25E')) for X in(456,612)];g.poly([(385,Y-306+d),(565,Y-430+d),(745,Y-306+d)],hx('B5483A'))
            for X in(360,770):g.line([(X,Y),(X,Y-440)],9,hx('C98A1E'))
            for z in range(3):g.line([(340,Y-130-z*140),(400,Y-130-z*140)],12,KAYU);g.line([(735,Y-130-z*140),(795,Y-130-z*140)],12,KAYU)
        tingkap(g,540,1240,760,660,isi,lat=hx('9AD3EE'));ayah(g,190,2330,980,(TEPI,TEPI2))
    elif i==4: # telefon pun sebuah tingkap
        g.glow(540,1300,640,hx('8CC8F4'),.5);telefon(g,540,1330,1.08,t,-.03);D=mix(SKIN,INK,.12)
        g.line([(1130,1990),(880,1720),(800,1560)],120,SKIN);g.line([(1180,2060),(1010,1870)],170,TEAL);g.line([(806,1570),(740,1470+34*sin(t*9))],54,D)
    elif i==5: # rasa ketinggalan
        ground(g,1740,hx('0A1026'));v=eo((t-11.3)/1.6)
        for q,(X,Y) in enumerate(((220,1060),(540,980),(860,1060))):
            def isi(q=q,X=X,Y=Y):
                g.glow(X,Y,170,LITE,.7)
                if q==0:kereta(g,X,Y+80,.42,t)
                elif q==1:house(g,X,Y+90,.55,1)
                else:g.circ(X,Y-16,42,GOLD);g.poly([(X-32,Y+16),(X+32,Y+16),(X+18,Y+66),(X-18,Y+66)],hx('C98A1E'));g.rr(X-42,Y+62,84,18,5,hx('7A4A1E'))
            with P(g,X,Y-40*v,0,1-.22*v):c.translate(-X,-Y);tingkap(g,X,Y,210,210,isi,lat=hx('C9743A'),tiang_=0)
        sit(g,540,1800,620,shirt=TEAL,pants=hx('3B3350'))
        with P(g,540,1800,0,6.2):g.rr(-9.4,-68,18.8,9,2.4,hx('15131F'))
    elif i==6: # toleh: cahaya dari dalam rumah
        v=sm((t-14.3)/.45);ground(g,1740,hx('101C46'))
        g.poly([(-90,820),(250,900),(250,1745),(-90,1900)],mix(hx('223772'),hx('FFD98A'),v));g.poly([(250,1745),(-90,1900),(-90,2050),(900,2050)],LITE,.28*v);g.glow(160,1350,760,LITE,.85*v)
        tingkap(g,850,1200,270,330,lambda:(stars(g,t,.8,40,1400),house(g,850,1350,.5,.6)))
        x=abs(cos(pi*v)) if 0<v<1 else 1;ayah2=1 if v<.5 else -1
        with P(g,560,1800,0,ayah2*max(x,.15),1):ayah(g,0,0,850,(TEPI,((15,-60),(18,-46))))
    elif i==7: # nasi di atas meja
        lampu(g,540,960,1.2,1);meja(g,1560);mangkuk(g,540,1515,2.3*(.85+.15*pop(t,15.65)),1);wap(g,540,1250,t,1)
        for X,co in((210,hx('52B788')),(870,CORAL)):g.rr(X-96,1508,192,26,12,WHITE);g.circ(X,1506,62,co,1,1.2,.5);[g.circ(X-40+z*26,1494-(z%2)*12,11,mix(co,WHITE,.35)) for z in range(4)]
    elif i==8: # anak berlari ke pintu
        ground(g,1720,hx('5A1538'));v=sm((t-17.2)/.5);g.rr(650,880,360,850,10,hx('7A3E2C'));g.rr(680,910,300,820,6,hx('FFE3A6'));g.glow(830,1300,560,LITE,.6*v)
        ayah(g,830,1728,700,(((-15,-64),(-27,-60)),((15,-60),(14,-44))));g.poly([(980,910),(1070,870),(1070,1830),(980,1730)],hx('9A5138'))
        p=min(t,18.75)-17.05;X=90+290*p;g.man(X,1800-16*abs(sin(p*3.4*pi)),500,shirt=ANAK,walk=p*3.4,arms=(((-15,-72),(-20,-90)),((15,-72),(24,-88))),lean=.1);drift(g,t,X+60,1260,4,RED,17.7,60)
    elif i==9: # pasangan menunggu di tingkap
        ground(g,1740,hx('5A2145'));g.rr(470,860,700,890,8,hx('F4DDBB'));g.poly([(420,880),(820,765),(1170,860),(1170,880)],hx('B5483A'));g.glow(780,1240,520,LITE,.6)
        tingkap(g,780,1250,360,440,lambda:(g.glow(780,1250,360,LITE,.8),ibu(g,780,1700,600,armr=((16,-74),(21,-94+4*sin(t*7))))),lat=hx('FFD27A'),tiang_=0,langsir=hx('C95D7B'))
        p=t-19.09;X=130+62*p;ayah(g,X,1800,700,(((-15,-60),(-16,-44)),((15,-62),(20,-50))),0,p*1.5);g.rr(X-165,1800-44*7,96,76,10,hx('7A4A1E'));g.line([(X-112,1800-44*7),(X-112,1490)],8,hx('7A4A1E'))
    elif i==10: # dahulu, dalam doa
        stars(g,t,.8,50,1500);bulan(g,880,900,46);ground(g,1740,hx('0A1026'));g.glow(540,1400,560,LITE,.45);g.poly([(210,1800),(870,1800),(960,1900),(120,1900)],hx('2F8F8C'));g.line([(190,1850),(890,1850)],8,GOLD);duduk_doa(g,540,1845,760)
        for q,(X,Y,s) in enumerate(((190,1180,22.85),(540,1010,23.35),(880,1190,23.95))):
            k=pop(t,s)
            if k>.01:
                Y+=10*sin(t*2+q);g.glow(X,Y,190*k,LITE,.6);g.circ(X,Y,122*k,hx('3A4780'));g.ring(X,Y,122*k,7,LITE,.8)
                with P(g,X,Y,0,.5*k):c.save();c.new_path();c.arc(0,0,236,0,2*pi);c.clip();ikon(g,q,0,0 if q else 40,1,t);c.restore()
    elif i==11: # terus melangkah
        g.glow(820,1000,520,LITE,.8);g.circ(820,1000,92,LITE);p=t-25.41;hill(g,1580,40,hx('1C6B63'),1+p*.15,200)
        for q in range(4):house(g,(q*420-p*70)%1680-200,1660,.72,.5)
        ground(g,1690,hx('0A3B40'));[g.rr((q*240-p*230)%1440-180,1860,130,16,8,GOLD,.6) for q in range(6)]
        ayah(g,430,1800,840,(((-15,-62),(-23,-50)),((15,-62),(20,-48))),.05,p*1.35);X=430+20*8.4;g.rr(X-62,1800-46*8.4,124,92,12,hx('7A4A1E'));g.line([(X-22,1414),(X+22,1414)],10,hx('5B3415'))
    elif i==12: # berusaha dan bersyukur
        g.glow(720,1150,620,LITE,.55);ground(g,1740,hx('5A2145'));v=.3+.7*sm((t-28.9)/1.4);pokok(g,720,1745,1.35,v,t,0,0)
        ayah(g,270,1800,780,(TEPI,((15,-64),(25,-60))));X,Y=270+25*7.8,1800-60*7.8
        with P(g,X+46,Y+14,.35*(t<30.5),1):g.rr(-52,-44,104,96,14,hx('6BA3E3'));g.line([(46,-4),(112,-46)],18,hx('6BA3E3'));g.ring(-58,2,30,11,hx('4A82C4'))
        if t<30.5:
            for q in range(8):d=(t*1.6+q/8)%1;g.circ(X+160+(q%3)*18+44*d,Y+14+320*d,8,hx('BFE3F7'),1-d*.5)
        for q in range(6):
            k=pop(t,31.1+q*.1)
            if k>.01:b=q*pi/3+.4;heart(g,720+128*cos(b),1745-430*1.35-62+104*sin(b),34*k,RED)
    elif i==13: # sebelum tidur
        tingkap(g,760,1070,340,400,lambda:(stars(g,t,.9,70,1400),bulan(g,790,1010,46)),langsir=hx('4F5FA8'));ground(g,1760,hx('0A1026'))
        g.rr(70,1290,56,520,14,KAYU);g.rr(90,1560,900,160,20,KAYU);g.rr(110,1500,870,90,30,CREAM);g.rr(130,1430,250,100,44,WHITE);g.circ(290,1420,70,SKIN,1,1.08,.94)
        g.path((222,1440),[(200,1350,290,1330,352,1372),(300,1376,250,1400,240,1470)],INK);g.line([(300,1420),(326,1424)],6,INK);b=6*sin(t*2.2)
        g.path((350,1590),[(340,1450-b,430,1420-b,560,1424-b),(760,1430,960,1450,984,1520),(984,1600),(350,1600)],hx('2F8F8C'));g.path((350,1590),[(340,1450-b,390,1428-b,450,1424-b),(430,1480,430,1540,440,1596)],hx('7CC9C3'))
    elif i==14: # tiga nikmat, tiga tingkap
        ground(g,1760,hx('0F1A40'))
        for q,(X,Y,s) in enumerate(((290,1060,34.6),(790,1060,35.08),(540,1540,35.5))):
            on=sm((t-s)/.2);tingkap(g,X,Y,330,300,lambda q=q,X=X,Y=Y,on=on:(g.rr(X-180,Y-170,360,340,1,hx('FFD27A'),on),g.glow(X,Y,260,CREAM,.7*on),ikon(g,q,X,Y+(40 if q==0 else 0),.95*pop(t,s),t) if on>0 else None),tiang_=0)
            if on>0:g.glow(X,Y,330,LITE,.3*on)
    elif i==15: # alhamdulillah
        v=eo((t-36.4)/.8);halo(g,540,1180,t,1.3*v);g.glow(540,1180,700,LITE,.9*v);ground(g,1740,hx('0A3B40'));duduk_doa(g,540,1830,820);[kilau(g,540+340*cos(q*pi/4+t*.3),1180+300*sin(q*pi/4+t*.3),22+10*sin(t*4+q),v*.8) for q in range(8)]
    elif i==16: # doakan rezeki orang
        stars(g,t,.6,40,1300);ground(g,1700,hx('0A1026'));g.glow(790,1380,560,LITE,.8);house(g,800,1705,1.5,1);ayah(g,240,1800,700,(((-14,-58),(1,-64)),((15,-58),(7,-66))))
        with P(g,240,1800,0,7):g.line([(-14,-58),(-1,-66)],6.4,mix(TEAL,INK,.14));g.circ(0,-67,3.5,SKIN);g.circ(6.5,-67,3.5,SKIN)
        for q in range(5):
            d=((t-38.9)*.7+q/5)%1
            if t-38.9>q*.16:heart(g,320+400*d,1330-240*sin(pi*d*.9)+20*d,26*sin(pi*d)**.5,ROSE,1-d*.3,0,0)
    else: # tingkap rumah sendiri
        v=sm((t-40.2)/.7);g.glow(540,1280,820,CREAM,.8*v)
        def isi():
            g.glow(540,1180,520,WHITE,.7);ayah(g,350,1830,760,(TEPI,((15,-60),(27,-52))));ibu(g,740,1830,700,arms=((-15,-58),(-27,-52)));g.man(545,1830,470,shirt=ANAK)
        tingkap(g,540,1260,800,760,isi,co=hx('8A5138'),lat=hx('FFDf9A'.upper()),tiang_=0,langsir=hx('C95D7B'));drift(g,t,540,1050,5,RED,42.0,45)
        for q in range(7):flower(g,180+q*120,1640-14*(q%2),.62,(ROSE,CORAL,WHITE)[q%3],.06*sin(t*2+q),0)
        g.rr(110,1670,860,110,16,hx('6E3F2C'));[g.circ(150+q*65,1668,34,hx('3FA86C')) for q in range(13)];[flower(g,180+q*120,1640-14*(q%2),.62,(ROSE,CORAL,WHITE)[q%3],.06*sin(t*2+q),0) for q in range(7)]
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
