"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=47.7;NF=1431
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'batu':('C9824F','5A2A3A',CREAM,hx('FFE08A')),'gua':('1A1F33','05060C',CREAM,GOLD),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: (mula, palet, peralihan, [kad]). kad = 'baris|baris'; * di hadapan perkataan = ditekankan.
S=[(0,'malam',None,['Orang yang|*betul-betul|*ikhlas,','dia tak tahu|pun bila dia|*ikhlas.']),
(2.9,'sayang','iris',['Dan itulah|*keikhlasan|yang sebenar.']),
(4.24,'tahu','left',['Pernah|*dengar|tak?']),
(5.06,'rumah','up',['*Ikhlas ni|seperti','*semut|*hitam']),
(7.0,'batu','left',['berjalan|di atas','*batu|*hitam']),
(8.7,'gua','iris',['di dalam *gua|yang *kelam.']),
(10.0,'malam','iris',['Apa-apa|dia buat,','antara dia|dengan *Tuhan|je.']),
(12.32,'resah','left',['Jangan|terlampau|*taksub','nak tengok|*keikhlasan|seseorang,','nak *menilai|keikhlasan|seseorang.']),
(16.17,'marah','up',['*Tak|*perlu.']),
(16.98,'tahu','left',['Itu bukan|*tanggungjawab|kita.']),
(18.64,'senja','left',['Itu bukan|*role kita.']),
(20.08,'resah','left',['Itu bukan|*tugas kita.']),
(21.14,'malam','iris',['Itu tugas|*Allah.']),
(22.26,'rumah','up',['So, apa perlu|kita *buat?']),
(23.24,'senja','left',['Kita buat yang|*terbaik|kepada seseorang.','Seseorang itu|buat yang *terbaik|kepada *kita.']),
(26.83,'tahu','left',['Kita *tak *perlu|ukur','*keikhlasan|dia.']),
(28.79,'tenang','up',['Kita kena|ukur','*usaha|dia.']),
(30.27,'malam','left',['Kalau kau rasa|*usaha lelaki tu','bagi dekat|*kau,']),
(32.7,'sayang','iris',['kau rasa|kau *happy,','kau rasa macam|*cukup lah.']),
(35.24,'rumah','left',['Kau rasa|*sempurna.']),
(36.42,'tenang','left',['Dan benda tu|boleh buat|kau *tenang.','*Teruskan|je lah.']),
(38.6,'resah','left',['Tapi kalau|*usaha pun|*tak *ada,','lebih kepada|*kata-kata,']),
(41.24,'marah','left',['maka|*tinggalkan|je lah.']),
(42.1,'sayang','up',['Dan kita|*takkan tahu','*keikhlasan|dan *kejujuran|seseorang,']),
(44.32,'gua','iris',['melainkan|hanya','*Allah|yang|*Maha *Esa.'])]
# masa mula setiap perkataan (saat), ikut susunan perkataan dalam S
TW=[float(v) for v in """.24 .4 .52 .9 1.68 1.8 1.92 2.08 2.2 2.36 2.44 2.98 3.14 3.38 3.66 3.8 4.32 4.5 4.72
5.18 5.56 5.68 6.28 6.52 7.1 7.56 7.68 7.96 8.2 8.8 8.92 9.2 9.48 9.64 10.12 10.54 10.66 11.06 11.4 11.56 11.78 12.0
12.44 12.72 13.2 13.56 13.68 13.94 14.4 14.86 14.98 15.36 15.74 16.27 16.36 17.08 17.24 17.48 17.88 18.74 18.94 19.2 19.44
20.18 20.36 20.58 20.9 21.24 21.46 21.78 22.36 22.46 22.64 22.8 23.0 23.32 23.66 23.8 23.92 24.32 24.58 25.08 25.58 25.88 26.02 26.14 26.42 26.64
26.92 27.12 27.24 27.56 28.02 28.56 28.88 29.12 29.38 29.76 30.2 30.36 30.58 30.7 31.0 31.34 31.58 31.7 31.9 32.1
32.81 32.99 33.29 33.47 33.83 34.01 34.23 34.51 34.79 35.33 35.49 35.67 36.51 36.73 36.99 37.11 37.33 37.45 37.61 37.97 38.31 38.4
38.69 38.91 39.13 39.53 39.67 39.83 40.17 40.45 40.71 41.33 41.55 41.87 41.98 42.19 42.35 42.53 42.79 42.95 43.3 43.55 43.95
44.41 44.93 45.19 45.41 45.53 45.75""".split()]
assert len(TW)==sum(len(k.replace('|',' ').split()) for q in S for k in q[3])
_it=iter(TW)
def words_of(k):return [[(next(_it),w.lstrip('*'),w[0]=='*') for w in l.split()] for l in k.split('|')]
def cards_of(a,ks):
    o=[]
    for j,k in enumerate(ks):L=words_of(k);o.append((max(a,L[0][0][0]-.1) if j else a,L))
    return o
S=[(a,p,m,cards_of(a,k)) for a,p,m,k in S]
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
def rain(g,t,x0,x1,y0,y1,n=26,a=.55,co=hx('BFD6FF')):
    for q in range(n):
        d=(t*1.5+q*.618)%1;x=x0+(x1-x0)*((q*.377)%1);y=y0+(y1-y0)*d;g.line([(x,y),(x-7,y+40)],6,co,a*min(1,5*d,5*(1-d)))
def city(g,y,co,lit=0):
    for q in range(9):
        h=180+(q*97)%230;x=-40+q*130;g.rr(x,y-h,112,h+20,4,co)
        for v in range(int(h//62)):
            for w in(0,1):g.rr(x+22+w*42,y-h+24+v*56,24,28,3,LITE,.18+.55*lit*(((q*7+v*3+w)%3)>0))
def face(g,x,y,k,t=0):
    """potret ayah"""
    c=g.c
    with P(g,x,y,0,k):
        g.path((-17,-76),[(-24,-60,-22,-40,-22,-10),(22,-10),(22,-40,24,-60,17,-76),(8,-83,-8,-83,-17,-76)],TEAL);g.line([(0,-78),(0,-85)],9,SKIN);g.path((-6,-80),[(0,-72),(6,-80),(4,-81.5,-4,-81.5,-6,-80)],SKIN);g.circ(0,-94,9.4,SKIN,1,.94,1.08)
        c.new_path();c.arc(-.3,-95.6,10.2,pi*.9,pi*2.02);c.curve_to(6,-98,-3,-99.5,-9.6,-92);c.close_path();g.col(INK);c.fill()
        for s in(-1,1):g.circ(s*3.6,-94,1.5,WHITE);g.circ(s*3.6+.4,-94,.95,INK,1,1,.15 if t%2.1<.12 else 1);g.line([(s*2,-96.9),(s*5,-97.2)],.8,INK)
        g.line([(0,-92.4),(1,-90.4),(-.2,-90)],.7,mix(SKIN,INK,.3));[g.circ(e*6,-89.6,2.2,RED,.22) for e in(-1,1)]
        g.path((-3.2,-88.2),[(-1.6,-87.6,1.6,-87.6,3.2,-88.2),(2.4,-85.2,-2.4,-85.2,-3.2,-88.2)],hx('8E3A36'));g.path((-2.4,-87.9),[(-1.2,-87.5,1.2,-87.5,2.4,-87.9),(1.6,-86.9,-1.6,-86.9,-2.4,-87.9)],WHITE)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def table(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-150,-130,300,26,12,hx('8A5138'));[g.rr(X,-110,20,112,6,hx('6E3F2C')) for X in(-120,100)]
# ---- alat lukisan projek ini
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
def tree(g,x,y,k,t,co):
    if k<=0:return
    with P(g,x,y,.012*sin(t*1.5),k):
        g.path((-26,0),[(-14,-120,-18,-220,-10,-330),(12,-330),(18,-220,16,-120,30,0)],hx('6E3F2C'));g.line([(0,-190),(74,-300)],16,hx('6E3F2C'));g.line([(0,-230),(-70,-320)],14,hx('6E3F2C'))
        for X,Y,R in((-110,-360,96),(100,-350,104),(0,-440,128),(-52,-330,84),(60,-400,90)):g.circ(X,Y,R,mix(co,INK,.12) if R<100 else co)
        for q in range(9):g.circ(-140+(q*83)%280,-480+(q*61)%190,11,mix(co,WHITE,.35),.7)
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66))
def salam(g,x,y,k,tail=-1):
    if k>.02:
        with P(g,x,y,0,k):bubble(g,0,0,470,130,CREAM,tail);txt(g,'Assalamualaikum',0,16,46,INK)
# titik lengkung hati pada jarak sekata
_h=[(16*sin(v*pi/500)**3,13*cos(v*pi/500)-5*cos(v*pi/250)-2*cos(3*v*pi/500)-cos(4*v*pi/500)) for v in range(1001)]
_d=[0]
for _p,_q in zip(_h,_h[1:]):_d.append(_d[-1]+((_p[0]-_q[0])**2+(_p[1]-_q[1])**2)**.5)
HB=[next(v for v in range(1001) if _d[v]>=q*_d[-1]/22)*pi/500 for q in range(22)]
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang kebaikan"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def naik(g,t,s,x0,y0,x1,y1,r,d=.9):
    """bintang naik dari tangan ke langit, dengan ekor"""
    v=(t-s)/d
    if v<=0:return
    f=lambda v:(x0+(x1-x0)*sm(v)+60*sin(pi*cl(v)),y0+(y1-y0)*sm(v))
    if v<1.25:
        for q in range(1,12):
            w=v-q*.035
            if 0<w<1:X,Y=f(w);g.circ(X,Y,r*.42*(1-q/13),LITE,.7*(1-q/12))
    X,Y=f(min(v,1));bintang(g,X,Y,r*min(1,back(v*3))*(1+.07*sin(t*5+x1)),1,.12*sin(t*2+x1))
def langit(g,n,t,a=1):
    """bintang yang sudah terkumpul"""
    for q in range(n):bintang(g,90+(q*337)%900,830+(q*197)%330,17+(q*7)%13,a*(.75+.25*sin(t*3+q*1.9)),.2*sin(t+q),.7)
TK=hx('FFF6EA')
def solat(g,x,y,h,u=1):
    """isteri bertelekung menadah tangan"""
    with P(g,x,y,0,h/100):
        D=hx('E3D3C4');g.path((-13,-44),[(-18,-24,-30,-10,-31,0),(31,0),(30,-10,18,-24,13,-44)],TK);g.path((-9,-14),[(-4,-20,4,-20,9,-14),(6,0),(-6,0)],D,.55)
        g.path((0,-76),[(12,-76,13.5,-62,12.5,-52),(17,-42,14,-34,0,-29),(-14,-34,-17,-42,-12.5,-52),(-13.5,-62,-12,-76,0,-76)],TK);g.circ(0,-61,7.3,D);g.circ(0,-60.6,6.5,SKIN,1,.92,1.08)
        for s in(-1,1):g.line([(s*13,-38),(s*18,-28),(s*(7+1*u),-34-6*u)],7.6,mix(TK,D,.55 if s<0 else .25));g.circ(s*(6.4+u),-37.5-6*u,3.3,SKIN)
def lentera(g,x,y,k,t,r=0):
    g.glow(x,y+40*k,330*k,LITE,.6)
    with P(g,x,y,r+.05*sin(t*3),k):g.ring(0,-12,20,7,INK);g.rr(-30,4,60,14,6,INK);g.rr(-26,18,52,66,8,hx('FFE08A'));g.circ(0,54,15*(1+.1*sin(t*13)),WHITE,1,.8,1.3);g.rr(-32,82,64,12,5,INK);[g.line([(X,16),(X,84)],5,INK) for X in(-27,27)]
def papan(g,x,y,k,s,co,d=1):
    if k>.02:
        with P(g,x,y,0,k):g.rr(-10,-20,20,330,4,hx('5B3324'));W_=150;g.poly([(-W_*d,-84),(W_*d*.82,-84),(W_*d*1.2,-32),(W_*d*.82,20),(-W_*d,20)],co);txt(g,s,0,-12,58,CREAM)
def beg(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-62,4,124,88,14,hx('6E3F2C'));g.rr(-62,36,124,10,2,hx('5B3324'));g.ring(0,2,22,9,hx('5B3324'));g.rr(-8,34,16,16,3,GOLD)
def periuk(g,x,y,k,t):
    with P(g,x,y,0,k):[g.line([(q*30+8*sin(t*4+q+v),-60-v*15) for v in range(5)],8,WHITE,.6) for q in(-1,0,1)];g.rr(-84,-40,168,110,26,hx('8FA6D9'));g.rr(-94,-50,188,24,12,hx('6F86BD'));g.circ(0,-58,13,INK);[g.rr(s*104-20,-20,40,18,8,INK) for s in(-1,1)]
def bakul(g,x,y,k):
    with P(g,x,y,0,k):[g.rr(X,Y,96,54,20,c_) for X,Y,c_ in((-84,-62,BLUE),(-6,-70,ROSE),(-46,-96,GOLD))];g.path((-104,-26),[(104,-26),(84,74),(-84,74)],hx('E9C48E'));[g.line([(-90+q*4,-4+q*24),(90-q*4,-4+q*24)],5,hx('B5865A')) for q in range(3)]
def sapu(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.line([(0,-110),(0,30)],12,hx('8A5138'));g.path((-14,24),[(14,24),(46,100),(-46,100)],GOLD);g.rr(-18,18,36,14,5,RED)
# ---- alat lukisan projek ini: semut, kanta, hati berkunci
BLK=hx('15131F')
def semut(g,x,y,k,t,d=1,co=BLK,rim=None,ra=.8,load=0,sp=9,r=0):
    """semut dari sisi, panjang lebih kurang 260 unit; rim = cahaya di belakang badan; load = hati emas di belakang"""
    with P(g,x,y,r,d*k,k):
        bob=3*sin(t*sp*2)
        for back_ in(1,0):
            for q in range(3):
                ph=t*sp+q*2.1+back_*pi;X=-14+q*24;f=16*sin(ph);up=max(0,cos(ph))*14;s=(-46,2,50)[q]
                g.line([(X,-52+bob),(X+s*.62+f*.4,-88+bob-up*.4),(X+s*1.25+f,-up)],8 if not back_ else 7,mix(co,WHITE,.10 if back_ else .02))
        def body(o,c_,a):
            g.circ(-82,-70+bob-o,56,c_,a,1.12,.78);g.circ(-26,-58+bob-o,13,c_,a);g.circ(14,-62+bob-o,30,c_,a,1.25,.82);g.circ(76,-80+bob-o,34,c_,a,1.08,.95)
        if rim:body(5,rim,ra)
        body(0,co,1)
        for q in(-1,1):g.line([(92,-106+bob),(118,-146+bob+q*4),(150+q*8,-132+bob+6*sin(t*7+q))],6,co)
        g.line([(106,-68+bob),(122,-58+bob)],7,co)
        g.circ(86,-88+bob,8,WHITE);g.circ(88,-88+bob,4.5,INK);g.circ(-96,-92+bob,15,WHITE,.18,1.5,.6);g.circ(10,-76+bob,8,WHITE,.18,1.6,.6)
        if load>0:g.glow(-30,-150+bob,150*load,LITE,.8);heart(g,-30,-146+bob,38*load,GOLD,1,.08*sin(t*4))
def kanta(g,x,y,k,r=0,glass=.22):
    with P(g,x,y,r,k):
        g.line([(0,118),(0,300)],44,hx('5B3324'));g.line([(0,150),(0,290)],26,hx('8A5138'));g.circ(0,0,122,WHITE,glass);g.ring(0,0,124,24,GOLD);g.line([(-70,-30),(-34,-72)],13,WHITE,.75)
def kunci(g,x,y,k,co=GOLD):
    """mangga"""
    if k>.02:
        with P(g,x,y,0,k):g.ring(0,-44,34,14,hx('E8E2D4'));g.rr(-56,-38,112,92,18,co);g.circ(0,2,13,INK);g.poly([(-6,4),(6,4),(10,32),(-10,32)],INK)
def pangkah(g,x,y,k,co=RED,p=1):
    if p>0:
        with P(g,x,y,0,k):
            a=min(1,p*2);g.line([(-80,-80),(-80+160*a,-80+160*a)],36,co)
            if p>.5:b=p*2-1;g.line([(80,-80),(80-160*b,-80+160*b)],36,co)
def hadiah(g,x,y,k,co=RED):
    if k>.02:
        with P(g,x,y,0,k):g.rr(-60,-84,120,84,8,co);g.rr(-70,-104,140,30,8,mix(co,WHITE,.18));g.rr(-12,-104,24,104,2,GOLD);[g.circ(s*22,-116,19,GOLD,1,1.2,.8) for s in(-1,1)];g.circ(0,-110,10,mix(GOLD,INK,.2))
def batu(g,x,y,w,h,co,seed=0):
    P_=[(-.52,0),(-.5,-.42),(-.34,-.78),(-.12,-.97),(.14,-1),(.36,-.8),(.5,-.46),(.54,0)]
    g.poly([(x+a*w,y+b*h) for a,b in P_],co);g.poly([(x+a*w,y+b*h) for a,b in((-.34,-.78),(-.12,-.97),(.14,-1),(.02,-.7),(-.2,-.6))],WHITE,.07);g.poly([(x+a*w,y+b*h) for a,b in((.36,-.8),(.5,-.46),(.54,0),(.26,0),(.2,-.5))],INK,.28)
def doa(g,x,y,h,shirt=TEAL):
    """lelaki bersongkok duduk menadah tangan"""
    with P(g,x,y,0,h/100):
        g.path((-12,-20),[(-30,-16,-32,-4,-28,0),(28,0),(32,-4,30,-16,12,-20)],mix(shirt,INK,.22));g.path((-11,-50),[(-14,-34,-13,-16,-13,-8),(13,-8),(13,-16,14,-34,11,-50),(5,-54,-5,-54,-11,-50)],shirt)
        g.line([(0,-50),(0,-57)],6,SKIN);g.circ(0,-64,8.2,SKIN,1,.94,1.08);g.path((-8.8,-67),[(-8.2,-76),(-7,-78,7,-78,8.2,-76),(8.8,-67),(4,-69,-4,-69,-8.8,-67)],INK)
        for s in(-1,1):g.line([(s*10,-46),(s*17,-32),(s*6.5,-40)],6.6,mix(shirt,INK if s<0 else WHITE,.13));g.circ(s*5.6,-43,3.4,SKIN)
def payung(g,x,y,k,co=RED):
    with P(g,x,y,0,k):
        g.line([(0,-10),(0,230)],10,INK);c=g.c;c.new_path();c.arc(0,0,190,pi,2*pi);c.close_path();g.col(co);c.fill()
        c.new_path();c.save();c.scale(.36,1);c.arc(0,0,190,pi,2*pi);c.restore();c.close_path();g.col(mix(co,WHITE,.25));c.fill();g.line([(0,-190),(0,-212)],10,INK)
def pita(g,x0,x1,y,h,lab=1):
    """pita ukur mendatar"""
    if x1-x0>4:
        g.rr(x0,y,x1-x0,h,6,GOLD);n=int((x1-x0)//27)
        for q in range(1,n):g.line([(x0+q*27,y+4),(x0+q*27,y+(h*.6 if q%5==0 else h*.32))],5,INK)
def tanya(g,x,y,sz,t,co=CREAM,a=1):
    if sz>2:
        with P(g,x,y,.12*sin(t*3+x)):txt(g,'?',0,sz*.35,sz,co,a)
def bulu(g,t,a=1,n=22,y0=800,y1=1500,co=LITE):
    for q in range(n):g.circ((q*277)%1080+18*sin(t+q),y0+(q*163)%(y1-y0)+14*sin(t*1.3+q*2),4+(q%3)*2,co,a*(.35+.3*sin(t*2+q)))
def gua(g,t,k=1):
    """dinding gua: stalaktit dan mulut gua yang jauh"""
    D=hx('0B0D17');g.poly([(-90,-90),(1170,-90),(1170,702),(-90,702)],D)
    for q in range(9):X=-20+q*140;L=(150+(q*83)%190)*k;g.poly([(X-80,700),(X+80,700),(X+14,740+L),(X-6,752+L)],D)
    g.poly([(-90,700),(80,760),(30,1000),(110,1250),(40,1500),(120,1700),(-90,1800)],D);g.poly([(1170,700),(1010,770),(1060,1000),(970,1240),(1050,1480),(960,1700),(1170,1800)],D)
def jalan(p):
    """profil permukaan batu besar: x -> y"""
    return 1500-150*sin(pi*cl((p+100)/1280))**.8
def art(i,g,t,u,e):
    c=g.c
    if i==0: # memberi senyap-senyap; hati emas di belakangnya, dia tak nampak
        stars(g,t,.7,40,1200);g.circ(200,900,62,LITE);g.circ(228,884,56,hx('2A3463'));city(g,1640,hx('1B2450'),1);ground(g,1690,hx('0D1433'))
        house(g,810,1692,1.55,1);h=pop(t,1.05,.3);v=sm((t-.05)/.85);r=sm((t-1.45)/1.5)
        X=160+430*v if t<1.45 else 590-330*r;mv=t<.9 or t>1.45;d=1 if t<1.45 else -1
        hand=((15,-60),(26,-56)) if t<1.0 else ((15,-60),(13,-44))
        if t>1.45:
            g.glow(X+92,1410,230*sm((t-1.6)/.6),LITE,.9);heart(g,X+92,1410,46*pop(t,1.6,.4)*(1+.06*sin(t*8)),GOLD,1,.1)
        g.man(X,1720,460,d=d,arms=(((-15,-60),(26,-52)) if t<1.0 else ((-15,-60),(-14,-44)),hand),walk=t*3.2 if mv else None,shirt=TEAL)
        if t<1.0:hadiah(g,X+148,1500,.95,RED)
        else:hadiah(g,735,1716,.95*(1+.08*exp(-8*(t-1.0))),RED)
    elif i==1: # hati emas besar
        halo(g,540,1240,t);g.glow(540,1240,720,LITE,.55);k=pop(t,2.95,.4)
        for q in range(3):p=((t-2.95)*.8+q/3)%1;heart(g,540,1240,250+260*p,GOLD,.28*(1-p),0,0)
        heart(g,540,1240,(262+14*e+8*sin(t*6))*k,GOLD)
        for q in range(10):
            a=q*pi/5+t*.5;R=430+24*sin(t*3+q);bintang(g,540+R*cos(a),1240+R*.92*sin(a),24*pop(t,3.1+q*.05),1,t*.4,.6)
        tick(g,740,1440,1.7*pop(t,3.8,.3))
    elif i==2: # telinga dan gelombang suara
        g.glow(700,1260,560,hx('8FB2FF'),.45);k=pop(t,4.24,.3)
        suara(g,-20,1260,560,1260,t,1,130,GOLD,1500,.35,15)
        with P(g,740,1260,.03*sin(t*9),k*1.15):
            g.path((-40,-290),[(120,-330,240,-200,220,-30),(205,90,110,110,90,210),(70,320,-70,330,-110,220),(-130,150,-60,140,-60,60),(-180,20,-190,-250,-40,-290)],SKIN);D=mix(SKIN,INK,.35)
            c.new_path();c.set_line_width(26);c.set_line_cap(1);g.col(D);c.move_to(-60,-150);c.curve_to(-10,-250,150,-220,140,-60);c.curve_to(132,20,60,40,40,130);c.stroke();c.new_path();c.move_to(-30,-60);c.curve_to(10,-120,70,-80,40,-10);c.curve_to(20,30,-30,40,-20,80);c.stroke()
        for q in range(3):tanya(g,150+q*150,930+(q%2)*70,150*pop(t,4.45+q*.1),t,(CREAM,GOLD,CREAM)[q])
    elif i==3: # semut besar
        g.circ(540,1240,430*pop(t,5.06,.4),hx('FFF0C4'));g.ring(540,1240,470+12*sin(t*3),10,WHITE,.6);ground(g,1560,hx('C9652C'));g.rr(-90,1560,1300,16,2,hx('A84E20'))
        for q in range(14):g.circ((q*173-t*230)%1240-80,1610+(q*67)%250,9+(q*5)%16,hx('A84E20'))
        v=eo((t-5.06)/1.1);g.circ(540-700*(1-v),1572,300,INK,.25,1,.07);semut(g,540-700*(1-v),1566,2.5+.25*sm((t-6.2)/.4),t,sp=9 if t<6.15 else 6,rim=hx('5A5670'),ra=.9)
    elif i==4: # semut kecil di atas batu hitam, senja
        g.circ(800,1010,150,hx('FFD98A'));g.glow(800,1010,520,LITE,.5);hill(g,1540,40,hx('6E3540'),.6)
        B=hx('1C1826');pts=[(-90,2050)]+[(x,jalan(x)+9*sin(x*.05)+5*sin(x*.13)) for x in range(-90,1190,18)]+[(1170,2050)];g.poly(pts,B)
        for q in range(12):X=(q*211)%1080;Y=jalan(X)+90+(q*97)%330;g.poly([(X,Y),(X+90,Y-26),(X+150,Y+20),(X+60,Y+44)],WHITE,.045)
        txx=170+390*(t-7.0);f=sm((t-7.9)/.5);semut(g,txx,jalan(txx)+4,.82,t,sp=11,rim=mix(hx('FFB37A'),B,.55*f),ra=.9,co=mix(BLK,B,f),r=-.10+.0003*(txx-170))
        if t>7.9:g.ring(txx,jalan(txx)-55,150*pop(t,7.9,.3),7,LITE,.8*(1-sm((t-8.45)/.25)))
    elif i==5: # gua kelam: hampir tak nampak
        v=sm((t-8.7)/1.0);g.glow(540,1130,640*(1-.72*v),hx('6F84C9'),.55*(1-.6*v));gua(g,t)
        B=hx('0A0B13');g.poly([(-90,2050)]+[(x,jalan(x)+60+9*sin(x*.05)) for x in range(-90,1190,18)]+[(1170,2050)],B)
        X=430+130*(t-8.7);semut(g,X,jalan(X)+64,.8,t,sp=8,rim=hx('8FA6E8'),ra=.75*(1-.78*v),co=B)
        for q,(X_,Y_) in enumerate(((190,1010),(880,940),(790,1080))):
            o=cl((t-9.1-q*.12)*8)*(.1 if (t*1.3+q*.37)%1.1<.09 else 1)
            if o>0:[g.circ(X_+s*20,Y_,10,GOLD,.9,1,o) for s in(-1,1)]
    elif i==6: # antara dia dengan Tuhan
        stars(g,t,.6,40,1300);s=sm((t-10.05)/.7);beam(g,540,70,400,1780,1.5*s);beam(g,540,30,230,1780,1.2*s);g.glow(540,1500,520,LITE,.5*s);ground(g,1700,hx('0B1230'))
        g.poly([(250,1765),(830,1765),(900,1840),(180,1840)],hx('8E3B4A'));g.poly([(290,1775),(790,1775),(845,1828),(235,1828)],hx('C76B5A'));doa(g,540,1800,640)
        for q in range(14):
            d=(t*.38+q/14)%1;X=540+((q*97)%300-150)*(1-d*.6);g.circ(X,1560-780*d,7+q%4*2,LITE,.9*sin(pi*d)*s)
        heart(g,540,1240-40*sm((t-11.7)/.6),50*pop(t,11.75,.35),GOLD)
    elif i==7: # kanta pembesar pada dada orang; kemudian kad markah
        ground(g,1720,hx('1B0F2E'));m=sm((t-14.8)/.35)
        g.man(710,1735,820,shirt=hx('F2C14E'),pants=hx('3A2A5A'));g.circ(700,1755,250,INK,.2,1,.08)
        v=eo((t-12.4)/.5);X=380+30*sin(t*2.2)*(1-m);g.man(150-260*(1-v)-10*m,1750,640,shirt=CORAL,arms=(((-15,-60),(-14,-44)),((19-2*m,-57-7*m),(35-7*m,-45-27*m))))
        KX,KY=700+14*sin(t*2.4),1245+12*cos(t*2.1)
        if m<1:
            with A(g,1-m):
                c.new_path();kanta(g,KX,KY,1.35*pop(t,12.55,.4),.95)
                c.save();c.new_path();c.arc(KX,KY,150,0,2*pi);c.clip();g.circ(KX,KY,160,hx('3B1F52'));heart(g,710,1250,96*(1+.05*sin(t*7)),ROSE);kunci(g,710,1262,.72*pop(t,13.2,.3));c.restore();g.ring(KX,KY,167,22,GOLD)
                for q in range(3):tanya(g,470+q*230,900+(q%2)*60,140*pop(t,13.9+q*.12),t,GOLD if q==1 else CREAM)
        if m>0:
            for q,(s_,co_) in enumerate((('6?',RED),('8?',GOLD),('3?',BLUE))):
                k=pop(t,14.95+q*.24,.3)
                if k>.02:
                    with P(g,(150,415,945)[q],950+30*(q%2),(-.12,.03,.13)[q]+.03*sin(t*4+q),k):g.rr(-112,-130,224,260,26,CREAM);g.rr(-92,-110,184,220,18,co_);txt(g,s_,0,42,120,CREAM);g.line([(0,130),(0,250)],16,hx('8A5138'))
            heart(g,710,1290,80*m,ROSE);kunci(g,710,1300,.62*m)
    elif i==8: # tak perlu
        halo(g,540,1260,t);k=pop(t,16.17,.3);kanta(g,540,1190,2.0*k,.5+.1*sin(t*20)*exp(-5*u),.35);pangkah(g,540,1260,3.2,CREAM,cl((t-16.3)/.16));pangkah(g,540,1260,2.8,INK,cl((t-16.3)/.16))
    elif i==9: # beban yang bukan milik kita
        hill(g,1640,26,hx('1C2F6B'),1);ground(g,1740,hx('0D1738'));f=cl((t-17.55)/.38);d=f*f
        by=1130+d*470;bx=540+170*d;q=.95*(1-sm((t-17.6)/.3))
        g.man(430,1760,600,squat=q,shirt=CORAL,arms=(((-17,-84),(-6,-103)),((17,-84),(14,-103))) if f<.3 else (((-17,-66),(-24,-82)),((17,-66),(24,-82))),lean=.04*sin(t*22)*q)
        sh=14*exp(-7*(t-17.93))*sin(t*60) if t>17.93 else 0
        with P(g,bx-60*(1-d)+30*d,by+sh,.5*d):batu(g,0,130,480,330,hx('6A6F8E'));txt(g,'NILAI',0,-52,76,CREAM);txt(g,'HATI ORANG',0,14,56,CREAM)
        if t>17.93:
            a=(t-17.93)/.6
            for s in range(8):g.circ(700+(s-3.5)*90*(.6+a),1745-50*a-(s%3)*20,40*(1-cl(a)),hx('8FA0D8'),.6*(1-cl(a)))
        if t>18.0:[g.line([(430+s*60,1120),(430+s*95,1070)],12,GOLD,1-cl((t-18.4)/.25)) for s in(-1,0,1)]
    elif i==10: # tanda nama 'hakim hati' tercabut
        g.glow(540,1250,620,hx('FFC98A'),.5);d=cl((t-19.35)/.6);d=d*d
        with P(g,540,890+1200*d,(.10*sin(t*5)*exp(-1.2*u))*(1-d)+.9*d,pop(t,18.64,.3)):
            g.line([(-95,-90),(0,60)],24,RED);g.line([(95,-90),(0,60)],24,mix(RED,INK,.25));g.rr(-34,40,68,50,12,hx('D8D2C6'));g.rr(-250,80,500,600,40,CREAM);g.rr(-250,80,500,130,40,RED);txt(g,'ROLE',0,172,78,CREAM)
            g.circ(0,350,92,SKIN);c.new_path();c.arc(0,335,98,pi*.95,pi*2.05);c.close_path();g.col(INK);c.fill();txt(g,'HAKIM HATI',0,540,66,INK);txt(g,'ORANG',0,618,66,INK)
        pangkah(g,540,1290+1200*d,2.0,RED,cl((t-19.2)/.12) if d<.95 else 0)
    elif i==11: # senarai tugas
        with P(g,540,1270,-.04+.01*sin(t*4),pop(t,20.08,.3)):
            g.rr(-330,-400,660,820,40,hx('8A5138'));g.rr(-296,-350,592,736,16,CREAM);g.rr(-120,-440,240,90,22,hx('D8D2C6'));txt(g,'TUGAS KITA',0,-240,72,INK)
            for q,s_ in enumerate(('Buat baik','Jaga usaha','Baca hati')):
                Y=-130+q*160;g.rr(-250,Y-40,84,84,14,WHITE);g.ring(-208,Y+2,0,1,INK);g.rr(-250,Y-40,84,84,14,hx('EADBC0'));c.select_font_face(F,0,1);c.set_font_size(66);g.col(INK if q<2 else hx('A08F7A'));c.move_to(-130,Y+26);c.show_text(s_)
                if q<2:tick(g,-208,Y+2,.95*pop(t,20.2+q*.1,.2))
            p=cl((t-20.58)/.2)
            if p>0:g.line([(-140,190+8),(-140+400*p,190-4)],16,RED);pangkah(g,-208,192,.4,RED,p)
    elif i==12: # hati-hati naik ke cahaya
        stars(g,t,.8,46,1500);s=sm(u/.6);beam(g,540,260,620,1800,1.4*s);g.glow(540,790,700,LITE,.75*s);city(g,1760,hx('0F1738'),1);ground(g,1750,hx('0A0F26'))
        for q in range(14):
            d=((t-21.14)*.42+q*.618)%1;X=540+((q*233)%900-450)*(1-.55*d);heart(g,X,1720-880*d,(24+(q*11)%26)*min(1,5*d)*(1-.4*d),(GOLD,ROSE,CREAM)[q%3],1-d**4,.15*sin(t*3+q))
    elif i==13: # apa perlu kita buat
        g.circ(540,1260,430,hx('FFF0C4'),.8);ground(g,1720,hx('C9652C'));sh=5*abs(sin(t*7));g.man(540,1740,820,shirt=TEAL,arms=(((-19,-58-sh*.5),(-31,-66-sh)),((19,-58-sh*.5),(31,-66-sh))))
        for q in range(4):tanya(g,(170,330,780,930)[q],(1110,880,890,1130)[q],(190,150,160,190)[q]*pop(t,22.3+q*.1),t,(hx('A3203F'),INK)[q%2])
    elif i==14: # saling memberi yang terbaik
        g.circ(540,1190,330,hx('FFC36B'),.55);g.glow(540,1190,620,LITE,.5);hill(g,1640,22,hx('7A2E4A'),.4);ground(g,1720,hx('3A1440'))
        v=sm((t-23.75)/.55);w=sm((t-25.75)/.55);Lh=((16,-64),(29,-68))
        g.man(250,1740,660,shirt=TEAL,arms=(((-15,-60),(-14,-44)) if t<25.6 else ((-15,-60),(-14,-44)),Lh));wife(g,830,1740,610,(((-17,-62),(-30,-68)),((15,-58),(13,-42))))
        ar=lambda p:(445+190*p,1290-190*sin(pi*p))
        if t<25.6:X,Y=ar(v);hadiah(g,X,Y+20,1.0*pop(t,23.3,.3)*(1-sm((t-25.3)/.3)),RED)
        if t>25.1:X,Y=ar(1-w);bowl(g,X,Y-60,.72*pop(t,25.1,.3),1,t)
        for (s,X) in((24.4,830),(26.3,250)):
            if t>s:drift(g,t,X,1060,4,ROSE if s<25 else GOLD,s,60)
        p=sm((t-23.9)/.6);[g.circ(540+290*cos(pi+pi*q/16),1010-150*sin(pi*q/16),8,GOLD,.9) for q in range(int(17*p))]
        p=sm((t-25.9)/.6);[g.circ(540-290*cos(pi+pi*q/16),1560+90*sin(pi*q/16),8,CREAM,.9) for q in range(int(17*p))]
    elif i==15: # pita ukur pada hati: tak boleh
        g.glow(540,1230,620,hx('9FBEFF'),.4);f=cl((t-28.15)/.45);heart(g,540,1220,(270+10*sin(t*6))*pop(t,26.83,.35),ROSE)
        p=eo((t-27.0)/.7)
        if f<=0:pita(g,130,130+820*p,1200,76)
        else:
            for s in(-1,1):
                with P(g,540+s*(210+330*f),1238+600*f*f,s*1.3*f):pita(g,-205,205,-38,76)
        with P(g,540,1470+260*f*f,0,pop(t,27.56,.3)):g.rr(-150,-62,300,124,30,INK);txt(g,'?? cm',0,28,84,GOLD)
        kunci(g,540,1240,1.5*pop(t,28.2,.35))
    elif i==16: # ukur usaha: bata bertambah di sebelah pembaris
        ground(g,1730,hx('08332F'));L=('MASA','TENAGA','SABAR','HADIR');CO=(BLUE,CORAL,GOLD,ROSE)
        for q in range(4):
            v=cl((t-28.85-q*.24)/.22);Y=1730-q*170
            if v>0:
                yy=Y-500*(1-v)**2
                g.rr(330,yy-164,440,160,20,CO[q]);g.rr(330,yy-164,440,30,14,WHITE,.18);txt(g,L[q],550,yy-60,76,INK if q>1 else CREAM)
        h=690*eo((t-28.95)/1.0);g.rr(820,1730-h,96,h,8,CREAM)
        for q in range(1,int(h//34)):g.line([(824,1730-q*34),(824+(56 if q%5==0 else 30),1730-q*34)],6,INK)
        g.man(170,1745,470,shirt=CORAL,arms=(((-15,-60),(-14,-44)),((17,-72),(24,-90))));tick(g,868,985,1.5*pop(t,29.85,.3))
    elif i==17: # payung: dia basah, kau kering
        city(g,1660,hx('1B2450'),1);ground(g,1700,hx('0D1433'));rain(g,t,-20,215,780,1690,14,.7);rain(g,t+.3,870,1100,780,1690,9,.7);rain(g,t+.7,280,940,740,985,10,.6)
        w=t*2.4;y=1725+4*abs(sin(w*pi));X=30*(t-30.3);g.glow(630+X,1300,400,LITE,.4)
        g.man(330+X,y,600,shirt=TEAL,arms=(((-15,-60),(-14,-42)),((18,-72),(30,-83))),walk=w)
        wife(g,650+X,y,540);payung(g,511+X,1075,1.45,RED);bakul(g,240+X,y-215,.6)
        for q in range(6):p=(t*2.2+q/6)%1;Xs=60+(q*197)%960;g.ring(Xs,1735+(q*31)%90,34*p,4,hx('BFD6FF'),.6*(1-p))
        if t>31.9:drift(g,t,650+X,1130,4,ROSE,31.9,60)
    elif i==18: # senyuman dan cukup
        halo(g,540,1230,t,.8);s=sm((t-33.1)/.5);g.glow(540,1230,620,LITE,.4*s);wajah(g,540,1290,1.42,.35+.65*s,0,t,TEAL)
        for q in range(8):
            a=q*pi/4+t*.35;k=pop(t,33.45+q*.05);heart(g,540+455*cos(a),1210+400*sin(a),(36+8*(q%3))*k,(RED,GOLD)[q%2],1,.2*sin(t*3+q))
        k=pop(t,34.4,.3)
        if k>.02:
            with P(g,820,1580,0,k):g.circ(0,0,150,CREAM);g.path((-62,-76),[(62,-76),(48,86),(-48,86)],hx('CFE3F2'));l=eo((t-34.4)/.5);g.poly([(-49-12*l,80-140*l),(49+12*l,80-140*l),(46,80),(-46,80)],BLUE);tick(g,96,92,1.1*pop(t,34.8,.25))
    elif i==19: # keping terakhir
        g.circ(540,1240,440,hx('FFF0C4'),.8);v=eo((t-35.4)/.36);don=t>35.72;R=290*(1+.05*exp(-7*(t-35.72))*sin((t-35.72)*30) if don else 1)
        def kp(dx,dy,quad):
            c.save();c.translate(dx,dy);c.new_path();sx,sy=quad;c.rectangle(540 if sx>0 else 160,1190 if sy>0 else 850,380,340 if sy<0 else 420)
            c.clip();heart(g,540,1220,R,RED,1,0,sx<0 and sy<0);c.restore()
        for qd in((-1,-1),(-1,1),(1,1)):kp(0,0,qd)
        kp(330*(1-v),-260*(1-v),(1,-1))
        if not don:g.line([(540,930),(540,1510)],7,hx('8E1F33'),.8);g.line([(260,1190),(820,1190)],7,hx('8E1F33'),.8)
        else:
            p=(t-35.72)/.6
            for q in range(16):a=q*pi/8;g.line([(540+(330+190*eo(p))*cos(a),1230+(330+190*eo(p))*sin(a)),(540+(370+230*eo(p))*cos(a),1230+(370+230*eo(p))*sin(a))],14,(hx('A3203F'),WHITE)[q%2],1-cl(p))
            g.line([(540,930),(540,1510)],5,hx('8E1F33'),.45*(1-cl(p)));g.line([(260,1190),(820,1190)],5,hx('8E1F33'),.45*(1-cl(p)))
    elif i==20: # berjalan terus dengan tenang
        v=(t-36.42);g.circ(540,1190,190,hx('FFE9A8'));g.glow(540,1190,640,LITE,.6);hill(g,1400,40,hx('3FB09A'),v*.12);hill(g,1500,30,hx('1F7F72'),1.4+v*.2,240)
        cloud(g,220+18*v,960,.55,WHITE,.7);cloud(g,860+12*v,900,.42,WHITE,.6);g.poly([(490,1470),(590,1470),(1010,2050),(70,2050)],hx('F2D7A0'))
        for q in range(7):d=((q/7+t*.14)%1)**2;Y=1480+520*d;g.rr(540-8-20*d,Y,16+40*d,10+44*d,6,WHITE,.65)
        s=1-.16*sm((t-37.9)/.9);y=1745-70*sm((t-37.9)/.9);g.man(455+10*(1-s)*6,y,470*s,shirt=TEAL,walk=t*1.8);wife(g,628-10*(1-s)*6,y,430*s)
        for q in range(9):X=(60,150,250,850,940,1030,40,1010,190)[q];flower(g,X,(1620,1720,1590,1600,1720,1630,1810,1820,1840)[q],.5*pop(t,36.6+q*.06),(ROSE,CREAM,GOLD,RED)[q%4],.12*sin(t*2+q))
        if t>37.6:drift(g,t,540,1150,4,CREAM,37.6,55)
    elif i==21: # kata-kata banyak, usaha tiada
        ground(g,1730,hx('150B26'));g.man(230,1745,600,shirt=CORAL,arms=(((-15,-60),(-14,-44)),((17,-64),(24,-76+3*sin(t*9)))))
        table(g,770,1735,1.25);g.circ(770,1562,120,CREAM,1,1,.24);g.circ(770,1560,82,hx('E4D3B4'),1,1,.22)
        if t<40.1:
            k=pop(t,39.6,.3);g.ring(770,1440,72*k,8,CREAM,.7);txt(g,'0',770,1475,104*max(k,.01),CREAM,.95)
        if t>=40.1:
            for q,(s_,X,Y,w) in enumerate((('Nanti ya',480,1240,330),('Esok, janji!',740,1070,430),('Sayang awak',420,900,430),('Percayalah',800,1330,380),('Lain kali',800,840,320))):
                k=pop(t,40.16+q*.17,.25)
                if k>.02:
                    with P(g,X+6*sin(t*3+q),Y+8*sin(t*2.4+q*2),0,k):bubble(g,0,0,w,120,(CREAM,ROSE,GOLD)[q%3],-1);txt(g,s_,0,18,54,INK)
        else:tanya(g,540,1130,190*pop(t,39.1),t,CREAM,.8)
    elif i==22: # berlalu pergi, buih kata pecah
        g.glow(980,1220,620,LITE,.8);ground(g,1730,hx('4A0E18'));v=(t-41.24)
        for q,(X,Y,w) in enumerate(((180,960,280),(360,1180,240),(150,1330,250),(420,880,200))):
            d=cl((t-41.5-q*.1)/.25)
            if d<1:bubble(g,X,Y,w*(1+.3*d),110*(1+.3*d),CREAM,-1,.9*(1-d))
            if 0<d<1:[g.circ(X+(w*.5+90*d)*cos(a*pi/4),Y+(60+90*d)*sin(a*pi/4),12*(1-d),GOLD) for a in range(8)]
        wife(g,470+330*v,1745+4*abs(sin(t*9)),640);beg(g,470+330*v+92,1500,.85)
    elif i==23: # dua peti hati berkunci
        g.glow(540,1300,640,hx('FF9FB5'),.4);ground(g,1700,hx('4A1030'));T=(('IKHLAS',300,42.9,TEAL),('JUJUR',780,43.5,BLUE))
        for s_,X,h,co_ in T:
            k=pop(t,42.15 if X<540 else 42.3,.35);j=8*sin(t*34)*exp(-6*(t-h)) if t>h else 0
            with P(g,X+j,1690,0,k):
                g.glow(0,-230,330,LITE,.45);g.rr(-200,-330,400,330,24,co_);g.path((-210,-320),[(-210,-470,210,-470,210,-320),(210,-290),(-210,-290)],mix(co_,WHITE,.16));[g.rr(Q,-425,34,425,4,GOLD) for Q in(-150,116)];g.rr(-212,-316,424,30,6,GOLD);kunci(g,0,-250,1.05);g.rr(-176,-146,352,96,20,INK,.85);txt(g,s_,0,-70,78,CREAM)
            tanya(g,X,1110+16*sin(t*3+X),220*pop(t,42.75 if X<540 else 42.9),t,GOLD)
    else: # kembali ke gua: cahaya dari atas, semut kelihatan
        s=sm((t-44.95)/.7);gua(g,t);beam(g,560,60,330,1500,1.7*s);beam(g,560,24,170,1500,1.3*s);g.glow(560,1330,520*s+1,LITE,.55*s)
        B=mix(hx('0A0B13'),hx('2C2838'),s);g.poly([(-90,2050)]+[(x,jalan(x)+60+9*sin(x*.05)) for x in range(-90,1190,18)]+[(1170,2050)],B);g.glow(560,1440,430,LITE,.30*s)
        X=330+230*eo((t-44.32)/1.9);semut(g,X,jalan(X)+64,1.05+.12*s,t,sp=8*(1-.9*sm((t-45.9)/.5)) if t<46.4 else .8,rim=mix(hx('3A4468'),LITE,s),ra=.25+.75*s,co=BLK,load=pop(t,45.3,.45))
        if s>0:
            for q in range(16):d=(t*.22+q/16)%1;g.circ(560+((q*131)%420-210)*(.4+.6*d)+10*sin(t+q),800+620*d,4+q%3*2,LITE,.8*sin(pi*d)*s)
            bulu(g,t,.5*s,14,820,1300)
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
