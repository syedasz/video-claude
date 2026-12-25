"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=54.4;NF=1632
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'senja',None,[(.03,1.15,'Ada *pasangan|yang masih'),(1.17,2.35,'menyimpan|dua biji'),(2.37,3.48,'*cawan|*lama')]),
(3.58,'tenang','left',[(3.65,4.56,'walaupun|sudah *mampu'),(4.69,6.38,'membeli satu|*set yang|*baharu.')]),
(6.93,'resah','iris',[(7.07,8.92,'Pada cawan|yang sedikit|*sumbing itu,')]),
(9.16,'sayang','up',[(9.3,10.5,'tersimpan|*kenangan'),(10.52,12.15,'*gaji *pertama|selepas|bernikah.')]),
(13.35,'rumah','left',[(13.51,14.05,'Dahulu,'),(14.15,15.94,'setiap kali|menerima|*gaji,')]),
(16.16,'senja','left',[(16.31,17.6,'mereka akan|*membancuh *teh'),(17.62,19.5,'dan duduk|*mengira *belanja|sebulan.')]),
(20.06,'marah','left',[(20.21,21.81,'Ada masa|*cukup-cukup|sahaja.')]),
(22.27,'tahu','up',[(22.42,23.4,'Namun|*sebelum'),(23.42,24.42,'menutup buku|*kira-kira,')]),
(24.66,'resah','left',[(24.81,26.58,'mereka cuba|asingkan|*sedikit *wang')]),
(26.6,'rumah','left',[(26.63,28.13,'untuk|menziarahi|*ibu *bapa.')]),
(29.38,'tenang','iris',[(29.53,30.35,'Hari *ini,'),(30.37,32.16,'rezeki mereka|sudah lebih|*lapang.')]),
(32.66,'senja','left',[(32.81,34.45,'*Dua *cawan itu|masih digunakan'),(34.47,36.63,'setiap kali|mereka berbincang|tentang *wang.')]),
(37.11,'malam','left',[(37.26,38.4,'Sambil|menikmati *teh,'),(38.78,40.24,'mereka|*mengingat|kembali')]),
(40.27,'rumah','iris',[(40.39,42.0,'siapa yang pernah|*berkongsi|*sedikit'),(42.02,43.42,'ketika hidup|masih *sempit.')]),
(44.61,'tahu','up',[(44.76,45.5,'Apabila|*Allah'),(45.52,47.01,'*meluaskan|*rezeki kita,')]),
(47.32,'sayang','iris',[(47.47,48.75,'semoga|*bertambah juga'),(48.77,49.6,'*kemurahan|hati kita')]),
(49.6,'senja','up',[(49.63,50.9,'terhadap|*pasangan'),(50.92,52.38,'yang menemani|*sejak *awal.')])]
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
def heart(g,x,y,r,co=RED,a=1,rot=0,shine=1):
    with P(g,x,y,rot,r):
        g.path((0,-.38),[(.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)],co,a)
        if shine:g.path((-.72,-.3),[(-.7,-.55,-.5,-.66,-.36,-.62),(-.52,-.5,-.6,-.4,-.58,-.2),(-.62,-.14,-.72,-.18,-.72,-.3)],mix(co,WHITE,.45),a)
def ibu(g,x,y,h,co=hx('8E3B6E'),tud=ROSE,arms=((-15,-58),(-13,-42)),armr=((15,-58),(13,-42))):
    with P(g,x,y,0,h/100):
        g.rr(-6,-4,5,5,2,INK);g.rr(1,-4,5,5,2,INK);g.line([(-8,-70),*arms],6.4,mix(co,INK,.15));g.circ(*arms[-1],3.2,SKIN)
        g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(-6,-1,6,-1,16,-3),(14,-20,13,-50,9,-76)],co);g.line([(8,-70),*armr],6.4,mix(co,WHITE,.12));g.circ(*armr[-1],3.2,SKIN)
        g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],tud);g.circ(0,-88,6.6,SKIN,1,.92,1.08)
def sit(g,x,y,h,shirt=CORAL,pants=NAVY,up=0):
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*14,-27),(e*8,-4)],8.6,mix(pants,WHITE,.05*(e+1)));g.line([(e*8,-3),(e*12,-2)],5.4,INK)
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt)
        for e in(-1,1):g.line([(e*10,-42),(e*17,-28),(e*3,-19)],6.4,mix(shirt,INK if e<0 else WHITE,.12))
        g.circ(0,-20,3.4,SKIN);Y=-55-4*up;g.line([(0,-48),(0,Y+4)],6,SKIN);g.circ(0,Y,8.2,SKIN,1,.94,1.08);c=g.c;c.new_path();c.arc(0,Y-1.6,9,pi*.92,pi*2.08);c.curve_to(5,Y-4+4*(1-up),-5,Y-4+4*(1-up),-8.6,Y);c.close_path();g.col(INK);c.fill()
def ground(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co,a)
def hill(g,y,amp,co,ph=0,f=210):g.poly([(-90,2050)]+[(x,y+amp*sin(x/f+ph)) for x in range(-90,1190,20)]+[(1170,2050)],co)
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def sofa(g,x,y,k,co=hx('7C4FA0')):
    with P(g,x,y,0,k):
        g.rr(-390,-300,780,250,60,mix(co,INK,.25));g.rr(-350,-150,700,110,36,co)
        for s in(-1,1):g.rr(s*370-60,-200,120,190,48,mix(co,WHITE,.12));g.rr(s*320-16,-20,32,34,6,INK)
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
def kid(g,x,y,h,arm=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),co=GOLD,walk=None,d=1):g.man(x,y,h,d=d,arms=arm,shirt=co,pants=hx('7A2E4A'),walk=walk)
def bubble(g,x,y,w,h,co=CREAM,tail=-1,a=1,k=1):
    if k>.01:
        with P(g,x,y,0,k):
            with A(g,a):g.poly([(tail*w*.18,h*.36),(tail*w*.36,h*.36),(tail*w*.42,h*.8)],co);g.rr(-w/2,-h/2,w,h,min(w,h)*.38,co)
def cup(g,x,y,k,t):
    with P(g,x,y,0,k):
        g.ring(66,14,30,13,WHITE);g.rr(-64,-38,128,104,28,WHITE);g.circ(0,-34,58,hx('7A4A2E'),1,1,.2)
        for q in(-1,1):g.line([(q*22+8*sin(t*3+v+q),-66-v*14) for v in range(5)],8,hx('B9A58C'),.8)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def table(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-150,-130,300,26,12,hx('8A5138'));[g.rr(X,-110,20,112,6,hx('6E3F2C')) for X in(-120,100)]
# ---- alat lukisan projek ini
def ev(t):return ENV[int(t*FPS)] if 0<=t*FPS<len(ENV) else 0
def sil(g,fn,co,a):
    """bayang-bayang sewarna"""
    c=g.c;c.push_group();fn();p=c.pop_group();c.set_source_rgba(*co,a);c.mask(p)
def wsit(g,x,y,h,co=PURP,tud=ROSE,arm=((-17,-30),(-24,-36))):
    with P(g,x,y,0,h/100):
        g.path((-9,-48),[(-13,-30,-13,-18,-15,-10),(-22,-8,-24,-2,-22,0),(20,0),(20,-12,12,-30,9,-48)],co);g.rr(-20,-3,12,4,2,INK)
        g.line([(8,-42),(13,-28),(3,-20)],6.2,mix(co,WHITE,.12));g.line([(-8,-42),*arm],6.2,mix(co,INK,.15));g.circ(*arm[-1],3.2,SKIN)
        g.path((0,-73),[(11,-73,12,-60,11,-50),(15,-40,12,-34,0,-30),(-12,-34,-15,-40,-11,-50),(-12,-60,-11,-73,0,-73)],tud);g.circ(0,-60,6.6,SKIN,1,.92,1.08)
def flower(g,x,y,k,co=ROSE,r=0,stem=1):
    with P(g,x,y,r,k):
        if stem:g.line([(0,0),(4,60),(0,120)],9,hx('2F8F5C'));g.circ(22,70,16,hx('3FA86C'),1,1.4,.7)
        for q in range(6):g.circ(26*cos(q*pi/3),26*sin(q*pi/3),20,co)
        g.circ(0,0,17,GOLD)
def lampu(g,x,y,k,on=1):
    if on:g.glow(x,y+40*k,420*k,LITE,.75*on)
    g.line([(x,y-240*k),(x,y-30*k)],6,INK);g.poly([(x-70*k,y+20*k),(x+70*k,y+20*k),(x+38*k,y-42*k),(x-38*k,y-42*k)],RED);g.circ(x,y+22*k,20*k,CREAM,on,1,.7)
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66))
UP=(((-15,-70),(-22,-92)),((15,-70),(22,-92)))
KAYU=hx('8A5138')
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def rain(g,t,x0,x1,y0,y1,n=26,a=.55,co=hx('BFD6FF')):
    for q in range(n):
        d=(t*1.5+q*.618)%1;x=x0+(x1-x0)*((q*.377)%1);y=y0+(y1-y0)*d;g.line([(x,y),(x-7,y+40)],6,co,a*min(1,5*d,5*(1-d)))
def beam(g,x,w0,w1,y1,a,co=hx('FFE9A8')):
    if a<=0:return
    gr=C.LinearGradient(0,720,0,y1);gr.add_color_stop_rgba(0,*co,0);gr.add_color_stop_rgba(.25,*co,a*.55);gr.add_color_stop_rgba(.8,*co,a*.16);gr.add_color_stop_rgba(1,*co,0);c=g.c;c.set_source(gr);c.new_path()
    for p in((x-w0,720),(x+w0,720),(x+w1,y1),(x-w1,y1)):c.line_to(*p)
    c.fill()
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def tangan(g,x,y,k,d,co,r=0):
    """tangan besar; d=1 datang dari kiri, d=-1 dari kanan; (x,y) = tapak tangan"""
    with P(g,x,y,r,k):
        D=mix(SKIN,INK,.14);g.line([(-d*900,150),(-d*150,26)],150,co);g.line([(-d*190,32),(-d*150,26)],162,mix(co,WHITE,.18));g.line([(-d*130,22),(-d*20,8)],84,SKIN)
        for q in(2,1,0):g.line([(d*20,14-q*10),(d*92,20-q*13),(d*158,2-q*15)],30,D if q else SKIN)
        g.circ(d*4,4,52,SKIN,1,1.2,.86);g.line([(-d*18,-22),(d*26,-66),(d*74,-70)],31,SKIN)
def kilau(g,x,y,r,a=1):
    if r>.5:g.path((x,y-r),[(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y),(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r),(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y),(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r)],WHITE,a)
def meja(g,y,co=KAYU):
    """meja makan panjang, menutup separuh bawah badan"""
    g.rr(20,y,1040,58,20,mix(co,WHITE,.12));g.rr(50,y+58,980,40,4,mix(co,INK,.2));[g.rr(X,y+98,56,420,6,mix(co,INK,.3)) for X in(96,928)]
TEH=hx('B5662B')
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
def dua(g,x,y,k,t,jarak=130,**w):
    """sepasang cawan: hijau (suami) dan merah jambu yang sumbing (isteri)"""
    cawan(g,x-jarak*k,y,k,t,TEAL,0,**w);cawan(g,x+jarak*k,y,k,t+1,ROSE,1,**w)
def syiling(g,x,y,r,sx=1):
    g.circ(x,y,r,hx('D99A1E'),1,max(abs(sx),.12));g.circ(x,y,r*.84,GOLD,1,max(abs(sx),.12))
    if abs(sx)>.5:
        with P(g,x,y,0,r/40):txt(g,'RM',0,11,29,hx('9A6410'))
def sampul(g,x,y,k,s,buka=0,r=0):
    with P(g,x,y,r,k):
        g.rr(-150,-95,300,190,14,hx('E9C48E'))
        if buka>0:
            for q in range(3):g.rr(-100+q*34,-95-(70+q*22)*buka,150,120,8,(hx('8FC7A0'),hx('F0A9A0'),hx('9FC2EE'))[q]);g.circ(-25+q*34,-60-(70+q*22)*buka,17,WHITE,.6)
        g.rr(-150,-60,300,155,14,hx('F4D9AE'));g.line([(-146,-54),(0,24),(146,-54)],6,hx('D9B47E'));g.rr(-84,28,168,52,24,RED);txt(g,s,0,67,42,CREAM)
def lejar(g,x,y,k,t,s0,rows,naik=0):
    """buku kira-kira; bar setiap belanja"""
    with P(g,x,y,0,k):
        g.rr(-262,-172,524,344,20,hx('8E3B2E'));g.rr(-246,-158,240,316,8,CREAM);g.rr(6,-158,240,316,8,CREAM);g.rr(-8,-158,16,316,2,mix(CREAM,INK,.2))
        for q,(n_,v) in enumerate(rows):
            z=eo((t-s0-q*.3)/.35);yy=-100+q*68
            if z>0:txt(g,n_,-126,yy+14,42,INK,z);g.rr(26,yy-16,200*v*z,30,10,(BLUE,RED,GOLD,hx('2F9F7C'))[q%4])
def cerek(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.path((66,-60),[(120,-70,120,-120,156,-138),(170,-122),(140,-90,140,-30,76,-10)],hx('7C8FB8'));g.ring(-20,-150,62,14,INK);g.path((-96,-130),[(-120,-40,-110,0,-80,0),(80,0),(110,0,100,-60,70,-130)],hx('9FB2D8'));g.rr(-100,-142,176,22,11,hx('C6D2EC'));g.circ(-12,-150,13,INK)
def tua(g,x,y,h,co,arms,isteri=0):
    """ibu bapa yang berusia"""
    if isteri:ibu(g,x,y,h,co,hx('E9E1D6'),*arms)
    else:
        g.man(x,y,h,shirt=co,pants=hx('6E5A4A'),arms=arms)
        with P(g,x,y,0,h/100):g.path((-9.3,-92.5),[(-9.6,-104.5,9.6,-104.5,9.3,-92.5),(4,-95,-4,-95,-9.3,-92.5)],WHITE)
def sepia(g,a=.16):g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('8A4B1E'),a)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # almari menyimpan dua cawan lama
        g.glow(540,1300,620,LITE,.4);o=sm((t-.5)/.8);g.rr(150,860,780,820,18,hx('5B3324'));g.rr(180,890,720,760,8,hx('3A1F18'));g.glow(540,1240,420*o+1,LITE,.75*o);[g.rr(180,Y,720,26,4,KAYU) for Y in(1370,1624)]
        for q in range(4):g.rr(236+q*158,1560-(q%2)*40,120,64+(q%2)*40,8,(hx('7A4A34'),hx('8E5A40'))[q%2])
        k=.35+.65*pop(t,1.2);dua(g,540,1368,.98*k if t>1.2 else .98*.9,t,wap=0,isi=0)
        for e_ in(-1,1):
            ww=372*(1-o*.80);X0=540+e_*372;g.poly([(X0,878),(X0-e_*ww,878-44*o),(X0-e_*ww,1662+44*o),(X0,1662)],KAYU)
            for a_,b_ in((.05,.47),(.53,.95)):g.poly([(X0-e_*ww*.14,878+784*a_),(X0-e_*ww*.86,878+784*a_),(X0-e_*ww*.86,878+784*b_),(X0-e_*ww*.14,878+784*b_)],mix(KAYU,INK,.2))
            g.circ(X0-e_*ww*.93,1270,12,GOLD)
        g.rr(130,1680,820,40,8,hx('4A281C'))
        if t>2.4:heart(g,540,1050-8*sin(t*5),56*pop(t,2.45),RED)
        if o>.8:
            for q in range(8):d=(t*.3+q/8)%1;g.circ(260+(q*173)%560,1340-380*d,6,LITE,.8*sin(pi*d))
    elif i==1: # mampu membeli set baharu
        ground(g,1690,hx('083235'));g.rr(420,880,600,560,18,hx('F4FFFB'),.14);[g.rr(420,Y,600,24,6,CREAM) for Y in(1130,1400)]
        for q in range(6):
            k=pop(t,4.72+q*.1);X,Y=(520,720,920)[q%3],(1130,1400)[q//3];cawan(g,X,Y,.80*k,t,(BLUE,GOLD,RED)[q%3],0,0,0,warna=WHITE)
            if k>.9:kilau(g,X-50,Y-128,34*(.4+.6*abs(sin(t*4+q))))
        k=pop(t,5.35)
        if k>0:
            with P(g,860,905,.08*sin(t*3),k):g.rr(-160,-52,320,104,20,RED);txt(g,'SET BAHARU',0,17,47,CREAM)
        g.man(150,1760,600,shirt=TEAL,arms=(REACH,((15,-66),(24,-78)) if t>4.7 else ((15,-60),(14,-44))));wife(g,345,1764,560,(((-14,-60),(-4,-58)),((14,-60),(6,-57))));dua(g,358,1764-.575*560,.30,t,150,wap=0,isi=0)
        if t>5.7:heart(g,350,1130-8*sin(t*5),44*pop(t,5.75),RED)
    elif i==2: # cawan yang sumbing
        g.glow(540,1340,620,LITE,.4);g.rr(-60,1650,1200,400,2,hx('3A1F4E'));cawan(g,520,1655,3.05*back((u+.1)/.4),t,ROSE,1,1,1,r=.018*sin(t*2))
        k=pop(t,8.0);X,Y=520-54*3.05,1655-160*3.05
        if k>0:
            g.ring(X,Y,(128+7*sin(t*6))*k,13,GOLD);[g.line([(X+(158+0)*cos(b),Y+158*sin(b)),(X+(158+44*k)*cos(b),Y+(158+44*k)*sin(b))],12,GOLD) for b in(pi*.95,pi*1.17,pi*1.39,pi*1.61)]
            v=cl((t-8.05)/.8)
            if v<1:g.poly([(X-130*v-20,Y-60*v+520*v*v),(X-130*v+24,Y-60*v-14+520*v*v),(X-130*v+8,Y-60*v+30+520*v*v)],CREAM,1)
    elif i==3: # kenangan gaji pertama dalam wap
        cawan(g,540,1760,1.35,t,ROSE,1,1,0);k=pop(t,9.4);z=.5+.5*sm((t-9.4)/.5)
        for q in range(4):g.circ(540+22*sin(t*2+q)*(1),1500-q*44,(22+q*11)*cl((t-9.35)*4-q*.5),CREAM,.75)
        if k>0:
            g.glow(540,1080,520,LITE,.5)
            for X,Y,R in((540,1090,300),(330,1130,190),(750,1130,190),(400,960,170),(680,960,170),(540,1220,210)):g.circ(X+5*sin(t*1.5+X),Y+4*sin(t*2+X),R*k,CREAM)
            if k>.7:
                g.man(330,1290,340,shirt=TEAL,arms=(REACH,GIVE));wife(g,750,1290,318,(TAKE,((15,-58),(13,-42))));s=pop(t,10.55);sampul(g,540,1090+(1-cl(s))*40,.82*max(s,.01),'GAJI',sm((t-11.0)/.4),.03*sin(t*4))
                if t>11.3:drift(g,t,540,960,5,RED,11.3,36)
                ks=pop(t,11.55)
                if ks>0:g.ring(500,900,24*ks,8,GOLD);g.ring(540,900,24*ks,8,GOLD);kilau(g,520,866,22*ks)
        sepia(g,.08*cl(t-9.4))
    elif i==4: # dahulu, setiap kali terima gaji
        g.rr(60,850,960,840,14,hx('F6DDB4'));ground(g,1690,hx('A85A2C'));g.rr(110,910,190,190,8,KAYU);g.rr(124,924,162,162,4,hx('9ED0E8'));[g.line([(X,Y),(X+46,Y+60),(X+20,Y+96)],5,hx('C99A66')) for X,Y in((900,880),(330,1560))]
        s=eo((t-14.2)/.55);k=pop(t,13.65)
        if k>0:
            with P(g,820,985,.03*sin(t*3),k):g.rr(-110,-100,220,210,16,CREAM);g.rr(-110,-100,220,58,16,RED);txt(g,'HARI GAJI',0,-58,36,CREAM);txt(g,'25',0,64,104,INK)
        up=t>14.6;g.man(320,1740,600,shirt=hx('5FA8A0'),arms=(REACH,((16,-64),(26,-64))) if up else (REACH,((15,-60),(14,-44))));wife(g,760,1744-24*abs(sin((t-14.7)*7))*(14.7<t<15.9),560,UP if up else (((-15,-60),(-14,-44)),((15,-60),(14,-44))))
        if t>14.15:sampul(g,560-20*s,760+(1345-760)*s,.72+.25*sm((t-14.8)/.3),'GAJI',sm((t-15.0)/.4),(1-s)*2)
        if t>15.2:
            for q in range(5):d=((t-15.2)*.7+q/5)%1;syiling(g,540+(q-2)*70*d+20,1200-150*sin(pi*d),24*sin(pi*d)**.4,cos(t*7+q))
        sepia(g,.12)
    elif i==5: # membancuh teh, mengira belanja
        lampu(g,540,1000,.9,.8);g.man(215,1800,640,shirt=hx('5FA8A0'),arms=(((-15,-62),(-9,-56)),((15,-62),(20,-56))));wife(g,865,1804,600,(((-15,-62),(-21,-57)),((15,-62),(9,-56))));meja(g,1480,hx('6E3F2C'))
        p=sm((t-16.4)/.3)*(1-sm((t-17.5)/.3));f=cl((t-16.6)/.85);cawan(g,410,1484,.72,t,TEAL,0,f,f);cawan(g,670,1484,.72,t,ROSE,1,cl(f*2-1) if t<17.4 else 1,cl(f*2-1))
        if p>0:
            tx=410 if f<.5 else 670;d_=-1 if f<.5 else 1;c.save();c.translate(tx-d_*150,1200-60*(1-p));c.scale(d_*.86,.86);cerek(g,0,0,1,.42*p);c.restore();g.line([(tx-d_*10,1176),(tx+d_*2,1270),(tx,1348)],13,TEH,p)
        k=pop(t,17.65)
        if k>0:lejar(g,540,1160,.98*k,t,17.9,(('Sewa',1),('Makan',.8),('Bil',.5),('Minyak',.35)))
        sepia(g,.10)
    elif i==6: # cukup-cukup sahaja
        g.glow(540,1100,520,LITE,.35);n=8
        with P(g,540,1010,.02*sin(t*6),1):g.rr(-170,-90,340,190,30,hx('7A3E2C'));g.rr(-170,-90,340,60,24,hx('9A5238'));g.rr(110,-20,80,56,16,hx('5B2A1E'));g.circ(140,8,12,GOLD)
        for q,w_ in enumerate(('SEWA','MAKAN','BIL','MINYAK')):
            X=165+q*250;fl=sum(t>20.3+z*.13+.35 for z in range(n) if z%4==q);g.rr(X-100,1450,200,190,14,hx('5B0F1A'));[syiling(g,X-38+v*76,1452-4*v,42) for v in range(fl)];g.rr(X-108,1470,216,180,14,(BLUE,hx('E98A3B'),hx('2F9F7C'),PURP)[q]);txt(g,w_,X,1578,44,CREAM)
        for z in range(n):
            d=(t-20.3-z*.13)/.35
            if 0<d<1:X=540+(165+(z%4)*250-540)*d;syiling(g,X,950+500*d-190*sin(pi*d),40,cos(t*14+z))
        if t>21.65:
            k=pop(t,21.68);txt(g,'0',540,1310,120*max(k,.01),CREAM) if 0 else None;tick(g,540,1270,1.9*k)
        ground(g,1650,hx('4E0B17'))
    elif i==7: # sebelum menutup buku
        g.glow(540,1250,600,LITE,.35);g.rr(-60,1560,1200,500,2,hx('5B3324'));v=.62*sm((t-23.0)/.8)-.62*sm((t-24.0)/.35);X0,Y0=540,1300
        g.rr(X0-390,Y0-270,390,540,16,hx('8E3B2E'));g.rr(X0-366,Y0-248,366,496,6,CREAM)
        for q,w_ in enumerate(('Sewa','Makan','Bil','Minyak')):yy=Y0-160+q*104;txt(g,w_,X0-215,yy+16,52,INK);tick(g,X0-64,yy,.72)
        ww=1-v;sk=70*sin(pi*min(v,.5));R=390*ww
        g.poly([(X0,Y0-270),(X0+R,Y0-270-sk),(X0+R,Y0+270-sk),(X0,Y0+270)],hx('8E3B2E'));g.poly([(X0,Y0-248),(X0+R*.94,Y0-248-sk),(X0+R*.94,Y0+248-sk),(X0,Y0+248)],mix(CREAM,INK,.12*v))
        for q in range(5):g.line([(X0+R*.12,Y0-150+q*76-sk*.12),(X0+R*(.84-.12*(q%2)),Y0-150+q*76-sk*.8)],7,hx('C9B79A'))
        dua(g,540,1790,.62,t,360)
        s=sm((t-22.95)/.3);tangan(g,X0+R+60+520*(1-s)+400*sm((t-23.85)/.3),Y0+60-sk,.80,-1,TEAL,.05)
        w=sm((t-23.62)/.3)
        if w>0:tangan(g,X0+230-900*(1-w),Y0+225,.80,1,PURP,-.05)
        k=pop(t,23.8)
        if k>0:g.circ(860,920,82*k,GOLD);txt(g,'!',860,960,120*k,INK)
    elif i==8: # asingkan sedikit wang
        g.glow(540,1260,560,LITE,.45);g.rr(-60,1640,1200,420,2,hx('3A1F4E'));T_=(25.05,25.45,25.85,26.2);n=sum(t>s+.4 for s in T_)
        for q in range(n):syiling(g,(450,560,630,500)[q],(1590,1598,1570,1530)[q],56,1)
        g.rr(350,1240,380,400,60,hx('CDE6FF'),.24);g.rr(350,1240,380,400,60,WHITE,.08);g.line([(392,1320),(392,1560)],14,WHITE,.55);g.rr(372,1206,336,46,16,hx('BFD6FF'),.6);k=pop(t,24.85)
        with P(g,540,1440,0,max(k,.01)):g.rr(-150,-46,300,92,18,CREAM);txt(g,'Ibu & Ayah',0,17,50,INK)
        for q,s in enumerate(T_):
            d=(t-s)/.4
            if d<1:
                X=540+(-1 if q%2==0 else 1)*30;Y=1010
                if d>-.8:syiling(g,X,Y+(580*max(d,0)**2),56,cos(max(d,0)*9))
        for q in(-1,1):b=12*sin(t*7+q);tangan(g,540+q*(330-0)-q*90,1010+b,.74,-q,(TEAL if q<0 else PURP),q*.12)
        dua(g,540,1800,.0,t)
        if t>26.1:heart(g,540,1130,50*pop(t,26.15),RED)
    elif i==9: # menziarahi ibu bapa
        g.circ(870,930,86,hx('FFF6DC'));cloud(g,260+16*sin(t),920,.55,WHITE,.8);hill(g,1430,34,hx('7DB36A'),.4);hill(g,1510,20,hx('4F9A68'),2,190);ground(g,1590,hx('3B8659'))
        for X,H_ in((90,560),(1010,480)):g.line([(X,1600),(X+16,1600-H_*.5),(X+6+8*sin(t),1600-H_)],24,hx('7A4A2C'));[g.path((X+6+8*sin(t),1600-H_),[(X+6+110*cos(b),1600-H_+110*sin(b)-50,X+6+150*cos(b),1600-H_+150*sin(b),X+6+190*cos(b),1600-H_+190*sin(b)+60),(X+6+130*cos(b),1600-H_+130*sin(b)+20,X+6+70*cos(b),1600-H_+60*sin(b)+20,X+6,1600-H_)],hx('2F7F4C')) for b in(-2.9,-2.3,-1.5,-.8,-.2)]
        [g.rr(X,1470,26,150,4,hx('5B3324')) for X in(330,470,640,790)];g.rr(290,1190,560,290,4,hx('B5764A'));[g.line([(290,1190+q*48),(850,1190+q*48)],4,hx('8A5138'),.6) for q in range(1,6)];g.poly([(230,1200),(570,960),(910,1200)],hx('8E4A34'));g.rr(520,1290,110,190,4,hx('5B3324'));[g.rr(X,1270,100,110,4,hx('FFD98A')) for X in(360,700)];[g.rr(510-q*8,1480+q*34,130+q*16,24,4,KAYU) for q in range(4)]
        s=sm((t-26.7)/1.0);hug=sm((t-28.2)/.5);tua(g,640+40*0,1760,520,hx('C9A15E'),(((-15,-64),(-26,-66)),((15,-60),(14,-44))));tua(g,830,1764,480,hx('6E8FB0'),(((-15,-64),(-25,-70)),((15,-60),(14,-44))),1)
        X=-120+500*s+40*hug;wk=t*2 if s<.99 else None;wife(g,X-185,1772-8*abs(sin(t*7))*(s<.99),500,(((-14,-60),(-13,-46)),((15,-68),(22,-88))));g.man(X,1768,540,shirt=hx('5FA8A0'),walk=wk,arms=(REACH,GIVE));k=X+.29*540
        if hug<1:
            with P(g,k,1768-.60*540,0,.62):g.path((-90,-6),[(90,-6),(66,60),(-66,60)],hx('E9C48E'));[g.circ(xx,-22-yy,28,co) for xx,yy,co in((-48,0,RED),(0,10,GOLD),(48,0,hx('E98A3B')),(-20,34,RED),(26,34,GOLD))]
        if t>28.0:heart(g,530,1130-8*sin(t*5),64*pop(t,28.05),RED);drift(g,t,540,1160,6,RED,28.2,60)
    elif i==10: # rezeki lebih lapang
        s=sm((t-30.3)/.8);halo(g,540,1200,t,.5+.7*s);g.glow(540,1200,640,LITE,.4+.3*s);hill(g,1560,20,hx('1F7A68'),.5);ground(g,1610,hx('135A50'))
        w1,w2=pop(t,30.75),pop(t,30.95);W_=hx('F4DDBB')
        for e_,w in((-1,w1),(1,w2)):
            if w>0:X=540+e_*285;g.rr(X-150,1620-250*w,300,250*w,6,mix(W_,INK,.06));g.poly([(X-180,1622-250*w),(X,1622-360*w),(X+180,1622-250*w)],hx('2F8F8C'));[g.rr(X-90+q*110,1620-190*w,70,84*w,5,hx('FFD25E')) for q in(0,1)]
        house(g,540,1622,.92+.62*back(s) if s>0 else .92,1)
        for q in range(8):flower(g,70+q*134,1660+(q*37)%50,.5*pop(t,31.2+q*.07),(ROSE,CREAM,GOLD)[q%3],.1*sin(t*2+q))
        g.man(430,1840,400,shirt=TEAL,arms=(REACH,((15,-60),(20,-48))));wife(g,560,1842,375,(((-15,-60),(-19,-48)),((15,-60),(14,-44))))
        for q in range(9):
            d=((t-31.0)*.35+q/9)%1
            if t>31.0+q*.05:bintang(g,100+(q*211)%900,840+640*d,18*sin(pi*d),1,t+q,.5)
    elif i==11: # dua cawan masih digunakan
        g.rr(60,850,960,850,14,hx('7A2E55'),.55);ground(g,1700,hx('4A1B4E'));g.rr(250,1000,580,18,6,CREAM);[cawan(g,330+q*105,1000,.44,t,(BLUE,GOLD,RED,BLUE,GOLD)[q],0,0,0,warna=WHITE) for q in range(5)]
        g.man(215,1800,640,shirt=TEAL,arms=(((-15,-62),(-9,-56)),((15,-62),(19,-58))));wife(g,865,1804,600,(((-15,-62),(-20,-59)),((15,-62),(9,-56))));meja(g,1480,hx('6E3F2C'));k=.9+.1*pop(t,32.9);g.glow(540,1400,360,LITE,.55);dua(g,540,1484,.86*k,t,150)
        z=pop(t,34.6)
        if z>0:
            with P(g,540,1175-6*sin(t*2),0,z):
                g.rr(-215,-135,430,270,26,INK);g.rr(-197,-117,394,234,14,hx('F4FFFB'))
                for q in range(5):v=eo((t-34.8-q*.12)/.4)*(.28+.17*q);g.rr(-165+q*68,92-190*v,46,190*v,8,(TEAL,ROSE,BLUE,GOLD,hx('2F9F7C'))[q])
                v=eo((t-35.4)/.6);P_=[(-142+q*68,30-(.28+.17*q)*150) for q in range(5)];nn=int(1+4*v);g.line(P_[:nn+1],8,INK,cl(v*3)) if nn>0 and v>0 else None
        if t>33.6 and z<=0:heart(g,540,1190-8*sin(t*5),60*pop(t,33.6),RED)
    elif i==12: # menikmati teh, mengingat kembali
        stars(g,t,.6);g.rr(150,860,780,560,14,hx('3A4F96'));g.rr(170,880,740,520,6,hx('0F1A44'));bintang(g,270,980,16,1,.1*sin(t),.6);bintang(g,420,930,11,1,.1*sin(t+1),.6);ground(g,1660,hx('070B1C'));sofa(g,540,1700,1.18,hx('CF4C70'))
        L_=sm((t-37.5)/.4)*(1-sm((t-38.5)/.4));sit(g,330,1690,560,TEAL,up=1);wsit(g,750,1690,535,arm=((-17,-32),(-23,-34-8*L_)));cawan(g,345,1690-120-70*L_,.42,t,TEAL,0,1,1);cawan(g,625,1690-190-50*L_,.42,t,ROSE,1,1,1)
        z=sm((t-38.6)/.7)
        for q in range(4):f=cl(z*4-q);g.circ(345+q*44,1330-q*42,(12+q*7)*f,CREAM,.85);g.circ(635-q*20,1310-q*36,(12+q*7)*f,CREAM,.85)
        if z>.5:
            k=back((z-.5)*2)
            for X,Y,R in((540,1030,200),(400,1050,130),(690,1050,130),(470,940,120),(620,940,120)):g.circ(X+4*sin(t*2+X),Y,R*k,CREAM)
            if k>.7:house(g,540,1150,.72,1)
    elif i==13: # berkongsi sedikit ketika sempit
        o=.62*sm((t-41.95)/.7)*(1-sm((t-43.5)/.6));g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('8A4B1E'),.22);g.rr(110,860,860,830,8,hx('E3C08E'));g.poly([(50,870),(540,770),(1030,870)],hx('7A4A34'));ground(g,1690,hx('7A3E22'));[g.line([(X,Y),(X+36,Y+54),(X+14,Y+90)],5,hx('B5865A')) for X,Y in((250,940),(840,1000))]
        d=(t*1.3)%1;g.circ(790,890+640*d*d,11,hx('6FA8D9'),1,.8,1.3);g.path((738,1580),[(842,1580),(826,1676),(754,1676)],hx('5C74C4'));g.rr(730,1568,120,18,8,hx('8FA6D9'));lampu(g,540,980,.55,.7)
        g.path((190,1770),[(260,1690,820,1690,890,1770),(820,1836,260,1836,190,1770)],hx('B5483A'));sit(g,340,1770,500,hx('5FA8A0'),up=1);wsit(g,730,1772,480,arm=((-17,-32),(-26,-32)))
        s=sm((t-40.75)/.5);g.poly([(430,1730),(640,1730),(610,1690),(460,1690)],hx('5F9A52'))
        for e_ in(-1,1):
            X=535+e_*(18+52*s);c.save();c.rectangle(X-90 if e_<0 else X-0,1560,90,172);c.clip();g.circ(X,1722,62,CREAM,1,1.05,.95);g.circ(X+e_*18,1690,17,hx('FFB52E'));g.circ(X+e_*30,1712,13,RED);c.restore()
        g.poly([(430,1730),(640,1730),(630,1748),(440,1748)],hx('3F7A3A'))
        if s>.9:heart(g,535,1520-8*sin(t*5),50*pop(t,41.2),RED)
        for e_ in(-1,1):
            X=540+e_*(650-400*o);g.rr(X-420 if e_<0 else X,700,420,1400,4,hx('6E3F22'))
            if o>.05:[g.line([(X-e_*0+e_*30,1000+q*200),(X+e_*110,1000+q*200)],12,CREAM,cl(o*2)) for q in range(4)]
    elif i==14: # Allah meluaskan rezeki
        v=sm((t-45.6)/1.0);stars(g,t,.8);beam(g,540,90+170*v,300+330*v,1760,.6+.4*v);g.glow(540,1200,700,LITE,.35+.45*v);ground(g,1690,hx('0B1430'))
        for q in range(26):d=(t*.62+q*.381)%1;w=170+330*v;g.circ(540+((q*137)%100/50-1)*w*(.45+.55*d),800+820*d,7+(q%3)*3,(LITE,GOLD,CREAM)[q%3],sin(pi*d)*(.5+.5*v))
        k=1.5+.18*sin(t*3)*.1;f=1+cl((t-45.4)/.8)
        for e_,co,s_ in((-1,TEAL,0),(1,ROSE,1)):cawan(g,540+e_*210,1700,1.42,t,co,s_,f,0)
        if v>.6:
            for e_ in(-1,1):
                for q in range(6):d=((t-46.2)*.9+q/6)%1;z=(q%2*2-1);X=540+e_*210+z*(130+34*d);g.circ(X,1700-245+260*d*d,12*(1-d*.4),GOLD,cl((t-46.2)*3)*(1-d*.5))
    elif i==15: # kemurahan hati kepada pasangan
        z=sm((t-47.7)/.5);f=cl((t-48.1)/1.1);halo(g,540,1100,t,.5+.6*f);g.glow(540,1200,600,LITE,.4+.3*f);b=6*sin(t*2.6)
        cawan(g,700,1640+b,1.55,t,ROSE,1,1+f if f>0 else .5,0);tangan(g,830+90+900*(1-sm((t-47.35)/.4)),1690+b,.95,-1,PURP,.05)
        X,Y=250+20*z,1230-b
        if .02<f<.99 or (z>=1 and f<1):g.line([(X+178,Y-40),(X+300,Y+40),(655,1350),(660,1372)],24,GOLD);g.line([(X+178,Y-40),(X+300,Y+40),(655,1350),(660,1372)],9,hx('FFF1BE'))
        tangan(g,X-40-800*(1-sm((t-47.3)/.4)),Y+40,.9,1,TEAL,.1*z);cawan(g,X-800*(1-sm((t-47.3)/.4)),Y+8,1.25,t,TEAL,0,1,0,r=.95*z)
        k=pop(t,48.85)
        if k>0:heart(g,700,1120-8*sin(t*4),112*k*(1+.05*sin(t*7)),RED);drift(g,t,700,1100,6,RED,48.9,40)
    else: # yang menemani sejak awal
        y=1120+30*sm(u/5);halo(g,540,y,t,.8);g.glow(540,y,620,hx('FFD98A'),.7);g.circ(540,y,190,hx('FFF1BE'));hill(g,1420,30,hx('A63F5A'),.5);hill(g,1500,20,hx('7A2E55'),2,180)
        for q in range(4):X=(q*290+t*44)%1240-80;Y=850+(q*83)%120;f=14*sin(t*9+q);g.line([(X-28,Y-f),(X,Y),(X+28,Y-f)],7,hx('4A1B4E'))
        n=sm((t-50.2)/.7);g.man(378+34*n,1580,430,shirt=TEAL,arms=(REACH,((15,-62),(22,-60))),back_view=1);wife(g,598-34*n,1582,405,(((-15,-62),(-21,-60)),((15,-60),(14,-44))))
        g.rr(-60,1600,1200,460,2,hx('5B3324'));g.rr(-60,1600,1200,26,2,KAYU);em=sm((t-51.2)/.8);g.glow(755,1640,300,LITE,.35*em)
        cawan(g,315,1800,1.35,t,TEAL,0,1,1);cawan(g,755,1800,1.35,t+1,ROSE,1,1,1-.6*em,emas=em)
        if 0<em<1:X=755+1.35*(-86+64*em);kilau(g,X,1800-1.35*162,80)
        elif em>=1:kilau(g,755-1.35*84,1800-1.35*186,30*abs(sin(t*3)))
        if t>51.9:heart(g,488,900-8*sin(t*3),64*pop(t,51.95),RED)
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
