"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=85.34;NF=2560
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'resah',None,[(.1,.95,'Ada|*orang...'),(1.55,3.45,'nak *delete,|nak *jauhi,|nak *block'),(3.55,4.3,'dia fikir|*pula.')]),
(4.75,'resah','up',[(4.85,6.7,'“Nanti Tuhan|*murka|saya.”'),(7.05,8.35,'“Tak masuk|*syurga...'),(8.45,9.7,'sebab putuskan|*silaturahim.”')]),
(10.2,'tenang','iris',[(10.25,11.1,'*Tak *boleh|macam tu.'),(11.4,12.6,'Kita fikir|*satu *benda.')]),
(13.0,'tahu','down',[(13.05,14.25,'Tuhan tu|*Maha *Adil.'),(14.4,15.65,'Tuhan tu|*Maha *Saksama.')]),
(16.0,'tahu','cut',[(16.06,18.05,'Tuhan tahu|apa dalam|*hati *kita.')]),
(18.4,'tahu','left',[(18.43,20.65,'Tuhan tahu|*trauma|yang kita alami.'),(21.04,22.8,'Tuhan tahu|*sakitnya|hati kita.'),(22.98,24.75,'Tuhan tahu|*mimpi *ngeri|kita.')]),
(25.15,'tahu','left',[(25.22,27.95,'Betapa *peritnya|kita tempuh|kehidupan.'),(28.45,28.95,'*Tuhan|*tahu.')]),
(29.5,'sayang','up',[(29.65,30.3,'Jadi,|*block dia.'),(30.4,30.9,'*Delete|dia.'),(31.17,32.15,'Dengan niat|*kasih *sayang.')]),
(32.7,'tahu','iris',[(32.8,33.4,'*Ya|*Allah...'),(33.45,34.05,'aku|*delete dia,'),(34.15,34.9,'aku|*block dia,'),(35.1,36.3,'aku *jauhkan|diri.')]),
(36.75,'sayang','left',[(36.82,38.2,'Bukan sebab|aku *benci dia,'),(38.45,40.2,'tapi sebab|*kasih *sayang.')]),
(40.85,'tenang','iris',[(40.9,42.25,'Aku *sayang|diri aku.'),(42.52,44.3,'Tak nak aku|*tercedera.'),(44.42,46.1,'Tak nak *emosi|terganggu.'),(46.46,48.35,'Tak nak|*psikologi|aku rosak.')]),
(48.65,'sayang','left',[(48.8,50.3,'Dan juga,|aku *sayang|*dia.')]),
(50.55,'marah','cut',[(50.62,53.35,'Tak nak nanti|aku cakap|*kasar,'),(53.5,54.05,'aku|*mengamuk,'),(54.33,55.35,'cakap benda|*negatif.')]),
(55.95,'marah','up',[(56.05,58.25,'Nanti konflik|makin *teruk.')]),
(58.5,'sayang','iris',[(58.95,59.85,'*Sayang|diri kita,'),(60.0,60.85,'*sayang|diri dia,'),(61.3,61.95,'maka kita|*block.'),(62.22,63.8,'Kita *jauhkan|diri.'),(64.0,65.5,'Sebab|*I *love|*myself.')]),
(65.85,'tenang','left',[(65.92,67.15,'Kita nak|hidup *tenang.'),(67.5,70.05,'Tak nak *konflik|makin|berlanjutan.'),(70.45,72.6,'Tak nak benda|*buruk|berlaku lagi.')]),
(72.7,'tahu','up',[(72.8,74.4,'Masuklah|*gua *kita.'),(74.81,75.7,'*Tenanglah|diri kita.'),(76.15,77.4,'*Damailah|diri kita.')]),
(77.48,'rumah','iris',[(77.55,78.65,'*Kecilkan|circle kita.'),(79.0,80.45,'*Happy dengan|anak isteri,'),(80.55,81.5,'orang yang|*suka kita.')]),
(81.88,'resah','cut',[(81.93,83.05,'Jangan *besar|sangat circle.'),(83.2,84.4,'Nanti banyak|*luka.')])]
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
def crack(g,x,y,r,co):
    g.line([(x,y-.4*r),(x-.14*r,y-.12*r),(x+.12*r,y+.1*r),(x-.1*r,y+.36*r),(x+.04*r,y+.7*r)],.07*r,co)
def plaster(g,x,y,k,r):
    with P(g,x,y,r,k):
        g.rr(-90,-26,180,60,28,INK,.18);g.rr(-90,-30,180,60,28,hx('F2C49B'));g.rr(-32,-30,64,60,6,hx('FBE3C8'))
        for q in range(4):g.circ(-12+24*(q%2),-12+24*(q//2),4,hx('D79F70'))
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def arrow(g,x,y,r,k=1,co=None):
    """anak panah, hujung di (x,y) menghala ke arah r"""
    with P(g,x,y,r,k):
        g.line([(-170,0),(-20,0)],11,co or hx('F4DDBB'));g.poly([(0,0),(-46,-22),(-34,0),(-46,22)],co or hx('E8EDF5'))
        for q in(-170,-146,-122):g.line([(q,0),(q-26,-22)],8,co or GOLD);g.line([(q,0),(q-26,22)],8,co or GOLD)
def bolt(g,x,y,k,a=1):
    with P(g,x,y,0,k):g.poly([(10,-70),(-34,14),(-4,14),(-18,80),(36,-12),(6,-12),(26,-70)],GOLD,a)
def avatar(g,x,y,r,co=BLUE,a=1,hair=INK):
    c=g.c;c.save();c.new_path();c.arc(x,y,max(r,.1),0,2*pi);c.clip();g.circ(x,y,r+2,mix(co,WHITE,.62),a);g.circ(x,y+r*.98,r*.68,co,a);g.circ(x,y-r*.12,r*.36,SKIN,a);c.new_path();c.arc(x,y-r*.2,r*.38,pi*.95,pi*2.05);c.close_path();g.col(hair,a);c.fill();c.restore()
def bez(p0,p1,p2,p3,n=30):return [tuple((1-u)**3*a+3*u*(1-u)**2*b+3*u*u*(1-u)*c+u**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for u in [q/n for q in range(n+1)]]
def thread(g,x0,y0,x1,y1,sag=0,vib=0,t=0,w=9,part=1,co=RED):
    n=48;g.line([(x0+(x1-x0)*u,y0+(y1-y0)*u+sag*4*u*(1-u)+vib*sin(u*pi*4)*sin(t*50)*sin(u*pi)) for u in [part*q/n for q in range(n+1)]],w,co)
def tangle(g,x,y,r,t,un=0,seed=0,w=9,co=RED,n=260,half=430):
    """benang kusut; un 0..1 = terurai jadi garis lurus"""
    L=[]
    for q in range(n+1):
        u=q/n;a=u*46+seed;R=r*(.55+.45*sin(u*31+seed*2))*(1+.05*sin(t*5+u*9));X=x+R*cos(a)*1.05;Y=y+R*sin(a*1.27+.4)*.85;v=sm(un*1.6-.6*u);L.append((X+(x-half+2*half*u-X)*v,Y+(y-Y)*v))
    g.line(L,w,co)
def songkok(g,x,y,h,d=1):
    with P(g,x,y,0,h/100):g.path((-8.6,-92),[(-7.6,-103),(-3,-104.5,3,-104.5,7.6,-103),(8.6,-92),(3,-94,-3,-94,-8.6,-92)],hx('15131F'))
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
def beam(g,x,w0,w1,y1,a,co=hx('FFE9A8')):
    if a<=0:return
    gr=C.LinearGradient(0,720,0,y1);gr.add_color_stop_rgba(0,*co,0);gr.add_color_stop_rgba(.25,*co,a*.55);gr.add_color_stop_rgba(.8,*co,a*.16);gr.add_color_stop_rgba(1,*co,0);c=g.c;c.set_source(gr);c.new_path()
    for p in((x-w0,720),(x+w0,720),(x+w1,y1),(x-w1,y1)):c.line_to(*p)
    c.fill()
def phone(g,k=1,scr=hx('FFF6E6')):
    g.rr(-222,-402,460,830,62,INK,.28);g.rr(-230,-415,460,830,62,INK);g.rr(-208,-393,416,786,44,scr);g.rr(-62,-380,124,26,13,INK)
def btn(g,y,s,co,on,press=0):
    with P(g,0,y,0,1+.09*on-.06*press):g.rr(-168,-44,336,88,44,co if on>.02 else mix(co,hx('FFF6E6'),.62));txt(g,s,0,15,42,WHITE if on>.02 else co)
def finger(g,x,y,r=0):
    """tangan menunjuk, hujung jari di (x,y)"""
    with P(g,x,y,r,1.15):
        g.rr(20,215,200,420,40,TEAL);g.rr(14,196,212,44,16,CREAM);g.rr(30,80,170,150,54,SKIN);g.line([(2,30),(52,150)],50,SKIN)
        for q in range(3):g.rr(70+q*42,74+q*12,40,78,20,mix(SKIN,INK,.07+.04*q))
        g.line([(120,185),(66,160)],44,mix(SKIN,WHITE,.1));g.rr(-12,8,22,24,9,hx('F3CDB2'))
def flame(g,x,y,k,t,a=1):
    for s,co,ph in((1,hx('F2542D'),0),(.7,hx('FF9A3D'),1),(.4,hx('FFE08A'),2)):
        w=.10*sin(t*11+ph+x);h=1+.08*sin(t*17+ph*2)
        with P(g,x,y,0,k*s,k*s*h):g.path((0,0),[(-90,0,-105,-90,-60,-150),(-50,-120,-40,-110,-28,-108),(-50,-190,-10+90*w,-240,10+160*w,-300),(20,-230,92,-190,88,-90),(86,-20,50,0,0,0)],co,a)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def spiky(g,x,y,r,t,co,n=18):
    L=[]
    for q in range(2*n):a=q*pi/n;R=r*(1.22+.10*sin(t*23+q*2.3) if q%2==0 else .9);L.append((x+R*cos(a)*1.12,y+R*sin(a)*.86))
    g.poly([(a+8,b+12) for a,b in L],INK,.25);g.poly(L,co)
def art(i,g,t,u,e):
    c=g.c;p=hit(t)
    if i==0: # jari teragak-agak di atas butang
        g.glow(540,1270,660,hx('B98AE0'),.4);on=[cl((t-s)*8) for s in(1.75,2.45,3.1)];ph=pop(u+.3,.05,.45)
        with P(g,470,1285,-.045+.012*sin(t*2),ph):
            phone(g);avatar(g,0,-225,92,BLUE);g.rr(-92,-112,184,24,12,hx('D9CFC0'));g.rr(-56,-74,112,16,8,hx('E7DED0'))
            tm=(1.75,2.45,3.1)
            for q,(s,co) in enumerate((('Delete',hx('8D8398')),('Jauhi',hx('E08A2E')),('Block',hx('D93A3A')))):btn(g,20+q*116,s,co,on[q],exp(-9*(t-tm[q])) if t>tm[q] else 0)
        ky=[(0,(900,1560)),(1.7,(590,1310)),(2.4,(598,1425)),(3.05,(604,1540)),(3.6,(700,1600)),(4.2,(760,1640))];X,Y=ky[0][1]
        for (a,pa),(b,pb) in zip(ky,ky[1:]):
            if t>=a:f=sm((t-a)/(b-a) if a else (t-.9)/.8);X,Y=[m+(n-m)*f for m,n in zip(pa,pb)]
        sk=7*sin(t*42)*cl((t-3.5)*3);finger(g,X+sk,Y,-.12)
        if t>3.6:
            for q,(x,y,s) in enumerate(((860,1010,170),(960,1190,110),(820,1230,80))):
                with P(g,x,y+8*sin(t*4+q),.15*sin(t*3+q),pop(t,3.6+q*.14)):txt(g,'?',0,0,s,hx('FF9F8F'))
    elif i==1:
        ground(g,1610,hx('1A0E2C'));f=sm((t-8.35)/.2)
        if f<1:
            with A(g,1-f):
                g.glow(540,1450,420,hx('B98AE0'),.35);sit(g,540,1625,560,TEAL)
                gr=.72+.28*eo((t-4.8)/2);cloud(g,540,1080+8*sin(t*2),1.25*gr,hx('3A2553'));cloud(g,520,1060+8*sin(t*2+.5),1.02*gr,hx('4E3470'));tangle(g,540,1050+8*sin(t*2),112*gr,t,0,1,8)
                for s,x in((6.0,330),(6.35,760),(7.85,420),(8.05,690)):
                    if 0<t-s<.4:bolt(g,x,1240,1.1,1-(t-s)/.4)
                for q in range(16):d=(t*1.4+q*.37)%1;g.line([(310+(q*61)%470,1190+d*250),(306+(q*61)%470,1220+d*250)],5,hx('9FB4E8'),.5*(1-d))
        if f>0:
            with A(g,f): # benang silaturahim yang tegang
                g.glow(540,1330,460,RED,.28);v=cl((t-8.6)*2);pl=8*sin(t*9)*v
                g.man(230-pl,1620,560,lean=-.10*v,arms=(((-15,-60),(-14,-44)),((17,-64),(26,-60))),shirt=TEAL);g.man(850+pl,1620,560,d=-1,lean=.10*v,arms=(((-15,-60),(-14,-44)),((17,-64),(26,-60))),shirt=BLUE,pants=hx('3A2A55'))
                thread(g,398-pl,1290,682+pl,1290,40*(1-v),12*v+14*p,t,11)
                for q in range(7):a=q*.9+t*2;g.line([(540,1290),(540+(26+20*v)*cos(a),1290+(26+20*v)*sin(a))],5,RED,v)
                with P(g,540,1130,.05*sin(t*7),pop(t,9.0)):heart(g,0,0,84,RED);crack(g,0,0,84,hx('5B1424'))
    elif i==2: # benang kusut terurai jadi satu garis
        g.glow(540,1080,560,hx('A6F0DC'),.35);ground(g,1610,hx('083638'));un=eo((t-11.75)/.75);sh=10*sin(t*46)*exp(-4*max(0,t-10.3))
        g.man(540,1625,600,arms=(((-17,-62),(-20-4*un,-46-24*un)),((17,-62),(20+4*un,-46-24*un))),shirt=CREAM,pants=hx('17635D'));songkok(g,540,1625,600)
        tangle(g,540+sh,950,150,t,un,2,10)
        if un>.5:
            z=pop(t,12.15,.4);g.glow(540,950,250*max(z,.01),hx('FFF3C0'),.9);g.circ(540,950,34*z,GOLD)
            for q in range(10):a=q*pi/5+t*.5;g.line([(540+56*z*cos(a),950+56*z*sin(a)),(540+(74+12*(q%2))*z*cos(a),950+(74+12*(q%2))*z*sin(a))],9,GOLD)
    elif i==3: # neraca jadi seimbang
        stars(g,t);beam(g,540,120,420,1610,.55);ground(g,1610,hx('0C1432'));GD,GM=hx('B98524'),hx('E9B949');r=.24*cos((t-13)*5.2)*exp(-2.3*(t-13.0))
        g.rr(400,1572,280,40,16,GD);g.rr(446,1536,188,42,14,GM);g.rr(526,950,28,600,10,GM);g.rr(526,950,11,600,5,mix(GM,WHITE,.4))
        ex,ey=360*cos(r),360*sin(r)
        with P(g,540,960,r):g.poly([(-368,-9),(0,-22),(368,-9),(368,9),(0,22),(-368,9)],GM)
        g.circ(540,960,36,GD);g.circ(540,960,22,hx('FFE9A8'))
        for q,s in enumerate((-1,1)):
            X,Y=540+s*ex,960+s*ey;sw=.5*r
            with P(g,X,Y,sw):
                for m in(-120,120):g.line([(0,0),(m,300)],6,hx('F4DDA0'))
                heart(g,0,238,66*(1+.05*p),RED if q==0 else BLUE);g.path((-146,296),[(-130,392,130,392,146,296)],GM);g.rr(-152,288,304,20,10,hx('FFE09A'))
        if t>14.75:
            z=eo((t-14.95)/.5)
            if t>14.95:g.ring(540,960,40+230*z,10*(1-z),GOLD,1-z)
    elif i==4: # pintu hati terbuka
        stars(g,t);beam(g,540,90,330,1300,.5);k=1+.02*p+.02*e;op=eo((t-17.05)/.6);g.glow(540,1270,600,RED,.35)
        with P(g,540,1250,0,k):
            heart(g,0,20,400,hx('A62A3C'),shine=0);heart(g,0,0,400,hx('E8485A'))
            c.save();c.new_path();c.arc(0,-10,130,pi,2*pi);c.line_to(130,190);c.line_to(-130,190);c.close_path();c.clip();g.rr(-140,-150,280,350,4,mix(hx('4A1020'),hx('FFD98A'),op))
            if op>0:g.glow(0,60,220,WHITE,.7*op);sit(g,0,188,330,TEAL,up=op)
            w=260*(1-.86*op);g.rr(-130,-150,w,350,2,hx('7A2F22'));g.rr(-130+w*.12,-110,w*.76,120,4,hx('93402F'));g.rr(-130+w*.12,40,w*.76,120,4,hx('93402F'));g.circ(-130+w*.86,40,11*max(.3,1-op),GOLD);c.restore()
            c.new_path();c.arc(0,-10,136,pi,2*pi);c.line_to(136,194);c.line_to(-136,194);c.close_path();g.col(hx('FFD98A'));c.set_line_width(14);c.stroke()
    elif i==5:
        if t<20.98: # bayang trauma
            z=eo((t-18.4)/1.3);ground(g,1610,hx('0C1432'));bm=eo((t-18.7)/.5)
            with A(g,.62*z*(1-.45*bm)):
                with P(g,660,1625,.03*sin(t*3),1.05+.55*z):
                    BK=hx('070B22');g.path((-150,0),[(-190,-230,-190,-330,-110,-400),(-130,-470,-70,-540,0,-540),(70,-540,130,-470,110,-400),(190,-330,190,-230,150,0)],BK)
                    for s in(-1,1):g.line([(s*150,-300),(s*250,-390+20*sin(t*3)),(s*270,-300)],46,BK);[g.line([(s*270,-300),(s*(250+v*26),-240)],14,BK) for v in range(3)]
                    for s in(-1,1):g.circ(s*42,-440,15,hx('FF6B5A'),.9,1.4,.7)
            beam(g,360,70,210,1610,.8*bm);g.glow(360,1450,300,hx('FFE9A8'),.35*bm);sit(g,360,1630,520,TEAL,up=.6*bm)
        elif t<22.93: # hati luka, ditampal
            v=t-21.0;g.glow(540,1250,600,RED,.35);beam(g,540,90,360,1650,.5);k=1+.03*sin(t*8)+.05*p
            with P(g,540,1250,.02*sin(t*30)*exp(-3*v),k):
                heart(g,0,14,330,hx('8E2236'),shine=0);heart(g,0,0,330,hx('E8485A'));crack(g,0,0,330,hx('5B1424'))
                for q,(x,y,r) in enumerate(((-150,-90,.5),(170,-60,2.5),(-90,130,-.55))):
                    f=eo((t-21.02-q*.2)/.16)
                    if f>0:arrow(g,x-(1-f)*500*cos(r),y-(1-f)*500*sin(r),r,1.15)
                for s,x,y,r in((22.0,20,-40,.5),(22.25,-10,110,-.4)):
                    if t>s:plaster(g,x,y,1.5*(1.6-.6*eo((t-s)/.2)),r)
        else: # mimpi ngeri
            v=t-22.93;g.circ(850,900,74,hx('FFE9A8'));g.circ(822,884,66,hx('2B4B8F'));ground(g,1610,hx('0C1432'))
            for q,(x,y,k) in enumerate(((250,1180,1.0),(560,1060,1.35),(850,1190,.95))):
                z=pop(t,23.1+q*.28,.5);X,Y=x+16*sin(t*2+q),y+14*sin(t*2.6+q*2)
                with P(g,X,Y,.06*sin(t*3+q),k*max(z,.001)):
                    BK=hx('0A1030');g.path((-120,150),[(-150,-20,-110,-150,0,-150),(110,-150,150,-20,120,150),(90,100,70,100,50,150),(30,110,10,110,0,150),(-20,110,-40,110,-55,150),(-75,100,-95,110,-120,150)],BK,.88)
                    for s in(-1,1):g.poly([(s*18,-40),(s*78,-74),(s*66,-22)],hx('FF6B5A'));
                    g.poly([(-50,20),(-30,44),(-12,20),(6,44),(24,20),(42,44),(56,20),(40,70),(-38,70)],hx('FF6B5A'))
            WD=hx('7A4A34');g.rr(120,1330,36,290,10,WD);g.rr(924,1430,34,190,10,WD);g.rr(130,1520,810,56,14,WD);g.rr(150,1470,780,60,24,CREAM);g.rr(168,1420,190,64,30,WHITE)
            b=7*sin(t*3);g.circ(290,1408,52,SKIN);c.new_path();c.arc(284,1398,56,pi*.8,pi*1.9);c.close_path();g.col(INK);c.fill();g.path((340,1520),[(340,1400-b,430,1380-b,520,1392-b),(700,1410-b,820,1440,934,1452),(934,1530),(340,1530)],hx('4F86D9'));g.path((340,1470),[(380,1420-b,430,1390-b,500,1394-b),(480,1450,400,1480,340,1500)],hx('86AEEA'))
    elif i==6: # mendaki dengan beban
        q=eo((t-28.45)/.5);stars(g,t,q);sl=-.36;x=150+cl((t-25.2)/3.2)*400;y0=lambda x:1640+(x-150)*sin(sl)/cos(sl)
        beam(g,x+10,100,300,y0(x),q*.9);g.poly([(-90,y0(-90)),(1170,y0(1170)),(1170,2050),(-90,2050)],hx('0C1432'));g.line([(-90,y0(-90)),(1170,y0(1170))],10,hx('4A6DB8'))
        for X in(330,640,930):g.poly([(X-50,y0(X-50)+4),(X-10,y0(X)-40),(X+34,y0(X+34)+4)],hx('1B2858'))
        for n in range(60):
            d=(t*2.1+n*.173)%1;X=(n*157)%1260-d*90;g.line([(X,790+d*880),(X-9,845+d*880)],5,hx('9FB4E8'),.5*(1-q))
        if q<1:cloud(g,380,860,1.0,hx('1B2858'),1-q);cloud(g,800,880,1.1,hx('22336B'),1-q)
        st=(t-25.2)*2.2 if q==0 else None
        g.man(x,y0(x)+4,470,walk=st,lean=.24*(1-q),arms=(((-4,-62),(4,-72)),((7,-62),(-2,-74))) if q<.5 else (((-14,-60),(-12,-44)),((14,-60),(12,-44))),shirt=TEAL,pants=hx('3E4F86'))
        bx,by=(x-20,y0(x)-385+8*sin((t-25.2)*7)) if q==0 else (x-150-30*q,y0(x-180)-78)
        with P(g,bx,by,-.2+.4*q,1):
            g.path((-110,60),[(-150,-20,-100,-110,-10,-104),(90,-110,140,-20,108,60),(60,96,-60,96,-110,60)],hx('6F7894'));g.path((-80,-40),[(-50,-90,20,-96,50,-80),(10,-66,-40,-50,-80,-40)],hx('97A1BD'));g.line([(20,-20),(44,14),(28,44)],7,hx('4A526E'))
        if q>0:heart(g,x+8,y0(x)-560-10*sin(t*4),44*pop(t,28.55),GOLD)
    elif i==7: # tekan block, hati mekar
        lv=eo((t-31.6)/.5);g.glow(540,1270,680,hx('FF9FB4'),.45);b1=cl((t-29.95)*8);b2=cl((t-30.45)*8)
        with P(g,540,1290,.03*sin(t*2),pop(u+.25,0,.45)*(1-.06*lv)):
            phone(g,1,mix(hx('FFF6E6'),hx('FFE0E4'),lv));av=1-eo((t-30.45)/.45)
            if av>.02:
                avatar(g,0,-190,110*av,mix(BLUE,hx('9A97A5'),b1),1,mix(INK,hx('6B6878'),b1))
                if b1>0:g.ring(0,-190,110*av,16,hx('D93A3A'));g.line([(-78*av,-190+78*av),(78*av,-190-78*av)],16,hx('D93A3A'))
            if lv<1:
                with A(g,1-lv):btn(g,60,'Block',hx('D93A3A'),b1,exp(-8*(t-29.95)) if t>29.95 else 0);btn(g,190,'Delete',hx('8D8398'),b2,exp(-8*(t-30.45)) if t>30.45 else 0)
        for s,y in((29.95,1350),(30.45,1480)):
            if 0<t-s<.5:z=(t-s)/.5;g.ring(540,y,60+260*eo(z),12*(1-z),CREAM,1-z)
        if t<31.5:finger(g,640+(0 if t<31 else (t-31)*900),1370+130*sm((t-30.05)/.3)+(260*(1-eo((t-29.5)/.4))),-.12)
        if lv>0:heart(g,540,1220,(250+18*sin(t*6))*back((t-31.6)/.5),RED);drift(g,t,540,1250,7,hx('FFD9DF'),31.7)
    elif i==8: # doa, lepaskan satu demi satu
        stars(g,t,1,60,1450);g.glow(540,1500,520,hx('FFE9A8'),.3);hill(g,1600,16,hx('0B1230'))
        g.man(540,1640,640,arms=(((-15,-64),(-17,-58)),((15,-64),(17,-58))),shirt=CREAM,pants=mix(CREAM,INK,.07));songkok(g,540,1640,640)
        with P(g,540,1640,0,6.4):
            for s in(-1,1):g.line([(s*17,-58),(s*6.5,-65)],6.6,mix(CREAM,INK,.13));g.path((s*1,-65),[(s*2,-60,s*8,-61,s*9.5,-66),(s*11,-71,s*10,-76,s*8.4,-76.5),(s*7,-74,s*6,-70,s*1,-69)],SKIN);g.path((s*1,-65.5),[(s*3,-63,s*7,-64,s*8.2,-70),(s*6,-68,s*3,-67.5,s*1,-68)],mix(SKIN,INK,.16))
        for q,(s,x1,co) in enumerate(((33.6,230,BLUE),(34.35,830,hx('8E5BC0')),(35.45,360,hx('2F9F7C')))):
            if t>s:
                d=t-s;f=eo(d/2.6);X=540+(x1-540)*f+14*sin(d*2.5+q);Y=1170-330*f-24*d;R=86*(1-.32*f)*pop(t,s,.3)
                g.glow(X,Y,R*2.6,hx('FFE9A8'),.5);g.circ(X,Y,R+12,hx('FFE9A8'),.9);avatar(g,X,Y,R,co);thread(g,X,Y+R+12,X-20*sin(d*2),Y+R+100,0,0,t,6,1)
        if t<33.7:g.glow(540,1140,170,hx('FFF3C0'),.7+.2*sin(t*5))
    elif i==9: # api benci padam, jadi kasih sayang
        o=eo((t-38.9)/.6);g.glow(540,1250,700,mix(hx('FF7A3D'),hx('FFB3C2'),o),.5);sh=5*sin(t*38)*(1-o)
        if o<1:
            with A(g,1-o):
                for x,k in((330,1.25),(750,1.2),(540,1.75)):flame(g,x,1500,k*(1+.05*e),t+x)
        hr=300*(1+.03*sin(t*7)+.05*p*o);cc=mix(hx('3A1420'),hx('FF5F72'),o);heart(g,540+sh,1270,hr+16*o,mix(cc,INK,.25),shine=0);heart(g,540+sh,1255,hr,cc)
        if o<1:
            with A(g,1-o):crack(g,540+sh,1255,hr,hx('FF9A3D'));[flame(g,x,1590,k,t*1.1+x) for x,k in((250,.7),(430,.8),(640,.75),(830,.65))]
        if o>0:
            drift(g,t,540,1080,8,hx('FFD9DF'),39.0)
            for s in(-1,1): # tangan mendakap hati
                with P(g,540,1270,0,s*eo((t-39.0)/.5),1):
                    g.line(bez((560,420),(430,360),(400,230),(210,190)),92,TEAL);g.circ(212,190,52,SKIN);[g.line([(205,170+v*22),(120,150+v*26)],26,mix(SKIN,INK,.05*v)) for v in range(3)]
    elif i==10: # dilindungi kubah
        g.glow(540,1330,600,hx('A6F0DC'),.4);ground(g,1640,hx('083638'));R=365*back((t-41.0)/.5)+6*p;cx,cy=540,1345
        if t>41:g.circ(cx,cy,R,CREAM,.13);g.ring(cx,cy,R,12,CREAM,.75);c.new_path();c.arc(cx,cy,R-34,pi*1.08,pi*1.36);g.col(WHITE,.6);c.set_line_width(12);c.set_line_cap(1);c.stroke()
        g.man(540,1640,520,arms=(((-17,-60),(4,-58)),((17,-60),(-5,-62))),shirt=CORAL);heart(g,540,1015+6*sin(t*4),46*pop(t,41.45)*(1+.1*sin(t*8)),RED)
        def imp(x,y,s):
            if 0<t-s<.35:z=(t-s)/.35;g.ring(x,y,20+90*z,9*(1-z),GOLD,1-z)
        if 42.4<t<44.6:
            for q,(a,s) in enumerate(((3.5,42.85),(5.9,43.1),(4.0,43.4),(5.4,43.65),(3.1,43.9))):
                d=t-s;X,Y=cx+(R+6)*cos(a),cy+(R+6)*sin(a)
                if -.25<d<=0:arrow(g,X-d*2400*cos(a),Y-d*2400*sin(a),a+pi,1)
                elif 0<d<.9:arrow(g,X+620*d*cos(a),Y+1100*d*d,a+pi+d*5,1);imp(X,Y,s)
        if 44.4<t<46.6:
            v=cl((t-44.4)*4)*cl((46.6-t)*5)
            for s in(-1,1):cloud(g,540+s*(330+200*(1-v)),930+8*sin(t*3+s),.78,hx('0A3B44'),v)
            for q,(x,s) in enumerate(((250,44.8),(850,45.1),(300,45.45),(800,45.75))):
                if 0<t-s<.3:bolt(g,x,1075,1.25,1-(t-s)/.3)
            for q in range(14):
                d=(t*1.6+q*.31)%1;X=(150 if q%2 else 760)+(q*43)%190;g.line([(X,1000+d*190),(X-6,1035+d*190)],5,hx('BDE8FF'),v*(1-d)*.8)
        if t>46.4:
            for q,a in enumerate((3.75,5.7,3.1)):
                f=eo((t-46.6-q*.35)/.35);b=R+118+(1-f)*600+16*sin(t*9+q)
                if f>0:tangle(g,cx+b*cos(a),cy+b*sin(a),82,t*2+q,0,q*2,7,hx('FF9F8F'),150);imp(cx+R*cos(a),cy+R*sin(a),46.95+q*.35)
    elif i==11: # dia pun disayangi
        g.glow(540,1250,640,hx('FF9FB4'),.45);ground(g,1610,hx('4E1230'));d=eo(u/.5);g.man(300,1625,580,arms=(((-15,-60),(-14,-44)),((17,-66),(25,-74))),shirt=TEAL);songkok(g,300,1625,0.01)
        g.man(790+400*(1-d),1625,580,d=-1,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-46))),shirt=BLUE,pants=hx('3A2A55'));f=sm((t-49.5)/.6);X=455+190*f;Y=1200-150*sin(pi*f);g.glow(X,Y,190,hx('FFD9DF'),.6);heart(g,X,Y,78*pop(t,49.0)*(1+.12*sin(t*9)),RED)
    elif i==12: # kata-kata jadi duri
        ground(g,1640,hx('4A0A14'));z=.55+.2*eo((t-52.8)/.3)+.22*eo((t-53.75)/.25)+.18*eo((t-54.9)/.25);sh=9*sin(t*47)*(.35+hit(t,4));g.glow(480,1130,620,GOLD,.35)
        X,Y=575+sh,1140;g.poly([(270,1165),(400,1080),(420,1230)],CREAM);spiky(g,X,Y,250*z*(1+.06*e),t,CREAM)
        with P(g,X,Y,.03*sin(t*31),z):
            if t<53.45:bolt(g,-70,0,1.2);g.line([(20,-60),(20,14)],24,RED);g.circ(20,56,14,RED);g.line([(84,-60),(84,14)],24,RED);g.circ(84,56,14,RED)
            elif t<54.25:flame(g,0,120,.8,t)
            else:
                for q,(a,b) in enumerate(((-90,-30),(10,-60),(90,0),(-30,50))):arrow(g,a+60,b,.1*sin(t*9+q),.75,hx('C22A2A'))
        g.man(190+sh*.4,1650,560,arms=(((-15,-68),(-24,-84)),((16,-62),(28,-66))),shirt=TEAL,lean=.07)
        k=1-.16*(z-.55);g.man(930+4*sin(t*30),1650,470*k,d=-1,squat=.9*(z-.55),lean=.06,arms=(((-12,-78),(-3,-88)),((13,-78),(4,-90))),shirt=BLUE,pants=hx('3A2A55'))
    elif i==13: # bola konflik membesar
        sl=.36;y0=lambda x:1230+(x-0)*.376;f=cl((t-55.95)/2.45);f=f*f*.6+f*.4;g.glow(540,1200,640,GOLD,.3);g.poly([(-90,y0(-90)),(1170,y0(1170)),(1170,2050),(-90,2050)],hx('4A0A14'));g.line([(-90,y0(-90)),(1170,y0(1170))],10,hx('A8261F'))
        r=50+190*f;x=60+430*f;y=y0(x)-r*1.04;X=560+370*cl((t-55.95)/2.4)
        for q in range(5):d=(t*2.6+q/5)%1;g.circ(x-r*.5-d*130,y0(x-r*.5-d*130)-18-d*46,(10+26*f)*(1-d)+3,hx('E9A08A'),.5*(1-d))
        with P(g,x,y,t*5.5,1):g.circ(0,0,r,hx('7E1420'));tangle(g,0,0,r*.96,0,0,3,7+8*f,hx('FF7A5C'),300);tangle(g,0,0,r*.8,0,0,5,6+6*f,GOLD,170)
        g.man(X,y0(X)+4,400,walk=t*4.2,lean=.16,arms=(((-14,-66),(-20,-80)),((14,-68),(22,-82))),shirt=TEAL,pants=NAVY)
    elif i==14: # dua pulau, benang dilepaskan
        me=sm((t-63.85)/.5);g.glow(540,1250,680,hx('FF9FB4'),.4);dr=sm((t-61.95)/1.7);rl=eo((t-61.55)/.55);dx=70*dr+18*sin(t)*dr
        c.save();c.translate(540,1400);kz=1+.42*me;c.scale(kz,kz);c.translate(-540+ (270-dx)*me*1.0,-1400+20*me)
        for q in range(4):g.poly([(-600,2100)]+[(x,1590+q*64+13*sin(x/70+t*(1.6+q*.3)+q)) for x in range(-600,1700,20)]+[(1700,2100)],mix(hx('8E2A55'),hx('4E1230'),q/3))
        xa,xb=270-dx,810+dx+500*me;ya,yb=1590+6*sin(t*2),1590+6*sin(t*2+1.5)
        for x,y,sh,pn,d in((xa,ya,TEAL,NAVY,1),(xb,yb,BLUE,hx('3A2A55'),-1)):
            g.path((x-200,y),[(x-150,y+90,x+150,y+90,x+200,y),(x+120,y-30,x-120,y-30,x-200,y)],hx('E3A45E'));g.path((x-190,y-4),[(x-110,y-40,x+110,y-40,x+190,y-4),(x+90,y+16,x-90,y+16,x-190,y-4)],hx('5DBB8A'))
            g.man(x,y-8,470,d=d,arms=(((-15,-60),(-14,-44)),((17,-64),(24,-62)) if rl<.5 else ((16,-60),(3,-61))),shirt=sh,pants=pn)
        hy=1300;A0,B0=xa+113,xb-113
        if rl<1:
            if rl<=0:thread(g,A0,hy,B0,hy,24+10*sin(t*3),3,t,9)
            else:
                h=(B0-A0)/2*(1-rl);thread(g,A0,hy,A0+h,hy+80*rl,30,0,t,9);thread(g,B0,hy,B0-h,hy+80*rl,30,0,t,9)
        b=1+.08*sin(t*8);heart(g,xa,1035,62*pop(t,59.0)*b*(1+.12*me),RED);heart(g,xb,1035,62*pop(t,60.05)*b,hx('8FC1FF'))
        if me>0:drift(g,t,xa,1030,6,hx('FFD9DF'),64.1,32)
        c.restore()
    elif i==15: # laut bergelora jadi tenang
        s1=eo((t-68.3)/.6);s2=eo((t-71.2)/.6);am=70*(1-.55*eo((t-66.6)/.6)-.25*s1-.13*s2);g.glow(540,1010,460,hx('FFE9A8'),.25+.4*s2);g.circ(540,1040-40*s2,96,hx('FFE9A8'),.35+.65*s2)
        for q,(x,s) in enumerate(((300,s1),(790,s2))):cloud(g,x+(-1 if q==0 else 1)*760*s,960+10*sin(t*2+q),1.05,hx('0A3B44'),1)
        for s,x in((67.75,300),(70.9,790),(66.1,790)):
            if 0<t-s<.35:bolt(g,x,1120,1.4,1-(t-s)/.35)
        wv=lambda x,q:1400+q*85+am*sin(x/150+t*(2.3-.8*s2)+q*1.3)+am*.35*sin(x/61-t*2.6+q)
        for q in range(5):
            if q==1:
                X=540;Y=wv(X,1);an=(wv(X+60,1)-wv(X-60,1))/120
                with P(g,X,Y+20,an*.8,1.25):g.line([(0,-20),(0,-270)],9,hx('5B3A2A'));g.path((10,-262),[(120,-190,130,-110,128,-62),(10,-62)],CREAM);g.path((-10,-230),[(-70,-160,-84,-110,-84,-62),(-10,-62)],RED);g.path((-150,-44),[(-110,40),(110,40),(150,-44)],hx('A8623C'));g.rr(-156,-56,312,20,8,hx('C98550'));heart(g,62,-120,22,RED,shine=0)
            g.poly([(-90,2050)]+[(x,wv(x,q)) for x in range(-90,1190,16)]+[(1170,2050)],mix(hx('1D8578'),hx('07363A'),q/4))
        if s2>0:
            for q in range(6):w=(170-q*20)*(.8+.2*sin(t*3+q));g.rr(540-w/2,1470+q*52,w,9,4,hx('FFE9A8'),.5*s2)
    elif i==16: # gua yang hangat
        stars(g,t,1,60,1200);wm=.75+.25*eo((t-73.8)/.5);RK=hx('0D1434')
        g.poly([(-90,2050),(-90,1240),(60,1010),(210,900),(400,860),(560,820),(760,880),(900,1000),(1040,1090),(1170,1290),(1170,2050)],hx('1C2A5C'));g.poly([(400,860),(560,820),(760,880),(700,1000),(560,930)],hx('2A3C78'))
        c.save();c.new_path();c.move_to(150,1640);c.curve_to(150,1200,300,1000,545,1000);c.curve_to(790,1000,930,1200,930,1640);c.close_path();c.clip();g.rr(100,900,900,900,0,hx('6B2F2A'));g.glow(610,1520,620,hx('FFB04A'),wm*(.95+.05*sin(t*13)));ground(g,1600,hx('4A1E22'))
        w=cl((t-72.9)/1.4);x=60+300*sm(w)
        for a in(-.22,.22):
            with P(g,650,1612,a):g.rr(-95,-14,190,30,14,hx('7A4A2E'))
        flame(g,650,1604,.72+.05*sin(t*7),t)
        if w<1:g.man(x,1625,430,walk=(t-72.8)*2.6,shirt=TEAL)
        else:sit(g,370,1632,520,TEAL,up=1);songkok(g,370,1632,.01)
        c.restore();c.new_path();c.move_to(150,1640);c.curve_to(150,1200,300,1000,545,1000);c.curve_to(790,1000,930,1200,930,1640);g.col(hx('FFB04A'),.55);c.set_line_width(8);c.stroke();ground(g,1636,RK)
        if t>74.9: # nafas tenang
            z=((t-74.9)%1.35)/1.35;g.ring(370,1420,90+170*z,8*(1-z),hx('FFE9A8'),.8*(1-z))
        if t>76.3:drift(g,t,390,1330,5,hx('FFB3C2'),76.3,55)
    elif i==17: # circle dikecilkan, keluarga di tengah
        f=sm((t-77.65)/.9);cy=1290;R=440-85*f;g.glow(540,cy,650,hx('FFF6D6'),.8);g.circ(540,cy,R,CREAM,.55)
        for q in range(18):
            a=q*2*pi/18+t*.15;o=eo((t-77.7-(q*7%18)*.035)/.5);r=(R-52)+o*620
            if o<1:avatar(g,540+r*cos(a),cy+r*sin(a),50,(BLUE,hx('8E5BC0'),TEAL,CORAL)[q%4],1-o*.4)
        L=[(540+(R)*cos(a),cy+(R)*sin(a)) for a in[q*pi/60 for q in range(121)]];g.line(L,13,RED)
        b=1+.02*p;gy=cy+215;g.circ(540,gy+4,235,hx('C96A2E'),.35,1,.09);w=6*sin(t*8)*(t>79)
        g.man(455,gy,430*b,arms=(((-15,-60),(-14,-44)),((16,-60),(15,-46))),shirt=TEAL)
        z=pop(t,78.95,.35);z2=pop(t,79.25,.35);z3=pop(t,79.5,.35)
        if t>78.95:ibu(g,625,gy,405*z)
        if t>79.25:g.man(535,gy+22,225*z2,arms=(((-15,-60),(-20,-84-w*.6)),((15,-60),(20,-84+w*.6))),shirt=GOLD,pants=hx('7A2E4A'))
        if t>79.5:ibu(g,735,gy+22,205*z3,hx('E8785A'),hx('FFF0D0'));heart(g,540,cy-245,48*z3*(1+.1*sin(t*9)),RED)
        if t>80.6:
            for q,(a,co) in enumerate(((-2.62,hx('8E5BC0')),(-.52,BLUE),(2.5,hx('2F9F7C')),(.64,CORAL))):
                z=pop(t,80.65+q*.13,.3);X,Y=540+(R+4)*cos(a),cy+(R+4)*sin(a);g.circ(X,Y,64*z,RED);avatar(g,X,Y,54*z,co);heart(g,X+44,Y-50,21*z,RED,shine=0)
    elif i==18: # circle membesar, luka bertambah
        cy=1290;f=eo((t-81.95)/1.1);R=150+300*f;hu=t>83.2;g.glow(540,cy,650,RED if hu else hx('B98AE0'),.4);g.circ(540,cy,R,CREAM,.10)
        
        for q in range(18):a=(q*2*pi/7+t*.1) if q<7 else (q*2*pi/11-t*.07);r=R*(.64 if q<7 else .93);z=pop(t,81.95+((q*7)%18)*.055,.25);avatar(g,540+r*cos(a),cy+r*sin(a),56*z,(hx('8E5BC0'),BLUE,hx('7A7690'),hx('C95A4A'))[q%4])
        g.line([(540+(R+7*sin(a*9+t*9)*f)*cos(a),cy+(R+7*sin(a*9+t*9)*f)*sin(a)) for a in[q*pi/60 for q in range(121)]],12,RED)
        sh=8*sin(t*44)*hit(t,5);r=170*(1+.04*sin(t*8));g.glow(540,cy,330,PALB,.95);heart(g,540+sh,cy+10,r+10,hx('8E2236'),shine=0);heart(g,540+sh,cy,r,hx('E8485A'))
        for q,(s,a) in enumerate(((83.3,3.7),(83.5,5.6),(83.7,2.6),(83.9,.5),(84.1,4.6))):
            d=eo((t-s)/.14)
            if d>0:rr=62+(1-d)*600;arrow(g,540+sh+rr*cos(a),cy+rr*sin(a),a+pi,.95)
        if t>84.15:crack(g,540+sh,cy,r,hx('5B1424'))
        if t>84.45:plaster(g,535,cy+40,1.1*(1.6-.6*eo((t-84.45)/.2)),-.35)
PALB=hx('23143A')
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
