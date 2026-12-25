"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=51.0;NF=1530
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'tahu',None,[(.03,1.41,'Ada seorang|*suami'),(1.53,2.65,'yang setiap|*hujung *minggu'),(2.67,4.18,'belajar membaiki|*mesin *jahit.')]),
(4.6,'resah','left',[(4.74,5.52,'Pada|*mulanya,'),(5.65,6.75,'sebuah|*mesin pun'),(6.77,9.02,'mengambil masa|*berhari-hari|untuk dibaiki.')]),
(9.5,'rumah','left',[(9.65,10.6,'Isterinya|menyediakan'),(10.62,12.07,'satu|*sudut *kecil|di rumah'),(12.41,13.5,'supaya segala|*peralatan'),(13.52,14.64,'*mudah|dicari.')]),
(15.17,'senja','left',[(15.32,16.75,'Pada hari|*pelanggan|*pertama'),(16.77,17.7,'datang|mengambil *mesin,')]),
(18.0,'sayang','iris',[(18.15,19.78,'isterinya|*tersenyum|*panjang.')]),
(20.22,'malam','left',[(20.37,21.95,'Dia *tahu|berapa kali|suaminya'),(21.97,23.7,'*membuka dan|*memasang semula'),(23.72,24.89,'bahagian|yang *sama')]),
(25.02,'tenang','iris',[(25.16,26.57,'sehingga|*akhirnya|*berjaya.')]),
(27.03,'sayang','up',[(27.18,28.75,'Begitulah|besarnya *makna'),(28.77,30.1,'apabila ada|*seseorang'),(30.12,31.72,'yang *percaya|pada *usaha kita'),(32.03,33.41,'sejak kita|masih *belajar.')]),
(33.88,'rumah','left',[(34.03,34.95,'Kadang-kadang'),(34.97,35.65,'kita boleh|*membantu'),(35.67,37.35,'dengan *menjaga|*anak seketika,')]),
(37.48,'tenang','left',[(37.63,39.08,'memberi|*pandangan|yang *jujur')]),
(39.21,'senja','left',[(39.36,40.52,'atau sekadar|*bertanya'),(40.71,42.04,'apa yang|*dipelajari|hari ini.')]),
(42.6,'tahu','iris',[(42.75,44.15,'Semoga|*rumah *kita'),(44.17,45.0,'menjadi tempat|pasangan'),(45.02,46.91,'berasa *berani|untuk *mencuba|*lagi,')]),
(47.12,'malam','left',[(47.27,48.18,'walaupun|*semalam'),(48.33,49.05,'belum|*berjaya.')])]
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
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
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
def cup(g,x,y,k,t):
    with P(g,x,y,0,k):
        g.ring(66,14,30,13,WHITE);g.rr(-64,-38,128,104,28,WHITE);g.circ(0,-34,58,hx('7A4A2E'),1,1,.2)
        for q in(-1,1):g.line([(q*22+8*sin(t*3+v+q),-66-v*14) for v in range(5)],8,hx('B9A58C'),.8)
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
def kid(g,x,y,h,arm=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),co=GOLD,walk=None,d=1):g.man(x,y,h,d=d,arms=arm,shirt=co,pants=hx('7A2E4A'),walk=walk)
def kilau(g,x,y,r,a=1):
    if r>.5:g.path((x,y-r),[(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y),(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r),(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y),(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r)],WHITE,a)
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
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
def wsit(g,x,y,h,co=PURP,tud=ROSE,arm=((-17,-30),(-24,-36))):
    with P(g,x,y,0,h/100):
        g.path((-9,-48),[(-13,-30,-13,-18,-15,-10),(-22,-8,-24,-2,-22,0),(20,0),(20,-12,12,-30,9,-48)],co);g.rr(-20,-3,12,4,2,INK)
        g.line([(8,-42),(13,-28),(3,-20)],6.2,mix(co,WHITE,.12));g.line([(-8,-42),*arm],6.2,mix(co,INK,.15));g.circ(*arm[-1],3.2,SKIN)
        g.path((0,-73),[(11,-73,12,-60,11,-50),(15,-40,12,-34,0,-30),(-12,-34,-15,-40,-11,-50),(-12,-60,-11,-73,0,-73)],tud);g.circ(0,-60,6.6,SKIN,1,.92,1.08)
# ---- alat lukisan projek ini
BESI=hx('44528F')
def mesin(g,x,y,k,t=0,jalan=0,rai=0,co=BESI,r=0):
    """mesin jahit lama; jalan=1 berpusing, rai 0..1 = terbongkar"""
    if k<=.01:return
    L_=mix(co,WHITE,.16);a=t*9*jalan;b=(26*abs(sin(t*15)))*jalan
    def bhg(dx,dy,ro):return P(g,dx*rai,dy*rai+(8*sin(t*3+dx)*rai),ro*rai,1)
    with P(g,x,y,r,k):
        with bhg(0,40,0):g.rr(-200,-34,400,34,10,KAYU);g.rr(-186,-50,372,20,6,co)
        with bhg(50,-20,.35):g.rr(88,-222,84,176,16,co)
        with bhg(-10,-190,-.18):g.rr(-160,-262,336,76,34,L_);g.line([(-120,-226),(130,-226)],6,GOLD);g.circ(0,-226,13,GOLD)
        with bhg(-80,-70,-.45):g.rr(-176,-262,78,146,20,co);g.circ(-137,-160,10,GOLD)
        with bhg(-120,60,.8):g.line([(-137,-118),(-137,-78+b)],8,hx('D7DCE8'));g.line([(-150,-62),(-120,-62)],9,hx('AEB9D0'))
        with bhg(90,-50,1.2):
            g.ring(196,-160,46,15,hx('AEB9D0'));[g.line([(196,-160),(196+44*cos(a+q*pi/3*2),-160+44*sin(a+q*pi/3*2))],8,hx('AEB9D0')) for q in range(3)];g.circ(196,-160,11,GOLD)
        with bhg(60,-250,.4):g.rr(42,-316,44,52,6,RED);g.rr(36,-322,56,9,4,KAYU);g.rr(36,-268,56,9,4,KAYU)
        if rai<.05:g.line([(64,-300),(-90,-292),(-137,-262)],3.5,GOLD,.9);g.line([(-137,-262),(-137,-80+b)],3,GOLD,.9)
def gear(g,x,y,r,a,co):
    g.poly([(x+(r if (q//2)%2==0 else r*.76)*cos(a+q*pi/8),y+(r if (q//2)%2==0 else r*.76)*sin(a+q*pi/8)) for q in range(16)],co);g.circ(x,y,r*.34,INK,.55)
def alatan(g,q,x,y,k,r=0,co=None):
    """0 pemutar skru, 1 sepana, 2 gunting, 3 tukul, 4 benang"""
    if k<=.02:return
    with P(g,x,y,r,k):
        m=co or hx('AEB9D0');h_=lambda c_:co or c_
        if q==0:g.rr(-16,-96,32,92,14,h_(RED));g.line([(0,-6),(0,82)],13,m);g.poly([(-10,80),(10,80),(6,100),(-6,100)],m)
        elif q==1:g.line([(0,-58),(0,64)],26,m);g.ring(0,-78,30,18,m);g.ring(0,84,24,16,m)
        elif q==2:g.line([(-26,-92),(20,34)],16,m);g.line([(26,-92),(-20,34)],16,m);g.ring(-34,66,28,14,h_(GOLD));g.ring(34,66,28,14,h_(GOLD))
        elif q==3:g.rr(-11,-60,22,156,8,h_(KAYU));g.rr(-56,-98,112,48,10,m)
        else:g.rr(-34,-52,68,104,6,h_(TEAL));g.rr(-46,-68,92,18,7,h_(KAYU));g.rr(-46,50,92,18,7,h_(KAYU))
def jahitan(g,pts,v,w=9,co=GOLD,a=1):
    """garisan jahitan putus-putus, v = bahagian yang sudah siap"""
    n=int((len(pts)-1)*cl(v))
    for q in range(0,n,4):g.line(pts[q:min(q+3,n+1)],w,co,a) if min(q+3,n+1)-q>1 else None
def hatipts(x,y,r,n=120):return [(x+r*16*sin(q*2*pi/n)**3/17,y-r*(13*cos(q*2*pi/n)-5*cos(4*q*pi/n)-2*cos(6*q*pi/n)-cos(8*q*pi/n))/16) for q in range(n+1)]
def bengkel(g,y,co):g.rr(20,y,1040,52,14,mix(co,WHITE,.12));g.rr(50,y+52,980,34,4,mix(co,INK,.2));[g.rr(X,y+86,56,500,6,mix(co,INK,.3)) for X in(96,928)]
PEL=hx('E98A3B')
def art(i,g,t,u,e):
    c=g.c
    if i==0: # belajar membaiki setiap hujung minggu
        lampu(g,760,1010,.95,.8);k=pop(t,1.6)
        if k>0:
            for q,s_ in enumerate(('SABTU','AHAD')):
                with P(g,185+q*205,985,.03*sin(t*3+q),pop(t,1.6+q*.22)+.001):g.rr(-92,-88,184,186,14,CREAM);g.rr(-92,-88,184,58,14,RED);txt(g,s_,0,-46,40,CREAM);g.ring(0,36,34,11,GOLD)
        g.man(330,1800,660,shirt=TEAL,arms=(((-15,-62),(-6,-57)),((15,-64),(27,-60+2*sin(t*9)))));bengkel(g,1480,KAYU);k=pop(t,.35);mesin(g,745,1480,1.02*k,t,0,.16*sm((t-2.7)/.5));alatan(g,0,520+4*sin(t*9),1400,.62,1.0)
        g.rr(88,1452,200,28,6,CREAM);g.rr(84,1430,200,24,6,BLUE)
        if t>2.7:[gear(g,X,Y,(44,32,26)[q]*pop(t,2.75+q*.12),t*(1.6,-2.2,2.8)[q],(GOLD,hx('AEB9D0'),ROSE)[q]) for q,(X,Y) in enumerate(((560,1130),(632,1080),(500,1075)))]
    elif i==1: # berhari-hari
        v=cl((t-6.7)/2.3);n=int(v*4.99);f=v*5%1;a=pi*f;X,Y=540-470*cos(a),1010-150*sin(a);co=GOLD if n%2==0 else CREAM;g.glow(X,Y,170,co,.6);g.circ(X,Y,50,co);ground(g,1700,hx('160A26'))
        g.man(215,1790,560,shirt=TEAL,arms=(REACH,((15,-66),(9,-86+2*sin(t*8)))));mesin(g,720,1560,.98,t,0,.25+.75*sm((t-5.6)/.7));g.rr(470,1560,500,40,10,KAYU);[g.rr(X,1600,36,200,5,mix(KAYU,INK,.25)) for X in(500,904)]
        for q in range(2):
            k=pop(t,6.0+q*.3)
            if k>0:txt(g,'?',150+q*130,1200+10*sin(t*5+q),110*k,hx('FF9F8F'))
        k=pop(t,6.75)
        if k>0:g.rr(880-120*k,880-60*k,240*k,120*k,26*k,CREAM);txt(g,f'Hari {n+1}',880,900,60*k,INK)
    elif i==2: # satu sudut kecil, alatan mudah dicari
        g.rr(60,850,960,840,14,hx('FFEBC4'));ground(g,1690,hx('C9652B'));k=pop(t,10.65);g.rr(400,900,560*max(k,.01),430,18,hx('D9A25E'));z=pop(t,11.4)
        if k>.9:
            for q in range(5):
                X,Y=(480,580,690,800,890)[q],1120;s=12.45+q*.24;d=sm((t-s)/.3);alatan(g,q,X,Y,.86,0,hx('B57F3E'))
                if d>0:alatan(g,q,X+(300-X)*(1-d),Y+(1500-Y)*(1-d)-120*sin(pi*d),.86,(1-d)*2.4)
                if d>=1:g.circ(X,Y-106 if q!=4 else Y-86,8,INK)
        if z>0:
            with P(g,680,930,.02*sin(t*3),z):g.rr(-200,-44,400,88,18,RED);txt(g,'Sudut Abang',0,17,52,CREAM)
        wife(g,235,1770,600,(((-15,-60),(-14,-44)),((15,-66),(26,-78+3*sin(t*8)))));g.rr(420,1500,560,40,10,KAYU);[g.rr(X,1540,36,240,5,mix(KAYU,INK,.25)) for X in(450,914)];mesin(g,700,1500,.62*pop(t,11.0),t)
        if t>13.6:[tick(g,(480,580,690,800,890)[q],1270,.8*pop(t,13.6+q*.1)) for q in range(5)]
        if t>14.5:heart(g,260,1100-8*sin(t*5),54*pop(t,14.5),RED)
    elif i==3: # pelanggan pertama
        g.glow(540,1200,560,LITE,.35);door(g,880,1660,250,640,sm((t-15.5)/.4),KAYU);ground(g,1650,hx('4A1B4E'));k=pop(t,15.9);s=sm((t-15.7)/.7);h_=sm((t-16.8)/.5)
        with P(g,380,930,.02*sin(t*3),1):g.rr(-250,-60,500,120,20,CREAM);txt(g,'BAIKI MESIN JAHIT',0,16,46,INK)
        g.man(215,1770,600,shirt=TEAL,arms=(REACH,((16,-62),(28,-60))));ibu(g,940-190*s,1774,560,PEL,hx('FFD98A'),*(((-15,-62),(-27,-62)),((15,-58),(13,-42))));mesin(g,400+120*h_,1470,.62,t)
        if t>17.1:drift(g,t,520,1200,4,GOLD,17.1,40);kilau(g,640,1290,60*abs(sin(t*5)))
        if k>0:g.circ(700,1020,72*k,RED);txt(g,'1',700,1050,92*k,CREAM)
    elif i==4: # isteri tersenyum panjang
        s=sm((t-18.3)/.7);halo(g,540,1270,t,1.5*s);g.glow(540,1290,720,LITE,.45*s);wajah(g,540,1290,1.42,s,-.8*(1-s*.4),t)
        for q in range(7):
            k=pop(t,18.75+q*.08);X,Y=((120,900),(960,880),(95,1330),(985,1300),(170,1610),(920,1610),(70,1120))[q]
            if k>0:flower(g,X,Y+10*sin(t*2+q),.95*k,(GOLD,CREAM,ROSE)[q%3],.2*sin(t*1.5+q),0)
    elif i==5: # membuka dan memasang semula berkali-kali
        stars(g,t,.5);lampu(g,560,1000,.9,.9);n=min(12,int(max(0,(t-20.7)/.32)));z=abs(sin((t-20.7)/.32*pi/2)) if t>20.7 else 0;ground(g,1720,hx('070B1C'))
        g.man(255,1800,620,shirt=TEAL,arms=(((-15,-62),(-6,-57)),((15,-64),(27,-60+4*sin(t*12)))));mesin(g,620,1480,.86,t,0,.62*z);bengkel(g,1480,hx('5B3324'))
        for q in range(n):
            X=110+(q%6)*48;Y=890+(q//6)*120;k=pop(t,20.7+q*.32)
            if q%6==5:g.line([(X-48*5-30,Y+74),(X-48*5-30+250*cl(k),Y+6)],11,RED)
            else:g.line([(X-12,Y),(X-12,Y+80*cl(k))],11,CREAM)
        s=sm((t-22.0)/.5)
        g.rr(930,1080,200,640,6,hx('3A4F96'));g.rr(946,1096,184,624,4,hx('FFD98A'));wife(g,1150-120*s,1760,560,(((-15,-62),(-24,-60)),((15,-60),(14,-44))));cup(g,1150-120*s-150,1430,.5,t)
    elif i==6: # akhirnya berjaya
        s=sm((t-25.45)/.95);halo(g,540,1230,t,1.4*s);g.glow(540,1230,620,LITE,.5);mesin(g,640,1560,1.18,t,1,0);g.rr(110,1560,900,60,12,KAYU);g.path((60,1496),[(200,1478,360,1500,470,1494),(470,1512),(330,1520,200,1500,40,1700),(10,1650,20,1520,60,1496)],ROSE)
        jahitan(g,hatipts(300,1090,200),s,13);g.man(210,1900,0.6)
        if s>=1:heart(g,300,1090,120*pop(t,26.4)*(1+.06*sin(t*7)),RED)
        k=pop(t,25.9)
        if k>0:
            for q in range(18):d=((t-25.9)*.75+q*.13)%1;g.rr(80+(q*197)%920,860+760*d,18,26,4,(RED,GOLD,BLUE,CREAM)[q%4],sin(pi*d))
            tick(g,860,1090,2.1*k)
    elif i==7: # seseorang yang percaya, sejak masih belajar
        halo(g,540,1200,t,.9);g.glow(540,1200,600,LITE,.4);s=sm((t-28.7)/.6);w=sm((t-30.1)/.9);l=sm((t-31.95)/.4);y=1560-190*w+7*sin(t*2.4)
        tangan(g,560+700*(1-s),y+50,1.55,-1,PURP,.02);py=(1650 if s<1 else y+2);py=1650+(y-1650)*s
        g.man(500,py,430,shirt=TEAL,arms=(((-15,-62),(-9,-56)),((15,-62),(9,-56))) if w<.6 else UP);alatan(g,1,500+96*w,py-215-215*w,.55,.4*sin(t*3)*w)
        if l>0:
            with P(g,500,py-.60*430,0,pop(t,31.98)):g.rr(-54,-54,108,108,8,WHITE);txt(g,'L',0,38,108,RED)
        if w>0:jahitan(g,[(1010-q*4.6,1010+70*sin(q*.11)-q*.6) for q in range(110)],w,11);heart(g,880,980-8*sin(t*4),70*pop(t,30.5),RED)
        if t>32.3:[bintang(g,300+q*200,900+30*abs(q-1),34*pop(t,32.4+q*.25),1,.1*sin(t+q),.7) for q in range(3)]
    elif i==8: # menjaga anak seketika
        g.rr(60,850,960,840,14,hx('FFEBC4'));ground(g,1690,hx('C9652B'));g.rr(560,890,400,330,12,KAYU);g.rr(576,906,368,298,4,hx('9ED0E8'));c.save();c.rectangle(576,906,368,298);c.clip();g.man(690,1420,460,shirt=TEAL,arms=(((-15,-62),(-6,-57)),((15,-64),(26,-60+4*sin(t*11)))));mesin(g,830,1190,.42,t);g.rr(576,1188,368,30,2,KAYU);c.restore();g.line([(760,906),(760,1204)],8,KAYU,.35)
        b=pop(t,35.75);j=14*sin(t*6);wife(g,350,1770,620,(((-15,-62),(3,-54)),((15,-62),(17,-57)))if b>0 else (((-15,-60),(-14,-44)),((15,-66),(22,-88+4*sin(t*9)))))
        if b>0:bayi(g,372,1410+j,1.25*b,t);[heart(g,470+q*60,1290-60*q-20*((t*.8+q*.4)%1),24,RED,1-((t*.8+q*.4)%1)*.7,0,0) for q in range(2)]
        s=sm((t-36.0)/.5);kid(g,1160-430*s,1800-18*abs(sin(t*6)),330,(((-15,-66),(-24,-78)),((15,-62),(20,-52))));[g.rr(X,Y,70,70,10,co) for X,Y,co in((860,1730,RED),(934,1730,BLUE),(896,1660,GOLD))]
    elif i==9: # pandangan yang jujur
        ground(g,1700,hx('083235'));g.glow(540,1250,520,LITE,.35);v=sm((t-38.75)/.45);k=pop(t,37.9);g.man(235,1790,600,shirt=TEAL,arms=(REACH,((16,-62),(28,-62))));wife(g,850,1794,565,(((-15,-64),(-27,-70)),((15,-60),(14,-44))))
        g.rr(370,1330,330,250,12,ROSE);g.rr(370,1330,330,250,12,WHITE,.18);jahitan(g,[(400+q*2.7,1450+(1-v)*46*sin(q*.11)) for q in range(101)],1,11,mix(RED,GOLD,v))
        if k>0:bubble(g,690,1000,560,150,CREAM,1,1,k);txt(g,'Senget sikit, abang',690,1016,50*k,INK)
        tick(g,700,1590,1.4*pop(t,39.0))
    elif i==10: # apa yang dipelajari hari ini
        y=1090+30*sm(u/4);g.glow(540,y,560,hx('FFD98A'),.6);hill(g,1430,30,hx('A63F5A'),.5);hill(g,1520,22,hx('7A2E55'),2,180);ground(g,1620,hx('4A1B4E'));g.rr(90,1590,900,40,10,KAYU);[g.rr(X,1630,40,110,4,mix(KAYU,INK,.3)) for X in(130,910)]
        sit(g,300,1690,590,TEAL,up=1);wsit(g,780,1690,560,arm=((-17,-32),(-25,-40)));cawan(g,480,1590,.5,t,TEAL);cawan(g,600,1590,.5,t+1,ROSE,1)
        k=pop(t,39.95);z=pop(t,41.0)
        if k>0:bubble(g,690,1130,560,130,CREAM,1,1,k);txt(g,'Belajar apa hari ni?',690,1146,50*k,INK)
        if z>0:
            bubble(g,310,925,430,220,hx('CFF0E6'),-1,1,z)
            if z>.8:gear(g,200,925,52,t*1.6,hx('2F9F7C'));mesin(g,335,985,.34,t,1);alatan(g,2,455,925,.52,.2*sin(t*3))
    elif i==11: # rumah tempat untuk berani mencuba lagi
        stars(g,t,.7);halo(g,540,1300,t,.7);ground(g,1690,hx('0B1430'));house(g,300,1690,1.45,1);wife(g,210,1800,420,(((-15,-60),(-14,-44)),((15,-70),(22,-92))));g.rr(560,1640,420,60,28,hx('CF4C70'));g.rr(580,1616,380,50,24,ROSE)
        ST=[(600+q*105,1540-q*150) for q in range(4)];[g.rr(X-70,Y,140,26,12,GOLD,cl((t-43.0-q*.15)/.2)) for q,(X,Y) in enumerate(ST)];bintang(g,985,850,64,1,.1*sin(t*2))
        f=t-43.6;jatuh=1.15
        if f<0:X,Y=470,1800
        elif f<jatuh:
            z=f/jatuh*2.6;n=int(min(z,1.0));fr=cl(z-n);A_=[(470,1800),ST[0],ST[1]];q=min(int(z),1);X,Y=(A_[q][0]+(A_[q+1][0]-A_[q][0])*cl(z-q),A_[q][1]+(A_[q+1][1]-A_[q][1])*cl(z-q)-90*sin(pi*cl(z-q)))
            if z>2:d=(z-2)/.6;X,Y=705+60*d,1390+230*d*d
        else:
            z=max(0,(t-45.1)/.42);A_=[(770,1620),ST[0],ST[1],ST[2],ST[3]];q=min(int(z),3);d=cl(z-q);X,Y=(A_[q][0]+(A_[q+1][0]-A_[q][0])*d,A_[q][1]+(A_[q+1][1]-A_[q][1])*d-90*sin(pi*d))
        g.man(X,Y,330,shirt=TEAL,arms=UP if t>45.1 or 0<f<.9 else (REACH,DOWN));
        if 44.6<t<45.2:[kilau(g,770+q*70,1560-20*abs(q),34) for q in(-1,1)]
        if t>46.75:heart(g,740,960,50*pop(t,46.8),RED)
    else: # semalam belum berjaya, hari ini cuba lagi
        v=sm((t-49.05)/.9);
        g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('F2A65A'),.0)
        if v<1:stars(g,t,.7*(1-v));bulan(g,840,930,58*(1-.6*v)) if v<.7 else None
        g.glow(540,1500,900,hx('FFB45E'),.75*v);g.circ(540,1620-560*v,150*v+.6,hx('FFF1BE'),cl(v*2));lampu(g,300,1000,.7,.5*(1-v)+.01)
        g.man(230,1800,620,shirt=TEAL,arms=(((-15,-62),(-6,-57)),((15,-64),(27,-60+3*sin(t*10)))));wife(g,60+(890-60)*1,1804,585,(((-15,-62),(-22,-58)),((15,-60),(14,-44))));r_=.55*(1-sm((t-48.6)/.6));mesin(g,560,1480,.92,t,1 if t>49.2 else 0,r_);bengkel(g,1480,hx('6E3F2C'))
        jahitan(g,hatipts(540,985,150),sm((t-49.3)/1.0),12)
        if t>50.2:heart(g,540,985,84*pop(t,50.2),RED)
        for q in range(3):
            with P(g,150+q*330,1690,.4*q,1-v*.999):g.poly([(-34,-20),(-6,-34),(28,-22),(34,10),(6,30),(-30,18)],CREAM,1-v)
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
