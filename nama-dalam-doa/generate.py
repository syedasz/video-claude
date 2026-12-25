"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=53.7;NF=1611
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(.03,1.25,'Bilakah kali|*terakhir'),(1.27,2.83,'kita menyebut|*nama *pasangan'),(2.85,3.65,'dalam|*doa,')]),
(3.9,'resah','left',[(4.05,5.22,'sambil mengingati|*sesuatu'),(5.35,7.13,'yang sedang|*merisaukan|*hatinya?')]),
(8.66,'tahu','iris',[(8.81,10.3,'Mungkin esok|*suami'),(10.32,11.45,'akan menghadiri|*temu *duga')]),
(11.47,'resah','left',[(11.5,12.55,'setelah|*berbulan-bulan'),(12.57,13.33,'mencari|*kerja.')]),
(13.97,'sayang','left',[(14.12,15.28,'Mungkin *isteri|pula'),(15.3,17.0,'akan menerima|*keputusan|*peperiksaan'),(17.02,17.85,'yang|*diusahakannya'),(18.14,19.49,'sambil|menguruskan|*anak-anak.')]),
(20.05,'malam','up',[(20.2,22.12,'Kita tahu|*berapa *malam|dia *berjaga.')]),
(22.53,'tahu','left',[(22.68,23.6,'Kita juga|tahu'),(23.62,24.8,'betapa besarnya|*harapan'),(24.82,25.55,'yang|*disimpan.')]),
(26.5,'malam','iris',[(26.65,27.9,'Seusai *solat|nanti,'),(28.22,29.4,'luangkan|*sedikit *masa.')]),
(29.87,'tahu','up',[(30.02,31.1,'Mohonlah|agar *Allah'),(31.12,32.39,'*melapangkan|dadanya,')]),
(32.52,'tenang','left',[(32.67,34.06,'*memudahkan|urusannya'),(34.31,35.39,'dan|*mengurniakan'),(35.53,36.7,'apa yang|*terbaik|buatnya.')]),
(37.14,'rumah','left',[(37.29,37.82,'Kemudian,'),(38.1,39.2,'bantulah dia|*bersedia.')]),
(39.55,'senja','up',[(39.7,40.75,'Sediakan|*sarapan')]),
(40.78,'rumah','left',[(40.82,41.8,'atau ambil|*giliran'),(41.82,42.97,'menghantar *anak|ke *sekolah.')]),
(43.68,'sayang','iris',[(43.83,45.0,'Alangkah|*indahnya'),(45.02,46.72,'apabila orang|yang *paling *tahu'),(46.74,48.13,'tentang|*kerisauan|kita,')]),
(48.41,'malam','up',[(48.57,50.35,'juga orang yang|*bersungguh-sungguh'),(50.37,51.05,'*mendoakan|kita'),(51.07,51.63,'dalam *diam.')])]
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
def door(g,x,y,w,h,op,co=hx('8A5138'),lit=1):
    """pintu; op 0 tutup .. 1 buka"""
    g.rr(x-w/2-26,y-h-26,w+52,h+26,10,hx('5B3324'));g.rr(x-w/2,y-h,w,h,3,mix(hx('3A2A4A'),hx('FFDC8C'),lit))
    if op<.98:
        ww=w*(1-op*.86);X=x-w/2;sk=34*op;D=mix(co,INK,.25)
        g.poly([(X,y-h),(X+ww,y-h-sk),(X+ww,y+sk),(X,y)],co)
        for a,b in((.08,.46),(.54,.92)):g.poly([(X+ww*.16,y-h+h*a),(X+ww*.84,y-h+h*a),(X+ww*.84,y-h+h*b),(X+ww*.16,y-h+h*b)],D)
        g.circ(X+ww*.9,y-h*.48,11,GOLD)
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def solat(g,x,y,h,u=1):
    """isteri bertelekung menadah tangan"""
    with P(g,x,y,0,h/100):
        D=hx('E3D3C4');g.path((-13,-44),[(-18,-24,-30,-10,-31,0),(31,0),(30,-10,18,-24,13,-44)],TK);g.path((-9,-14),[(-4,-20,4,-20,9,-14),(6,0),(-6,0)],D,.55)
        g.path((0,-76),[(12,-76,13.5,-62,12.5,-52),(17,-42,14,-34,0,-29),(-14,-34,-17,-42,-12.5,-52),(-13.5,-62,-12,-76,0,-76)],TK);g.circ(0,-61,7.3,D);g.circ(0,-60.6,6.5,SKIN,1,.92,1.08)
        for s in(-1,1):g.line([(s*13,-38),(s*18,-28),(s*(7+1*u),-34-6*u)],7.6,mix(TK,D,.55 if s<0 else .25));g.circ(s*(6.4+u),-37.5-6*u,3.3,SKIN)
def beam(g,x,w0,w1,y1,a,co=hx('FFE9A8')):
    if a<=0:return
    gr=C.LinearGradient(0,720,0,y1);gr.add_color_stop_rgba(0,*co,0);gr.add_color_stop_rgba(.25,*co,a*.55);gr.add_color_stop_rgba(.8,*co,a*.16);gr.add_color_stop_rgba(1,*co,0);c=g.c;c.set_source(gr);c.new_path()
    for p in((x-w0,720),(x+w0,720),(x+w1,y1),(x-w1,y1)):c.line_to(*p)
    c.fill()
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def jam(g,x,y,r,h1,m1,sek=None):
    """muka jam; sek=(mula,akhir) sektor masa emas"""
    c=g.c;g.circ(x+10,y+16,r*1.09,INK,.22);g.circ(x,y,r*1.09,GOLD);g.circ(x,y,r,CREAM)
    if sek and sek[1]>sek[0]:c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,sek[0],sek[1]);c.close_path();g.col(hx('FFC93C'),.85);c.fill()
    for q in range(12):b=q*pi/6;s=.8 if q%3==0 else .87;g.line([(x+r*.94*cos(b),y+r*.94*sin(b)),(x+r*s*cos(b),y+r*s*sin(b))],r*.045 if q%3==0 else r*.024,INK)
    g.line([(x,y),(x+r*.5*cos(h1),y+r*.5*sin(h1))],r*.075,INK);g.line([(x,y),(x+r*.76*cos(m1),y+r*.76*sin(m1))],r*.045,INK);g.circ(x,y,r*.07,RED)
def pinggan(g,x,y,r,co=WHITE):
    """pinggan dari atas"""
    g.circ(x+8,y+16,r,INK,.2);g.circ(x,y,r,co);g.ring(x,y,r*.93,r*.035,hx('4F86D9'),.75);g.circ(x,y,r*.7,mix(co,INK,.05))
def kilau(g,x,y,r,a=1):
    if r>.5:g.path((x,y-r),[(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y),(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r),(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y),(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r)],WHITE,a)
KAYU=hx('8A5138');TK=hx('FFF6EA')
def kusut(g,x,y,r,u,t,co=CREAM,w=9,a=1):
    """benang kerisauan: u=0 kusut, u=1 terurai menjadi garisan hati"""
    if r<2:return
    pts=[];n=260
    for q in range(n+1):
        f=q/n;b=f*2*pi;th=f*63+2.4*sin(f*17+t*.5);ro=.22+.74*abs(sin(f*29+.25*sin(t*1.8)))**.7;kx=ro*cos(th);ky=ro*sin(th)*.92
        hx_=16*sin(b)**3/17;hy=-(13*cos(b)-5*cos(2*b)-2*cos(3*b)-cos(4*b))/16;pts.append((x+r*(kx+(hx_-kx)*u),y+r*(ky+(hy-ky)*u)))
    g.line(pts,w+3,INK,.25*a*(1-u));g.line(pts,w,mix(co,GOLD,u),a)
def benang(g,x0,y0,x1,y1,t,grow=1,amp=26,co=GOLD,w=9,sag=0):
    """benang cahaya doa, bergetar ikut kekuatan suara"""
    if grow<=0:return
    n=48;D=((x1-x0)**2+(y1-y0)**2)**.5 or 1;ux,uy=(x1-x0)/D,(y1-y0)/D;pts=[]
    for q in range(int(n*min(grow,1))+1):
        f=q/n;m=(.35+ev(t-f*.25))*amp*sin(pi*f)*sin(f*17-t*6);pts.append((x0+(x1-x0)*f-uy*m,y0+(y1-y0)*f+ux*m+sag*sin(pi*f)))
    if len(pts)>1:g.line(pts,w*2.6,LITE,.22);g.line(pts,w,co);g.line(pts,w*.4,CREAM)
    if 0<grow<1:g.glow(*pts[-1],90,LITE,.9);g.circ(*pts[-1],13,CREAM)
def doaL(g,x,y,h,u=1,baju=TEAL):
    """suami duduk berdoa, kopiah putih"""
    with P(g,x,y,0,h/100):
        S_=hx('6E2F55');g.path((-13,-34),[(-24,-24,-33,-10,-32,0),(32,0),(33,-10,24,-24,13,-34)],S_)
        for q in range(4):g.line([(-22+q*14,-20),(-26+q*17,-1)],1.1,mix(S_,WHITE,.3),.7)
        g.line([(-27,-8),(27,-8)],1.1,mix(S_,WHITE,.3),.7);g.path((-12,-52),[(-15,-42,-14,-30,-13,-24),(13,-24),(14,-30,15,-42,12,-52),(5,-56,-5,-56,-12,-52)],baju)
        g.line([(0,-52),(0,-58)],6,SKIN);g.circ(0,-65,8.2,SKIN,1,.94,1.08)
        c=g.c;c.new_path();c.arc(0,-66.4,8.8,pi*.98,pi*2.02);c.close_path();g.col(INK);c.fill();g.path((-8.6,-68),[(-8.6,-79,8.6,-79,8.6,-68),(4,-70,-4,-70,-8.6,-68)],WHITE)
        for s in(-1,1):g.line([(s*11,-48),(s*18,-36),(s*(7+u),-40-6*u)],6.6,mix(baju,INK if s<0 else WHITE,.13));g.circ(s*(6.4+u),-43.5-6*u,3.2,SKIN)
def sejadah(g,x,y,k,co=hx('2C8F7A')):
    g.path((x-290*k,y+50*k),[(x-215*k,y-70*k),(x+215*k,y-70*k),(x+290*k,y+50*k)],co);g.path((x-252*k,y+38*k),[(x-190*k,y-58*k),(x+190*k,y-58*k),(x+252*k,y+38*k)],mix(co,WHITE,.18))
def gerbang(g,x,y,w,h,langit_=hx('1B2A60')):
    """tingkap melengkung dengan bulan"""
    for d,co in((22,hx('5C74C4')),(0,langit_)):g.path((x-w/2-d,y),[(x-w/2-d,y-h*.55),(x-w/2-d,y-h*.85,x-w*.1,y-h*.92-d,x,y-h-d*1.6),(x+w*.1,y-h*.92-d,x+w/2+d,y-h*.85,x+w/2+d,y-h*.55),(x+w/2+d,y)],co)
    g.circ(x+w*.12,y-h*.62,w*.16,CREAM);g.circ(x+w*.19,y-h*.65,w*.135,langit_)
def bulan(g,x,y,r,co=CREAM):
    c=g.c;g.glow(x,y,r*3.4,co,.4);c.push_group();g.circ(x,y,r,co);c.set_operator(C.OPERATOR_DEST_OUT);g.circ(x+r*.44,y-r*.22,r*.86,(0,0,0));c.set_operator(C.OPERATOR_OVER);c.pop_group_to_source();c.paint()
def fail(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.rr(-62,-46,124,92,10,hx('E9A23B'));g.rr(-62,-58,54,24,8,hx('E9A23B'));g.rr(-50,-36,100,70,4,CREAM);[g.rr(-38,-24+q*18,(72,58,66)[q],7,3,hx('C9B79A')) for q in range(3)]
def bayi(g,x,y,k,t):
    with P(g,x,y,.05*sin(t*3),k):g.path((-50,-22),[(-30,-52,60,-44,74,0),(66,40,-20,48,-50,22),(-60,6,-60,-8,-50,-22)],hx('BFE3F7'));g.circ(-38,-4,31,SKIN);g.line([(-50,-2),(-44,2),(-39,-2)],4,INK);g.line([(-33,-2),(-28,2),(-22,-2)],4,INK);g.circ(-36,12,5,RED);g.circ(-38,-33,9,INK)
def buku(g,x,y,k,n=3):
    for q in range(n):g.rr(x+(-6 if q%2 else 6)*k-90*k,y-34*k*(q+1),180*k,32*k,6*k,(BLUE,RED,hx('2F9F7C'),GOLD)[q%4]);g.rr(x-60*k,y-34*k*(q+1)+11*k,60*k,9*k,3,CREAM,.8)
def katil(g,x,y,k,t,tud=0):
    """orang tidur di katil; tud=1 isteri"""
    with P(g,x,y,0,k):
        g.rr(-210,-110,420,112,18,hx('6E3F2C'));g.rr(-230,-212,34,220,10,hx('5B3324'));g.rr(-194,-142,390,62,22,CREAM);b=3*sin(t*2)
        if tud:g.circ(-124,-160,48,ROSE,1,1.05,.95);g.circ(-120,-154,31,SKIN)
        else:g.circ(-124,-158,40,SKIN);c=g.c;c.new_path();c.arc(-128,-166,43,pi*.75,pi*1.95);c.close_path();g.col(INK);c.fill()
        for s in(-1,1):g.line([(-120+s*13-6,-154),(-120+s*13,-150),(-120+s*13+6,-154)],4,INK)
        g.path((-76,-150-b),[(40,-186-b,150,-168,200,-140),(200,-60),(-80,-60),(-86,-90,-84,-120,-76,-150-b)],BLUE)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # menyebut nama pasangan dalam doa
        stars(g,t,.7);gerbang(g,540,1500,520,640);g.glow(540,1330,560,LITE,.4);ground(g,1690,hx('0A0F26'));sejadah(g,540,1745,1.15);doaL(g,540,1755,640,.9+.1*sin(t*2))
        k=pop(t,1.75)
        for q in range(7):
            d=((t-.5)*.45+q/7)%1
            if t>.5+q*.1:g.circ(540+((q*53)%9-4)*34*d+14*sin(d*8+q),1410-560*d,11*(1-d*.4),LITE,sin(pi*d))
        if k>0:
            y=925-8*sin(t*2.6);g.glow(540,y,320,LITE,.75*k)
            with P(g,540,y,.02*sin(t*2),k):g.rr(-250,-68,500,136,68,CREAM);heart(g,-178,0,38*(1+.07*sin(t*7)),RED);txt(g,'nama dia',42,20,64,INK)
    elif i==1: # sesuatu yang merisaukan hatinya
        s=.42*sm((t-7.5)/.8);v=sm((t-7.35)/1.2);g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('140A2C'),.22*(1-s*2));wajah(g,430,1400,1.12,s,.9 if t>4.6 else -.2,t)
        r=165*pop(t,4.75);hx_,hy=850,985;g.glow(hx_,hy,250,LITE,.25+.4*v);g.circ(hx_,hy,r*1.18,hx('3A2358'),.75);[g.circ(700-q*46,1140+q*44,24-7*q,hx('3A2358'),.75*cl(r/100)) for q in range(2)]
        kusut(g,hx_,hy,r*.88,.5*v,t,hx('C9B6E8'),9)
        if 5.9<t<7.4:[txt(g,'?',690+q*330,860+q*60+8*sin(t*5+q),86*pop(t,5.95+q*.25),hx('FF9F8F')) for q in range(2)]
        benang(g,1140,700,hx_+70,hy-90,t,cl((t-7.2)/.5),16)
    elif i==2: # temu duga
        g.rr(-60,840,1200,820,2,hx('24407F'));ground(g,1650,hx('0B1430'));g.rr(-60,1620,1200,34,2,hx('3A5AA8'));door(g,790,1640,280,640,.0,hx('5B7FC9'),1);op=pop(t,10.35)
        with P(g,790,925,0,max(op,.01)):g.rr(-190,-46,380,92,16,CREAM);txt(g,'TEMU DUGA',0,19,54,INK)
        g.rr(640,1210,0,0,1,INK);jam(g,505,1010,68,-pi/2+pi/6*8.9,-pi/2+(t-8.6)*1.2)
        X=230+90*sm((t-8.7)/1.0);wk=t*1.6 if t<9.7 else None;g.man(X,1690,610,shirt=hx('EAF1FF'),pants=INK,walk=wk,arms=(REACH,((14,-60),(4,-54))));g.poly([(X-9,1690-.76*610),(X+9,1690-.76*610),(X+15,1690-.56*610),(X,1690-.51*610),(X-15,1690-.56*610)],TEAL)
        fail(g,X+36,1690-.50*610,.92,-.08);r=104*pop(t,9.9);kusut(g,X+5,985,r,0,t,hx('BFD6FF'),7)
        if t>10.7:
            for q in range(3):d=((t-10.7)*1.1+q/3)%1;g.circ(X+92,1150+90*d,9,hx('9CC4FF'),1-d,.8,1.25)
    elif i==3: # berbulan-bulan mencari kerja
        ground(g,1690,hx('160A26'));B=('JUN','JUL','OGO','SEP','OKT','NOV')
        for q,m in enumerate(B):
            k=pop(t,11.5+q*.15);X,Y=(215,540,865)[q%3],(930,1200)[q//3]
            if k>0:
                with P(g,X,Y,.03*sin(t*3+q),k):
                    g.rr(-128,-112,256,224,16,CREAM);g.rr(-128,-112,256,62,16,RED if q<5 else GOLD);txt(g,m,0,-66,46,CREAM if q<5 else INK);z=pop(t,11.75+q*.15)
                    for w in range(10):g.rr(-104+(w%5)*44,-30+(w//5)*52,30,34,5,hx('E0D3BE'))
                    if z>0 and q<5:g.line([(-62*z,-26*z+22),(62*z,72*z)],16,hx('8E5A9A'),.85);g.line([(62*z,-26*z+22),(-62*z,72*z)],16,hx('8E5A9A'),.85)
        sit(g,300,1770,430,hx('EAF1FF'),INK);kusut(g,300,1480-14,62,0,t,hx('C9B6E8'),6)
        for q in range(5):
            d=cl((t-12.45-q*.14)/.45);X,Y=560+q*88,1900-(1-d)*0
            if d>0:
                with P(g,640+(q%3)*105-20,1300+(1700+(q%2)*44-1300)*sm(d),(-.2,.12,-.06,.2,-.14)[q]+(1-d)*2,1):g.rr(-72,-48,144,96,8,WHITE);g.line([(-70,-44),(0,12),(70,-44)],5,hx('C9BFD8'));g.circ(44,22,19,RED);g.line([(37,15),(51,29)],5,WHITE);g.line([(51,15),(37,29)],5,WHITE)
    elif i==4: # keputusan peperiksaan sambil mengurus anak
        g.rr(60,850,960,840,14,hx('8E2E58'));ground(g,1690,hx('531436'));lampu(g,300,1020,.85,.7);b=pop(t,18.15)
        wife(g,520,1770,640,((((-15,-62),(-9,-54)),((15,-62),(10,-54))) if t<18.1 else (((-15,-62),(-2,-50)),((15,-62),(17,-55)))))
        g.rr(70,1500,940,50,16,KAYU);g.rr(100,1550,880,34,4,mix(KAYU,INK,.2));[g.rr(X,1584,48,300,6,mix(KAYU,INK,.3)) for X in(130,900)]
        buku(g,220,1500,1.0,4);g.path((390,1500),[(420,1462,500,1462,520,1486),(540,1462,620,1462,650,1500)],WHITE);g.line([(520,1486),(520,1500)],5,hx('C9BFD8'))
        k=pop(t,15.75)
        if k>0:
            y=1010-8*sin(t*3);g.glow(760,y,300,LITE,.45*k)
            with P(g,760,y,.04*sin(t*3),k):g.rr(-190,-110,380,220,16,CREAM);g.poly([(-190,-100),(0,40),(190,-100)],hx('E9D3B4'));g.rr(-150,38,300,52,26,hx('CF4C70'));txt(g,'KEPUTUSAN',0,76,38,CREAM);txt(g,'?',0,-14,96,RED)
        kusut(g,520,1070-20,78*pop(t,17.05)*(1),0,t,hx('FFD0DC'),6)
        if b>0:
            with P(g,500,1440,0,b):bayi(g,0,0,1.25,t)
            s=sm((t-18.45)/.45);kid(g,1160-250*s,1860-18*abs(sin(t*8)),420,(((-15,-66),(-27,-72+4*sin(t*9))),((15,-62),(14,-46))),d=1,walk=t*3 if s<1 else None)
            for q in range(2):d=((t-18.3)*.9+q/2)%1;txt(g,'♪' if 0 else 'uwa',330-60*d+q*30,1390-110*d,40+18*d,CREAM,sin(pi*d))
    elif i==5: # berapa malam dia berjaga
        m=(t-20.05)/2.45;stars(g,t,1);n=int(min(6,m*7));a=pi*((m*3)%1);bulan(g,540-470*cos(a),1080-250*sin(a),54)
        ground(g,1700,hx('070B1C'));g.rr(170,1010,740,700,10,hx('26325F'));g.rr(150,985,780,40,8,hx('3A4A80'))
        for q in range(9):
            X,Y=225+(q%3)*225,1060+(q//3)*205;me=q==4;g.rr(X,Y,180,160,8,hx('3A4A80'));g.rr(X+10,Y+10,160,140,4,hx('FFD98A') if me else hx('131B40'))
            if me:
                g.glow(X+90,Y+80,300,LITE,.7);c.save();c.rectangle(X+10,Y+10,160,140);c.clip();wife(g,X+90,Y+262+3*sin(t*2),270,(((-15,-62),(-7,-52)),((15,-62),(7,-52))));g.rr(X+10,Y+128,160,30,2,KAYU);buku(g,X+40,Y+130,.26,3);g.rr(X+78,Y+112,46,16,4,WHITE);c.restore()
        for q in range(7):
            k=pop(t,20.3+q*.26);X=228+q*104
            if k>0:g.circ(X,1790,42*k,hx('3A4F96'));g.circ(X,1790,24*k,CREAM);g.circ(X+10.5*k,1784.5,20.5*k,hx('3A4F96'))
    elif i==6: # besarnya harapan yang disimpan
        w=sm((t-23.65)/1.0);z=sm((t-24.85)/.55);ground(g,1690,hx('0B1430'));halo(g,540,1130,t,1.2*w*(1-.6*z));g.glow(540,1130,700,LITE,.7*w)
        r=30+(255*back(w) if w>0 else 0)*(1-.72*z);y=1470-350*w+300*z;bintang(g,540,y,r*(1+.03*sin(t*5)),1,.08*sin(t*1.6),.8)
        for q in range(10):b=q*pi/5+t*.4;R=r*1.5+40*sin(t*3+q);kilau(g,540+R*cos(b),y+R*.8*sin(b),26*w*(1-z))
        with P(g,540,1480,0,1.0):
            g.rr(-120,-150,240,270,46,hx('CDE6FF'),.26);g.rr(-120,-150,240,270,46,WHITE,.10);g.line([(-88,-96),(-88,60)],12,WHITE,.6);g.rr(-104,-176,208,34,12,hx('BFD6FF'),.6)
            o_=w*(1-z);g.c.save();g.c.translate(160*o_,-190+330*o_);g.c.rotate(1.25*o_);g.rr(-112,-20,224,44,14,KAYU,1);g.c.restore()
        g.man(235,1740,560,shirt=TEAL,arms=(REACH,((15,-62),(26,-54))));wife(g,845,1744,530,(((-15,-62),(-26,-54)),((15,-60),(14,-44))))
    elif i==7: # seusai solat, luangkan sedikit masa
        stars(g,t,.5);gerbang(g,300,1420,330,470);ground(g,1690,hx('0A0F26'));g.glow(430,1450,520,LITE,.35);sejadah(g,430,1740,1.05);doaL(g,430,1750,600,-.9+1.8*sm((t-28.25)/.5))
        k=pop(t,28.3);s=sm((t-28.45)/.9);jam(g,800,1130,175*max(k,.01),-pi/2+pi/6*9,-pi/2+2*pi*.13*s,(-pi/2,-pi/2+2*pi*.13*s))
        with P(g,860,1600,.1,.9):
            for q in range(17):b=q*2*pi/17;g.circ(74*cos(b),46*sin(b),12,hx('E9A23B'))
            g.line([(74,8),(112,44)],7,hx('E9A23B'));g.line([(112,44),(120,78)],14,RED)
        if t>28.7:
            for q in range(6):d=((t-28.7)*.45+q/6)%1;g.circ(430+((q*53)%9-4)*30*d,1420-480*d,11*(1-d*.4),LITE,sin(pi*d))
    elif i==8: # melapangkan dadanya
        v=sm((t-31.05)/1.0);stars(g,t,.8*(1-v));R=150+880*eo(max(0,t-31.35)/1.1) if t>31.35 else 150;beam(g,540,120,460,1760,.8) if 0 else None
        g.glow(540,1330,640,LITE,.35+.4*v);wife(g,540,2560,1560,(((-15,-60),(-7,-60)),((15,-60),(7,-61))) if v<.3 else (((-17,-63),(-25,-57)),((17,-63),(25,-57))))
        X,Y=540,1640;rr_=170+70*v;c.save();c.new_path();c.arc(X,Y,rr_,0,2*pi);c.clip();sky=mix(hx('2A1C4E'),hx('8FD0F0'),v);g.circ(X,Y,rr_,sky);g.circ(X+70,Y-70,52*v,hx('FFF1BE'));cloud(g,X-60+20*sin(t),Y+80,.36*v+.01,WHITE,v);cloud(g,X+110-16*sin(t),Y+30,.26*v+.01,WHITE,v);c.restore();g.ring(X,Y,rr_,13,GOLD)
        kusut(g,X,Y,112,v,t,hx('C9B6E8'),9)
        benang(g,1150,1080,X+rr_*.76,Y-rr_*.65,t,cl((t-30.15)/.7),16)
        if v>.6:
            for q in range(5):d=((t-31.8)*.5+q/5)%1;f=15*sin(t*11+q);z_=q%2*2-1;xx,yy=X+z_*(210+(240+q*22)*d),Y-110-(520+q*70)*d;g.line([(xx-30,yy-f),(xx,yy),(xx+30,yy-f)],8,CREAM,sin(pi*d))
    elif i==9: # memudahkan urusan, mengurniakan yang terbaik
        v=sm((t-32.75)/1.0);w=sm((t-34.4)/.6);hill(g,1330,26,hx('1F7A68'),.6);ground(g,1370,hx('176052'));beam(g,800,50,220,1380,1.0*w);g.glow(800,1130,420,LITE,.35+.55*w);door(g,800,1375,210,430,sm((t-34.0)/.5),KAYU)
        pts=[]
        for q in range(91):
            f=q/90;x=230+(800-230)*f;y=1800-(1800-1385)*f;am=(1-v)*150*sin(pi*f)**.7;pts.append((x+am*sin(f*21),y+am*.55*cos(f*27)))
        g.line(pts,96,hx('E9C48E'));g.line(pts,70,CREAM);[g.line(pts[q:q+4],6,hx('C9A777')) for q in range(4,86,9)]
        s=sm((t-33.6)/3.0);X,Y,H_=230+(700-230)*s,1800-(1800-1420)*s,520-230*s;g.man(X,Y,H_,shirt=hx('EAF1FF'),pants=INK,walk=t*1.9 if .01<s<.99 else None,arms=(REACH,((14,-60),(4,-54))));fail(g,X+.05*H_,Y-.5*H_,H_/640,-.08)
        if v<1:kusut(g,230,1180,90*(1-v),0,t,CREAM,7)
        k=pop(t,35.0);bintang(g,800,860-8*sin(t*3),74*k,1,.1*sin(t*2))
        if t>35.5:
            for q in range(8):d=((t-35.5)*.6+q/8)%1;bintang(g,800+((q*71)%9-4)*52*d,900+430*d,17*sin(pi*d),1,t+q,.4)
    elif i==10: # bantulah dia bersedia
        g.rr(60,850,960,840,14,hx('FFEBC4'));ground(g,1690,hx('C9652B'));g.rr(110,900,190,250,8,KAYU);g.rr(124,914,162,222,4,hx('9ED0E8'));g.circ(240,970,34,hx('FFF1BE'));s=sm((t-38.1)/.4)
        g.man(340,1740,620,shirt=hx('EAF1FF'),pants=INK,arms=(REACH,((15,-62),(24,-58))));X=340;g.poly([(X-9,1740-.76*620),(X+9,1740-.76*620),(X+15,1740-.56*620),(X,1740-.51*620),(X-15,1740-.56*620)],TEAL)
        wife(g,720-30*s,1744,580,(((-15,-64),(-26,-64)),((15,-60),(14,-44))) if t>38 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))));fail(g,520,1370+90*(1-s),1.05*max(pop(t,38.05),.01),-.06)
        k=pop(t,37.35);
        if k>0:
            with P(g,740,1010,0,k):
                g.rr(-230,-130,460,260,20,WHITE);g.rr(-230,-130,460,260,20,hx('E9A23B'),.12)
                for q,(wd,s_) in enumerate((('Baju',37.55),('Fail',38.3),('Sarapan',38.75))):txt(g,wd,30,-62+q*76,48,INK);g.rr(-190,-104+q*76,50,50,10,hx('E0D3BE'));tick(g,-165,-79+q*76,.72*pop(t,s_))
        if t>38.8:heart(g,520,1200-8*sin(t*5),50*pop(t,38.85),RED)
    elif i==11: # sarapan
        g.glow(540,1280,620,LITE,.4);k=back((u+.08)/.32);pinggan(g,540,1300,330*max(k,.01));z=pop(t,39.95)
        for q,(X,Y) in enumerate(((455,1230),(620,1255))):
            kk=pop(t,39.85+q*.12);g.path((X-104*kk,Y),[(X-110*kk,Y-86*kk,X+20*kk,Y-116*kk,X+90*kk,Y-60*kk),(X+130*kk,Y+30*kk,X+40*kk,Y+100*kk,X-30*kk,Y+84*kk),(X-90*kk,Y+70*kk,X-100*kk,Y+40*kk,X-104*kk,Y)],WHITE);g.ring(X,Y,100*kk,3,hx('E8DFD0'),.7);g.circ(X,Y,42*kk,hx('FFB52E'));g.circ(X-13*kk,Y-14*kk,11*kk,WHITE,.7)
        g.line([(410,1430),(470,1462),(545,1468),(620,1450),(668,1412)],34*max(z,.02),hx('B5482F'));cup(g,890,1010,1.05*pop(t,40.1),t);kk=pop(t,40.2)
        if kk>0:
            with P(g,215,1000,-.1,kk):g.rr(-110,-90,220,180,34,hx('D9964A'));g.rr(-92,-72,184,144,26,hx('F6DDA8'));heart(g,0,2,44,RED)
        g.rr(120,1180,20,300,10,hx('D7DCE8'));[g.rr(96+q*24,1090,16,100,8,hx('D7DCE8')) for q in range(3)];g.rr(930,1180,22,300,10,hx('D7DCE8'));g.rr(922,1080,40,130,18,hx('D7DCE8'))
    elif i==12: # hantar anak ke sekolah
        g.circ(200,960,80,hx('FFF6DC'));cloud(g,430+16*sin(t),930,.5,WHITE,.8);hill(g,1450,20,hx('7DB36A'),.4);g.rr(560,1130,560,420,6,CREAM);g.poly([(530,1140),(840,990),(1150,1140)],hx('B5483A'));k=pop(t,41.9)
        g.rr(640,1180,400,84,14,hx('2F8F8C'));txt(g,'SEKOLAH',840,1242,58,CREAM);[g.rr(600+q*150,1310,96,110,6,hx('9ED0E8')) for q in(0,2)];g.rr(770,1330,130,222,6,KAYU);ground(g,1550,hx('4F9A68'));g.rr(-90,1660,1260,190,2,hx('E9C48E'))
        s=sm((t-40.8)/2.0);X=60+330*s;wk=t*2 if s<.99 else None;bg_=lambda x,y,h_:g.rr(x-.17*h_,y-.70*h_,.19*h_,.27*h_,10,RED)
        g.man(X,1800,590,shirt=TEAL,walk=wk,arms=(((-15,-60),(-20,-44)),((15,-60),(20,-44))));X2=X+185;bg_(X2,1806,350);g.man(X2,1806,350,shirt=WHITE,pants=hx('2F8F5C'),walk=t*2.6 if wk else None,arms=(((-15,-66),(-17,-78)),((15,-66),(22,-90+4*sin(t*9)))))
        X3=X-165;bg_(X3,1808,330);ibu(g,X3,1808-10*abs(sin(t*7))*(s<.99),330,hx('4F86D9'),WHITE,((-15,-60),(-14,-46)),((15,-68),(18,-82)))
        if t>42.4:drift(g,t,X+60,1190,4,RED,42.4,50)
    elif i==13: # orang yang paling tahu tentang kerisauan kita
        halo(g,540,1240,t,.9);g.glow(540,1300,600,LITE,.4);ground(g,1700,hx('531436'));s=sm((t-45.1)/.6);v=sm((t-47.1)/1.0);Xm,Xw=270+30*s,810-30*s
        g.man(Xm,1750,620,shirt=TEAL,arms=(REACH,((16,-64),(25,-68)) if s>.3 else ((15,-60),(14,-44))));wife(g,Xw,1754,585,(((-16,-64),(-25,-68)) if s>.3 else ((-15,-60),(-14,-44)),((15,-60),(14,-44))))
        kusut(g,540,1010,150*pop(t,44.0),v,t,hx('FFD0DC'),10)
        if s>.3:g_=cl((t-45.4)/.5);benang(g,Xm+158,1328,540-60,1100,t,g_,12);benang(g,Xw-150,1356,540+60,1100,t,g_,12)
        if v>.7:heart(g,540,1010,96*cl((v-.7)/.3)*(1+.06*sin(t*7)),RED);drift(g,t,540,960,5,RED,47.7,40)
    else: # mendoakan kita dalam diam
        stars(g,t,1,56,1250);bulan(g,170,900,52);ground(g,1740,hx('070B1C'))
        g.poly([(20,1215),(540,985),(1060,1215)],hx('5B3A5E'));g.rr(70,1205,940,540,6,hx('3A4A80'));g.rr(92,1228,432,496,4,hx('26325F'));g.rr(556,1228,432,496,4,hx('26325F'));g.glow(308,1480,300,LITE,.45);g.glow(772,1480,300,LITE,.45)
        for q,X in enumerate((308,772)):sejadah(g,X,1690,.62,(hx('2C8F7A'),hx('8E3B6E'))[q])
        w=.9+.1*sin(t*2);doaL(g,308,1696,370,w);solat(g,772,1696,390,w);v=sm((t-50.2)/.9);g1=cl((t-48.8)/1.1)
        g.glow(540,880,330*(.4+.6*v),LITE,.8*v);benang(g,308,1382,505,960,t,g1,16);benang(g,772,1378,575,960,t,g1,16)
        kusut(g,540,870,104*pop(t,49.4),v,t,hx('C9B6E8'),8)
        if v>.8:heart(g,540,870,64*cl((v-.8)/.2)*(1+.06*sin(t*5)),RED)
        if t>51.2:
            for q in range(10):d=((t-51.2)*.32+q/10)%1;g.circ(540+((q*67)%11-5)*72*d**.6,900+330*d,8,LITE,sin(pi*d)*cl((t-51.2)*2))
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
