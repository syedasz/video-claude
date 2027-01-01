"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=46.0;NF=1380
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(-1.2,-.1,'Ada|*luka...')]),
(1.31,'senja','left',[(1.39,2.75,'yang orang lain|sudah *lupa,')]),
(3.17,'malam','left',[(3.26,4.45,'tapi kita|*masih *simpan.')]),
(5.1,'resah','left',[(5.18,6.5,'Kita *ulang|kata-katanya.')]),
(6.95,'tahu','left',[(7.03,8.2,'Kita *ingat|wajahnya.')]),
(8.7,'malam','up',[(8.78,9.8,'Dan *setiap|*malam,'),(10.15,12.15,'hati kita *terkurung|di tempat|yang sama.')]),
(12.87,'marah','left',[(12.96,14.4,'*Memaafkan|*bukan bermakna'),(14.52,15.9,'apa yang|dia buat itu|*betul.')]),
(16.26,'senja','left',[(16.35,17.5,'Bukan juga|bermakna'),(17.57,18.9,'kita mesti|*kembali|seperti *dulu.')]),
(19.28,'tenang','iris',[(19.37,20.7,'Kita *boleh|*memaafkan...'),(21.15,22.4,'dan masih|menjaga *jarak.')]),
(22.91,'tahu','left',[(23.0,25.6,'Memaafkan ialah|*membuka pintu|*sangkar,')]),
(25.99,'tenang','iris',[(26.08,28.05,'supaya *hati *kita|sendiri yang|*bebas.')]),
(28.66,'malam','left',[(28.74,30.0,'Kalau hari ini|belum mampu,'),(30.42,30.9,'*tak *apa.')]),
(31.12,'tahu','left',[(31.21,32.5,'Mulakan|dengan *satu|*doa.')]),
(32.99,'tahu','up',[(33.08,33.6,'Ya Allah,'),(34.04,35.2,'*lapangkanlah|hatiku.')]),
(35.58,'senja','left',[(35.66,36.5,'Perlahan-lahan,'),(36.84,38.15,'yang *berat|menjadi|*ringan.')]),
(38.76,'resah','left',[(38.85,39.5,'*Maafkan...'),(39.97,41.1,'bukan kerana|*dia layak.')]),
(41.52,'rumah','iris',[(41.61,43.55,'Tapi kerana|*hati *kita|layak *tenang.')])]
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
def duduk_doa(g,x,y,h,shirt=TEAL,pants=hx('3B3350')):
    """duduk menadah tangan"""
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*18,-16),(e*6,-4)],8.6,mix(pants,WHITE,.05*(e+1)))
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt);g.line([(0,-48),(0,-53)],6,SKIN)
        g.circ(0,-59,8.2,SKIN,1,.94,1.08);g.rr(-9.2,-72.5,18.4,9.5,2.4,hx('15131F'))
        for e in(-1,1):g.line([(e*10,-42),(e*15,-27),(e*5,-33)],6.4,mix(shirt,INK if e<0 else WHITE,.12));g.circ(e*4.4,-35,3.6,SKIN,1,1.1,.8)
# ---- alat lukisan projek ini: kasut ayah = penat yang tidak disebut
KULIT=hx('7A4A2B')
def duduk_ayah(g,x,y,h,up=0):
    sit(g,x,y,h,shirt=TEAL,pants=hx('3B3350'),up=up)
    with P(g,x,y,0,h/100):g.rr(-9.4,-68.5-4*up,18.8,9,2.4,hx('15131F'))
def palang(g,x,y,k):
    if k>.01:
        with P(g,x,y,0,k):[g.line([(-e*78,-78),(e*78,78)],50,WHITE) for e in(-1,1)];[g.line([(-e*78,-78),(e*78,78)],32,RED) for e in(-1,1)]
# ---- alat lukisan projek ini: burung = hati, sangkar = dendam yang disimpan
def burung(g,x,y,k,t,terbang=1,d=1,rot=0):
    with P(g,x,y,rot,d*k,k):
        if not terbang:g.line([(6,34),(4,58)],6,hx('C98A1E'));g.line([(26,34),(26,58)],6,hx('C98A1E'))
        g.poly([(-48,-4),(-126,-20),(-112,8),(-124,32),(-42,22)],mix(RED,INK,.22))
        g.path((-62,8),[(-50,-42,20,-62,52,-44),(86,-40,92,-6,70,14),(40,50,-30,48,-62,8)],RED);g.circ(56,-36,31,RED);g.path((-20,24),[(10,44,52,34,70,10),(50,-6,10,0,-20,24)],hx('FFC2B0'))
        g.poly([(82,-46),(114,-32),(82,-22)],GOLD);g.circ(64,-42,5.5,INK)
        w=sin(t*13) if terbang else -.34
        with P(g,-4,-14,-.1 if terbang else .25,1,w if abs(w)>.08 else .08):g.path((22,0),[(0,-80,-60,-124,-112,-118),(-96,-66,-60,-6,-20,10),(0,14,16,10,22,0)],mix(RED,INK,.14));g.path((10,-4),[(-8,-60,-44,-88,-78,-90),(-66,-50,-40,-8,-14,2)],mix(RED,WHITE,.16))
def sangkar(g,x,y,k,buka=0,isi=None,rot=0,co=hx('E0A93A')):
    """sangkar; (x,y) = tapak; lebar 330, tinggi 440"""
    with P(g,x,y,rot,k):
        K=mix(co,INK,.35);B=lambda X,lo=0:[(X,-lo),(X,-260)]+[(X*cos(q*pi/20),-260-140*sin(q*pi/20)) for q in range(1,11)]
        g.ring(0,-424,22,9,co)
        for X in(-105,-35,35,105):g.line(B(X),6,K)
        if isi:isi()
        for X in(-145,-98,98,145):g.line(B(X),9,co)
        for X in(-50,0,50):g.line(B(X,214),9,co)
        g.line([(-145,-260),(145,-260)],10,co);g.line([(-145,-130),(-70,-130)],8,co);g.line([(70,-130),(145,-130)],8,co)
        g.line([(-70,-14),(-70,-214),(70,-214),(70,-14)],11,co)
        with P(g,-70,0,0,max(cos(buka*2.3),-.66) if abs(cos(buka*2.3))>.06 else .06,1):
            for X in(4,47,93,138):g.line([(X,-18),(X,-210)],8,mix(co,WHITE,.2))
            g.line([(0,-114),(140,-114)],8,mix(co,WHITE,.2))
        g.rr(-172,-14,344,36,12,mix(co,INK,.12))
def orang(g,x,y,h,d=1,arms=(TEPI,TEPI2),lean=0,walk=None):
    """orang yang melukai: satu watak, sentiasa berbaju kelabu"""
    with P(g,x,y,0,d,1):g.man(0,0,h,shirt=hx('8A8FA3'),pants=hx('3A3F55'),arms=arms,lean=lean,walk=walk)
def coret(g,x,y,k,rot,a=1,co=CREAM):
    """gelembung kata tajam"""
    with P(g,x,y,rot,k):
        g.poly([(r*cos(q*pi/9)*1.3,r*sin(q*pi/9)*.86) for q in range(18) for r in((118,90)[q%2],)],co,a)
        for z in range(3):g.line([(-76+q*(20-2*z),-30+z*30+(9 if q%2 else -9)) for q in range(8)],8,RED,a)
def bulu(g,x,y,k,rot):
    with P(g,x,y,rot,k):g.path((0,150),[(-70,60,-60,-90,10,-150),(70,-80,60,60,0,150)],hx('FFF1E6'));g.path((0,150),[(20,40,20,-60,10,-150),(70,-80,60,60,0,150)],hx('FFCFC2'));g.line([(0,200),(0,100),(4,0),(10,-130)],7,hx('E08A7A'));[g.line([(2,60-q*50),(-34,30-q*50)],4,hx('F0B8AA')) for q in range(3)]
def art(i,g,t,u,e):
    c=g.c
    if i==0: # hati terkurung di dada
        stars(g,t,.35,24,1200);g.glow(540,1450,560,RED,.28+.08*sin(t*5));ayah(g,540,2330,1560,(((-15,-60),(-16,-44)),((15,-60),(16,-44))))
        g.circ(540,1440,150,hx('0E1430'),.9,1,1.12);g.glow(540,1440,200,RED,.5);sangkar(g,540,1580,.62,0,lambda:burung(g,-4,-80,.92,t,0))
    elif i==1: # orang lain sudah lupa
        ground(g,1740,hx('5A2145'));p=t-1.31;X=560+190*p;orang(g,X,1800,760,1,(((-15,-62),(-23,-50)),((15,-62),(22,-50))),.04,p*1.7)
        for q in range(2):
            b=((t-1.4)*.8+q/2)%1;g.circ(X+110+60*b,1070-110*b,15,CREAM,sin(pi*b),1.2,.9);g.line([(X+126+60*b,1068-110*b),(X+126+60*b,1008-110*b)],6,CREAM,sin(pi*b))
        ayah(g,250,1800,780,(TEPI,((15,-60),(4,-66))));g.glow(262,1265,120,RED,.6);heart(g,262,1262,30,RED)
    elif i==2: # masih disimpan
        stars(g,t,.5,34,1300);ground(g,1740,hx('0A1026'));g.glow(540,1560,460,RED,.3);sit(g,540,1800,900,shirt=TEAL,pants=hx('3B3350'))
        with P(g,540,1800,0,9):g.rr(-9.4,-68.5,18.8,9,2.4,hx('15131F'))
        v=sm((t-3.3)/.5);sangkar(g,540,1812,.72,0,lambda:burung(g,-4,-80,.92,t,0))
        with P(g,540,1800,0,9):
            for e_ in(-1,1):g.line([(e_*12,-38),(e_*19,-24),(e_*(13.5-1*v),-16)],6.4,mix(TEAL,INK if e_<0 else WHITE,.12));g.circ(e_*(12.5-1*v),-15.5,3.6,SKIN)
    elif i==3: # kata-kata berulang
        ground(g,1740,hx('191336'));ayah(g,540,1800,780,(((-15,-76),(-9,-91)),((15,-76),(9,-91))),.012*sin(t*9));g.ring(540,1210,330,8,CREAM,.18)
        for q in range(4):b=(t-5.1)*1.5+q*pi/2;coret(g,540+360*cos(b),1180+300*sin(b)*.8,(.72+.16*sin(b))*pop(t,5.2+q*.16),.12*sin(t*4+q))
    elif i==4: # wajahnya diingat
        ground(g,1760,hx('0F1A40'));v=pop(t,7.15,.5)
        for q,(x,y,r) in enumerate(((430,1440,20),(470,1385,32))):g.circ(x,y,r*min(1,v),hx('5B78C4'))
        with P(g,620,1080,0,v):
            for X,Y,R in((-180,20,130),(-80,-80,150),(90,-90,150),(200,20,130),(60,90,140),(-90,90,130)):g.circ(X,Y,R,hx('5B78C4'))
            c.save();c.new_path();c.arc(0,0,190,0,2*pi);c.clip();g.circ(0,0,190,hx('24346E'));orang(g,0,760,900);c.restore();g.ring(0,0,190,10,CREAM,.8)
        ayah(g,320,2010,640,(TEPI,((15,-64),(8,-84))))
    elif i==5: # malam demi malam
        stars(g,t,.9,60,1500);v=sm((t-8.8)/3.0);bulan(g,180+720*v,900+120*(2*v-1)**2,54);ground(g,1740,hx('0A1026'));g.glow(540,1480,420,RED,.22)
        g.rr(520,1690,40,60,4,hx('3A4780'));j=.03*sin(t*6);X=60*sin(t*2.6);sangkar(g,540,1690,1.5,0,lambda:burung(g,X*.6,-120+14*sin(t*5),.95,t,1,1 if cos(t*2.6)>0 else -1),j)
    elif i==6: # perbuatannya tetap salah
        ground(g,1740,hx('4A0B17'));g.glow(540,1400,480,LITE,.25);V=hx('3E7CC4')
        g.path((410,1735),[(330,1600,380,1480,450,1440),(500,1500),(520,1430),(570,1510),(620,1460),(700,1540,720,1640,660,1735)],V);g.line([(420,1610),(480,1560),(530,1640),(600,1570),(690,1640)],8,mix(V,INK,.5))
        for X,Y,r in((250,1750,.3),(820,1760,-.5),(330,1800,1.1),(740,1810,.2),(910,1735,.9)):
            with P(g,X,Y,r,1):g.poly([(-60,0),(-10,-70),(54,-14),(20,20)],mix(V,WHITE,.1))
        flower(g,870,1690,.9,ROSE,1.35);k=pop(t,14.6)*(1-sm((t-15.3)/.15))
        if k>.01:tick(g,540,1120,3.0*k)
        palang(g,540,1120,1.9*pop(t,15.48))
    elif i==7: # jambatan lama
        v=sm((t-17.6)/.5);w=sm((t-18.5)/.3);g.glow(540,1250,520,LITE,.4)
        for a_,b_ in((-90,330),(750,1170)):g.poly([(a_,1500),(b_,1500),(b_+(-50 if a_<0 else 50),1700),(b_+(-20 if a_<0 else 20),2050),(a_,2050)],hx('5A2145'));g.line([(a_,1500),(b_,1500)],16,hx('8E3B5A'))
        for q in range(2):X=(330,750)[q];s=(1,-1)[q];g.line([(X-s*30,1500),(X-s*30,1360)],16,KAYU);[g.rr(X+s*(z*38)-(0 if s>0 else 34),1492+z*12,34,16,3,KAYU) for z in range(3)]
        for q in range(7):g.rr(352+q*56,1488-44*sin(pi*(q+.5)/7)*-1,42,16,4,CREAM,.55*v*(1-w)*(.6+.4*sin(t*8+q)))
        ayah(g,170,1500,520,(TEPI,((15,-62),(25,-64)) if t<18.5 else TEPI2));orang(g,910,1500,520,-1);palang(g,540,1400,1.15*pop(t,18.62))
    elif i==8: # memaafkan dengan jarak
        g.glow(540,1100,560,LITE,.55);ground(g,1700,hx('0A3B40'));hill(g,1690,18,hx('1C6B63'),2,240);ground(g,1735,hx('0A3B40'));a_=6*sin(t*6)
        v=sm((t-20.0)/.4);ayah(g,230,1800,740,(TEPI,((15,-64),(20+2*v,-62-26*v))));orang(g,870,1800,720,-1,(TEPI,TEPI2))
        for q in range(5):k=back((t-21.2-q*.07)/.3) if t>21.2+q*.07 else 0;g.poly([(444+q*42,1800),(444+q*42,1800-210*k),(460+q*42,1800-240*k),(476+q*42,1800-210*k),(476+q*42,1800)],CREAM) if k>0 else None
        k=sm((t-21.5)/.3);g.line([(440,1660),(440+208*k,1660)],16,CREAM,k);g.line([(440,1740),(440+208*k,1740)],16,CREAM,k)
        for q,X in enumerate((420,520,630)):k=pop(t,21.8+q*.1);flower(g,X,1790-50*k,.62*k,(ROSE,GOLD,CORAL)[q]) if k>.01 else None
    elif i==9: # pintu dibuka
        v=sm((t-24.4)/.7);g.glow(540,1400,760,LITE,.35+.5*v);halo(g,540,1450,t,.8*v);sangkar(g,540,1730,1.85,v,lambda:burung(g,-4+12*v,-84,1.0,t,0))
        X=470-280*v;tangan(g,X,1560,.95,1,TEAL,-.02)
    elif i==10: # hati bebas
        g.glow(700,1000,700,LITE,.8);halo(g,700,1000,t,.8);ground(g,1740,hx('0A3B40'));cloud(g,200,1120,.6,CREAM,.35);cloud(g,900,1380,.5,CREAM,.3)
        v=eo((t-26.05)/1.9);X=230+440*v;Y=1620-600*v;[g.circ(230+440*z*v,1620-600*z*v+26*sin(z*9),6,CREAM,.5*z*v) for z in(.2,.3,.4,.5,.6,.7,.8)]
        sangkar(g,200,1800,.62,1);ayah(g,800,1800,560,(((-15,-72),(-21,-92)),TEPI2));burung(g,X,Y+16*sin(t*4),1.5,t,1,1,-.28*(1-v)-.05)
    elif i==11: # belum mampu, tak apa
        stars(g,t,.7,44,1400);bulan(g,880,920,48);ground(g,1740,hx('0A1026'));g.glow(430,1560,520,LITE,.35+.3*sm((t-30.4)/.4))
        j=sm((t-29.6)/.5);sangkar(g,300,1800,1.15,1,lambda:burung(g,-4+30*j,-76,1.0,t,0));duduk_ayah(g,750,1810,760)
        k=pop(t,30.45)
        if k>.01:heart(g,545,1330+8*sin(t*3),58*k,ROSE)
    elif i==12: # satu doa
        stars(g,t,.6,40,1300);g.glow(540,1400,620,LITE,.5);ground(g,1740,hx('0F1A40'));g.poly([(210,1800),(870,1800),(960,1900),(120,1900)],hx('2F8F8C'));g.line([(190,1850),(890,1850)],8,GOLD);duduk_doa(g,540,1845,820);sangkar(g,930,1800,.55,1,lambda:burung(g,20,-76,1.0,t,0))
    elif i==13: # langit dilapangkan
        v=eo((t-33.9)/1.0);g.glow(540,900,300+700*v,LITE,.4+.6*v);halo(g,540,860,t,1.2*v)
        for q,(X,Y,s) in enumerate(((300,1000,1.0),(780,990,1.05),(180,1240,.9),(900,1250,.9))):cloud(g,X+(-1 if X<540 else 1)*330*v,Y,s,hx('7C95D8'),.9-.35*v)
        ground(g,1740,hx('0F1A40'));g.poly([(300,1800),(780,1800),(850,1870),(230,1870)],hx('2F8F8C'));duduk_doa(g,540,1830,520)
        for q in range(8):d=(t*.3+q*.137)%1;g.circ(540+(q%5-2)*60*(1+d),1560-600*d,7,CREAM,sin(pi*d)*v)
    elif i==14: # berat menjadi ringan
        v=sm((t-37.0)/.7);g.glow(540,1250,620,LITE,.3+.5*v);y=1640-90*v;tangan(g,470,y,1.5,1,TEAL,-.02+.02*v)
        if v<1:
            with A(g,1-v):sangkar(g,560,y-66,1.35*(1-.25*v),1)
        if v>0:bulu(g,570+50*sin(t*1.8),y-280-150*cl((t-37.3)/2)+14*sin(t*3),1.25*v,.35*sin(t*1.8))
    elif i==15: # bukan kerana dia
        ground(g,1740,hx('191336'));p=t-38.76;X=720+75*p;orang(g,X,1760,600-26*p,1,(((-15,-62),(-22,-50)),((15,-62),(21,-50))),.03,p*1.3);ayah(g,300,1800,820,(TEPI,((15,-60),(5,-66))))
        g.glow(320,1240,240,LITE,.5*sm((t-39)/.4));burung(g,410,1118+3*sin(t*3),.72,t,0,-1)
    else: # hati yang tenang
        g.glow(620,1150,760,CREAM,.8);ground(g,1700,hx('C9682F'));tree(g,800,1725,1.62,t,hx('3FA86C'));duduk_ayah(g,420,1830,800)
        v=eo((t-41.6)/1.1);burung(g,1010-488*v,880+541*v+3*sin(t*3)*v,.72,t,v<.97,-1)
        sangkar(g,860,1850,.72,1,None,0,hx('C98A1E'))
        for q,(X,Y) in enumerate(((770,1790),(825,1690),(900,1660),(950,1760),(860,1560))):k=pop(t,42.0+q*.14);flower(g,X,Y,.62*k,(ROSE,WHITE,CORAL,ROSE,WHITE)[q],0,0) if k>.01 else None
        drift(g,t,240,1200,4,RED,43.3,45)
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
