"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
from math import atan2
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=33.0;NF=990
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'senja',None,[(.46,1.55,'Pernah tak|kita *dengar'),(1.68,3.22,'ada suami yang|*rajin *bekerja'),(3.28,4.05,'*setiap|*hari')]),
(4.56,'resah','left',[(4.6,6.2,'tetapi hidup dia|*tidak|*berubah.')]),
(6.72,'marah','up',[(6.9,8.12,'Rezeki dia|*stuck.'),(8.34,9.15,'*Tersekat|di situ.')]),
(10.4,'tahu','iris',[(10.5,11.4,'Nak tahu|*puncanya?')]),
(12.0,'sayang','up',[(12.08,12.98,'Cuba *tengok|*balik'),(13.02,14.3,'cara dia *layan|*isterinya.')]),
(15.42,'malam','left',[(15.52,17.1,'Adakah dia|sering|*berbohong?')]),
(17.92,'rumah','left',[(18.0,19.2,'Adakah dia|*berkira?')]),
(19.96,'marah','left',[(20.02,21.5,'Adakah dia|sering *menyakiti|isterinya?')]),
(21.62,'tenang','left',[(21.68,23.3,'Adakah dia|anggap isterinya|*beban?')]),
(23.8,'tahu','iris',[(23.86,24.85,'Pasti ada|*salah *satu'),(24.9,25.8,'daripada|*sebab-sebab *ini.')]),
(25.98,'sayang','up',[(26.06,26.74,'Cuba kita|*lihat'),(26.78,27.7,'*cara *kita|layan isteri.')]),
(28.16,'tahu','left',[(28.28,28.98,'*Share|video ini'),(29.02,29.65,'kepada|*semua *suami.')]),
(29.98,'rumah','iris',[(30.25,31.3,'Dah ucap|*terima *kasih|hari ini?')])]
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
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def arrow(g,x,y,r,k=1,co=None):
    """anak panah, hujung di (x,y) menghala ke arah r"""
    with P(g,x,y,r,k):
        g.line([(-170,0),(-20,0)],11,co or hx('F4DDBB'));g.poly([(0,0),(-46,-22),(-34,0),(-46,22)],co or hx('E8EDF5'))
        for q in(-170,-146,-122):g.line([(q,0),(q-26,-22)],8,co or GOLD);g.line([(q,0),(q-26,22)],8,co or GOLD)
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
def flame(g,x,y,k,t,a=1):
    for s,co,ph in((1,hx('F2542D'),0),(.7,hx('FF9A3D'),1),(.4,hx('FFE08A'),2)):
        w=.10*sin(t*11+ph+x);h=1+.08*sin(t*17+ph*2)
        with P(g,x,y,0,k*s,k*s*h):g.path((0,0),[(-90,0,-105,-90,-60,-150),(-50,-120,-40,-110,-28,-108),(-50,-190,-10+90*w,-240,10+160*w,-300),(20,-230,92,-190,88,-90),(86,-20,50,0,0,0)],co,a)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def coin(g,x,y,k=1,fl=1,s='RM'):
    with P(g,x,y,0,k*max(abs(fl),.04),k):
        g.circ(0,8,100,hx('A8701A'));g.circ(0,0,100,hx('E9A82F'));g.circ(0,0,80,GOLD)
        if s:txt(g,s,0,27,74,hx('A8701A'))
def note(g,x,y,r,k=1,a=1):
    with P(g,x,y,r,k):g.rr(-112,-54,224,116,12,INK,.2*a);g.rr(-112,-60,224,116,12,hx('4FA87A'),a);g.rr(-98,-46,196,88,8,hx('8BD3A8'),a);g.circ(0,-2,34,hx('4FA87A'),a);txt(g,'RM',0,11,34,CREAM,a)
def wallet(g,x,y,k=1,r=0):
    with P(g,x,y,r,k):g.rr(-120,-90,240,40,14,hx('4A2A20'));g.rr(-130,-74,260,164,26,hx('6E3F2C'));g.rr(-116,-60,232,136,18,hx('8A5138'));g.rr(58,-22,86,54,22,hx('5B3324'));g.circ(88,5,11,GOLD)
def moth(g,x,y,k,t):
    f=.4+.6*abs(sin(t*16))
    with P(g,x,y,.2*sin(t*4),k):
        for s in(-1,1):g.path((0,0),[(s*20*f,-46,s*66*f,-46,s*62*f,-6),(s*58*f,30,s*20*f,28,0,6)],hx('CDBBD8'))
        g.line([(0,-14),(0,20)],9,hx('6B5A78'))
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
def car(g,x,y,k,co,a=1,fill=1):
    with P(g,x,y,0,k):
        with A(g,a):g.path((-200,0),[(-204,-60,-170,-66,-120,-72),(-80,-140,60,-146,104,-74),(170,-66,204,-56,200,0)],co);g.path((-92,-74),[(-64,-122,-20,-122,-8,-122),(-8,-74)],hx('CFE4FF'));g.path((8,-74),[(8,-122),(40,-122,62,-110,80,-74)],hx('CFE4FF'));[(g.circ(X,2,36,INK),g.circ(X,2,16,hx('CFCFDA'))) for X in(-112,112)]
def handbag(g,x,y,k,co,a=1):
    with P(g,x,y,0,k):
        with A(g,a):g.ring(0,-70,54,14,mix(co,INK,.3));g.path((-110,-60),[(110,-60),(130,70),(-130,70)],co);g.rr(-18,-30,36,40,8,GOLD)
def crown(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.poly([(-70,30),(-84,-46),(-38,-10),(0,-66),(38,-10),(84,-46),(70,30)],GOLD);[g.circ(X,Y,9,RED) for X,Y in((-84,-50),(0,-70),(84,-50))]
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
def zzz(g,x,y,k,co):
    for q in range(3):txt(g,'Z',x+q*34*k,y-q*32*k,(44+q*16)*k,co)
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
def wphone(g,x,y,h,d=-1):
    """isteri leka dengan telefon"""
    wife(g,x,y,h,(((-15,-60),(-8,-62)),((15,-58),(13,-42))) if d<0 else (((-15,-58),(-13,-42)),((15,-60),(8,-62))));X=x+d*8*h/100
    g.glow(X,y-.66*h,.2*h,hx('CFE4FF'),.6);g.rr(X-.028*h,y-.71*h,.056*h,.095*h,.01*h,INK)
def wind(g,t,s0,y,n=6,d=-1):
    for q in range(n):
        u=(t-s0)*1.7-q*.13
        if 0<u<1.2:
            X=880-900*u;Y=y+((q*67)%300)-150;g.line([(X+v*22,Y+14*sin(v*.6+q)) for v in range(11)],8,CREAM,.6*sin(pi*cl(u/1.2)))
def city(g,y,co,lit=0):
    for q in range(9):
        h=180+(q*97)%230;x=-40+q*130;g.rr(x,y-h,112,h+20,4,co)
        for v in range(int(h//62)):
            for w in(0,1):g.rr(x+22+w*42,y-h+24+v*56,24,28,3,LITE,.18+.55*lit*(((q*7+v*3+w)%3)>0))
# ---- alat lukisan projek ini
def pp(d):
    """titik pada paip ikut jarak d"""
    return (d-80,860) if d<380 else (300,480+d) if d<600 else (d-300,1080) if d<1000 else (700,80+d)
def pipe(g,gold=0):
    P1=[(-120,860),(300,860),(300,1080),(700,1080),(700,1215)]
    g.line(P1,150,hx('0A1030'),.35);g.line(P1,138,hx('8FA6D9'));g.line(P1,112,mix(hx('1C2856'),hx('B9822A'),gold));g.line([(-100,814),(250,814)],8,WHITE,.35);g.line([(360,1034),(640,1034)],8,WHITE,.35)
    g.rr(614,1190,172,44,12,hx('6F86BD'));g.rr(110,774,40,172,12,hx('6F86BD'))
def rock(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.poly([(-58,-20),(-34,-56),(14,-60),(54,-30),(60,22),(24,58),(-30,54),(-62,20)],hx('4B4560'));g.poly([(-34,-56),(14,-60),(4,-20),(-40,-10)],hx('78708F'));g.poly([(60,22),(24,58),(8,20)],hx('352F48'))
def lens(g,x,y,r,rot=.7):
    with P(g,x,y,rot):g.line([(r+14,0),(r+190,0)],44,hx('5B3324'));g.line([(r+10,0),(r+40,0)],30,GOLD);g.ring(0,0,r+8,30,GOLD);g.ring(0,0,r-6,6,WHITE,.7)
    g.line([(x+(r-34)*cos(a),y+(r-34)*sin(a)) for a in[3.5+.1*q for q in range(9)]],11,WHITE,.6)
def cal(g,x,y,k,s,flip=0):
    with P(g,x,y,0,k):
        g.rr(-122,-112,260,260,26,INK,.25);g.rr(-130,-120,260,260,26,CREAM);g.rr(-130,-120,260,72,26,RED);g.rr(-130,-80,260,34,1,RED);[g.rr(X-8,-146,16,54,8,INK) for X in(-66,66)]
        txt(g,s,0,82,94 if len(s)>3 else 120,INK)
        if 0<flip<1:
            with P(g,0,-46,0,1,1-1.9*flip):g.rr(-130,0,260,186,16,hx('E9DCC0'))
def face(g,x,y,k,nose=0,t=0,sad=0):
    """potret suami; nose = panjang hidung"""
    c=g.c
    with P(g,x,y,0,k):
        g.path((-17,-76),[(-24,-60,-22,-40,-22,-10),(22,-10),(22,-40,24,-60,17,-76),(8,-83,-8,-83,-17,-76)],TEAL);g.line([(0,-78),(0,-85)],9,SKIN);g.path((-6,-80),[(0,-72),(6,-80),(4,-81.5,-4,-81.5,-6,-80)],SKIN);g.circ(0,-94,9.4,SKIN,1,.94,1.08)
        c.new_path();c.arc(-.3,-95.6,10.2,pi*.9,pi*2.02);c.curve_to(6,-98,-3,-99.5,-9.6,-92);c.close_path();g.col(INK);c.fill()
        lk=1.1*cl(nose/6)
        for s in(-1,1):g.circ(s*3.6,-94,1.5,WHITE);g.circ(s*3.6-lk*.7,-94,.95,INK,1,1,.15 if t%2.1<.12 else 1);g.line([(s*2,-96.9+.5*s*cl(nose)),(s*5,-97.2)],.8,INK)
        g.line([(-2.6,-88),(0,-87.2),(3,-88.4)],.8,hx('8E4A3A'))
        n=1.4+nose;g.line([(0,-91.4),(n,-91.4-.12*nose)],2.7,hx('C98B62'));g.circ(n,-91.4-.12*nose,1.55,hx('E08A6A'))
        if nose>12:g.line([(n-4,-92.8-.12*nose),(n-4.5,-97-.12*nose)],.6,hx('5A7A3A'));g.circ(n-3.4,-98-.12*nose,1.5,hx('5DBB6A'),1,1.5,.8)
def kilo(g,x,y,k,r=0,s='KG'):
    with P(g,x,y,r,k):g.ring(0,-104,34,18,hx('3A3550'));g.path((-70,-84),[(70,-84),(112,90),(-112,90)],hx('4B4560'));g.path((-70,-84),[(-30,-84),(-52,90),(-112,90)],hx('6A6384'));txt(g,s,8,46,76,CREAM)
def calc(g,x,y,k,s,p):
    with P(g,x,y,-.04,k):
        g.rr(-142,-196,300,410,34,INK,.25);g.rr(-150,-205,300,410,34,hx('3A3550'));g.rr(-124,-180,248,96,14,hx('CBE8C4'));txt(g,s,0,-112,62,INK)
        for q in range(12):X=-88+(q%3)*88;Y=-36+(q//3)*62;g.rr(X-34,Y-(24 if q!=p else 18),68,46,12,(GOLD if q!=11 else RED) if q in(2,5,8,11) else CREAM)
def spiky(g,x,y,r,t,co,n=16):
    g.poly([(x+r*(1 if q%2 else .72)*(1+.05*sin(t*22+q*2))*cos(q*pi/n),y+r*(1 if q%2 else .72)*.86*sin(q*pi/n)) for q in range(2*n)],co)
def bust(g,x,y,r,co):
    g.circ(x,y,r+8,CREAM);c=g.c;c.save();c.new_path();c.arc(x,y,r,0,2*pi);c.clip();g.circ(x,y,r,co)
    with P(g,x,y+r*3.45,0,1):g.man(0,0,4*r,shirt=TEAL if co!=TEAL else CORAL)
    c.restore()
def plane(g,x,y,k,r):
    with P(g,x,y,r,k):g.poly([(60,0),(-50,-44),(-24,0)],WHITE);g.poly([(60,0),(-50,44),(-24,0)],hx('CFDDF2'));g.poly([(60,0),(-24,0),(-34,20)],hx('9DB4D8'))
def table(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-150,-130,300,26,12,hx('8A5138'));[g.rr(X,-110,20,112,6,hx('6E3F2C')) for X in(-120,100)]
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
REACH=((-15,-60),(-14,-44))
def art(i,g,t,u,e):
    c=g.c
    if i==0: # bekerja siang malam
        a=(t*.62)%2;nt=sm((sin((a-.5)*pi)*-1+.35)/.7) if a>1 else 0
        for q,(co,R) in enumerate(((hx('FFF1BE'),92),(CREAM,70))):
            b=(a-q)
            if 0<=b<1:g.glow(80+920*b,1180-330*sin(pi*b),R*3.4,co,.6);g.circ(80+920*b,1180-330*sin(pi*b),R,co)
        nt=sm((a-.92)/.2)*(1-sm((a-1.88)/.12)) if a>.5 else 0;stars(g,t,nt,34,1250)
        o=(t*190)%1170
        for j in(0,1):
            with P(g,-o+j*1170,0):city(g,1630,mix(hx('8C3A55'),hx('2A1238'),nt),.35+.65*nt)
        ground(g,1625,hx('35102F'));[g.rr(((q*210-t*330)%1260)-120,1700,110,12,6,hx('6E2F55')) for q in range(6)]
        w=t*2.1;g.man(480,1632,640,walk=w,lean=.04,arms=(((-15,-62),(-14+8*sin(w*pi),-46)),((13,-62),(17,-44))),shirt=TEAL)
        X,Y=480+112,1632-272;g.rr(X-58,Y+4,124,88,14,hx('6E3F2C'));g.rr(X-58,Y+36,124,10,2,hx('5B3324'));g.ring(X+4,Y+2,22,9,hx('5B3324'));g.rr(X-4,Y+34,16,16,3,GOLD)
        k=pop(t,3.3)
        if k>0:
            n=int((t-3.3)/.14);f=((t-3.3)/.14)%1;cal(g,850,900,.82*k,str(1+n%31),f)
            for q in range(5):
                d=(t-3.45-q*.16)
                if 0<d<1:
                    with P(g,850-d*420-q*10,880-160*sin(d*3)+d*d*330,d*5+q,.8):g.rr(-56,-50,112,100,10,CREAM,1-d)
    elif i==1: # roda hamster: penat tapi di tempat sama
        g.glow(540,1290,620,hx('B98AE8'),.3);ground(g,1690,hx('160A26'));a=-t*2.4
        for s in(-1,1):g.line([(540,1290),(540+s*250,1712)],30,hx('4B3A6E'))
        g.circ(540,1290,390,hx('1D1036'),.55)
        for q in range(12):b=a+q*pi/6;g.line([(540+350*cos(b),1290+350*sin(b)),(540+392*cos(b),1290+392*sin(b))],14,hx('CDBBD8'))
        for q in range(3):b=a+q*pi/3;g.line([(540-350*cos(b),1290-350*sin(b)),(540+350*cos(b),1290+350*sin(b))],8,hx('CDBBD8'),.22)
        g.ring(540,1290,392,24,hx('CDBBD8'));g.ring(540,1290,350,10,hx('8E7BB0'));g.circ(540,1290,20,GOLD)
        g.man(540,1642,470,walk=t*2.7,lean=.10,arms=(((-15,-64),(-6,-52)),((13,-62),(22,-58))),shirt=TEAL)
        for q in range(3):d=(t*1.6+q/3)%1;g.circ(500-90*d,1200-90*sin(d*2.4)+60*d,10,hx('9CC4FF'),1-d,.8,1.25)
        n=max(0,min(4,int((t-4.95)/.36)));cal(g,880,880,.78*pop(t,4.7),str(2022+n),((t-4.95)/.36)%1 if 0<t-4.95<1.44 else 0)
    elif i==2: # paip rezeki tersumbat
        ground(g,1700,hx('4E0B17'));sh=5*sin(t*46)*(.25+hit(t,4))*(t>8.1)
        with P(g,sh,0):
            pipe(g);rock(g,*pp(840),1.02+.03*sin(t*13),.1)
            for q in range(9):
                z=745-q*76;d=min(z,-40+(t-6.75-q*.11)*980)
                if d>-40:x,y=pp(d);coin(g,x,y,.46,cos(min(t,8.3+q*.1)*5+q) if d<z else .96)
            if t>8.36:
                for q in range(3):
                    for s in(-1,1):b=-pi/2+s*(.25+q*.35);r=92+20*sin(t*20);g.line([(540+r*cos(b),1080+r*sin(b)),(540+(r+44)*cos(b),1080+(r+44)*sin(b))],11,GOLD,cl((t-8.36)*6)*(.5+.5*sin(t*14)))
        dr=((t-7.2)*.8)%1
        if t>7.2:g.circ(700,1240+100*dr*dr,9,hx('9CC4FF'),1-dr*.4,.8,1.3)
        g.man(700,1706,430,arms=(((-17,-68),(-13,-92)),((17,-68),(13,-92))),shirt=TEAL);bowl(g,700,1706-405,.42,0,t,0)
        if t>8.4:k=pop(t,8.45);bubble(g,300,1360,190,150,CREAM,1,1,k);txt(g,'...',300,1376,90*k,INK) if k>.1 else 0
    elif i==3: # kanta pembesar mencari punca
        s=sm((t-10.42)/.75);x=1150-640*s;y=1500-330*s
        with P(g,540,1180,0,1.35):
            with P(g,-540,-1080):
                pipe(g);rock(g,*pp(840),1.0,.1);[coin(g,*pp(745-q*76),.46,.96) for q in range(9)]
        g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('0B1230'),.62)
        c.save();c.new_path();c.arc(x,y,250,0,2*pi);c.clip();g.circ(x,y,250,hx('345BA6'))
        with P(g,540,1180,0,2.0):
            with P(g,-540,-1080):pipe(g);rock(g,*pp(840),1.0,.1+.05*sin(t*18));[coin(g,*pp(745-q*76),.46,.96) for q in range(5)]
        c.restore();lens(g,x,y,250,.75)
        for q,(X,Y,z) in enumerate(((180,930,190),(890,960,230),(200,1540,150))):
            k=pop(t,10.95+q*.12)
            if k>.05:
                with P(g,X,Y,.14*sin(t*3+q),k):txt(g,'?',0,z*.36,z,GOLD)
    elif i==4: # rumah dibuka: suami membelakangi isteri
        ground(g,1700,hx('531436'));h=sm((t-12.35)/.6);W0=hx('F4DDBB')
        g.rr(90,1130,900,580,10,W0);g.rr(118,1158,844,544,6,mix(hx('FFE3B8'),hx('E9A98A'),.25));g.rr(118,1640,844,62,2,hx('B5703F'))
        g.glow(700,1250,320,LITE,.7);g.line([(700,1158),(700,1205)],7,INK);g.poly([(650,1250),(750,1250),(726,1200),(674,1200)],RED)
        g.man(270,1690,440,arms=(((-15,-60),(-9,-64)),((14,-60),(8,-63))),shirt=TEAL,d=-1);g.glow(262,1690-286,90,hx('CFE4FF'),.7);g.rr(238,1690-316,34,58,7,INK)
        table(g,690,1694,1);bowl(g,650,1548,.4,1,t);bowl(g,755,1548,.3,1,t+1,0);wife(g,880,1690,430,(((-15,-58),(-20,-52)),((14,-58),(13,-42))))
        for q in range(4):
            d=(t-13.05-q*.3)/.8
            if 0<d<1:heart(g,800-400*d,1400-110*sin(pi*d*.8)+190*d*d,34,mix(RED,hx('8A7A80'),d),1-max(0,d-.6)*2.4,d*2.5)
        with P(g,60,1140,-.27*h):g.poly([(-20,0),(480,-260),(980,0)],hx('B5483A'));g.poly([(-20,0),(480,-260),(480,-225),(50,0)],hx('D0604C'))
        k=pop(t,12.05)*(1-sm((t-12.95)/.3))
        if k>.02:
            with P(g,860,850,-2*pi*sm((t-12.15)/.7),k):
                g.circ(0,0,104,CREAM);c.new_path();c.set_line_width(20);c.arc(0,0,54,-1.0,3.6);g.col(hx('CF4C70'));c.stroke();g.poly([(54*cos(-1)-38,54*sin(-1)-6),(54*cos(-1)+22,54*sin(-1)-38),(54*cos(-1)+18,54*sin(-1)+30)],hx('CF4C70'))
    elif i==5: # hidung memanjang
        beam(g,360,150,420,1900,.4);n=24*sm((t-16.4)/1.1);k=1+.012*sin(t*30)*(16.4<t<17.5);face(g,330,2090,12.6*k,n,t)
        wife(g,880,1960,640,(((-15,-58),(-5,-62)),((15,-58),(5,-60))));X=880;hk=pop(t,15.9);r=90*hk
        if hk>0:heart(g,X,1130,r,RED,1,.05*sin(t*5));(crack(g,X,1130,r*sm((t-16.7)/.4),CREAM) if t>16.7 else 0)
        q=pop(t,15.6)
        if q>0 and t<16.5:
            with P(g,650,960,0,q*(1-sm((t-16.3)/.2))):bubble(g,0,0,250,170);heart(g,0,-2,50,ROSE)
    elif i==6: # berkira: syiling bertali
        ground(g,1700,hx('C9652B'));v=back((t-18.15)/.45) if t>18.15 else 0;b=sm((t-18.75)/.22);X=330+390*v*(1-b);Y=1340-70*sin(pi*cl(v*(1-b)))
        S0=('RM1.00','RM0.90','RM0.50','RM0.20','RM0.10');j=max(0,min(4,int((t-18.35)/.24)));calc(g,540,985,1.0*pop(t,18.0),S0[j],int(t*9)%12)
        g.man(215,1706,560,shirt=TEAL,arms=(REACH,((17,-64),(19,-64))));wx=0;wife(g,870,1706,540,(((-15,-62),(-25,-66)),((15,-58),(13,-42))))
        g.line([(320,1346),((320+X)/2,(1346+Y)/2+34*(1-cl(v))+8*sin(t*30)*b),(X,Y)],6,INK);coin(g,X+34,Y,.56,cos(8*v*(1-b)) if t<19.0 else .96)
        if t>18.95:
            for q in(-1,0,1):g.line([(705+q*34,1290-abs(q)*-10),(705+q*58,1250+abs(q)*18)],9,RED,1-cl((t-19.3)/.4))
        if t>19.05:
            d=t-19.05;moth(g,560+60*sin(d*3),1330-d*150,.8,t)
    elif i==7: # kata-kata tajam
        ground(g,1700,hx('4E0B17'));im=max([exp(-9*(t-h)) for h in(20.75,20.98,21.2) if t>=h] or [0]);n=sum(t>=h for h in(20.75,20.98,21.2))
        g.man(215,1706,580,shirt=TEAL,arms=(((-15,-62),(-19,-50)),((17,-68),(28,-76))),lean=.03);k=pop(t,20.12)
        spiky(g,300,935,170*k,t,CREAM);g.poly([(260,1040),(330,1030),(262,1112)],CREAM,cl(k))
        with P(g,300,935,.05*sin(t*30),max(k,.01)):[txt(g,s,X,28,96,RED) for s,X in(('!',-70),('#',-14),('!',48),('?',92))]
        wife(g,850+10*sin(t*80)*im,1712,540-20*sm((t-20.7)/.5),(((-15,-62),(-8,-86)),((15,-62),(8,-86))) if t>20.75 else (((-15,-58),(-13,-42)),((15,-58),(13,-42))))
        hx0=820+16*sin(t*75)*im;heart(g,hx0,1010,118*pop(t,20.3)*(1+.1*im),mix(RED,hx('8A2A3A'),n/3));crack(g,hx0,1010,118*n/3,CREAM) if n else 0
        for q,h in enumerate((20.75,20.98,21.2)):
            d=cl((t-h+.2)/.2)
            if d>0:Y=965+q*48;arrow(g,(480+300*d-26*q)+(hx0-820)*(d>=1),Y,(-.12,0,.12)[q],.9,hx('FFE9D0'))
    elif i==8: # dianggap beban, padahal dia yang memikul
        ground(g,1700,hx('083235'));g.man(230,1706,560,shirt=TEAL,arms=(REACH,((16,-64),(5,-80))));k=pop(t,21.95)
        if k>0:
            [g.circ(260+q*24,1130-q*46,10+7*q,CREAM,cl(k)) for q in(0,1)];g.circ(300,930,180*k,CREAM);y=0 if t<22.6 else 10*exp(-5*(t-22.6))*sin((t-22.6)*30)
            if t<22.55:wife(g,300,930+130*k,260*k)
            else:kilo(g,300,940+y,1.05*back((t-22.55)/.25),0,'KG')
        w=.022*sin(t*7)*min(1,u);X=770;wife(g,X,1712,520,(((-17,-76),(-13,-100)),((17,-76),(13,-100))))
        with P(g,X,1712-530,w):
            g.rr(-190,-14,380,28,14,hx('8A5138'))
            for q,s in enumerate((21.8,22.0,22.2,22.4,22.6)):
                d=pop(t,s,.25)
                if d<=0:continue
                yo=-120*(1-cl((t-s)/.15))
                with P(g,(-100,86,-96,80,84)[q],(-14,-14,-128,-150,-252)[q]+yo,(0,0,0,0,0)[q]):
                    if q==0:g.path((-84,-104),[(84,-104),(66,0),(-66,0)],hx('E9C48E'));[g.circ(X_,-108,30,co_) for X_,co_ in((-44,BLUE),(0,ROSE),(42,CREAM))]
                    elif q==1:house(g,0,0,.42)
                    elif q==2:bowl(g,0,-40,.36,1,t)
                    elif q==3:gift(g,0,-8,.62)
                    else:kid(g,0,16,170,co=GOLD)
        for q in range(3):d=(t*1.3+q/3)%1;g.circ(X+66+40*d,1330-60*sin(d*2.6)+60*d,9,hx('9CC4FF'),1-d,.8,1.25)
    elif i==9: # empat punca
        kl=int((t-24.35)/.13)%4 if 24.35<t<25.2 else -1;al=t>=25.2
        for q,(x,y) in enumerate(((310,960),(770,960),(310,1360),(770,1360))):
            k=pop(t,23.9+q*.09)
            if k<=0:continue
            on=q==kl or al
            with P(g,x,y,.03*sin(t*26+q)*al*exp(-3*(t-25.2)),k):
                g.rr(-196,-172,400,360,44,INK,.3)
                if on:g.rr(-216,-196,432,392,56,GOLD)
                g.rr(-200,-180,400,360,44,CREAM if on or t<24.35 else hx('B9C3DC'));c.save();c.rectangle(-200,-180,400,360);c.clip()
                if q==0:face(g,-60,480,5.6,17,t+.7)
                elif q==1:g.line([(-150,-90),(-60,-20+16*sin(t*5)),(40,20)],6,INK);coin(g,50,20,.95,1);
                elif q==2:heart(g,0,4,108,RED);crack(g,0,4,108,CREAM);arrow(g,14,14,.35,1.0,hx('5B3324'))
                else:kilo(g,0,22,1.15)
                c.restore()
    elif i==10: # cermin diri
        ground(g,1700,hx('531436'));z=pop(t,26.0,.4);f=sm((t-26.98)/.4)
        with P(g,660,1250,0,z):
            g.rr(-300,-440,600,880,70,hx('A8701A'));g.rr(-280,-420,560,840,56,GOLD);c.save();g.rr(-250,-390,500,780,40,mix(hx('9FB0CC'),hx('FFE3B8'),f));c.rectangle(-250,-390,500,780);c.clip()
            if f>0:halo(g,0,60,t,f*2)
            if f<1:
                with A(g,1-f):g.man(-120,370,470,shirt=mix(TEAL,hx('8A93A6'),.55),d=-1,arms=(((-15,-60),(-9,-64)),((14,-60),(8,-63))));g.rr(-146,370-338,36,60,7,INK);wife(g,130,374,440)
            if f>0:
                with A(g,f):
                    g.man(-105,370,480,shirt=TEAL,arms=(REACH,((16,-62),(23,-60))));wife(g,112,374,450,(((-15,-60),(-22,-62)),((15,-58),(13,-42))));heart(g,4,60-10*sin(t*6),50*pop(t,27.12)*(1+.06*sin(t*9)),RED)
            X=-520+((t-26)*520)%1300;g.poly([(X,-400),(X+80,-400),(X-160,400),(X-240,400)],WHITE,.3);c.restore()
        g.man(170,1712,620,shirt=TEAL,arms=(REACH,((14,-64),(5,-80))))
        if f>.5:drift(g,t,660,1180,6,ROSE,27.2,110)
    elif i==11: # kongsi kepada semua suami
        halo(g,540,1290,t,1.2);D=[(150,930),(930,930),(130,1290),(950,1290),(170,1640),(910,1640)];p=cl(1-abs(t-28.62)/.12)
        for q,(x,y) in enumerate(D):
            s=28.72+q*.07;d=cl((t-s)/.42)
            if 0<d<1:X=540+(x-540)*sm(d);Y=1290+(y-1290)*sm(d)-90*sin(pi*d);plane(g,X,Y,.95,atan2(y-1290,x-540))
            k=pop(t,s+.36)
            if k>0:
                with P(g,x,y,0,k):bust(g,0,0,100,(GOLD,ROSE,BLUE)[q%3]);(heart(g,78,-78,34,RED) if k>.9 else 0)
        with P(g,540,1310,.02*sin(t*3),.86*pop(t,28.2,.3)):
            phone(g,1);g.rr(-184,-330,368,420,26,hx('2C9F8A'));g.man(-66,84,300,shirt=TEAL if 0 else CORAL,arms=(REACH,((16,-62),(20,-60))));wife(g,72,86,280);heart(g,4,-250,38,RED)
            with P(g,0,230,0,1-.14*p):
                g.circ(0,0,112,RED);g.line([(38,-46),(-42,0),(38,46)],13,WHITE);[g.circ(X,Y,23,WHITE) for X,Y in((40,-48),(-44,0),(40,48))]
            if t>28.6:d=cl((t-28.62)/.5);g.ring(0,230,112+110*d,12*(1-d)+.1,RED,1-d)
    else: # paip mengalir semula
        o=sm((t-30.0)/.35);halo(g,700,1500,t,2*o);g.glow(700,1480,620,LITE,.55*o);ground(g,1700,hx('B5602F'));pipe(g,.7*o)
        for q in range(12):
            d=((t-29.9)*620+q*102)%1224-40
            if d<(t-29.9)*1900:x,y=pp(d);coin(g,x,y,.46,cos(t*6+q))
        for q in range(10):
            d=((t-30.25)*.95+q*.1)%1
            if t>30.25+q*.1:X=700+((q*83)%360-180)*d*1.2;Y=1235+480*d*d;(coin(g,X,Y,.34,cos(t*9+q)) if q%3 else heart(g,X,Y,30,RED,1,sin(t*4+q)*.3))
        g.man(590,1708,440,shirt=TEAL,arms=(((-16,-66),(-20,-88)),((15,-60),(20,-50))));wife(g,790,1712,420,(((-15,-58),(-23,-52)),((16,-66),(20,-88))))
        rk=sm((t-30.0)/.5);rock(g,540-330*rk,1080+600*rk*rk-150*sin(pi*rk),1.0,-3*rk)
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
KREDIT='Kredit: TikTok Firdaus Shurkan'
def frame(c,t):
    babak(c,t);g=G(c);c.select_font_face(F,0,1);c.set_font_size(34);w=c.text_extents(KREDIT)[4];g.rr(540-w/2-28,116,w+56,60,30,INK,.5);txt(g,KREDIT,540,158,34,CREAM)
def babak(c,t):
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
