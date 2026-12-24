"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=49.5;NF=1485
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'sayang',None,[(.03,1.55,'Pernah perhatikan|bagaimana'),(1.6,3.4,'*wajah seorang|*isteri *berubah')]),
(3.72,'rumah','left',[(3.82,4.95,'apabila mendengar|*suaminya'),(5.0,5.65,'memberi|*salam'),(5.7,6.9,'dengan suara|yang *ceria?')]),
(7.5,'tahu','left',[(7.68,8.36,'Kadang-kadang,'),(8.74,9.84,'daripada|*nada *suara'),(9.88,10.98,'di *muka|*pintu pun,')]),
(11.16,'senja','iris',[(11.32,13.2,'sudah terasa|betapa *indahnya'),(13.26,14.2,'*petang|itu nanti.')]),
(14.98,'resah','left',[(15.2,16.46,'Seorang suami|yang *baik'),(16.68,17.88,'juga ada hari|yang *berat.')]),
(18.32,'malam','left',[(18.49,19.7,'Sebelum|melangkah *masuk,'),(19.97,21.2,'dia mengambil|*sedikit *masa'),(21.25,22.5,'untuk|*menenangkan|*hati.')]),
(23.05,'tenang','iris',[(23.23,24.8,'Apabila isterinya|*bercerita,'),(25.18,26.42,'dia *duduk|dan *mendengar.')]),
(26.9,'marah','left',[(27.09,28.77,'Kalau ada perkara|yang perlu|*ditegur,')]),
(29.0,'malam','up',[(29.18,30.62,'dia memilih|*waktu yang|*sesuai'),(30.7,32.5,'dan menjaga|*air *muka|isterinya.')]),
(33.2,'rumah','left',[(33.41,35.2,'Anak-anak yang|*melihat|semua itu')]),
(35.3,'senja','left',[(35.43,36.38,'sedang|*belajar'),(36.42,38.06,'cara *melayan orang|yang mereka|*sayang.')]),
(38.55,'tenang','up',[(38.72,40.66,'Barangkali|*bertahun-tahun|nanti,')]),
(40.92,'tahu','left',[(41.07,43.2,'apabila mereka|membina *keluarga|*sendiri,')]),
(43.48,'sayang','left',[(43.66,44.95,'*Kelembutan|suara *ayah')]),
(44.98,'malam','iris',[(45.04,46.62,'itulah yang akan|mereka *bawa|*pulang'),(46.7,47.65,'ke rumah|*masing-masing.')])]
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
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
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
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def bowl(g,x,y,k,fill=1,t=0,steam=1):
    with P(g,x,y,0,k):
        if fill>.03:g.c.save();g.c.rectangle(-200,-200,400,200);g.c.clip();g.circ(0,0,112*(.55+.45*fill),WHITE,1,1,.62*fill);[g.circ((q*47)%150-75,-(16+(q*13)%28)*fill,8,hx('5DBB8A') if q%2 else RED) for q in range(8)];g.c.restore()
        g.path((-140,-4),[(-130,96,-60,112,0,112),(60,112,130,96,140,-4)],hx('3F7FC4'));g.rr(-150,-16,300,24,12,hx('7FB0E8'));g.rr(-50,104,100,18,8,hx('2F609A'))
        if steam:
            for q in(-1,0,1):g.line([(q*46+10*sin(t*3+q+v*.9),-100-v*16) for v in range(6)],8,WHITE,.5)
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
def gift(g,x,y,k,r=0,op=0):
    with P(g,x,y,r,k):
        g.rr(-90,-110,180,120,10,hx('F4DDBB'));g.rr(-16,-110,32,120,2,RED)
        with P(g,-100*op,-110-60*op,-.7*op):g.rr(-102,-36,204,42,8,hx('E9C48E'));g.rr(-16,-36,32,42,2,RED);g.ring(-26,-54,22,12,RED);g.ring(26,-54,22,12,RED)
def rain(g,t,x0,x1,y0,y1,n=26,a=.55,co=hx('BFD6FF')):
    for q in range(n):
        d=(t*1.5+q*.618)%1;x=x0+(x1-x0)*((q*.377)%1);y=y0+(y1-y0)*d;g.line([(x,y),(x-7,y+40)],6,co,a*min(1,5*d,5*(1-d)))
def city(g,y,co,lit=0):
    for q in range(9):
        h=180+(q*97)%230;x=-40+q*130;g.rr(x,y-h,112,h+20,4,co)
        for v in range(int(h//62)):
            for w in(0,1):g.rr(x+22+w*42,y-h+24+v*56,24,28,3,LITE,.18+.55*lit*(((q*7+v*3+w)%3)>0))
def rock(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.poly([(-58,-20),(-34,-56),(14,-60),(54,-30),(60,22),(24,58),(-30,54),(-62,20)],hx('4B4560'));g.poly([(-34,-56),(14,-60),(4,-20),(-40,-10)],hx('78708F'));g.poly([(60,22),(24,58),(8,20)],hx('352F48'))
def face(g,x,y,k,t=0):
    """potret ayah"""
    c=g.c
    with P(g,x,y,0,k):
        g.path((-17,-76),[(-24,-60,-22,-40,-22,-10),(22,-10),(22,-40,24,-60,17,-76),(8,-83,-8,-83,-17,-76)],TEAL);g.line([(0,-78),(0,-85)],9,SKIN);g.path((-6,-80),[(0,-72),(6,-80),(4,-81.5,-4,-81.5,-6,-80)],SKIN);g.circ(0,-94,9.4,SKIN,1,.94,1.08)
        c.new_path();c.arc(-.3,-95.6,10.2,pi*.9,pi*2.02);c.curve_to(6,-98,-3,-99.5,-9.6,-92);c.close_path();g.col(INK);c.fill()
        for s in(-1,1):g.circ(s*3.6,-94,1.5,WHITE);g.circ(s*3.6+.4,-94,.95,INK,1,1,.15 if t%2.1<.12 else 1);g.line([(s*2,-96.9),(s*5,-97.2)],.8,INK)
        g.line([(0,-92.4),(1,-90.4),(-.2,-90)],.7,mix(SKIN,INK,.3));[g.circ(e*6,-89.6,2.2,RED,.22) for e in(-1,1)]
        g.path((-3.2,-88.2),[(-1.6,-87.6,1.6,-87.6,3.2,-88.2),(2.4,-85.2,-2.4,-85.2,-3.2,-88.2)],hx('8E3A36'));g.path((-2.4,-87.9),[(-1.2,-87.5,1.2,-87.5,2.4,-87.9),(1.6,-86.9,-1.6,-86.9,-2.4,-87.9)],WHITE)
def cal(g,x,y,k,s,flip=0):
    with P(g,x,y,0,k):
        g.rr(-122,-112,260,260,26,INK,.25);g.rr(-130,-120,260,260,26,CREAM);g.rr(-130,-120,260,72,26,RED);g.rr(-130,-80,260,34,1,RED);[g.rr(X-8,-146,16,54,8,INK) for X in(-66,66)]
        txt(g,s,0,82,94 if len(s)>3 else 120,INK)
        if 0<flip<1:
            with P(g,0,-46,0,1,1-1.9*flip):g.rr(-130,0,260,186,16,hx('E9DCC0'))
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def table(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-150,-130,300,26,12,hx('8A5138'));[g.rr(X,-110,20,112,6,hx('6E3F2C')) for X in(-120,100)]
# ---- alat lukisan projek ini
def spiky(g,x,y,r,t,co,n=16):
    g.poly([(x+r*(1 if q%2 else .72)*(1+.05*sin(t*22+q*2))*cos(q*pi/n),y+r*(1 if q%2 else .72)*.86*sin(q*pi/n)) for q in range(2*n)],co)
def ev(t):return ENV[int(t*FPS)] if 0<=t*FPS<len(ENV) else 0
def suara(g,x0,y0,x1,y1,t,grow=1,amp=70,co=GOLD,sp=1500,idle=.10,w=11,fade=1):
    """gelombang suara: kekuatan voiceover sebenar bergerak dari (x0,y0) ke (x1,y1)"""
    if grow<=0:return
    D=((x1-x0)**2+(y1-y0)**2)**.5;n=int(D*min(grow,1)/9);ux,uy=(x1-x0)/D,(y1-y0)/D
    for q,(k,a,cc) in enumerate(((1,.95,co),(-.62,.5,mix(co,WHITE,.45)),(.34,.38,CREAM))):
        pts=[]
        for v in range(n+1):
            d=v*9;m=(idle+ev(t-d/sp))*amp*k*sin(pi*cl(d/D))**.55*sin(d*.026-t*15+q*.9);pts.append((x0+ux*d-uy*m,y0+uy*d+ux*m))
        if len(pts)>1:g.line(pts,w-q*3,cc,a*fade)
def sil(g,fn,co,a):
    """bayang-bayang sewarna"""
    c=g.c;c.push_group();fn();p=c.pop_group();c.set_source_rgba(*co,a);c.mask(p)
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
def knot(g,x,y,r,u,t):
    """hati kusut (u=0) menjadi tenang (u=1)"""
    if u>.02:g.glow(x,y,r*2.6,LITE,.55*u)
    heart(g,x,y,r*(.94+.06*sin(t*3)),mix(hx('6E5A86'),RED,u),1,0,u>.6)
    if u<.98:
        n=90;pts=[(x+r*.8*sin(q*.41+.3*sin(t*5+q*.2))*(1-.2*sin(q*.17)),y+r*.66*cos(q*.57+.25*sin(t*4))) for q in range(int(n*(1-u)))]
        if len(pts)>1:g.line(pts,8,CREAM,.9)
def tree(g,x,y,k,t,co):
    if k<=0:return
    with P(g,x,y,.012*sin(t*1.5),k):
        g.path((-26,0),[(-14,-120,-18,-220,-10,-330),(12,-330),(18,-220,16,-120,30,0)],hx('6E3F2C'));g.line([(0,-190),(74,-300)],16,hx('6E3F2C'));g.line([(0,-230),(-70,-320)],14,hx('6E3F2C'))
        for X,Y,R in((-110,-360,96),(100,-350,104),(0,-440,128),(-52,-330,84),(60,-400,90)):g.circ(X,Y,R,mix(co,INK,.12) if R<100 else co)
        for q in range(9):g.circ(-140+(q*83)%280,-480+(q*61)%190,11,mix(co,WHITE,.35),.7)
def eyes(g,x,y,k,b):
    if b>.03:
        for e in(-1,1):g.circ(x+e*30*k,y,24*k,CREAM,.9,1,b);g.circ(x+e*30*k+6*k,y,11*k,INK,1,1,b)
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66))
def salam(g,x,y,k,tail=-1):
    if k>.02:
        with P(g,x,y,0,k):bubble(g,0,0,470,130,CREAM,tail);txt(g,'Assalamualaikum',0,16,46,INK)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # wajah isteri berubah
        s=sm((t-2.45)/.65);halo(g,540,1270,t,1.7*s);g.glow(540,1290,760,LITE,.5*s)
        for q in range(7):
            k=pop(t,2.75+q*.07);X,Y=((120,900),(960,880),(95,1330),(985,1300),(190,1600),(900,1610),(70,1130))[q]
            if k>0:flower(g,X,Y+10*sin(t*2+q),.95*k,(GOLD,CREAM,ROSE)[q%3],.2*sin(t*1.5+q),0)
        wajah(g,540,1270,1.42,s,-cl((t-1.75)/.25)*(1-s*.4),t)
        g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('2A1C4E'),.34*(1-s));suara(g,-60,1250,300,1260,t,sm((t-1.6)/.7),66,fade=1-sm((t-3.3)/.3))
        if s>.6:drift(g,t,870,1150,5,CREAM,2.8,80)
    elif i==1: # suami memberi salam di pintu
        ground(g,1690,hx('C9652B'));g.rr(60,840,960,860,12,hx('FFEBC4'));g.rr(60,1640,960,60,2,hx('B5703F'));op=sm((t-3.85)/.5)
        g.rr(560,930,190,150,8,hx('8A5138'));g.rr(572,942,166,126,4,hx('9ED0E8'));g.glow(655,1000,150,LITE,.5)
        door(g,215,1642,230,600,op);g.glow(215,1350,380,LITE,.55*op)
        table(g,820,1648,.95);bowl(g,790,1510,.36,1,t);cup(g,890,1496,.5,t)
        sX=130+150*sm((t-4.0)/.7);g.man(sX,1660,540,shirt=TEAL,walk=t*2 if t<4.7 else None,arms=(REACH,((16,-68),(25,-90+3*sin(t*9))) if t>4.95 else REACH[::-1] and ((15,-60),(14,-44))))
        tn=sm((t-5.1)/.3);jy=-26*abs(sin((t-5.8)*7))*(t>5.8)*exp(-1.6*max(0,t-5.8))
        suara(g,sX+60,1180,660,1210,t,sm((t-4.95)/.35),64)
        wife(g,730-50*tn,1664+jy,500,(((-15,-60),(-22,-72)),((15,-60),(22,-72))) if t>5.7 else (((-15,-58),(-13,-42)),((15,-60),(24,-62))))
        kx=1180-730*sm((t-5.6)/1.0);kid(g,kx,1672,280,(((-15,-70),(-22,-92)),((15,-70),(22,-92))),walk=t*3 if t<6.6 else None,d=-1)
        salam(g,400,960,pop(t,5.0));
        if t>5.8:drift(g,t,860,1140,5,RED,5.8,60)
    elif i==2: # muka pintu
        op=sm((t-9.9)/.5);stars(g,t,.8);ground(g,1640,hx('0B1430'));g.rr(110,830,860,820,8,hx('3A4F96'));g.poly([(40,850),(540,690+60),(1040,850)],hx('223069'))
        for X in(150,790):g.rr(X,1080,140,190,8,hx('223069'));g.rr(X+10,1090,120,170,4,mix(hx('3A4468'),hx('FFD25E'),.45+.55*ev(t)));g.line([(X+70,1090),(X+70,1260)],6,hx('223069'))
        m=.35+.65*ev(t)
        for q in range(5):
            d=((t*.75+q/5)%1);g.ring(540,1300,180+520*d,10*(1-d)+1,GOLD,(1-d)*m*cl((t-8.6)/.3))
        g.glow(540,1330,560,LITE,.25+.55*op);door(g,540,1640,330,700,op);g.rr(350,1640,380,36,10,hx('B5483A'));
        if op>0:sil(g,lambda:g.man(570,1650,610*1.0,arms=(REACH,((16,-66),(24,-88+4*sin(t*9))))),hx('2B1D3E'),op)
        w=sm((t-8.7)/.5);suara(g,540,1060,1130,1060,t,w,95,w=14);suara(g,540,1060,-50,1060,t,w,95,w=14)
        k=pop(t,7.72)
        for e_ in(-1,1):
            with P(g,275+e_*34,1700-120*(1-cl(k)),.05*e_,1):g.rr(-26,-46,50,92,24,hx('4A2A20'),cl(k));g.rr(-17,-20,32,56,14,hx('6E3F2C'),cl(k))
    elif i==3: # petang yang indah
        y=1130+60*sm(u/3.4);halo(g,540,y,t,.9);g.glow(540,y,640,hx('FFD98A'),.75);g.circ(540,y,190,hx('FFE9A8'));g.circ(540,y,160,hx('FFF6DC'))
        for q in range(5):
            X=(q*230+t*46)%1240-80;Y=880+(q*83)%170;f=16*sin(t*9+q);g.line([(X-32,Y-f),(X,Y),(X+32,Y-f)],7,hx('4A1B4E'))
        hill(g,1390,34,hx('A63F5A'),.4);hill(g,1480,26,hx('7A2E55'),2,170);suara(g,-60,1440,1140,1440,t,1,46,sp=900,w=9,fade=.75)
        house(g,190,1560,1.05,1);ground(g,1555,hx('4A1B4E'));g.path((330,1700),[(420,1610,860,1610,950,1700),(860,1765,420,1765,330,1700)],hx('CF4C70'));g.path((390,1698),[(460,1636,820,1636,890,1698),(820,1744,460,1744,390,1698)],hx('E9743F'))
        sit(g,470,1722,400,TEAL);wsit(g,800,1724,400);cup(g,640,1690,.42,t);gx=pop(t,12.55);kid(g,960,1640-60*abs(sin(t*5)),250,(((-15,-70),(-22,-94)),((15,-70),(24,-96))),d=-1)
        KX,KY=780+50*sin(t*1.3),930+30*sin(t*1.9);c.save();g.line([(954,1430),(900,1200),(KX,KY)],3,CREAM,.8)
        with P(g,KX,KY,.3+.1*sin(t*2),max(gx,.01)):g.poly([(0,-90),(62,0),(0,100),(-62,0)],RED);g.poly([(0,-90),(62,0),(0,0)],GOLD);g.poly([(0,100),(-62,0),(0,0)],CREAM);g.line([(8*sin(q*.8+t*6),100+q*14) for q in range(10)],7,GOLD)
        c.restore()
        if t>13.1:drift(g,t,640,1480,6,RED,13.1,70)
    elif i==4: # hari yang berat
        st=sm((t-16.55)/.5);n=sum(t>=s for s in(16.75,17.12,17.5));city(g,1640,hx('2A1A4C'),.5*(1-st)+.15);ground(g,1635,hx('160A26'))
        g.glow(470,1330,430,LITE,.55*(1-st));w=t*(1.7-.28*n);ln=.03+.075*n*st;X=470+16*u
        cloud(g,300+20*sin(t),850,.95,hx('4A3A78'),st);cloud(g,820-20*sin(t),900,.8,hx('584690'),st);rain(g,t,40,1060,1000,1650,34,.6*st)
        with P(g,X,1650,ln):
            g.man(0,0,600,walk=w,shirt=TEAL,arms=(((-15,-66),(-11,-80)),((13,-66),(10,-80))))
            for q,(s,wd) in enumerate(((16.75,'KERJA'),(17.12,'BIL'),(17.5,'PENAT'))):
                d=t-s
                if d>-.18:
                    with P(g,-120+(0,14,-6)[q],-390-128*q-420*(1-cl((d+.18)/.18)),(-.05,.06,-.04)[q]+.03*sin(t*7+q),1.15-.08*q):
                        g.poly([(-118,-34),(-84,-58),(70,-60),(116,-28),(112,36),(76,58),(-88,56),(-120,24)],hx('4B4560'));g.poly([(-118,-34),(-84,-58),(70,-60),(50,-36),(-80,-30)],hx('78708F'));txt(g,wd,0,24,50,CREAM)
        k=pop(t,15.95)
        if k>0 and st<1:heart(g,X+18,1650-400,44*k*(1-st)*(1+.08*sin(t*8)),RED)
        suara(g,X+90,1160,1130,1160,t,1,46*(1-.75*st),mix(GOLD,hx('8E84B0'),st),fade=.9-.3*st)
    elif i==5: # tenangkan hati sebelum masuk
        stars(g,t,.8);g.rr(690,800,460,860,8,hx('2A3570'));ground(g,1650,hx('0A0F26'));g.glow(880,1330,420,LITE,.45);door(g,880,1652,270,640,0,lit=1);g.rr(1030,900,60,90,20,INK);g.glow(1060,960,150,LITE,.8);g.circ(1060,950,20,LITE)
        g.poly([(735,1656),(1025,1656),(1025,1666),(735,1666)],LITE,.9)
        rel=sm((t-19.9)/.55);X=150+320*sm((t-18.35)/1.1);ln=.17*(1-rel);w=t*1.6 if t<19.4 else None
        for q,wd in enumerate(('KERJA','BIL','PENAT')):
            hx_,hy=X-44+(0,22,14)[q],1650-380-(q*122);gx,gy=(150,168,146)[q],(1700,1582,1470)[q]
            with P(g,hx_+(gx-hx_)*rel,hy+(gy-hy)*rel*rel-90*sin(pi*rel)*(1-rel),.05*(q-1),1.05-.06*q):
                g.poly([(-118,-34),(-84,-58),(70,-60),(116,-28),(112,36),(76,58),(-88,56),(-120,24)],hx('4B4560'));g.poly([(-118,-34),(-84,-58),(70,-60),(50,-36),(-80,-30)],hx('78708F'));txt(g,wd,0,24,50,CREAM)
        br=sin((t-19.97)*2.5);cu=sm((t-21.25)/.95)
        with P(g,X,1660,ln):g.man(0,0,600*(1+.008*br*rel),walk=w,shirt=TEAL,arms=(((-15,-62),(-3,-66)),((14,-62),(3,-65))) if t>21.2 else (((-15,-66),(-11,-80)),((13,-66),(10,-80))) if rel<.2 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))))
        k=pop(t,19.97)
        if k>0:
            HX,HY=470,890;g.circ(HX,HY,(136+8*br)*k,hx('F6EBD2'),.10+.10*cu);g.ring(HX,HY,146*k,12,CREAM,.25);c.new_path();c.set_line_width(14);c.set_line_cap(1);c.arc(HX,HY,146*k,-pi/2,-pi/2+2*pi*max(.002,cl((t-20)/2.5)));g.col(GOLD);c.stroke();knot(g,HX,HY,74*k,cu,t)
        if cu>.5:g.circ(470,890,146+160*cl((t-22.0)/.6),GOLD,.22*(1-cl((t-22.0)/.6)))
    elif i==6: # duduk dan mendengar
        ground(g,1650,hx('083235'));lampu(g,540,1010,1.0,.8);sofa(g,540,1690,1.18,hx('E9743F'));d=sm((t-25.15)/.4)
        wsit(g,330,1660,560,arm=((-16,-34),(-26+3*sin(t*8)*(t<24.9),-46+3*sin(t*11)*(t<24.9))))
        if d<.5:g.man(790,1700,600,shirt=TEAL,d=-1,arms=(((-15,-60),(-9,-64)),((14,-60),(8,-63))))
        else:sit(g,770,1660,600*(.9+.1*back((t-25.35)/.3)),TEAL,up=1)
        table(g,930,1815,.72);px,py=790,1318;q=sm((t-24.75)/.45)
        with P(g,px+(930-px)*q,py+(1706-py)*q,1.57*q):g.rr(-24,-42,48,84,9,INK);(g.rr(-19,-36,38,72,5,hx('CFE4FF')) if q<.3 else 0)
        k=pop(t,23.25);bubble(g,300,1000,370,240,CREAM,1,1,k)
        if k>.6:
            z=int((t-23.35)/.58)%5;y=pop(t,23.35+int((t-23.35)/.58)*.58,.2) if t>23.35 else 0
            with P(g,300,1000,0,max(.01,y)):
                if z==0:flower(g,0,-20,.95,ROSE)
                elif z==1:bowl(g,0,14,.62,1,t)
                elif z==2:kid(g,0,100,205)
                elif z==3:house(g,0,92,.6)
                else:heart(g,0,4,74,RED)
        suara(g,430,1290,690,1290,t,cl((t-23.3)/.3),46,ROSE,sp=900,w=10)
        if t>25.4:
            for r in range(3):v=((t-25.4)*.9+r/3)%1;g.ring(770,1330,96-50*v,7,GOLD,.9*sin(pi*v))
            drift(g,t,770,1200,4,RED,25.6,70)
    elif i==7: # perkara yang perlu ditegur
        ground(g,1690,hx('4E0B17'));g.rr(80,900,920,790,10,hx('F6D8B0'));g.rr(80,1630,920,62,2,hx('8A5138'));table(g,770,1650,1.1)
        tl=.0+1.45*sm((t-27.2)/.3)
        with P(g,700,1508,-tl,.9):g.path((-40,-120),[(40,-120),(34,0),(-34,0)],hx('CFE4FF'));g.rr(-36,-84,72,80,4,WHITE)
        if tl>1:
            z=sm((t-27.4)/.6);g.circ(655,1512,70*z,WHITE,1,1.3,.13)
            for r in range(4):v=((t*1.6+r*.25)%1);g.circ(640+(r%2)*12,1520+130*v*v,8,WHITE,z*(1-v*.3))
            g.circ(640,1668,110*z,WHITE,1,1.3,.13)
        wife(g,890,1660,520,(((-15,-62),(-8,-84)),((15,-62),(8,-84))) if t>27.35 else (((-15,-58),(-13,-42)),((15,-58),(13,-42))))
        for q,(X,Y,H_,co) in enumerate(((120,1790,430,GOLD),(330,1810,470,hx('4F86D9')))):sil(g,lambda:g.man(X,Y+12*sin(t*2+q),H_),hx('3A0A14'),.92)
        g.man(470,1664,590,shirt=TEAL,arms=(REACH,((15,-66),(4,-83)))if t>28.0 else (REACH,((16,-62),(24,-70))))
        k=pop(t,27.5);h=sm((t-28.1)/.45)
        if k>0:
            with P(g,430,912,0,k*(1-.30*h)):spiky(g,0,0,180,t*(1-h),mix(RED,TEAL,h),16);txt(g,'!' if h<.5 else '...',0,52 if h<.5 else 14,170 if h<.5 else 130,CREAM)
    elif i==8: # waktu sesuai, jaga air muka
        q=sm((t-30.62)/.4);stars(g,t,.9)
        if q<1:
            with A(g,1-q):
                v=sm((t-29.2)/1.3);R=330;b=-pi/2+pi*v;g.circ(540-0,1270,560,hx('FFB45E'),.30*(1-v));
                for s,co in((0,hx('FFD25E')),(1,CREAM)):
                    a=-pi*.5-pi*.8*v+pi*.8*s;X,Y=540+430*cos(a)*1.0,1290+470*sin(a)
                    if Y<1500:g.glow(X,Y,190,co,.7);g.circ(X,Y,64,co);(g.circ(X+26,Y-14,54,hx('1B2450')) if s else 0)
                g.circ(540,1310,R+26,GOLD);g.circ(540,1310,R,CREAM)
                for z in range(12):g.line([(540+(R-20)*cos(z*pi/6),1310+(R-20)*sin(z*pi/6)),(540+(R-(62 if z%3==0 else 44))*cos(z*pi/6),1310+(R-(62 if z%3==0 else 44))*sin(z*pi/6))],14 if z%3==0 else 8,INK)
                A1=-pi/2+2*pi*(5/12+v*4/12);A2=-pi/2+2*pi*4*v;g.line([(540,1310),(540+170*cos(A1),1310+170*sin(A1))],24,INK);g.line([(540,1310),(540+255*cos(A2),1310+255*sin(A2))],14,INK);g.circ(540,1310,26,RED)
                k=pop(t,30.3)
                if k>0:tick(g,800,1560,1.9*k)
        if q>0:
            with A(g,q):
                R=560*back((t-30.75)/.8);ground(g,1690,hx('070B1C'));b=1-sm((t-31.35)/.35);B=b*(1 if t%1.3>.1 else .2)
                g.glow(540,1420,760,LITE,.4);c.save();c.rectangle(-90,700,1260,990);c.clip();g.circ(540,1690,max(R,1),hx('FFD98A'),.26);g.ring(540,1690,max(R,1),12,GOLD);g.circ(540,1690,max(R-60,1),hx('FFE9A8'),.24);c.restore()
                for X,Y,z in((90,900,1),(960,850,1.1),(70,1240,.9),(1010,1180,1),(300,810,.8),(740,800,.8)):eyes(g,X,Y,z*1.15,B)
                g.man(390,1700,590,shirt=TEAL,arms=(REACH,GIVE));wife(g,690,1704,550,(TAKE,((15,-58),(13,-42))));suara(g,450,1175,640,1195,t,1,26,w=8,idle=.2)
                k=pop(t,31.7)
                if k>0:heart(g,540,1300-8*sin(t*5),56*k,RED)
    elif i==9: # anak-anak melihat
        ground(g,1600,hx('8C3E1E'));g.rr(170,850,740,770,18,hx('8A5138'));g.rr(200,880,680,740,6,hx('FFF1CF'));g.glow(540,1180,480,LITE,.8);g.rr(200,1560,680,60,2,hx('D08A50'))
        sX=0;d=sm((t-33.7)/.5);g.man(410,1590,500,shirt=TEAL,arms=(REACH,((16,-62),(26*d+14*(1-d),-64*d-46*(1-d)))));wife(g,700,1594,465,(TAKE,((15,-58),(13,-42))))
        cup(g,410+130*d+15,1262+70*(1-d),.5,t);suara(g,450,1130,670,1150,t,1,24,w=8,idle=.2);(drift(g,t,550,1100,4,RED,34.0,45) if t>34 else 0)
        for q,(X,H_,co) in enumerate(((330,640,GOLD),(740,560,hx('4F86D9')))):
            Y=1990+8*sin(t*2.2+q);f=pop(t,34.2+q*.25);suara(g,540,1330,X,1500,t,cl((t-34.0-q*.2)/.4),22,w=8,sp=700)
            if q==0:g.man(X,Y,H_,shirt=mix(co,hx('E9743F'),.25),pants=hx('7A2E4A'),arms=(((-15,-66),(-18,-52)),((15,-66),(18,-52))))
            else:ibu(g,X,Y,H_,co,CREAM)
            if f>0:g.glow(X,Y-.63*H_,150*f,LITE,.8);heart(g,X,Y-.63*H_,36*f*(1+.08*sin(t*8+q)),RED)
    elif i==10: # belajar cara melayan
        g.rr(-90,760,1260,900,1,hx('F3A25E'));ground(g,1650,hx('5B1F3E'));g.glow(540,1700,800,LITE,.75);s=sm((t-35.9)/.7);z=1+.03*s
        sil(g,lambda:(g.man(330,1660,880*z,arms=(REACH,GIVE)),wife(g,800,1660,810*z,(TAKE,((15,-58),(13,-42)))),flower(g,565,1055,1.0)),hx('6E2A3E'),.62*s)
        v=sm((t-35.5)/.45);gv=sm((t-36.45)/.4);kid(g,360,1690,410,(REACH,((16,-62),(26*gv+14*(1-gv),-66*gv-48*(1-gv)))));j=-34*abs(sin((t-37.1)*6))*(t>37.1)
        ibu(g,730,1694+j,375,hx('4F86D9'),CREAM,((-15,-60),(-26,-66)) if t>36.9 else ((-15,-58),(-13,-42)));flower(g,360+118*gv+58,1690-190-82*gv-50,.62,RED)
        if t>37.2:drift(g,t,560,1330,7,RED,37.2,90)
        g.poly([(480,1830),(600,1830),(570,1770),(510,1770)],hx('3A1230'));g.circ(540,1768,34,LITE)
    elif i==11: # bertahun-tahun nanti
        v=cl((t-38.75)/1.75);co=(hx('6CC070'),hx('F0A040'),hx('F28AA0'),hx('7FCB6A'))[min(3,int(v*3.99))];g.glow(540,1100,700,LITE,.35)
        a=pi*(((t-38.6)*1.35)%1);g.circ(540-520*cos(a),1300-420*sin(a),70,GOLD if int((t-38.6)*1.35)%2==0 else CREAM)
        hill(g,1610,22,hx('1F7A68'),1);hill(g,1680,16,hx('0C4548'),2.4,260);tree(g,770,1690,.16+1.12*eo(v),t,co)
        for q in range(8):
            d=(t*.5+q*.125)%1;g.circ(560+(q*97)%420-70*d,1180+430*d,10,co,(1-d)*cl(v*3),1.4,.8)
        for q,s in enumerate((38.75,39.45,40.1)):
            a1=(38.75,39.45,40.1,99)[q+1]
            if s<=t<a1 or (q==0 and t<s):
                H_=(280,430,600)[q]*(back((t-s)/.3)*.12+.88 if t>s else 1);g.man(300,1700,H_,shirt=GOLD,pants=hx('7A2E4A') if q<1 else NAVY)
        heart(g,300,1700-(180,275,384)[sum(t>=s for s in(39.45,40.1))],(20,28,38)[sum(t>=s for s in(39.45,40.1))]*(1+.08*sin(t*8)),RED)
        n=int(18*v);cal(g,310,930,.86*pop(t,38.7),str(2027+n),(v*18)%1 if v<1 else 0)
    elif i==12: # membina keluarga sendiri
        ground(g,1690,hx('0B1430'));stars(g,t,.6);w=sm((t-41.1)/.5);r=pop(t,41.75,.4)
        with P(g,540,1690,0,2.05):
            n=int(w*24.99);W_=hx('F4DDBB')
            for q in range(n):r_,m=divmod(q,4);g.rr(-150+m*75,-32-r_*32,72,29,3,mix(W_,hx('D9A27C'),.25*((q*5)%3)/2))
            if r>0:
                g.glow(0,-110,300,LITE,.4*r)
                with P(g,0,-190-160*(1-cl(r)),0,1):g.poly([(-190,8),(0,-150),(190,8)],hx('B5483A'));g.poly([(-190,8),(0,-150),(0,-128),(-150,8)],hx('D0604C'))
                g.rr(-34,-118,68,118,6,hx('7A3E2C'));g.circ(22,-58,5,GOLD)
                for X in(-118,66):g.rr(X,-150,56,60,5,hx('FFD25E'));g.line([(X+28,-150),(X+28,-90)],4,W_)
        k1=pop(t,41.15);k2=pop(t,41.95);k3=pop(t,42.35)
        if k1>0:g.man(330,1706,560*k1,shirt=GOLD,arms=(REACH,GIVE if t>42 else ((16,-70),(22,-92))))
        if k2>0:wife(g,650,1710,520*k2,(TAKE,((15,-58),(13,-42)))) if 0 else ibu(g,650,1710,520*k2,hx('2F8F8C'),hx('FFD98A'),(-16,-62) and ((-16,-62),(-27,-66)))
        if k3>0:kid(g,850,1712,270*k3,(((-15,-70),(-22,-92)),((15,-70),(22,-92))),co=RED)
        if t>42.4:drift(g,t,500,1330,6,RED,42.4,90)
    elif i==13: # suara ayah
        halo(g,400,1180,t,1.4);g.glow(400,1200,640,LITE,.6);face(g,360,2060,10.6,t)
        for q in(-1,0,1):suara(g,430,1150,1160,1150+q*190,t,sm((t-43.55)/.4),74-22*abs(q),(GOLD,CREAM,hx('FFD98A'))[q],w=13 if q==0 else 9,fade=1 if q==0 else .7)
        for q in range(5):
            d=((t-43.7)*.7+q*.2)%1
            if t>43.7+q*.12:heart(g,470+620*d,1130+130*sin(q*2.2)*d,(26+16*d),RED if q%2 else CREAM,sin(pi*d)**.5,.2*sin(t*4+q),0)
    else: # dibawa pulang ke rumah masing-masing
        stars(g,t,1,46,1300);g.glow(880,880,240,CREAM,.5);g.circ(880,880,64,CREAM);g.circ(906,866,54,hx('1B2450'))
        hill(g,1420,30,hx('223069'),.5);f=sm((t-46.55)/.55);HS=((170,1500,.98,46.75),(910,1500,.98,47.05),(540,1650,1.6,47.35))
        with A(g,.25+.75*f if t<47.2 else 1):
            for q,(X,Y,k,s) in enumerate(HS[:2]):lt=sm((t-s)/.25);house(g,X,Y,k*(.86+.14*f),lt,mix(hx('8C93B8'),hx('F4DDBB'),lt),mix(hx('4B4560'),(hx('B5483A'),hx('2F8F8C'))[q],lt))
        ground(g,1500,hx('131B40'));g.path((430,2050),[(500,1800,520,1700,560,1650),(660,1650),(690,1760,800,1900,900,2050)],hx('2B3566'))
        for q,(X,Y,k,s) in enumerate(HS[:2]):
            lt=sm((t-s)/.25)
            if lt>0:g.man(X-34,Y+44,210*lt,shirt=(GOLD,RED)[q]);ibu(g,X+34,Y+46,195*lt,(hx('2F8F8C'),hx('4F86D9'))[q],(ROSE,GOLD)[q])
        lt=sm((t-47.35)/.25);house(g,*HS[2][:3],lt,mix(hx('8C93B8'),hx('F4DDBB'),lt),mix(hx('4B4560'),hx('E9743F'),lt))
        v=sm((t-45.0)/2.2);X,Y,H_=230+130*v,1880-150*v,560-150*v;wk=t*1.9 if t<47.2 else None
        L_=(X+.24*H_,Y-.60*H_)
        g.man(X,Y,H_,shirt=GOLD,walk=wk,arms=(REACH,((16,-62),(24,-58))) if t<47.7 else (REACH,((16,-68),(24,-90+3*sin(t*9)))))
        if t<47.7:g.glow(*L_,190,LITE,.9);heart(g,*L_,40*(1+.25*e),GOLD);suara(g,L_[0]+20,L_[1],L_[0]+330,L_[1]-150,t,1,34,w=8,fade=.9)
        g_=sm((t-46.7)/.8)
        if g_>0:
            suara(g,170,1075,540,1010,t,cl(g_*2),34,w=9,idle=.32);suara(g,540,1010,910,1075,t,cl(g_*2-1),34,w=9,idle=.32)
            for X_,Y_,s in((170,1075,46.75),(540,1010,47.05),(910,1075,47.2)):
                k=pop(t,s);g.glow(X_,Y_,120*max(k,0),LITE,.8) if k>0 else 0;heart(g,X_,Y_,42*k*(1+.07*sin(t*6)),RED) if k>0 else 0
        k=pop(t,47.75)
        if k>0:ibu(g,650,1722,360*k,PURP,hx('FFD98A'),((-16,-62),(-22,-84)));kid(g,780,1728,210*k,(((-15,-70),(-22,-92)),((15,-70),(22,-92))),co=RED,d=-1)
        salam(g,330,1205,pop(t,47.9))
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
