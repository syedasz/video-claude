"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=48.7;NF=1461
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'tenang',None,[(.03,1.05,'Pada *pintu|*peti *sejuk'),(1.07,2.03,'sebuah|keluarga,'),(2.34,3.8,'ada sekeping|*kalendar|*kecil.')]),
(4.26,'tahu','iris',[(4.4,5.4,'Setiap hari|*Rabu'),(5.54,6.99,'dibulatkan|dengan|*pen *biru.')]),
(7.42,'rumah','left',[(7.56,8.15,'Itulah hari'),(8.17,9.3,'seorang *ayah|*menjemput'),(9.32,10.2,'*anaknya|pulang'),(10.22,11.08,'dari kelas|*mengaji.')]),
(11.66,'marah','left',[(11.8,13.4,'Pernah sekali|dia *terlupa')]),
(13.42,'resah','left',[(13.45,14.95,'sehingga|isterinya|*terpaksa'),(14.97,16.44,'*bergegas|keluar dari|tempat kerja.')]),
(16.96,'malam','up',[(17.1,18.76,'Malam itu dia|*meminta|*maaf,')]),
(19.06,'tahu','left',[(19.2,20.3,'*menanda|kalendar'),(20.32,21.93,'dan memasang|*peringatan|di telefon.')]),
(22.57,'rumah','iris',[(22.71,23.58,'Sejak|hari itu,'),(23.79,24.57,'setiap|*Rabu'),(24.73,26.45,'dia tiba|*sepuluh *minit|lebih *awal.')]),
(26.95,'tenang','left',[(27.09,27.91,'*Lama-kelamaan,'),(28.21,30.1,'isterinya|sudah boleh|*menyelesaikan kerja'),(30.12,31.05,'pada petang|*Rabu'),(31.07,32.24,'dengan hati|yang *tenang.')]),
(32.81,'sayang','iris',[(32.95,34.65,'Begitulah|caranya|*kepercayaan'),(34.77,35.5,'*tumbuh|*semula.')]),
(36.15,'tahu','left',[(36.29,37.56,'Selepas|*memohon|*maaf,'),(37.85,38.9,'fikirkan|*satu *perkara'),(38.92,40.19,'yang boleh|kita *ubah.')]),
(40.62,'senja','left',[(40.76,41.25,'Kemudian,'),(41.48,42.8,'*tunaikanlah|dengan *setia,')]),
(43.03,'malam','iris',[(43.17,44.75,'termasuk|pada hari|*pasangan kita'),(44.77,46.61,'sudah *tidak|*mengingatkan|kita lagi.')])]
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
def bubble(g,x,y,w,h,co=CREAM,tail=-1,a=1,k=1):
    if k>.01:
        with P(g,x,y,0,k):
            with A(g,a):g.poly([(tail*w*.18,h*.36),(tail*w*.36,h*.36),(tail*w*.42,h*.8)],co);g.rr(-w/2,-h/2,w,h,min(w,h)*.38,co)
def bulan(g,x,y,r,co=CREAM):
    c=g.c;g.glow(x,y,r*3.4,co,.4);c.push_group();g.circ(x,y,r,co);c.set_operator(C.OPERATOR_DEST_OUT);g.circ(x+r*.44,y-r*.22,r*.86,(0,0,0));c.set_operator(C.OPERATOR_OVER);c.pop_group_to_source();c.paint()
def cawan(g,x,y,k,t=0,co=TEAL,sumbing=0,isi=1,wap=1,emas=0,r=0,warna=None):
    """cawan lama; (x,y) = tengah dasar. sumbing=1 ada serpihan hilang, emas = tampalan emas"""
    if k<=.01:return
    c=g.c;W_=warna or CREAM
    with P(g,x,y,r,k):
        g.circ(0,2,92,INK,.18,1.25,.16)
        c.push_group();g.ring(112,-96,44,22,mix(W_,INK,.08))
        g.path((-104,-176),[(-104,-60,-84,-6,-46,0),(46,0),(84,-6,104,-60,104,-176)],W_);g.path((40,-3),[(80,-14,98,-70,100,-176),(74,-176),(74,-80,62,-24,40,-3)],mix(W_,INK,.10))
        g.path((-102,-128),[(-60,-116,60,-116,102,-128),(98,-94),(60,-82,-60,-82,-98,-94),(-102,-128)],co);[g.circ(-66+q*33,-60+6*abs(q-2),8,co) for q in range(5)]
        g.circ(0,-176,104,mix(W_,WHITE,.4),1,1,.24);g.circ(0,-174,92,mix(W_,INK,.22),1,1,.2)
        if isi>.02:g.circ(0,-174+14*(1-isi),(76+14*isi),TEH if isi<=1 else GOLD,1,1,.18);g.circ(-26,-178+14*(1-isi),26,mix(TEH,WHITE,.4),.7,1,.18)
        if sumbing:c.set_operator(C.OPERATOR_DEST_OUT);g.poly([(-92,-206),(-78,-158),(-60,-138),(-46,-150),(-30,-146),(-20,-206)],(0,0,0));c.set_operator(C.OPERATOR_OVER)
        c.pop_group_to_source();c.paint()
        if sumbing:
            g.line([(-58,-138),(-44,-112),(-50,-92)],4,mix(W_,INK,.45))
            if emas>0:
                with A(g,emas):g.poly([(-83,-178),(-78,-158),(-60,-138),(-46,-150),(-30,-146),(-25,-170),(-52,-163)],GOLD);g.line([(-83,-172),(-78,-158),(-60,-138),(-46,-150),(-30,-146),(-24,-160)],6,hx('FFF1BE'));g.line([(-58,-138),(-44,-112),(-50,-92)],7,GOLD)
        if wap:
            for q in(-1,0,1):g.line([(q*36+13*sin(t*3+q+v*.8),-214-v*17) for v in range(6)],9,WHITE,.5*wap)
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def door(g,x,y,w,h,op,co=hx('8A5138'),lit=1):
    """pintu; op 0 tutup .. 1 buka"""
    g.rr(x-w/2-26,y-h-26,w+52,h+26,10,hx('5B3324'));g.rr(x-w/2,y-h,w,h,3,mix(hx('3A2A4A'),hx('FFDC8C'),lit))
    if op<.98:
        ww=w*(1-op*.86);X=x-w/2;sk=34*op;D=mix(co,INK,.25)
        g.poly([(X,y-h),(X+ww,y-h-sk),(X+ww,y+sk),(X,y)],co)
        for a,b in((.08,.46),(.54,.92)):g.poly([(X+ww*.16,y-h+h*a),(X+ww*.84,y-h+h*a),(X+ww*.84,y-h+h*b),(X+ww*.16,y-h+h*b)],D)
        g.circ(X+ww*.9,y-h*.48,11,GOLD)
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
def meja(g,y,co=KAYU):
    """meja makan panjang, menutup separuh bawah badan"""
    g.rr(20,y,1040,58,20,mix(co,WHITE,.12));g.rr(50,y+58,980,40,4,mix(co,INK,.2));[g.rr(X,y+98,56,420,6,mix(co,INK,.3)) for X in(96,928)]
def periuk(g,x,y,k,t):
    with P(g,x,y,0,k):[g.line([(q*30+8*sin(t*4+q+v),-60-v*15) for v in range(5)],8,WHITE,.6) for q in(-1,0,1)];g.rr(-84,-40,168,110,26,hx('8FA6D9'));g.rr(-94,-50,188,24,12,hx('6F86BD'));g.circ(0,-58,13,INK);[g.rr(s*104-20,-20,40,18,8,INK) for s in(-1,1)]
def rain(g,t,x0,x1,y0,y1,n=26,a=.55,co=hx('BFD6FF')):
    for q in range(n):
        d=(t*1.5+q*.618)%1;x=x0+(x1-x0)*((q*.377)%1);y=y0+(y1-y0)*d;g.line([(x,y),(x-7,y+40)],6,co,a*min(1,5*d,5*(1-d)))
def sampul(g,x,y,k,s,buka=0,r=0):
    with P(g,x,y,r,k):
        g.rr(-150,-95,300,190,14,hx('E9C48E'))
        if buka>0:
            for q in range(3):g.rr(-100+q*34,-95-(70+q*22)*buka,150,120,8,(hx('8FC7A0'),hx('F0A9A0'),hx('9FC2EE'))[q]);g.circ(-25+q*34,-60-(70+q*22)*buka,17,WHITE,.6)
        g.rr(-150,-60,300,155,14,hx('F4D9AE'));g.line([(-146,-54),(0,24),(146,-54)],6,hx('D9B47E'));g.rr(-84,28,168,52,24,RED);txt(g,s,0,67,42,CREAM)
def sapu(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.line([(0,-110),(0,30)],12,hx('8A5138'));g.path((-14,24),[(14,24),(46,100),(-46,100)],GOLD);g.rr(-18,18,36,14,5,RED)
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
# ---- alat lukisan projek ini
PEN=hx('2F7BF6')
def bulat(g,x,y,r,v,w=9,co=PEN,sy=.86):
    """bulatan pen biru, v = bahagian yang sudah dilukis"""
    n=int(46*cl(v))
    if n>1:g.line([(x+r*(1+.05*sin(q*.21))*cos(-2.0+q*2*pi/42),y+r*sy*(1+.05*cos(q*.17))*sin(-2.0+q*2*pi/42)) for q in range(n+1)],w,co)
def pen(g,x,y,k,r=.6):
    """pen biru; (x,y) = mata pen"""
    with P(g,x,y,r,k):g.poly([(0,0),(-13,-34),(13,-34)],INK);g.rr(-15,-190,30,160,8,PEN);g.rr(-15,-150,30,14,2,WHITE);g.rr(-12,-222,24,36,8,mix(PEN,INK,.35));g.rr(10,-214,8,70,4,mix(PEN,INK,.35))
def kalendar(g,x,y,k,v=(0,0,0,0),tanda=(0,0,0,0),silang=None,r=0):
    """kalendar kecil; v = kemajuan bulatan bagi empat hari Rabu"""
    if k<=.02:return
    with P(g,x,y,r,k):
        g.rr(-306,-262,620,560,22,INK,.2);g.rr(-310,-270,620,560,22,WHITE);g.rr(-310,-270,620,96,22,RED);g.rr(-310,-210,620,36,2,RED);[g.circ(X,-270,13,hx('AEB9D0')) for X in(-190,0,190)]
        for q,h_ in enumerate('ISRKJSA'):txt(g,h_,-252+q*84,-200,46,WHITE)
        for w in range(4):
            for q in range(7):txt(g,str(w*7+q+1),-252+q*84,-94+w*104,42,PEN if q==2 else INK)
            bulat(g,-84,-108+w*104,45,v[w],8)
            if tanda[w]>0:tick(g,-50,-76+w*104,.58*tanda[w])
            if silang==w:g.line([(-118,-142+w*104),(-50,-74+w*104)],10,RED);g.line([(-50,-142+w*104),(-118,-74+w*104)],10,RED)
def peti(g,x,y,k):
    """peti sejuk"""
    with P(g,x,y,0,k):
        g.rr(-250,-900,500,900,34,hx('CFE3EA'));g.rr(-250,-900,500,900,34,WHITE,.25);g.rr(-250,-610,500,10,2,hx('8FA9B5'));g.rr(196,-800,22,130,10,hx('8FA9B5'));g.rr(196,-560,22,220,10,hx('8FA9B5'));[g.rr(X,-6,60,22,6,INK) for X in(-210,150)]
        with P(g,-130,-760,-.08,1):g.rr(-70,-64,140,128,4,CREAM);g.circ(-22,0,16,TEAL);g.circ(22,0,16,ROSE);g.circ(0,22,10,GOLD);heart(g,0,-34,15,RED);g.circ(0,-64,10,RED)
        g.circ(40,-790,20,GOLD);flower(g,110,-730,.5,ROSE,.2,0)
def surau(g,x,y,k):
    with P(g,x,y,0,k):
        g.rr(-230,-250,460,250,6,CREAM);g.path((-120,-250),[(-130,-350,-40,-380,0,-440),(40,-380,130,-350,120,-250)],hx('2F9F7C'));g.line([(0,-440),(0,-476)],7,GOLD);bulan(g,0,-494,17,GOLD)
        g.rr(-250,-268,500,26,6,hx('E0C9A0'))
        for X in(-160,160):g.path((X-34,-50),[(X-34,-130),(X-34,-168,X-8,-176,X,-196),(X+8,-176,X+34,-168,X+34,-130),(X+34,-50)],hx('9ED0E8'))
        g.path((-56,0),[(-56,-120),(-56,-176,-14,-188,0,-216),(14,-188,56,-176,56,-120),(56,0)],hx('7A4A2C'))
def telefon(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.rr(-112,-206,224,412,34,INK);g.rr(-98,-186,196,372,22,hx('E6F0FF'));g.rr(-30,-198,60,10,5,hx('44528F'))
def loceng(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.path((-52,34),[(-40,10,-44,-50,0,-54),(44,-50,40,10,52,34)],GOLD);g.rr(-60,30,120,14,7,mix(GOLD,INK,.15));g.circ(0,52,13,mix(GOLD,INK,.25));g.circ(0,-58,9,GOLD)
def buku_(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-46,-34,92,68,8,hx('2F8F5C'));g.rr(-36,-24,72,48,4,GOLD,.5);g.circ(0,0,13,GOLD)
def anak(g,x,y,h,arm=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),walk=None,d=1):
    """anak berkopiah putih"""
    g.man(x,y,h,d=d,arms=arm,shirt=CREAM,pants=hx('2F8F5C'),walk=walk)
    with P(g,x,y,0,h/100):g.path((-9,-93.5),[(-9,-103,9,-103,9,-93.5),(4,-96,-4,-96,-9,-93.5)],hx('2F9F7C'))
def art(i,g,t,u,e):
    c=g.c
    if i==0: # peti sejuk dan kalendar kecil
        z=1+.42*sm((t-2.3)/1.6);g.glow(540,1200,600,LITE,.4)
        with P(g,540,850,0,z):
            g.c.translate(-540,-850);ground(g,1690,hx('083235'));g.rr(-60,1240,350,450,4,hx('2F7F78'));g.rr(-60,1216,356,30,6,hx('E6D3B0'));g.rr(800,1240,360,450,4,hx('2F7F78'));g.rr(794,1216,366,30,6,hx('E6D3B0'));cawan(g,130,1216,.5,t,TEAL);periuk(g,950,1160,.8,t)
            peti(g,540,1700,.94);k=pop(t,1.7);kalendar(g,515,1290,.55*max(k,.02),r=.02*sin(t*3));g.circ(515,1142,13,RED,cl(k))
    elif i==1: # Rabu dibulatkan pen biru
        g.glow(540,1280,640,LITE,.3);v=[cl((t-5.55-q*.33)/.3) for q in range(4)];kalendar(g,540,1290,1.36,v,r=0)
        n=min(3,int(max(0,t-5.5)/.33));f=cl((t-5.55-n*.33)/.3);a=-2.0+f*2*pi*1.08;K=1.36;s=sm((t-5.0)/.4)
        px=540+K*(-84+45*cos(a));py=1290+K*(-108+n*104+39*sin(a));pen(g,px+500*(1-s),py+300*(1-s),1.25)
        if 4.8<t<5.6:g.rr(540+K*(-84)-58,1290-K*236,116,60,14,GOLD,.45*pop(t,4.85))
    elif i==2: # ayah menjemput anak dari kelas mengaji
        g.circ(170,930,78,hx('FFF6DC'));cloud(g,420+16*sin(t),920,.5,WHITE,.8);hill(g,1470,22,hx('7DB36A'),.4);surau(g,770,1580,1.12);ground(g,1575,hx('4F9A68'));g.rr(-90,1690,1260,170,2,hx('E9C48E'));k=pop(t,10.3)
        if k>0:g.rr(770-190*k,1235,380*k,74,14,hx('2F8F8C'));txt(g,'KELAS MENGAJI',770,1286,42*k,CREAM)
        s=sm((t-7.6)/1.2);r_=sm((t-9.3)/.7);X=-80+400*s;g.man(X,1820,600,shirt=TEAL,walk=t*2 if s<.99 else None,arms=(REACH,((16,-62),(26,-54))));A_=770-250*r_
        if t>9.0:anak(g,A_,1826-(18*abs(sin(t*8)) if r_<1 else 0),340,(((-15,-66),(-25,-78)),((15,-62),(16,-50))),walk=t*3 if r_<1 else None);buku_(g,A_+62,1826-165,.62)
        if t>10.0:heart(g,430,1200-8*sin(t*5),60*pop(t,10.0),RED);drift(g,t,430,1190,4,RED,10.1,45)
    elif i==3: # terlupa
        g.poly([(-90,700),(620,700),(460,2050),(-90,2050)],hx('5B0F1A'),.6);lampu(g,240,1000,.7,.8);g.man(215,1800,560,shirt=TEAL,arms=(((-15,-62),(-6,-56)),((15,-62),(8,-56))));g.rr(-30,1530,480,40,8,KAYU);[g.rr(X,1570,34,260,4,mix(KAYU,INK,.3)) for X in(30,370)];g.rr(150,1420,190,112,10,INK);g.rr(160,1430,170,92,4,hx('9FC2EE'));g.rr(130,1526,230,12,5,hx('AEB9D0'))
        g.line([(620,760),(470,1900)],12,CREAM,.6);surau(g,850,1580,.82);g.poly([(486,1600),(1170,1600),(1170,2050),(430,2050)],hx('3A0A14'));rain(g,t,560,1080,900,1640,26,.6);anak(g,790,1800,330,(((-15,-60),(-7,-52)),((15,-60),(7,-52))));buku_(g,790,1628,.5)
        k=pop(t,12.0);jam(g,860,955,96*max(k,.01),-pi/2+pi/6*6.2,-pi/2+(t-11.6)*2.4)
        z=pop(t,12.9)
        if z>0:g.circ(255,1105,92*z,CREAM);txt(g,'?',255,1150,130*z,RED);[txt(g,'?',900,1470+0,0.1,RED)];g.circ(700,1390,9,CREAM);bubble(g,690,1330,150,110,CREAM,1,1,z);txt(g,'...',690,1340,70*z,INK)
    elif i==4: # isteri bergegas keluar
        g.rr(-60,860,1200,800,2,hx('3A2358'));[g.rr(60+q*270,900,190,210,8,hx('8E84B0'),.35) for q in range(4)];ground(g,1660,hx('160A26'));s=sm((t-14.9)/1.4);d_=sm((t-14.0)/.3)
        g.rr(60,1480,380,36,8,KAYU);[g.rr(X,1516,30,230,4,mix(KAYU,INK,.3)) for X in(90,380)];g.rr(130,1372,180,108,10,INK);g.rr(140,1382,160,88,4,hx('9FC2EE'))
        for q in range(6):
            d=cl((t-14.9-q*.08)/1.1)
            if d>0:
                with P(g,300+q*60+120*d,1450-260*sin(pi*d)+260*d,d*4+q,1):g.rr(-34,-44,68,88,4,CREAM);[g.rr(-22,-26+z*18,44,6,3,hx('C9BFD8')) for z in range(3)]
        door(g,940,1662,230,620,sm((t-15.0)/.4),hx('6E5A86'));X=340+420*s;ln=.13*sm((t-14.9)/.3)
        with P(g,X,1760-20*abs(sin(t*11))*(t>14.9),ln):wife(g,0,0,590,(((-15,-62),(-26,-72)),((15,-64),(26,-58))) if t>14.9 else (((-15,-60),(-14,-44)),((15,-66),(9,-84))));beg_=1;g.rr(-190,-330,84,70,12,RED);g.ring(-148,-332,24,8,RED)
        if t>14.9:[g.line([(X-190-q*30-90*((t*3+q*.3)%1),1330+q*95),(X-320-q*30-90*((t*3+q*.3)%1),1330+q*95)],10,CREAM,.6) for q in range(4)]
        jam(g,540,985,88*pop(t,13.75),-pi/2+pi/6*6.3,-pi/2+(t-13)*3)
        if t<14.95:txt(g,'!',470,1160,140*pop(t,14.0),GOLD)
    elif i==5: # meminta maaf
        stars(g,t,.6);lampu(g,700,1000,.7,.7);ground(g,1700,hx('070B1C'));b=sm((t-17.6)/.5);v=sm((t-18.3)/.6)
        with P(g,300+20*b,1790,.10*b):g.man(0,0,610,shirt=TEAL,arms=(REACH,((14,-64),(1,-66))))
        wife(g,800,1794,570,(((-15,-60),(-7,-57)),((15,-60),(7,-56))) if v<.5 else (((-15,-62),(-25,-62)),((15,-60),(14,-44))))
        with A(g,1):
            X,Y,R=560,1290,96;of=26*(1-v)
            for s_ in(-1,1):c.save();c.new_path();c.move_to(X+s_*of,Y-150);[c.line_to(X+s_*of+(18 if q%2 else -18),Y-150+q*50) for q in range(7)];c.line_to(X+s_*320,Y+160);c.line_to(X+s_*320,Y-160);c.close_path();c.clip();heart(g,X+s_*of,Y,R,mix(hx('8A5A70'),RED,.3+.7*v));c.restore()
            if v>.8:jl=[(X+(18 if q%2 else -18),Y-70+q*30) for q in range(6)];[g.line([(x_-14,y_),(x_+14,y_+4)],7,CREAM,(v-.8)*5) for x_,y_ in jl]
        k=pop(t,17.75);bubble(g,325,985,520,150,CREAM,-1,1,k)
        if k>.5:txt(g,'Maaf, sayang',325,1003,62*k,INK)
    elif i==6: # tanda kalendar, pasang peringatan
        s=sm((t-20.35)/.45);g.glow(540,1280,600,LITE,.3);kx=540-250*s;kk=1.08-.38*s;v=[1,cl((t-19.35)/.55),0,0];v=[1,1,cl((t-19.35)/.6),cl((t-19.95)/.35)];kalendar(g,kx,1300,kk,v,(1,0,0,0),1)
        if s<.5:
            n=2 if t<19.95 else 3;f=v[n];a=-2+f*2*pi*1.08;pen(g,kx+kk*(-84+45*cos(a))+600*s,1300+kk*(-108+n*104+39*sin(a)),1.15)
        if s>0:
            X=800+500*(1-s);z=pop(t,20.95);telefon(g,X,1290,1.18,.02*sin(t*30)*(t>21.3));loceng(g,X,1190,1.25*max(z,.02),.25*sin(t*26)*(t>21.0));txt(g,'RABU',X,1345,54,INK);txt(g,'5.20',X,1420,78,PEN)
            if t>21.3:[g.ring(X,1190,110+60*((t*1.4+q/2)%1),7,GOLD,1-((t*1.4+q/2)%1)) for q in range(2)]
            tick(g,X+110,1500,1.2*pop(t,21.6))
    elif i==7: # tiba sepuluh minit lebih awal
        cloud(g,880+14*sin(t),930,.42,WHITE,.8);hill(g,1470,22,hx('7DB36A'),.4);surau(g,790,1580,1.08);ground(g,1575,hx('4F9A68'));g.rr(-90,1690,1260,170,2,hx('E9C48E'));k=pop(t,24.0);w=sm((t-25.1)/.7);a0=-pi/2+2*pi*20/60;a1=-pi/2+2*pi*30/60
        jam(g,270,1010,165*max(k,.01),-pi/2+pi/6*5.35,a1-(a1-a0)*w,(a0,a1) if w>.05 else None)
        if w>.5:g.circ(480,920,78*pop(t,25.5),PEN);txt(g,'-10',480,944,66*pop(t,25.5),WHITE)
        s=sm((t-22.65)/1.0);g.man(-80+410*s,1820,600,shirt=TEAL,walk=t*2 if s<.99 else None,arms=(REACH,((16,-68),(24,-88+3*sin(t*8))) if t>25.6 else ((15,-60),(14,-44))))
        r_=sm((t-25.7)/.6)
        if t>25.6:anak(g,790-200*r_,1826-20*abs(sin(t*8)),340,UP,walk=t*3 if r_<1 else None);heart(g,560,1240,52*pop(t,26.0),RED)
    elif i==8: # isteri kerja dengan hati tenang
        g.rr(60,850,960,850,14,hx('1F6F6A'));ground(g,1700,hx('083235'));g.rr(110,890,420,300,12,hx('CFE3EA'));g.rr(126,906,388,268,4,hx('FFD9A0'));c.save();c.rectangle(126,906,388,268);c.clip();z=sm((t-28.9)/1.2);X=60+230*z;g.circ(440,960,34,hx('FFF1BE'));g.rr(126,1130,388,60,1,hx('4F9A68'));g.man(X,1166,220,shirt=TEAL,walk=t*2 if z<1 else None,arms=(REACH,((15,-60),(20,-46))));anak(g,X+68,1168,138,(((-15,-66),(-20,-84)),((15,-60),(14,-44))),walk=t*3 if z<1 else None);c.restore()
        wife(g,690,1790,640,(((-15,-62),(-10,-55)),((15,-62),(6,-54))));meja(g,1500,KAYU);g.rr(500,1376,230,126,10,INK);g.rr(478,1494,276,12,5,hx('AEB9D0'));cawan(g,905,1500,.62,t,ROSE,1)
        for q,s_ in enumerate((28.9,29.35,29.8)):
            k=pop(t,s_);
            if k>0:g.rr(120,1300+q*62,250,48,10,CREAM);g.rr(190,1318+q*62,150,12,6,hx('C9B79A'));tick(g,150,1324+q*62,.5*k)
        if t>31.0:
            for r in range(2):d=((t-31.0)*.6+r/2)%1;g.ring(690,1370,60+180*d,7,LITE,(1-d)*.8)
            heart(g,690,1130-8*sin(t*3),58*pop(t,31.2),RED)
    elif i==9: # kepercayaan tumbuh semula
        v=sm((t-33.9)/1.7);halo(g,540,1150,t,.5+.8*v);g.glow(540,1150,560,LITE,.4+.3*v);g.path((330,1500),[(750,1500),(700,1790),(380,1790)],hx('B5643C'));g.rr(306,1460,468,64,14,hx('C9764A'));g.line([(520,1524),(556,1590),(516,1650),(548,1720)],9,mix(hx('B5643C'),INK,.4));jl=sm((t-33.2)/.5);[g.line([(520+(q%2)*20-22,1545+q*44),(520+(q%2)*20+26,1549+q*44)],8,GOLD,jl) for q in range(5)]
        g.circ(540,1466,190,hx('5B3324'),1,1,.16);H_=430*v;pts=[(540+22*sin(q*.32)*v,1460-H_*q/20) for q in range(21)]
        if v>.02:g.line(pts,17,hx('2F8F5C'))
        for q in range(6):
            k=pop(t,34.05+q*.24);s_=q%2*2-1;yy=1460-430*(.2+.13*q);
            if k>0 and yy>1460-H_-20:
                with P(g,540,yy,s_*(.55+.05*sin(t*2+q)),k):g.path((0,0),[(s_*30,-46,s_*110,-50,s_*140,-8),(s_*110,28,s_*40,26,0,0)],hx('4FB878') if q%2 else hx('6CCB8E'))
        k=pop(t,35.2)
        if k>0:heart(g,540,960-6*sin(t*4),104*k*(1+.05*sin(t*7)),RED)
        for q in range(4):
            d=cl((t-33.1-q*.45)/.5);a=(q-1.5)*.9
            if 0<d<1:bulat(g,540+300*sin(a)*(1-d),980+430*d,44,1,8)
    elif i==10: # satu perkara yang boleh kita ubah
        g.glow(540,1260,600,LITE,.35);sl=sm((t-37.95)/.4);PS=((290,1010),(790,1010),(290,1350),(790,1350),(540,1640))
        for q,(X,Y) in enumerate(PS):
            k=pop(t,36.5+q*.12);f=q==3;a_=1 if f or sl==0 else 1-.68*sl
            if k>0:
                with A(g,a_):
                    with P(g,X,Y,0,k*(1+.18*sl*f)):
                        g.circ(0,0,140,CREAM)
                        if q==0:periuk(g,0,18,.9,t)
                        elif q==1:telefon(g,0,0,.46);g.circ(0,0,20,RED)
                        elif q==2:sapu(g,0,2,.95,.12*sin(t*3))
                        elif q==3:jam(g,0,0,96,-pi/2+pi/6*5.4,-pi/2+2*pi*20/60)
                        else:sampul(g,0,0,.62,'BIL')
        v=cl((t-38.2)/.6);bulat(g,790,1350,196,v,17)
        if .0<v and t<39.2:a=-2+v*2*pi*1.08;pen(g,790+196*cos(a),1350+168*sin(a),1.4)
        if t>39.3:g.circ(950,1180,60*pop(t,39.3),PEN);txt(g,'1',950,1206,80*pop(t,39.3),WHITE)
    elif i==11: # tunaikan dengan setia
        y=1090;g.glow(780,y,560,hx('FFD98A'),.7);g.circ(800,y,130,hx('FFF1BE'));hill(g,1440,30,hx('A63F5A'),.5);ground(g,1540,hx('4A1B4E'));f=max(0,(t-41.0)/.36);n=int(f)
        PT=[(130+q*165,1800-q*52) for q in range(6)]
        for q,(X,Y) in enumerate(PT):
            on=f>=q;g.circ(X,Y,74,WHITE,.95 if on else .35,1,.42);bulat(g,X,Y,74,cl(f-q+.4) if f>q-.4 else 0,9,sy=.42);txt(g,'RABU',X,Y+11,34,PEN if on else INK,1 if on else .5)
        q=min(n,4) if f<5 else 5;d=cl(f-n) if f<5 else 0;q2=min(q+1,5);X=PT[q][0]+(PT[q2][0]-PT[q][0])*d;Y=PT[q][1]+(PT[q2][1]-PT[q][1])*d-80*sin(pi*d);g.man(X,Y,440,shirt=TEAL,walk=t*2 if 0<f<5 else None,arms=(REACH,((15,-62),(20,-46))))
        for z in range(min(n,5)):tick(g,PT[z][0]+46,PT[z][1]-34,.7)
        heart(g,905,1010,64*pop(t,42.6),RED)
    else: # tetap datang walaupun tidak diingatkan
        stars(g,t,.8);bulan(g,860,910,62);ground(g,1690,hx('0A0F26'));g.rr(-60,1000,480,700,6,hx('3A4A80'));g.poly([(-90,1010),(180,830),(460,1010)],hx('5B3A5E'));g.rr(90,1150,230,280,8,hx('5C74C4'));g.rr(104,1164,202,252,4,hx('FFD98A'));g.glow(205,1290,300,LITE,.6);c.save();c.rectangle(104,1164,202,252);c.clip();wife(g,205,1640,430,(((-15,-62),(-7,-57)),((15,-62),(7,-56))));c.restore()
        s=sm((t-43.6)/2.2);X=1010-330*s;wk=t*1.7 if s<.99 else None;g.man(X,1810,560,shirt=TEAL,walk=wk,d=-1,arms=(REACH,((15,-62),(23,-48))));anak(g,X-160,1816,325,(((-15,-60),(-14,-44)),((15,-66),(19,-80))),walk=t*2.6 if wk else None,d=1);buku_(g,X-215,1816-150,.5)
        g.glow(X-70,1560,360,LITE,.3);v=cl((t-46.2)/.9);bulat(g,X-75,1545,330,v,15,sy=1.0)
        k=pop(t,45.0)
        if k>0:
            with P(g,590,1010,.04*sin(t*3),k*.9*(1-.999*sm((t-46.7)/.3))):telefon(g,0,0,.62);loceng(g,0,-10,.7);g.line([(-62,-80),(62,70)],15,RED)
        if t>47.0:heart(g,X-75,1150-8*sin(t*4),66*pop(t,47.0),RED)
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
