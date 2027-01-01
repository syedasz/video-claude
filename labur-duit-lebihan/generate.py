"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=40.0;NF=1200
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'rumah',None,[(-1.3,-.1,'*Duit|*beras...'),(1.53,3.3,'*jangan|dijadikan duit|*pelaburan.')]),
(3.77,'tahu','left',[(3.84,4.5,'Duit|*sewa.')]),
(4.92,'sayang','left',[(4.99,5.8,'Duit|*susu *anak.')]),
(6.18,'tenang','left',[(6.25,7.2,'Duit belanja|*sekolah.')]),
(7.64,'rumah','iris',[(7.72,8.95,'Itu duit|untuk *hidup,')]),
(9.27,'resah','left',[(9.34,10.5,'*bukan untuk|*diuji.')]),
(11.1,'malam','left',[(11.17,12.3,'Pelaburan|boleh *naik'),(12.57,13.7,'dan boleh juga|*turun.')]),
(14.12,'marah','up',[(14.19,15.6,'Kalau ia *jatuh|hari ini,')]),
(15.89,'malam','left',[(15.97,17.0,'anak kita|*tetap perlu'),(17.33,18.2,'*makan|malam ini.')]),
(18.64,'tenang','iris',[(18.72,20.15,'Jadi,|*asingkan|dulu.')]),
(20.47,'rumah','left',[(20.55,21.9,'*Cukupkan|keperluan|rumah.')]),
(22.2,'tahu','left',[(22.3,24.0,'Sediakan|simpanan|*kecemasan.')]),
(24.33,'senja','left',[(24.41,25.5,'Kalau masih ada|*lebihan,')]),
(25.8,'tenang','iris',[(25.89,26.9,'*barulah|*melabur...')]),
(26.97,'resah','left',[(27.05,28.3,'dengan jumlah|yang kita'),(28.41,29.05,'*sanggup|*rugi.')]),
(29.55,'malam','left',[(29.63,31.3,'Supaya kalau|pokok itu|*tumbang,')]),
(31.77,'senja','iris',[(31.85,33.7,'*rumah *kita|tetap|*berdiri.')]),
(34.25,'tenang','left',[(34.33,35.6,'Laburkan|duit *lebihan.')]),
(35.97,'rumah','iris',[(36.05,37.6,'Bukan|*ketenangan|*keluarga.')])]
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
# ---- alat lukisan projek ini: sampul = duit ikut keperluan, syiling = benih, pokok = pelaburan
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
def sampul(g,x,y,k,label,co,buka=0,rot=0):
    """sampul duit berlabel; (x,y) = pusat"""
    with P(g,x,y,rot,k):
        D=mix(co,INK,.22);g.rr(-166,-98,340,220,16,INK,.2)
        if buka:g.poly([(-170,-100),(170,-100),(0,-100-120*buka)],D)
        g.rr(-170,-108,340,220,16,co);g.poly([(-170,-100),(170,-100),(0,-100+104*(1-buka))],D)
        g.rr(-142,22,284,66,14,CREAM);s=48 if len(label)<8 else 40;txt(g,label,0,71,s,INK)
def goni(g,x,y,k):
    with P(g,x,y,0,k):
        g.path((-190,0),[(-250,-120,-220,-330,-160,-400),(160,-400),(220,-330,250,-120,190,0)],GONI);g.path((-172,-398),[(-120,-480,120,-480,172,-398),(100,-360,-100,-360,-172,-398)],WHITE)
        for q in range(26):g.circ(-130+(q*61)%262,-400-(q*29)%38+abs(-130+(q*61)%262)*.06,7,hx('E4DCCB'),1,1.6,.8)
        g.line([(-172,-396),(-90,-374),(0,-367),(90,-374),(172,-396)],22,mix(GONI,INK,.2));g.rr(-140,-250,280,120,16,mix(GONI,WHITE,.5));txt(g,'BERAS',0,-165,76,hx('7A3E2C'))
def botol(g,x,y,k,isi=1):
    with P(g,x,y,0,k):
        g.rr(-74,-290,148,290,36,hx('E9F3FF'));h=230*isi;g.rr(-62,-12-h,124,h,28,WHITE)
        for q in range(4):g.line([(30,-70-q*48),(60,-70-q*48)],7,hx('8FB2DD'))
        g.rr(-82,-336,164,56,14,ROSE);g.path((-44,-334),[(-44,-380,-18,-378,-16,-414),(-12,-436,12,-436,16,-414),(18,-378,44,-380,44,-334)],hx('E8B98F'))
def beg(g,x,y,k,co=CORAL):
    with P(g,x,y,0,k):
        g.ring(0,-318,44,18,mix(co,INK,.3));g.rr(-140,-320,280,320,60,co);g.rr(-112,-150,224,126,24,mix(co,INK,.18));g.line([(-84,-112),(84,-112)],9,GOLD);g.rr(-112,-262,224,70,20,mix(co,WHITE,.16))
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
def hujan(g,t,a=1,n=46,lo=780,hi=1900):
    for q in range(n):y=lo+((q*173)+t*1500)%(hi-lo);x=(q*263)%1180-40-(y-lo)*.16;g.line([(x,y),(x-9,y+56)],5,HUJAN,.55*a)
def payung(g,x,y,r,co=CORAL):
    g.line([(x,y-r),(x,y+r*.9)],14,INK);g.path((x-r,y),[(x-r*.95,y-r*1.25,x+r*.95,y-r*1.25,x+r,y)],co)
    for q in range(4):g.path((x-r+q*r/2,y+1),[(x-r+q*r/2+r*.1,y-r*.17,x-r+q*r/2+r*.4,y-r*.17,x-r+q*r/2+r/2,y+1)],mix(co,INK,.3))
    g.line([(x-r*.5,y-4),(x-r*.28,y-r*.6),(x,y-r*.93)],6,mix(co,INK,.25));g.line([(x+r*.5,y-4),(x+r*.28,y-r*.6),(x,y-r*.93)],6,mix(co,INK,.25))
def keluarga(g,y,k=1,dx=540,peluk=1):
    ayah(g,dx-190*k,y,820*k,(TEPI,((15,-60),(27,-52))));ibu(g,dx+190*k,y,760*k,armr=((15,-58),(13,-42)),arms=((-15,-58),(-27,-52)))
    g.man(dx,y+8,500*k,shirt=ANAK)
def palang(g,x,y,k):
    if k>.01:
        with P(g,x,y,0,k):[g.line([(-e*78,-78),(e*78,78)],50,WHITE) for e in(-1,1)];[g.line([(-e*78,-78),(e*78,78)],32,RED) for e in(-1,1)]
def art(i,g,t,u,e):
    c=g.c
    if i==0: # tangan cuba ambil duit beras
        g.glow(540,1250,740,CREAM,.65);ground(g,1640,hx('C9682F'));goni(g,400,1740,1.28)
        v=sm(t/.8);w=sm((t-1.6)/.45);X=770-120*v+230*w;Y=1130-60*w;j=4*sin(t*30)*(1-w)*v
        syiling(g,X-160*1.15,Y-8+j if w<.05 else 1130,62) if w<.05 else None
        if w>=.05:
            d=sm((t-1.66)/.5);syiling(g,586-186*d,1130+50*d-170*sin(pi*d),62,1,1,-4*d)
        tangan(g,X,Y+j,1.15,-1,TEAL,.03);palang(g,830,1480,pop(t,1.62)*1.25)
    elif i==1: # sewa
        ground(g,1700,hx('15224F'));house(g,540,1700,2.0,1);sampul(g,540,1560+14*sin(t*3),1.35*pop(t,3.9,.3),'SEWA',hx('E59A3C'),0,-.05)
    elif i==2: # susu anak
        g.glow(540,1300,640,ROSE,.5);ground(g,1700,hx('5A1538'));botol(g,290,1700,1.75,.55+.45*sm((t-5)/.6));bayi(g,720,1240+8*sin(t*3),2.9,t);sampul(g,730,1600,1.25*pop(t,5.15,.3),'SUSU',hx('F2A7B5'),0,.05)
    elif i==3: # sekolah
        ground(g,1720,hx('0A3B40'));wk=t*1.5;g.man(300,1790,720,shirt=WHITE,pants=hx('2E5FA8'),walk=wk,arms=(REACH,DOWN));beg(g,740,1380,1.35);sampul(g,740,1590,1.3*pop(t,6.5,.3),'SEKOLAH',hx('F2C14E'),0,-.04)
    elif i==4: # makan bersama
        lampu(g,540,960,1.15,1);ayah(g,270,1900,800,(TEPI,((15,-62),(20,-52))));ibu(g,810,1900,760);g.man(540,1890,600,shirt=ANAK,arms=(((-14,-60),(-12,-52)),((14,-60),(12,-52))));meja(g,1590)
        for X in(270,540,810):mangkuk(g,X,1556,.95,1);wap(g,X,1450,t+X,.8)
    elif i==5: # sampul keperluan di atas titian yang goyang
        for q in range(4):cloud(g,(q*330-t*44)%1500-200,1790+q%2*50,.9,hx('8D6FC0'),.30)
        r=.13*sin((t-9.27)*4.6)*(.4+.6*sm((t-9.5)/.5));g.poly([(540,1560),(660,1980),(420,1980)],hx('3B2560'))
        with P(g,540,1550,r):
            g.rr(-470,-16,940,36,10,KAYU);s=60*sin((t-9.27)*4.6-.5)
            sampul(g,-235+s,-148,1.15,'SEWA',hx('E59A3C'));sampul(g,190+s,-148,1.15,'SUSU',hx('F2A7B5'));sampul(g,-20+s*1.2,-398,1.15,'SEKOLAH',hx('F2C14E'),0,.07*sin(t*5))
    elif i==6: # graf naik, kemudian turun
        for q in range(6):g.line([(110,930+q*140),(990,930+q*140)],4,WHITE,.09)
        g.line([(110,880),(110,1680),(990,1680)],10,CREAM,.5)
        Lx=[(130,1560),(230,1440),(300,1490),(400,1270),(470,1320),(590,940),(660,1100),(715,1040),(800,1380),(860,1320),(950,1600)]
        v=5*sm((t-11.2)/1.0) if t<12.55 else 5+5*sm((t-12.57)/1.05);n=int(v);L=Lx[:n+1]
        if n<10:f=v-n;L=L+[(Lx[n][0]+(Lx[n+1][0]-Lx[n][0])*f,Lx[n][1]+(Lx[n+1][1]-Lx[n][1])*f)]
        g.line(L[:6],26,hx('52C98A'))
        if v>5:g.line(L[5:],26,RED)
        g.glow(*L[-1],170,GOLD,.5);syiling(g,L[-1][0],L[-1][1]-20,66,1,1,t*3)
    elif i==7: # jatuh dan retak
        ground(g,1700,hx('4A0B17'));v=cl((t-14.14)/.58);Y=820+770*v*v;h=t-14.72;sk=exp(-6*max(h,0))*(h>0)
        ayah(g,270,1790,800,(((-15,-76),(-8,-92)),((15,-76),(8,-92))) if h>0 else (TEPI,((15,-66),(25,-76))),lean=-.06*sm(h/.3))
        if h<=0:syiling(g,740,Y,120,1,1,v*5);[g.line([(660+q*80,Y-170),(660+q*80,Y-290)],9,CREAM,.5) for q in range(3)]
        else:
            o=eo(h/.25)
            for e_ in(-1,1):
                c.save();c.translate(740+e_*26*o,1596);c.rotate(e_*.16*o);c.new_path();Z=[(0,-140),(26,-70),(-20,-20),(22,40),(0,140)];[c.line_to(*p) for p in Z];c.line_to(e_*200,140);c.line_to(e_*200,-140);c.close_path();c.clip();syiling(g,0,0,120);c.restore()
            for q in range(8):a=pi+q*pi/7;g.line([(740+(150+90*o)*cos(a),1600+(150+90*o)*sin(a)),(740+(190+150*o)*cos(a),1600+(190+150*o)*sin(a))],11,GOLD,sk)
            for q in range(5):g.circ(560+q*90,1700,(40+q%2*20)*(1+o*.5),CREAM,.35*sk)
    elif i==8: # anak perlu makan malam
        g.rr(620,830,330,400,20,hx('5D4A7A'));g.rr(644,854,282,352,10,hx('0E1638'));bulan(g,810,970,52);[g.circ(670+(q*83)%240,870+(q*59)%310,4,CREAM,.7) for q in range(9)];g.line([(785,854),(785,1206)],12,hx('5D4A7A'))
        v=pop(t,17.33,.4);g.man(400,1900,820,shirt=ANAK,arms=(((-15,-58),(-9,-46)),((15,-58),(12,-46))));meja(g,1590)
        if v>0:g.glow(560,1480,420,LITE,.7*cl(v))
        mangkuk(g,560,1552,1.45,v)
        if v>.5:wap(g,560,1400,t,1);drift(g,t,800,1500,4,ROSE,17.5,70)
    elif i==9: # asingkan
        co=(hx('E59A3C'),hx('6BA3E3'),hx('52B788'));N_=('BELANJA','KECEMASAN','LEBIHAN')
        g.glow(540,960,420,LITE,.5)
        for q in range(9):
            s=18.95+q*.1;d=cl((t-s)/.42);X=(200,540,880)[q%3] if q<6 else (200,540,200)[q-6]
            if d<1:f=sm(d);syiling(g,540+(q%5-2)*62*(1-f)+(X-540)*f,930+(q%2)*70+(1510-930)*f*f,46,1)
        for q,X in enumerate((200,540,880)):sampul(g,X,1590,.94*(.85+.15*pop(t,18.66+q*.08)),N_[q],co[q],1)
    elif i==10: # cukupkan keperluan
        g.glow(540,1250,700,CREAM,.6);house(g,540,1560,2.15,1);ground(g,1555,hx('C9682F'))
        goni(g,220,1760,.72);botol(g,560,1760,.86);beg(g,860,1760,.92)
        for X,s in((300,20.75),(640,21.15),(960,21.55)):tick(g,X,1480 if X!=640 else 1440,1.35*pop(t,s,.3))
    elif i==11: # simpanan kecemasan = payung
        hujan(g,t,.9);ground(g,1720,hx('0F1A40'));v=back((t-22.35)/.5);payung(g,540,1270,430*max(v,.05));sampul(g,540,1590,1.45,'KECEMASAN',hx('6BA3E3'))
    elif i==12: # lebihan
        g.glow(540,1300,620,LITE,.7);v=sm((t-24.6)/.5)
        for q in range(4):d=sm((t-25.0-q*.1)/.45);syiling(g,540+(q-1.5)*150*d,1450-(330+40*(q%2))*d+7*sin(t*4+q)*d,62,1) if d>0 else None
        sampul(g,540,1560,2.0,'LEBIHAN',hx('52B788'),v)
    elif i==13: # tanam benih
        g.glow(700,1250,560,LITE,.55);d=cl((t-25.85)/.4);g.circ(700,1706,150,TANAH,1,1,.36);ground(g,1712,hx('5A3826'));ayah(g,300,1770,820,(TEPI,((16,-58),(30,-54))))
        if d<1:syiling(g,550+150*d,1290+400*d*d,46,1,1,d*4)
        pokok(g,700,1690,1.25,.42*eo((t-26.2)/.6),t)
    elif i==14: # jumlah yang sanggup rugi
        sampul(g,290,1060,1.25,'BELANJA',hx('E59A3C'),0,-.04);k=pop(t,27.3,.3)
        with P(g,530,1160,0,k):c.new_path();c.set_line_width(18);g.col(CREAM);c.arc(0,-34,34,pi,2*pi);c.stroke();g.rr(-52,-34,104,84,14,GOLD);g.circ(0,2,13,INK);g.line([(0,4),(0,24)],9,INK)
        y=1560+6*sin(t*3);tangan(g,620,y,1.3,1,TEAL,-.03)
        w=sm((t-28.45)/.6)
        for q in range(3):syiling(g,700+(q-1)*110,y-108-(q==1)*80-w*(40+q*26),58,1,1-.75*w)
    elif i==15: # ribut, pokok tumbang
        hujan(g,t,1,60);[cloud(g,140+q*300+20*sin(t+q),985,.95,hx('4A5796'),.9) for q in range(4)];ground(g,1720,hx('0A1026'));house(g,890,1715,1.0,1)
        v=sm((t-30.75)/.5)**1.5;pokok(g,590,1715,1.15,1,t,(.07*sin(t*9)-.06)*(1-v)-1.42*v,5)
        if (t-29.85)%1.1<.09:g.poly([(540,880),(470,1060),(530,1060),(480,1230),(610,1010),(550,1010),(600,880)],LITE)
        if v>.95:[g.circ(60+q*100,1735,46*(1-cl((t-31.2)/.5))+6,hx('8FA3E0'),.3) for q in range(5)]
    elif i==16: # rumah tetap berdiri
        g.glow(540,1150,760,LITE,.6);ground(g,1660,hx('7A2D2E'));house(g,600,1665,2.55,1);keluarga(g,1800,.62,640);pokok(g,350,1850,.66,1,0,-1.42,3)
    elif i==17: # tanam semula dengan lebihan
        v=.3+.7*sm((t-34.4)/1.0);halo(g,540,1250,t,.9);ground(g,1700,hx('5A3826'));pokok(g,720,1700,1.35,v,t,0,6);sampul(g,290,1570,1.35,'LEBIHAN',hx('52B788'),1,-.04)
        for q in range(3):d=cl((t-34.45-q*.22)/.5);syiling(g,290+430*d,1420+260*d-280*sin(pi*d),44,1,1,d*4) if 0<d<1 else None
    else: # keluarga tenang
        g.glow(540,1250,760,CREAM,.75);house(g,850,1640,1.15,1);ground(g,1635,hx('C9682F'));pokok(g,130,1650,.62,1,t,0,4);keluarga(g,1800,.98,540);drift(g,t,540,1010,5,RED,36.5,45)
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
