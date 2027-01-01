"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=44.0;NF=1320
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(-1.9,-.1,'Tahun lepas,|ada *rancangan|yang tak *jadi.')]),
(3.1,'resah','left',[(3.19,4.4,'Ada *janji|pada *diri...'),(4.89,6.4,'yang tak sempat|kita *tunaikan.')]),
(6.92,'tenang','iris',[(7.02,7.6,'*Tak *apa.'),(8.0,9.15,'Satu halaman|yang *comot,')]),
(9.33,'rumah','left',[(9.41,10.9,'tak merosakkan|*seluruh|*buku.')]),
(11.26,'tahu','left',[(11.34,12.9,'Kita *tak perlu|tunggu hari|*Isnin.')]),
(13.11,'senja','left',[(13.19,14.95,'Tak perlu tunggu|*semangat|datang dulu.')]),
(15.34,'tenang','left',[(15.42,16.05,'*Ambil|*pensel.')]),
(16.33,'rumah','left',[(16.41,17.85,'Lukis satu|*garisan|*kecil.')]),
(18.17,'tahu','left',[(18.25,18.9,'*Hari *ini,'),(19.05,19.9,'jalan sepuluh|*minit.')]),
(20.22,'sayang','left',[(20.3,20.75,'*Esok,'),(20.9,21.95,'baca satu|*muka *surat.')]),
(22.21,'senja','left',[(22.29,22.8,'*Lusa,'),(23.03,24.0,'simpan satu|*ringgit.')]),
(24.3,'resah','left',[(24.38,25.5,'Kalau|*terlepas|sehari,'),(25.76,26.9,'*jangan|koyakkan|*buku.')]),
(27.21,'tenang','iris',[(27.29,28.1,'*Sambung|sahaja...'),(28.42,29.65,'di baris yang|*seterusnya.')]),
(30.17,'tahu','left',[(30.25,32.3,'Ada orang mula|pada usia|*dua *puluh.')]),
(32.66,'senja','left',[(32.74,34.5,'Ada yang mula|pada usia|*lima *puluh.')]),
(34.86,'malam','up',[(34.94,37.1,'*Allah tetap|nampak *setiap|*usaha.')]),
(37.48,'sayang','left',[(37.56,38.3,'*Mula|perlahan.'),(38.66,39.5,'*Mula|takut-takut.')]),
(39.84,'rumah','iris',[(39.92,40.5,'Asalkan...'),(40.91,41.5,'kita|*mula.')])]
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
KULIT=hx('7A4A2B')
def ayah(g,x,y,h,arms=(TEPI,TEPI2),lean=0,walk=None):
    g.man(x,y,h,1,shirt=TEAL,pants=hx('3B3350'),arms=arms,lean=lean,walk=walk)
    with P(g,x,y,lean,h/100):g.rr(-9.4,-103.5,18.8,9.5,2.4,hx('15131F'))
def duduk_ayah(g,x,y,h,up=0):
    sit(g,x,y,h,shirt=TEAL,pants=hx('3B3350'),up=up)
    with P(g,x,y,0,h/100):g.rr(-9.4,-68.5-4*up,18.8,9,2.4,hx('15131F'))
def kilau(g,x,y,r,a=1):g.poly([(x,y-r),(x+r*.2,y-r*.2),(x+r,y),(x+r*.2,y+r*.2),(x,y+r),(x-r*.2,y+r*.2),(x-r,y),(x-r*.2,y-r*.2)],LITE,a)
def kasut(g,x,y,k,co=KULIT,haus=0,rot=0,d=1,tali=CREAM):
    """kasut dari sisi, hujung ke kanan; (x,y) = tapak. haus = tahap lusuh 0..1"""
    with P(g,x,y,rot,d*k,k):
        g.path((-150,-16),[(-166,-70,-156,-130,-146,-172),(-120,-186,-70,-186,-44,-172),(-34,-132,-6,-108,40,-98),(110,-88,176,-78,178,-16)],co)
        g.path((92,-91),[(140,-84,176,-74,178,-16),(112,-16),(104,-44,98,-70,92,-91)],mix(co,WHITE,.16));g.path((-150,-16),[(-166,-70,-156,-130,-146,-172),(-128,-178),(-118,-120,-116,-60,-104,-16)],mix(co,INK,.2))
        g.circ(-95,-176,50,mix(co,INK,.45),1,1,.2);h=30-18*haus;g.rr(-162,-18,346,h,8,mix(CREAM,INK,.12+.35*haus))
        for q in range(3):g.line([(-34+q*26,-150+q*22),(-2+q*28,-126+q*13)],8,tali)
        if haus:
            g.line([(20,-60),(44,-44),(66,-56)],5,mix(co,INK,.45),haus);g.line([(-70,-70),(-52,-48),(-60,-30)],5,mix(co,INK,.45),haus);g.rr(108,-62,40,34,6,mix(co,hx('D8B483'),.6),haus);[g.line([(106+z*14,-66),(106+z*14,-58)],4,CREAM,haus) for z in range(4)]
def syiling(g,x,y,r,s=1,a=1,rot=0):
    with P(g,x,y,rot,1):
        g.circ(0,0,r,hx('C98A1E'),a,max(abs(s),.14));g.circ(0,0,r*.84,GOLD,a,max(abs(s),.12))
        if abs(s)>.5 and r>26:
            with P(g,0,0,0,abs(s),1):txt(g,'RM',0,r*.25,r*.72,hx('A8701A'),a)
def palang(g,x,y,k):
    if k>.01:
        with P(g,x,y,0,k):[g.line([(-e*78,-78),(e*78,78)],50,WHITE) for e in(-1,1)];[g.line([(-e*78,-78),(e*78,78)],32,RED) for e in(-1,1)]
# ---- alat lukisan projek ini: buku = diri kita, garisan pensel = usaha kecil yang menjadi jalan
ARANG=hx('3A3A52');RUL=hx('BFD3EE')
def pensel(g,x,y,k,rot=.5):
    """pensel; (x,y) = mata"""
    with P(g,x,y,rot,k):
        g.poly([(0,0),(-20,-54),(20,-54)],hx('F1D2A4'));g.poly([(0,0),(-8,-20),(8,-20)],ARANG);g.rr(-20,-330,40,278,2,GOLD);g.rr(-20,-330,14,278,2,hx('FFDF7A'));g.rr(7,-330,13,278,2,hx('D99A1F'));g.rr(-21,-362,42,36,3,hx('B8BECC'));g.rr(-20,-404,40,46,12,ROSE)
def halaman(g,x,y,k,isi=None,rot=0,co=CREAM,sx=1,a=1):
    """satu halaman buku tulis; (x,y) = tepi kiri tengah, lebar 640 tinggi 780"""
    with P(g,x,y,rot,k*max(sx,.004),k):
        g.rr(0,-390,640,780,18,co,a)
        for q in range(9):g.line([(40,-290+q*80),(600,-290+q*80)],4,RUL,a)
        g.line([(84,-390),(84,390)],4,hx('F2A7B5'),a)
        if isi:isi()
def buku_tulis(g,x,y,k,isi=None,tebal=5):
    for q in range(tebal,0,-1):halaman(g,x+q*9*k,y+q*9*k,k,None,0,mix(CREAM,INK,.06+.05*(q%2)))
    halaman(g,x,y,k,isi)
def gelung(g,x,y,k):
    for q in range(11):
        Y=y+(-340+q*68)*k;g.circ(x+22*k,Y,10*k,mix(CREAM,INK,.45));g.line([(x+22*k,Y),(x-8*k,Y-16*k),(x-28*k,Y),(x-4*k,Y+10*k)],9*k,hx('8A8FA3'))
def comot(g,v):
    """contengan; v = 0..1"""
    n=int(150*v)
    if n>1:g.line([(340+(150+60*sin(q*.31))*cos(q*.83),0+(150+50*cos(q*.47))*sin(q*.9)) for q in range(n)],9,ARANG,.85)
def ronyok(g,x,y,k,rot=0):
    with P(g,x,y,rot,k):g.poly([(-60,-6),(-52,-58),(-16,-86),(32,-80),(62,-44),(56,2),(18,18),(-34,16)],CREAM);g.line([(-52,-58),(-10,-40),(4,-78)],4,hx('B9AE9C'));g.line([(-10,-40),(18,-4),(56,2)],4,hx('B9AE9C'));g.line([(18,-4),(-34,16)],4,hx('B9AE9C'));g.line([(-10,-40),(62,-44)],4,hx('CFC5B2'))
def lembar(g,co=CREAM):
    """kertas besar sebagai lantai cerita"""
    g.rr(56,842,980,1030,26,INK,.22);g.rr(44,826,992,1034,26,co)
    for q in range(12):g.line([(44,910+q*80),(1036,910+q*80)],4,RUL)
def garis(g,f,x0,x1,w=13,co=ARANG):
    if x1>x0+2:n=max(2,int((x1-x0)/12));g.line([(x0+(x1-x0)*q/n,f(x0+(x1-x0)*q/n)) for q in range(n+1)],w,co)
def kotak(g,x,y,k,m=0):
    with P(g,x,y,0,k):g.rr(-34,-34,68,68,12,ARANG);g.rr(-25,-25,50,50,7,CREAM);[g.line([(-e_*18,-18),(e_*18,18)],9,RED,m) for e_ in(-1,1)] if m>0 else None
def tabung(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-120,-250,240,250,34,hx('3FA86C'));g.rr(-120,-250,60,250,34,hx('5CC389'));g.circ(0,-246,120,hx('2F8F5C'),1,1,.2);g.rr(-44,-253,88,13,6,INK);heart(g,10,-110,44,CREAM,1,0,0)
def papan(g,x,y,k,s,co):
    with P(g,x,y,0,k):g.rr(-10,-300,20,300,5,KAYU);g.rr(-92,-400,184,124,20,co);txt(g,s,0,-308,88,WHITE)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # rancangan yang dibuang
        g.glow(540,1400,520,LITE,.25);ground(g,1740,hx('0A1026'));g.rr(640,850,300,390,14,CREAM)
        for q in range(4):kotak(g,700,920+q*84,.62,1);g.rr(746,906+q*84,150-(q%2)*40,26,8,mix(CREAM,INK,.25))
        duduk_ayah(g,400,1800,860,-.05*sin(t*1.5))
        for q,(X,Y,r) in enumerate(((120,1800,.2),(690,1790,1.0),(830,1840,.4),(200,1880,2.0),(620,1870,.7),(950,1780,1.6))):ronyok(g,X,Y,.95,r)
        d=cl((t-.9)/.9);ronyok(g,470+430*d,1420+330*d*d-330*sin(pi*d)*.7,.95,d*6) if 0<d<1 else None
    elif i==1: # janji pada diri
        g.glow(540,1280,600,LITE,.3);v=sm((t-5.0)/1.2)
        def isi():
            for q in range(3):
                Y=-210+q*210;kotak(g,150,Y,1.1,0)
                with P(g,300,Y,0,1):
                    if q==0:kasut(g,0,40,.42,CORAL)
                    elif q==1:g.rr(-62,-44,124,88,8,hx('8E3B3B'));g.rr(-56,-38,54,76,4,WHITE);g.rr(2,-38,54,76,4,WHITE)
                    else:syiling(g,0,0,50)
                g.rr(410,Y-14,180,28,10,mix(CREAM,INK,.22))
        halaman(g,540-320*1.25,1320,1.25,isi,-.03+.03*sin(t*1.3),mix(CREAM,hx('C9BBA0'),v))
        for q in range(7):d=((t-4.9)*.5+q*.17)%1;leaf=(120+q*140+60*sin(d*5+q),830+900*d);g.poly([(leaf[0],leaf[1]),(leaf[0]+34,leaf[1]-16),(leaf[0]+44,leaf[1]+10)],hx('C98A4B'),v*sin(pi*d))
    elif i==2: # halaman yang comot
        g.glow(540,1300,640,LITE,.5);buku_tulis(g,190,1330,1.14,lambda:comot(g,sm((t-7.6)/1.3)));gelung(g,190,1330,1.14)
    elif i==3: # selak: buku masih bersih
        g.glow(540,1300,700,CREAM,.7);v=sm((t-9.55)/.75);buku_tulis(g,190,1330,1.14)
        if v<1:
            s_=cos(pi*v/1.0)
            if s_>0:halaman(g,190,1330,1.14,lambda:comot(g,1),0,CREAM,s_)
            else:
                with P(g,190,1330,0,-1,1):halaman(g,0,0,1.14,None,0,mix(CREAM,INK,.1),-s_*.3)
        gelung(g,190,1330,1.14)
        for q in range(5):kilau(g,(330,820,700,420,860)[q],(1080,1130,1500,1600,1640)[q],(26+12*sin(t*5+q*2))*sm((t-10.3)/.3))
    elif i==4: # tak perlu tunggu Isnin
        g.glow(540,1250,620,LITE,.4);g.rr(222,892,660,760,40,INK,.22);g.rr(210,876,660,760,40,CREAM);g.rr(210,876,660,210,40,RED);g.rr(210,1000,660,86,2,RED);txt(g,'ISNIN',540,1030,120,WHITE)
        for X in(370,710):g.rr(X-14,830,28,90,12,hx('8A8FA3'))
        for q in range(12):g.rr(262+(q%4)*146,1136+(q//4)*156,116,120,14,mix(CREAM,INK,.11))
        palang(g,540,1270,2.7*pop(t,12.5,.3))
    elif i==5: # menunggu semangat
        ground(g,1700,hx('5A2145'));g.rr(0,1790,1080,140,0,hx('3A2030'));[g.rr((q*260)%1300-60,1850,130,14,6,GOLD,.7) for q in range(5)]
        g.rr(786,960,20,750,6,hx('8A8FA3'));g.rr(600,900,400,150,24,hx('3E7CC4'));txt(g,'SEMANGAT',800,996,64,WHITE);g.rr(170,1560,380,36,10,KAYU);g.rr(200,1590,30,120,4,KAYU);g.rr(490,1590,30,120,4,KAYU)
        v=t>14.35
        if not v:duduk_ayah(g,360,1690,760,0);b=(t-13.1)*2.5;jam(g,180,1030,104,-1.2+b/12,-pi/2+b)
        else:p=t-14.35;ayah(g,370+120*p,1715,700,(((-15,-62),(-22,-50)),((15,-62),(22,-50))),.05,p*1.8);jam(g,180,1030,104,-.9,1.5)
    elif i==6: # ambil pensel
        g.glow(540,1250,640,LITE,.6);halo(g,540,1260,t,.7);v=sm((t-15.5)/.4);pensel(g,620-10*v,1560-110*v,1.55,.42);tangan(g,420+110*v,1420-110*v,1.3,1,TEAL,-.08)
    elif i==7: # satu garisan kecil
        v=sm((t-16.75)/.95);lembar(g);f=lambda x:1310+10*sin(x*.02);X=270+430*v;garis(g,f,270,X,18);pensel(g,X,f(X)-2,1.5,.5+.05*sin(t*22)*(0<v<1))
    elif i==8: # jalan sepuluh minit
        lembar(g);p=t-18.17;f=lambda x:1710+12*sin(x*.012);X=300+130*p;garis(g,f,44,min(1036,X+330));pensel(g,min(990,X+330),f(X+330)-2,.95,.45);ayah(g,X,f(X)-4,640,(((-15,-62),(-23,-50)),((15,-62),(22,-50))),.05,p*2.0)
        jam(g,850,1020,116,-pi/2+.2,-pi/2+pi/3*sm((t-19.05)/.8),(-pi/2,-pi/2+pi/3*sm((t-19.05)/.8)))
    elif i==9: # baca satu muka surat
        lembar(g);f=lambda x:1710+12*sin(x*.012);garis(g,f,44,1036);duduk_ayah(g,400,1712,760,0)
        with P(g,400,1540,0,.62):
            for e_ in(-1,1):g.path((0,30),[(e_*60,0,e_*130,0,e_*190,20),(e_*190,-120),(e_*130,-142,e_*60,-140,0,-108)],hx('8E3B3B'))
        v=eo((t-20.95)/.6)
        with P(g,780,1230,.05*sin(t*2),v):
            g.rr(-130,-170,260,340,14,INK,.18);g.rr(-140,-180,260,340,14,WHITE);[g.rr(-108,-140+q*44,(196,170,196,120,196,150)[q],16,6,mix(CREAM,INK,.3)) for q in range(6)];txt(g,'1',-10,144,44,hx('8A8FA3'));tick(g,110,-160,1.3*pop(t,21.6))
    elif i==10: # simpan satu ringgit
        lembar(g);f=lambda x:1710+12*sin(x*.012);garis(g,f,44,1036);tabung(g,640,1712,1.35);d=cl((t-23.25)/.4);ayah(g,270,1712,720,(TEPI,((15,-72),(27,-84-4*(d<=0)))))
        if d<1:X,Y=480+160*d,1070+310*d*d-120*sin(pi*d);g.circ(X,Y,58,hx('C98A1E'));g.circ(X,Y,49,GOLD);txt(g,'RM1',X,Y+14,40,hx('A8701A'))
        else:
            o=eo((t-23.65)/.3);[g.line([(640+(130+60*o)*cos(b),1370+(70+60*o)*sin(b)),(640+(160+100*o)*cos(b),1370+(90+100*o)*sin(b))],9,GOLD,1-cl((t-23.7)/.5)) for b in(-2.6,-2.1,-1.57,-1.0,-.5)]
    elif i==11: # terlepas sehari, jangan koyak
        g.glow(540,1300,620,LITE,.3);v=sm((t-25.8)/.3)*(1-sm((t-26.35)/.15));j=9*sin(t*38)*v
        def isi():
            for q in range(7):
                X,Y=170+(q%4)*125,-110+(q//4)*170;k=q==4
                g.ring(X,Y,44,8,mix(CREAM,INK,.35))
                if q<4:g.circ(X,Y,44,hx('3FA86C'));g.line([(X-18,Y+2),(X-4,Y+17),(X+20,Y-15)],11,WHITE)
                if k and t>25.0:g.ring(X,Y,62*back((t-25.0)/.25),10,RED)
        halaman(g,540-320*1.1+j,1310,1.1,isi,.006*j)
        for e_ in(-1,1):tangan(g,540+e_*(330-20*v)+j,1120,.8,-e_,TEAL,.0)
        palang(g,540,1310,2.5*pop(t,26.3,.3))
    elif i==12: # sambung di baris seterusnya
        lembar(g);f1=lambda x:1230+8*sin(x*.02);f2=lambda x:1390+8*sin(x*.02);garis(g,f1,130,420,16);garis(g,f1,560,900,16);g.ring(490,1230,62,7,RED,.55)
        v=sm((t-28.3)/1.2);X=130+640*v;garis(g,f2,130,X,16,hx('2F9F7C'));pensel(g,X,f2(X)-2,1.3,.5+.04*sin(t*24)*(0<v<1));heart(g,920,1130,34*pop(t,29.5),RED) if t>29.5 else None
    elif i in(13,14): # usia berbeza, garisan mula yang sama
        m=i==13;s=(30.17,32.66)[not m];b=(31.75,34.0)[not m];lembar(g);p=max(0,t-b+.5);X=390+130*p;f=lambda x:1710+12*sin(x*.012);garis(g,f,200,min(1036,X+220));pensel(g,min(1000,X+220),f(X+220)-2,.95,.45)
        papan(g,172,1712,1.1*pop(t,b-.25),'20' if m else '50',hx('3E7CC4') if m else hx('C9543F'))
        A_=(((-15,-62),(-22,-50)),((15,-62),(22,-50)))
        if m:g.man(X,f(X)-4,740,shirt=ANAK,walk=p*1.6 if p else None,arms=A_ if p else (TEPI,TEPI2),lean=.04*(p>0))
        else:
            ayah(g,X,f(X)-4,740,A_ if p else (TEPI,TEPI2),.03*(p>0),p*1.4 if p else None)
    elif i==15: # setiap usaha dilihat
        stars(g,t,.9,60,1500);v=sm((t-35.1)/1.0);g.poly([(470,760),(610,760),(900,1760),(240,1760)],LITE,.22*v);g.glow(540,800,520,LITE,.5*v);ground(g,1740,hx('0A1026'))
        duduk_ayah(g,560,1790,560,0);g.poly([(250,1800),(560,1800),(600,1870),(210,1870)],CREAM);garis(g,lambda x:1836,290,290+230*sm((t-35.4)/1.5),9);pensel(g,290+230*sm((t-35.4)/1.5),1834,.5,.5)
        for q in range(10):d=(t*.28+q*.137)%1;g.circ(400+(q%5)*72,1640-760*d,7,LITE,sin(pi*d)*v)
    elif i==16: # perlahan, takut-takut
        lembar(g);f=lambda x:1730-.22*(x-44);n=(t-37.56)*.95;X=300+110*n;w=sin(t*9)*.5;garis(g,f,44,min(1036,X+190));pensel(g,min(1000,X+190),f(X+190)-2,.95,.45+.05*sin(t*20));ayah(g,X,f(X)+2,700,(((-15,-70),(-27,-74+6*w)),((15,-70),(27,-74-6*w))),.03*sin(t*5),n*.7)
    else: # asalkan kita mula
        f=lambda x:1760-.00062*(x+60)**2;g.glow(880,950,720,LITE,.95);halo(g,880,960,t,1.1);g.circ(880,960,120,LITE);v=eo((t-39.9)/2.6);X=250+330*cl((t-39.84)/4.2);XP=min(880,X+150+300*v)
        garis(g,f,-60,XP,18);pensel(g,XP,f(XP)-3,1.15,.4)
        ayah(g,X,f(X)+3,660,(((-15,-62),(-23,-50)),((15,-62),(22,-50))),.07,(t-39.84)*1.35)
        for q,X_ in enumerate((30,120,210,300)):k=pop(t,41.1+q*.2);flower(g,X_,f(X_)-62*k,.6*k,(ROSE,WHITE,RED,CORAL)[q],.1*sin(t*2+q)) if k>.01 and X_<XP else None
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
