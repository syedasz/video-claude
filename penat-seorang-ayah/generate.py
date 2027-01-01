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
S=[(0,'malam',None,[(-1.5,-.1,'*Ayah jarang|kata dia|*penat.')]),
(2.31,'senja','left',[(2.39,3.75,'Dia cuma|duduk *lama|sedikit...'),(4.18,5.0,'sebelum|buka *kasut.')]),
(5.5,'tahu','left',[(5.59,7.5,'Kasut itu|sudah *nipis|*tapaknya.')]),
(7.94,'resah','left',[(8.02,9.5,'Bila ditanya,|dia kata...'),(9.96,10.8,'*masih *elok|lagi.')]),
(11.21,'tenang','iris',[(11.29,12.6,'Tapi *kasut|*sekolah *anak,'),(12.77,14.1,'*tak *pernah|dia tangguhkan.')]),
(14.47,'senja','left',[(14.55,15.0,'*Pagi,'),(15.25,16.8,'dia *keluar|sebelum kita|bangun.')]),
(17.19,'malam','left',[(17.27,17.7,'*Malam,'),(17.95,19.6,'dia *pulang|selepas kita|tidur.')]),
(20.12,'resah','left',[(20.21,22.1,'Ada *risau|yang dia|simpan *sendiri...')]),
(22.41,'rumah','iris',[(22.49,24.5,'supaya kita boleh|*ketawa|di meja makan.')]),
(25.13,'malam','left',[(25.21,26.0,'Jadi|*malam *ini,'),(26.43,27.25,'bila ayah|*pulang,')]),
(27.58,'sayang','left',[(27.66,28.65,'*sambut dia|di pintu.')]),
(29.01,'tahu','left',[(29.09,29.8,'*Ambil|*begnya.')]),
(30.07,'tenang','left',[(30.15,31.3,'*Hulurkan|segelas *air.')]),
(31.57,'rumah','iris',[(31.65,32.15,'Dan cakap...'),(32.53,33.5,'*terima *kasih,|*ayah.')]),
(33.91,'malam','up',[(33.99,35.3,'Kalau ayah|sudah *tiada,')]),
(35.62,'tahu','iris',[(35.75,37.1,'*sedekahkan|*Al-Fatihah.')]),
(37.42,'senja','left',[(37.5,39.45,'Kerana setiap|*langkah *kita|hari ini...')]),
(39.75,'rumah','iris',[(39.83,41.55,'bermula|daripada|*langkah *ayah.')])]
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
def mangkuk(g,x,y,k,nasi=0):
    with P(g,x,y,0,k):
        if nasi>0:g.circ(0,-62,72*nasi,WHITE,1,1.15,.72);[g.circ(-56+(q*37)%112,-74-(q*17)%30*nasi,6,hx('E4DCCB'),nasi,1.5,.8) for q in range(9)]
        g.path((-100,-66),[(-94,20,-40,30,0,30),(40,30,94,20,100,-66)],hx('3E7CC4'));g.rr(-106,-76,212,20,10,hx('6BA3E3'));g.rr(-44,24,88,16,6,hx('2E5F9B'))
def wap(g,x,y,t,a=1):
    for e in(-1,0,1):g.line([(x+e*44+14*sin(z*.8+t*3+e),y-z*17) for z in range(8)],9,WHITE,.5*a)
def meja(g,y,co=KAYU):
    g.rr(60,y,960,54,16,mix(co,WHITE,.14));g.rr(90,y+50,900,26,4,mix(co,INK,.2));[g.rr(X,y+60,52,420,6,mix(co,INK,.1)) for X in(130,898)]
def kilau(g,x,y,r,a=1):g.poly([(x,y-r),(x+r*.2,y-r*.2),(x+r,y),(x+r*.2,y+r*.2),(x,y+r),(x-r*.2,y+r*.2),(x-r,y),(x-r*.2,y-r*.2)],LITE,a)
def duduk_doa(g,x,y,h,shirt=TEAL,pants=hx('3B3350')):
    """duduk menadah tangan"""
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*18,-16),(e*6,-4)],8.6,mix(pants,WHITE,.05*(e+1)))
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt);g.line([(0,-48),(0,-53)],6,SKIN)
        g.circ(0,-59,8.2,SKIN,1,.94,1.08);g.rr(-9.2,-72.5,18.4,9.5,2.4,hx('15131F'))
        for e in(-1,1):g.line([(e*10,-42),(e*15,-27),(e*5,-33)],6.4,mix(shirt,INK if e<0 else WHITE,.12));g.circ(e*4.4,-35,3.6,SKIN,1,1.1,.8)
# ---- alat lukisan projek ini: kasut ayah = penat yang tidak disebut
KULIT=hx('7A4A2B')
def kasut(g,x,y,k,co=KULIT,haus=0,rot=0,d=1,tali=CREAM):
    """kasut dari sisi, hujung ke kanan; (x,y) = tapak. haus = tahap lusuh 0..1"""
    with P(g,x,y,rot,d*k,k):
        g.path((-150,-16),[(-166,-70,-156,-130,-146,-172),(-120,-186,-70,-186,-44,-172),(-34,-132,-6,-108,40,-98),(110,-88,176,-78,178,-16)],co)
        g.path((92,-91),[(140,-84,176,-74,178,-16),(112,-16),(104,-44,98,-70,92,-91)],mix(co,WHITE,.16));g.path((-150,-16),[(-166,-70,-156,-130,-146,-172),(-128,-178),(-118,-120,-116,-60,-104,-16)],mix(co,INK,.2))
        g.circ(-95,-176,50,mix(co,INK,.45),1,1,.2);h=30-18*haus;g.rr(-162,-18,346,h,8,mix(CREAM,INK,.12+.35*haus))
        for q in range(3):g.line([(-34+q*26,-150+q*22),(-2+q*28,-126+q*13)],8,tali)
        if haus:
            g.line([(20,-60),(44,-44),(66,-56)],5,mix(co,INK,.45),haus);g.line([(-70,-70),(-52,-48),(-60,-30)],5,mix(co,INK,.45),haus);g.rr(108,-62,40,34,6,mix(co,hx('D8B483'),.6),haus);[g.line([(106+z*14,-66),(106+z*14,-58)],4,CREAM,haus) for z in range(4)]
def sepasang(g,x,y,k,co=KULIT,haus=0,tali=CREAM):kasut(g,x+52*k,y-26*k,k*.96,mix(co,INK,.16),haus,0,1,tali);kasut(g,x-30*k,y,k,co,haus,0,1,tali)
def tapak(g,x,y,k,co,a=1,rot=0):
    with P(g,x,y,rot,k):g.circ(0,-34,24,co,a,1,1.5);g.circ(0,28,19,co,a,1,1)
def duduk_ayah(g,x,y,h,up=0):
    sit(g,x,y,h,shirt=TEAL,pants=hx('3B3350'),up=up)
    with P(g,x,y,0,h/100):g.rr(-9.4,-68.5-4*up,18.8,9,2.4,hx('15131F'))
def begkerja(g,x,y,k):
    with P(g,x,y,0,k):g.ring(0,-96,34,13,hx('5B3415'));g.rr(-130,-92,260,180,22,hx('7A4A1E'));g.rr(-130,-92,260,74,22,hx('94602C'));g.rr(-20,-34,40,34,7,GOLD)
def gelas(g,x,y,k,v):
    with P(g,x,y,0,k):
        g.poly([(-70,-200),(70,-200),(56,0),(-56,0)],WHITE,.35);h=170*v;w=56+14*h/200
        if v>0:g.poly([(-w,-h-6),(w,-h-6),(52,-8),(-52,-8)],hx('7CC4F2'),.9);g.circ(0,-h-6,w,hx('B5E0FA'),1,1,.13)
        g.line([(-70,-200),(-56,0),(56,0),(70,-200)],8,WHITE,.9)
def pintu(g,x,y,w,h,a=1):g.rr(x-w/2-32,y-h-32,w+64,h+32,10,hx('7A3E2C'));g.rr(x-w/2,y-h,w,h,6,hx('FFE3A6') if a else hx('1A2450'))
def art(i,g,t,u,e):
    c=g.c
    if i==0: # duduk di tangga, tidak berkata apa-apa
        stars(g,t,.5,30,1200);pintu(g,760,1560,300,650);g.glow(760,1250,520,LITE,.5)
        for q in range(3):g.rr(-40-q*0,1560+q*90,1160,90,4,mix(hx('3A4780'),INK,.14*q))
        duduk_ayah(g,400,1650,800,.1-.1*sm(t/1.6));sepasang(g,800,1740,.62,haus=1)
    elif i==1: # lama sebelum buka kasut
        b=(t-2.31)*2.3;jam(g,800,1010,150,-pi/2+4.2+b/12,-pi/2+b);ground(g,1740,hx('5A2145'));g.rr(150,1560,560,46,12,KAYU);g.rr(180,1600,40,180,6,KAYU);g.rr(640,1600,40,180,6,KAYU)
        duduk_ayah(g,430,1690,860,0);v=sm((t-4.5)/.4);kasut(g,300+0*v,1785,.62,KULIT,1)
        X=520+300*v;kasut(g,X,1785-90*sin(pi*v),.62,KULIT,1,.25*sin(pi*v))
    elif i==2: # tapak yang nipis
        g.glow(540,1300,620,LITE,.5);v=sm((t-6.4)/.5);ground(g,1740,hx('15224F'))
        kasut(g,540-10*v,1560-60*v,2.35,KULIT,1,-.42*v)
        with P(g,590,1496,-.42,v):g.circ(0,0,62,INK,1,1,.26);g.circ(0,-3,44,hx('E8C9A8'),1,1,.2)
        with A(g,v):g.ring(590,1500,96,14,RED);g.line([(590+70,1500+70),(590+150,1500+150)],26,RED)
    elif i==3: # masih elok lagi
        ground(g,1740,hx('191336'));g.man(250,1800,500,shirt=ANAK,arms=(TEPI,((15,-62),(27,-58))));w=6*sin(t*7)*(t>9.2);ayah(g,690,1800,800,(((-15,-68),(-25,-80+w)),TEPI2));kasut(g,655,1802,.30,KULIT,1);kasut(g,735,1806,.30,KULIT,1)
        k=pop(t,8.3)*(1-sm((t-9.1)/.15))
        if k>.01:txt(g,'?',330,1230+8*sin(t*4),170*k,GOLD)
        k=pop(t,9.96)
        if k>.01:
            with P(g,330,985,0,k):g.rr(-210,-130,420,240,56,CREAM);g.poly([(110,96),(180,96),(196,150)],CREAM);kasut(g,-30,64,.82,KULIT,1);tick(g,150,-70,.8)
    elif i==4: # kasut sekolah baharu
        halo(g,540,1400,t,.9);g.glow(540,1350,560,LITE,.5);ground(g,1740,hx('0A3B40'));v=back((t-11.6)/.45);Y=1560-170*v
        g.rr(250,1560,420,190,10,hx('D9533F'));g.rr(230,1540,460,50,10,hx('B93E2D'));sepasang(g,455,Y,1.15,WHITE,0,hx('9DB4EE'))
        for q in range(5):kilau(g,(210,720,620,300,480)[q],(1230,1290,1100,1080,980)[q],(28+12*sin(t*5+q*2))*sm((t-11.9)/.3))
        j=abs(sin((t-12.7)*5.2))*46 if t>12.7 else 0;g.man(860,1800-j,520,shirt=WHITE,pants=hx('2E5FA8'),arms=UP if t>12.7 else (TEPI,TEPI2))
    elif i==5: # keluar awal pagi
        g.glow(860,1600,620,LITE,.8);g.circ(860,1640-60*sm((t-14.5)/2.4),130,LITE);hill(g,1660,26,hx('7A2D2E'),.4,230);ground(g,1700,hx('3C1440'));house(g,220,1712,1.3,0)
        for q in range(3):
            d=((t-15)*.45+q/3)%1;txt(g,'z',330+90*d,1420-190*d,60+40*d,CREAM,sin(pi*d)*.8)
        X=430+105*(t-14.47);ayah(g,X,1800,660,(((-15,-62),(-21,-48)),((15,-62),(20,-47))),.05,(t-14.47)*1.7);begkerja(g,X+20*6.6,1800-41*6.6,.42)
    elif i==6: # pulang selepas anak tidur
        v=sm((t-17.95)/.5);ground(g,1760,hx('0A1026'));g.rr(700,830,290,930,8,hx('5B3A52'));g.rr(725,855,240,905,4,hx('15193A'));W_=215*v
        if v>0:
            c.save();c.new_path();c.rectangle(965-W_,855,W_,905);c.clip();g.rr(725,855,240,905,4,hx('FFD98A'));ayah(g,860,1760,760);c.restore();g.poly([(965-W_,1760),(965,1760),(820,2050),(820-W_*2.4,2050)],LITE,.22)
            g.glow(850,1350,460,LITE,.4*v)
        g.rr(20,1330,46,480,12,KAYU);g.rr(40,1570,610,150,18,KAYU);g.rr(56,1516,586,84,26,CREAM);g.rr(74,1450,190,92,40,WHITE);g.circ(200,1440,56,SKIN,1,1.08,.94)
        g.path((146,1456),[(130,1384,200,1368,250,1400),(208,1404,168,1424,160,1480)],INK);g.line([(208,1440),(230,1444)],6,INK);b=5*sin(t*2.2);g.path((250,1596),[(240,1470-b,320,1446-b,420,1450-b),(560,1454,640,1476,648,1530),(648,1600),(250,1600)],hx('E59A3C'))
    elif i==7: # risau disimpan sendiri
        ground(g,1740,hx('191336'));v=sm((t-21.15)/.6);ayah(g,540,1800,820,(TEPI,((15,-60),(5,-66))) if t>21.5 else (TEPI,TEPI2))
        for q,(X,Y) in enumerate(((210,1080),(540,848),(870,1080),(230,1390),(860,1390))):
            k=pop(t,20.35+q*.12)*(1-v);x=X+(590-X)*v;y=Y+8*sin(t*3+q)+(1270-Y)*v
            if k>.01:
                with P(g,x,y,.08*sin(t*2+q),k):
                    g.circ(0,0,92,hx('3A2A66'))
                    if q in(0,4):g.rr(-42,-54,84,108,8,CREAM);g.rr(-30,-40,48,11,3,RED);[g.rr(-30,-16+z*20,60-(z%2)*18,8,3,hx('B9AE9C')) for z in range(3)]
                    elif q==1:txt(g,'RM',0,26,72,GOLD)
                    elif q==2:beg_=0;g.rr(-38,-30,76,70,16,CORAL);g.ring(0,-36,18,8,mix(CORAL,INK,.3));g.rr(-28,4,56,26,6,mix(CORAL,INK,.2))
                    else:house(g,0,52,.36,0)
        if t>21.65:heart(g,582,1262,30+5*sin(t*8),RED)
    elif i==8: # ketawa di meja makan
        lampu(g,540,960,1.15,1);j=7*abs(sin(t*8))*(t>23.2);ayah(g,270,1900,800,(TEPI,((15,-62),(20,-52))));ibu(g,810,1900-j,760);g.man(540,1890-j*1.5,600,shirt=ANAK,arms=UP if t>23.2 else (((-14,-60),(-12,-52)),((14,-60),(12,-52))));meja(g,1590)
        for X in(270,810):mangkuk(g,X,1556,.95,1);wap(g,X,1450,t+X,.7)
        if t>23.25:[txt(g,'ha',X,Y+10*sin(t*6+X),s*pop(t,z),RED) for X,Y,s,z in((420,1180,70,23.3),(670,1150,84,23.5),(560,1060,62,23.75))]
    elif i==9: # malam ini, ayah pulang
        stars(g,t,.7,44,1300);bulan(g,200,930,48);ground(g,1700,hx('0A1026'));house(g,780,1706,1.6,1);X=130+95*(t-25.13);ayah(g,X,1800,640,(((-15,-62),(-20,-48)),((15,-62),(20,-50))),.06,(t-25.13)*1.25);begkerja(g,X-20*6.4,1800-42*6.4,.40)
    elif i==10: # sambut di pintu
        ground(g,1730,hx('5A1538'));pintu(g,290,1735,330,860,0);g.glow(700,1300,560,LITE,.5);bulan(g,370,960,26);ayah(g,300,1740,740,(TEPI,((15,-66),(27,-66))));p=min(t,28.6)-27.58;X=930-330*sm(p/.95)
        with P(g,X,1800-14*abs(sin(p*11)),0,-1,1):g.man(0,0,500,shirt=ANAK,walk=p*3.4 if p<.95 else None,arms=(((-15,-72),(-22,-88)),((15,-72),(25,-88))))
        ibu(g,930,1800,690,arms=((-15,-62),(-26,-66)));drift(g,t,690,1180,4,RED,28.2,55);sepasang(g,120,1850,.34,KULIT,1)
    elif i==11: # ambil begnya
        g.glow(540,1300,600,LITE,.5);v=sm((t-29.4)/.45);X=440+170*v;begkerja(g,X,1420,1.5);tangan(g,X-95-260*v,1268,.95,1,TEAL,.02);tangan(g,X+330-210*min(1,v*1.6+.2),1262,.72,-1,ANAK,.02)
    elif i==12: # segelas air
        g.glow(540,1250,600,LITE,.5);v=sm((t-30.1)/.5);w=sm((t-30.35)/.7);X=900-260*v;tangan(g,X+120,1500,1.15,-1,ANAK,.02);gelas(g,X-10,1478,1.7,.15+.8*w)
        for q in range(5):d=(t*.9+q/5)%1;g.circ(X-60+q*26,1440-230*d*w,7,WHITE,.6*(1-d)*w)
        tangan(g,110+60*v,1640,1.15,1,TEAL,-.05)
    elif i==13: # terima kasih, ayah
        g.glow(540,1300,760,CREAM,.8);halo(g,540,1300,t,.7);ground(g,1740,hx('C9682F'));v=sm((t-32.5)/.4)
        ayah(g,600,1800,860,(((-15,-60),(-21,-44)),TEPI2));g.man(600-175*1+45*v,1806,540,shirt=ANAK,lean=.09*v,arms=(((-15,-66),(-10,-60)),((15,-72),(26,-76))))
        with P(g,600,1800,0,8.6):g.line([(-9,-73),(-19,-64),(-24+2*v,-50)],6.4,mix(TEAL,INK,.14));g.circ(-24+2*v,-49,3.5,SKIN)
        drift(g,t,300,1180,6,RED,32.6,48);sepasang(g,850,1812,.42,KULIT,1)
    elif i==14: # kasut yang tinggal
        stars(g,t,.6,40,1300);g.poly([(500,790),(580,790),(860,1700),(220,1700)],LITE,.15);g.glow(540,1560,460,LITE,.55);ground(g,1680,hx('0A1026'));g.rr(190,1640,700,60,10,hx('5B4632'));sepasang(g,520,1645,1.35,KULIT,1)
        flower(g,880,1560,.75,CREAM,.1)
        for q in range(5):d=(t*.22+q/5)%1;g.circ(360+q*90+20*sin(d*6+q),1600-700*d,6,LITE,sin(pi*d))
    elif i==15: # sedekahkan Al-Fatihah
        v=eo((t-35.7)/.8);g.glow(540,900,640,LITE,.55*v);ground(g,1740,hx('0F1A40'));g.poly([(210,1800),(870,1800),(960,1900),(120,1900)],hx('8E3B6E'));g.line([(190,1850),(890,1850)],8,GOLD);duduk_doa(g,540,1845,780,shirt=ANAK,pants=NAVY)
        for q in range(9):d=(t*.35+q*.137)%1;g.circ(540+(q%5-2)*70*(1+d),1530-660*d,8,LITE,sin(pi*d)*v)
    elif i==16: # langkah kita hari ini
        g.glow(840,1000,560,LITE,.7);g.circ(840,1000,96,LITE);p=t-37.42;ground(g,1660,hx('5A2145'));g.poly([(-90,1700),(1170,1700),(1170,1960),(-90,1960)],hx('3C1440'))
        for q in range(9):X=(q*190-p*150)%1710-250;tapak(g,X,1770+(q%2)*92,.95,LITE,.55,pi/2)
        g.man(470,1830,860,shirt=ANAK,walk=p*1.15,lean=.05,arms=(((-15,-62),(-22,-48)),((15,-62),(21,-50))))
    else: # langkah ayah
        g.glow(760,1000,640,LITE,.9);halo(g,760,1010,t,.9);g.circ(760,1010,110,LITE);ground(g,1690,hx('C9682F'));p=t-39.75;wk=p*.95
        for q in range(6):X=(q*200-p*120)%1200-150;tapak(g,X,1800+(q%2)*70,.9,hx('7A3E2C'),.5*(X<560),pi/2)
        ayah(g,640,1800,860,(((-15,-62),(-22,-46)),((15,-62),(20,-48))),.03,wk);g.man(330,1806,440,shirt=ANAK,walk=wk,lean=.04,arms=(((-15,-64),(-20,-52)),((15,-72),(27,-84))))
        drift(g,t,470,1180,4,RED,41.7,45)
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
