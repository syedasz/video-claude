"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=61.47;NF=1844
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'resah',None,[(0,1.12,'Lelaki yang|paling *malang'),(1.16,2.84,'adalah lelaki|yang *diuji|dengan isteri'),(2.88,4.1,'yang tidak tahu|erti *hormat'),(4.18,4.95,'dan|*menghargai.')]),
(5.0,'sayang','left',[(5.08,6.1,'Dia tidak tahu|bagaimana untuk'),(6.14,7.32,'*menghormati|suaminya.')]),
(7.42,'rumah','up',[(7.48,8.92,'Apa sahaja yang|*dilakukan|suami'),(8.96,10.45,'seolah-olah|*tidak *pernah|*cukup'),(10.52,11.55,'dan tidak pernah|*dihargai.')]),
(11.6,'marah','cut',[(11.66,13.36,'Dia selalu|merasakan dirinya|*benar'),(13.46,15.2,'dan tidak pernah|mahu *memahami|suaminya.')]),
(15.26,'tahu','iris',[(15.3,16.0,'Dia hanya|*melihat'),(16.04,17.35,'daripada sudut|*dirinya *sendiri.')]),
(17.44,'tenang','left',[(17.5,19.0,'Dia tidak|memahami|*keperluan'),(19.06,20.05,'dan *keinginan|suaminya.')]),
(20.12,'malam','up',[(20.16,21.74,'Malah, dia juga|*tidak *peduli'),(21.78,23.45,'dengan apa yang|*dirasakan|oleh suaminya.')]),
(23.54,'marah','down',[(23.6,25.62,'*Banyak perkara|yang *dituntut|daripada suami'),(25.66,27.3,'tetapi|*tak *nak *faham|keadaan suami.')]),
(27.4,'resah','left',[(27.45,28.2,'*Kemampuan'),(28.24,29.4,'dan *beban|yang dipikulnya'),(29.44,30.65,'seolah-olah|*tidak *penting.')]),
(30.78,'rumah','iris',[(30.96,32.3,'Dia juga suka|*membanding-|*bandingkan'),(32.34,33.36,'suaminya dengan|*lelaki *lain.'),(33.46,35.16,'Seolah-olah|*lelaki *lain'),(35.2,36.3,'sentiasa|*lebih *baik'),(36.34,37.2,'daripada|suaminya sendiri.')]),
(37.26,'marah','cut',[(37.3,38.9,'Dan yang paling|*menyakitkan,'),(39.2,40.46,'dia tidak pernah|*menghargai'),(40.5,42.0,'*pengorbanan|suaminya.')]),
(42.3,'senja','up',[(42.54,43.58,'*Pengorbanan|yang dibuat'),(43.62,44.42,'*setiap|*hari'),(44.66,46.2,'akhirnya|dianggap sebagai|sesuatu'),(46.26,47.0,'yang *biasa.')]),
(47.12,'tahu','iris',[(47.16,48.85,'Sedangkan|seorang suami|juga *manusia.'),(48.92,50.14,'Dia juga|ada *hati,'),(50.28,51.0,'ada|*perasaan'),(51.04,52.2,'dan ada batas|*kesabaran.')]),
(52.26,'tenang','left',[(52.3,53.6,'*Jangan *sampai|seorang lelaki'),(53.66,55.2,'yang *bersusah *demi|keluarganya')]),
(55.24,'malam','up',[(55.28,56.2,'akhirnya|*merasa dirinya'),(56.24,57.9,'*tidak *lagi|*dihargai.')])]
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
# ---- alat lukisan projek ini
LV=((0,1),(3,.95),(5,.72),(11.6,.62),(20,.52),(30,.42),(38,.4),(39,.27),(47,.24),(56.2,.2),(57.7,0),(59.75,0),(60.35,1.15),(62,1.05))
def lvl(t):return float(np.interp(t,[q[0] for q in LV],[q[1] for q in LV]))
def hlamp(g,x,y,k,L,t,broken=0):
    """pelita hati: api di dalam = rasa dihargai. (x,y) = pemegang"""
    if L>.01:g.glow(x,y+150*k,520*k*(.35+.65*L)*(1+.03*sin(t*9)),hx('FFC46B'),.75*min(1,L+.12))
    with P(g,x,y,.05*sin(t*2.2),k):
        g.ring(0,14,26,9,hx('5B4636'));g.rr(-46,38,92,26,10,hx('5B4636'))
        heart(g,0,150,112,mix(hx('3B2B4A'),hx('7A2E3E'),cl(L)),1,0,0)
        if L>.01:g.glow(0,170,120,hx('FFB04A'),.8*cl(L+.2));flame(g,0,232,.5*(.3+.7*L),t)
        elif t>57:
            for q in range(3):
                d=((t-57.6)*.5+q/3)%1;g.circ(14*sin(d*6+q),205-d*250,9+18*d,CREAM,.4*(1-d)*cl((t-57.6)*3)*cl((60-t)*3))
        c=g.c;c.new_path();c.move_to(0,-.38*112+150)
        for q in((.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)):c.curve_to(*[v*112+(150 if j%2 else 0) for j,v in enumerate(q)])
        c.close_path();g.col(CREAM,.85);c.set_line_width(8);c.stroke();g.line([(-78,110),(-84,140),(-74,172)],8,WHITE,.55);g.rr(-40,254,80,18,8,hx('5B4636'))
        if broken>0:crack(g,34,138,100*broken,CREAM)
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
CARRY=(((-15,-60),(-14,-44)),((16,-62),(24,-56)))
def art(i,g,t,u,e):
    c=g.c;L=lvl(t)
    if i==0: # suami dengan pelita, angin dari isteri
        cloud(g,360,880,.9*pop(t,.35,.5),hx('4B3470'));rain(g,t,190,560,950,1560,18,.5*cl((t-.7)*3));ground(g,1625,hx('1B0F2E'))
        X=440-90*sm((t-1.9)/.6);g.man(X,1632,600,arms=(((-15,-60),(-14,-44)),((17,-62),(27,-66))),shirt=TEAL);hlamp(g,X+27*6,1632-66*6,.92,L,t)
        w=sm((t-2.1)/.6);wife(g,1300-440*w,1632,560,(((-14,-58),(6,-60)),((14,-58),(-6,-58))));wind(g,t,3.35,1330);wind(g,t,4.2,1300)
    elif i==1: # kata sayang dipantulkan
        ground(g,1625,hx('531436'));g.man(270,1632,600,arms=(((-15,-60),(-14,-44)),((17,-64),(28,-72))),shirt=TEAL);wphone(g,830,1632,555,1)
        b=cl((t-5.25)/.95);f=cl((t-6.2)/.55);x=430+230*sm(b)-130*f;y=1010-60*sin(pi*b)+0*f+640*f*f
        bubble(g,x,y,250,190,CREAM,-1,1-.0*f,pop(t,5.15)*(1-.45*f));
        with P(g,x,y,f*2.2,pop(t,5.2)*(1-.45*f)):heart(g,0,-4,56,RED);(crack(g,0,-4,56,CREAM) if f>.05 else 0)
        if 6.15<t<6.6:[g.line([(710+30*cos(a),1000+30*sin(a)),(710+(50+160*(t-6.15))*cos(a),1000+(50+160*(t-6.15))*sin(a))],10,GOLD) for a in[q*pi/4 for q in range(8)]]
        hlamp(g,186,1362,.5,L,t)
    elif i==2: # balang bocor: semua yang dimasukkan jatuh keluar
        ground(g,1700,hx('C9652B'));g.man(190,1706,560,arms=(((-15,-60),(-14,-44)),((17,-72),(27,-90+4*sin(t*8)))),shirt=TEAL)
        g.rr(400,1490,250,34,10,hx('8A5138'));g.rr(740,1490,250,34,10,hx('8A5138'));g.rr(425,1510,28,196,6,hx('6E3F2C'));g.rr(935,1510,28,196,6,hx('6E3F2C'))
        def it(q,x,y,r):
            if q==0:coin(g,x,y,.5,cos(r))
            elif q==1:bowl(g,x,y,.42,1,t,0)
            elif q==2:heart(g,x,y,54,RED,1,.3*sin(r))
            elif q==3:house(g,x,y+40,.34,1)
            else:gift(g,x,y+30,.5,.3*sin(r))
        for q in range(9):
            d=(t-7.6-q*.4)
            if 0<d<1.35:
                a=cl(d/.5);b=cl((d-.62)/.6);x=350+345*sm(a)+14*sin(q*3);y=1130-330*sin(pi*a*.62)+(1420-1130+310*sin(pi*.62))*a**2+330*b*b
                if b<1:it(q%5,x if b==0 else 695,min(y,1432) if b==0 else 1432+330*b*b,d*5)
        with P(g,695,1500,.012*sin(t*30)*hit(t),1.05):
            def body():c.new_path();c.move_to(-125,-440);c.curve_to(-125,-390,-190,-390,-190,-310);c.line_to(-190,-50);c.curve_to(-190,-12,-160,0,-130,0);c.line_to(-52,0);c.move_to(56,0);c.line_to(130,0);c.curve_to(160,0,190,-12,190,-50);c.line_to(190,-310);c.curve_to(190,-390,125,-390,125,-440)
            g.rr(-186,-388,372,384,60,WHITE,.28);body();g.col(WHITE,.95);c.set_line_width(12);c.stroke();g.rr(-142,-464,284,32,14,hx('F4E6C8'));g.line([(-52,0),(-66,-34),(-40,-58),(-58,-92)],8,WHITE);g.line([(56,0),(44,-40),(74,-70)],8,WHITE);g.line([(-154,-290),(-154,-110)],14,WHITE,.8)
            z=pop(t,9.45)
            if z>0:
                g.line([(-186,-300),(186,-300)],7,hx('A3203F'),.8*cl(z))
                with P(g,0,-330,0,cl(z)):txt(g,'CUKUP',0,14,46,hx('A3203F'))
    elif i==3: # takhta "aku betul", tembok naik
        ground(g,1700,hx('4E0B17'));h=sm((t-11.7)/.7);T=1700-330*h
        g.rr(620,T,360,420,16,hx('F4DDBB'));g.rr(596,T-10,408,46,14,CREAM);tick(g,800,T+160,2.1*pop(t,12.85));wife(g,800,T-6,470,(((-14,-58),(-19,-48)),((14,-58),(19,-48))));crown(g,800,T-6-520,.92*pop(t,12.6))
        g.man(210,1706,520,arms=(((-15,-60),(-14,-44)),((17,-66),(27,-78))),shirt=TEAL);w=sm((t-13.5)/.9)
        n=0
        for r in range(9):
            for q in range(2):
                n+=1;p=cl(w*20-n)
                if p>0:g.rr(400+q*92-(46 if r%2 else 0)+0,1660-r*62-70*(1-p),86,56,6,hx('B5483A') if (r+q)%2 else hx('9C3A30'),p)
        for q in range(3):
            d=(t-13.9-q*.42)/.55
            if 0<d<1:x=300+70*sin(pi*d*.5) if d<.5 else 350-90*(d-.5);heart(g,x,1290+d*d*300,34,ROSE,1-d*.5,d*3)
    elif i==4: # cermin: hanya nampak diri sendiri
        beam(g,640,200,420,1700,.5);ground(g,1700,hx('0B1230'));z=pop(t,15.3,.5);v=sm((t-16.0)/1.0)
        with A(g,1-.72*v):g.man(190,1706,560,arms=(((-15,-60),(-14,-44)),((17,-74),(25,-96+5*sin(t*13)))),shirt=TEAL)
        k=(1+.13*v)
        with P(g,660,1230,0,z*k):
            g.rr(-26,300,52,190,16,hx('A8701A'));g.circ(0,0,330,hx('A8701A'));g.circ(0,0,306,GOLD);g.circ(0,0,280,hx('CFE4FF'));c.save();c.new_path();c.arc(0,0,280,0,2*pi);c.clip()
            with P(g,0,560,0,8.2):g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(16,-3),(14,-20,13,-50,9,-76)],PURP);g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],ROSE);g.circ(0,-86,6.6,SKIN,1,.92,1.08);[g.circ(s*2.5,-86.6,.8,INK) for s in(-1,1)];g.line([(-2.2,-82.6),(0,-81.8),(2.2,-82.6)],.8,hx('A3524A'))
            X=-420+(t*380)%1100;g.poly([(X,-300),(X+70,-300),(X-120,300),(X-190,300)],WHITE,.35);c.restore()
        for q in range(5):
            a=q*1.26+t*.6;h=cl((t-16.5)*3);heart(g,660+390*k*cos(a),1230+390*k*sin(a)*.9,24,ROSE,h,0,0)
    elif i==5: # keperluan dan keinginan suami tak perasan
        ground(g,1700,hx('083235'));g.man(420,1706,580,arms=(((-15,-60),(-14,-44)),((16,-60),(14,-44))),shirt=TEAL)
        fade=sm((t-19.5)/.5)
        for q,(x,y,s0) in enumerate(((190,990,17.75),(520,870,18.15),(860,1000,18.55),(150,1300,19.25))):
            k=pop(t,s0)
            if k<=0:continue
            y+=10*sin(t*2+q);[g.circ(420+(x-420)*f,1120+(y+60-1120)*f,9+16*f,CREAM,cl(k)*(1-.6*fade)) for f in(.12,.3,.48)] if q<3 else 0
            with A(g,1-.62*fade):
                g.circ(x,y,130*k,CREAM)
                with P(g,x,y,0,k):
                    if q==0:bowl(g,0,-14,.62,1,t)
                    elif q==1:zzz(g,-52,46,1.05,BLUE)
                    elif q==2:cup(g,-6,14,1,t)
                    else:heart(g,0,-2,66,RED)
        X=1240-560*sm((t-17.6)/2.4);wphone(g,max(X,790),1712,520,1)
    elif i==6: # dinding: hangat dan sejuk
        stars(g,t,.6,40,1100);g.poly([(560,760),(1170,760),(1170,2050),(560,2050)],hx('E79A4E'));g.poly([(560,1640),(1170,1640),(1170,2050),(560,2050)],hx('B5602F'));g.glow(850,900,380,LITE,.7);g.line([(850,760),(850,830)],8,INK);g.poly([(790,890),(910,890),(880,825),(820,825)],CREAM)
        sofa(g,850,1690,.56);wphone(g,850,1650,430,1)
        g.poly([(-90,1700),(560,1700),(560,2050),(-90,2050)],hx('070B1C'));cloud(g,280,940,.72,hx('4A5580'));rain(g,t,110,470,990,1660,20,.6);sit(g,280,1706,590,TEAL,NAVY,-.4)
        g.rr(544,740,32,1300,2,CREAM);k=pop(t,22.35)
        if k>0:heart(g,280,1180,92*k*(1+.05*sin(t*9)),RED);crack(g,280,1180,92*sm((t-22.6)/.5),CREAM);[g.circ(280+(q-1)*46,1290+((t*.9+q*.33)%1)*130,11,hx('9CC4FF'),1-((t*.9+q*.33)%1),.8,1.2) for q in range(3)]
        else:hlamp(g,455,1570,.5,L,t)
    elif i==7: # senarai tuntutan, dompet kosong
        ground(g,1700,hx('4E0B17'));v=sm((t-25.62)/.35);D=[(23.95,'car'),(24.3,'bag'),(24.65,'house'),(25.0,'note'),(25.35,'gift')]
        with P(g,700+640*v,770,.02*sin(t*3),1):
            n=sum(sm((t-s+.15)/.25) for s,_ in D);h=150+150*n;g.rr(-226,8,470,h,10,INK,.22);g.rr(-235,0,470,h,10,CREAM);g.rr(-258,-26,516,52,24,hx('E9C48E'))
            for q,(s,nm) in enumerate(D):
                k=pop(t,s);y=118+q*150
                if k<=0:continue
                with P(g,-110,y,0,k):
                    if nm=='car':car(g,0,18,.46,BLUE)
                    elif nm=='bag':handbag(g,0,14,.62,PURP)
                    elif nm=='house':house(g,0,56,.4)
                    elif nm=='note':note(g,0,0,.1,.72)
                    else:gift(g,0,44,.62)
                g.line([(16,y-14),(16+170*cl(k),y-14)],14,hx('CDB98F'));g.line([(16,y+22),(16+110*cl(k),y+22)],14,hx('E2D2AE'))
        s=sm((t-23.8)/1.6)*(1-v);X=230+310*v;g.man(X,1706,600-70*s,squat=.5*s,arms=(((-15,-60),(-20,-52)),((15,-60),(20,-52))) if v>.5 else (((-15,-66),(-12,-88)),((15,-66),(12,-88))),shirt=TEAL)
        if v>.4:
            k=pop(t,25.85);wallet(g,X+20*5.8,1706-50*6+0,.8*k,.5);[moth(g,X+70+60*sin((t-26.1)*2+q)+q*70,1310-(t-26.1)*110-q*60,.8,t+q) for q in(0,1) if t>26.1];x2=1300-420*sm((t-25.7)/.5);wphone(g,x2,1712,500,1)
            q=pop(t,26.4);bubble(g,250,1010,230,170,CREAM,1,1,q);txt(g,'. . .',250,1022,80*max(q,.01),INK) if q>.1 else 0
    elif i==8: # memikul beban, kemudian jadi kecil
        z=1-.70*sm((t-29.45)/1.0);k=sm((t-28.15)/.7)
        for q in range(3):hill(g,1330+q*70,34,mix(hx('3C2660'),hx('1B0F2E'),q/2),q*2,190+q*40)
        ground(g,1700,hx('160B26'))
        with P(g,540,1700,0,z):
            w=t*1.5;g.man(0,6,620,walk=w if t<29.5 else .1,lean=.10*k,arms=(((-14,-84),(-10,-104)),((14,-84),(10,-104))),shirt=TEAL)
            with P(g,60*k,-640,.04*sin(t*5),.55+.45*k):
                g.path((-300,0),[(-330,-130,-230,-270,-60,-280),(120,-300,300,-220,310,-90),(310,0,200,34,0,30),(-160,34,-290,40,-300,0)],hx('6F6A86'));g.path((-240,-90),[(-210,-190,-120,-240,-40,-240),(-130,-190,-180,-140,-240,-90)],hx('8F8AA6'))
                house(g,-160,-36,.52*pop(t,28.4));note(g,20,-150,-.1,.8*pop(t,28.6));car(g,110,-30,.42*pop(t,28.8),BLUE);bowl(g,205,-150,.4*pop(t,29.0),1,t,0)
        if t>29.6:
            wphone(g,1280-420*sm((t-29.6)/.7),1712,590,1)
    elif i==9: # neraca, kemudian lelaki lain dalam skrin
        ground(g,1700,hx('C9652B'))
        if t<33.42:
            a=.20*back((t-32.35)/.6) if t>32.35 else .03*sin(t*4);g.rr(520,1010,40,680,10,hx('6E3F2C'));g.rr(400,1676,280,34,14,hx('6E3F2C'))
            for s in(-1,1):
                X=540+s*330*cos(a);Y=1010+s*330*sin(a);D=440
                g.line([(X,Y),(X-130,Y+D)],6,INK);g.line([(X,Y),(X+130,Y+D)],6,INK)
                if s<0:g.man(X,Y+D,370,shirt=TEAL,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))))
                elif t>31.2:
                    p=pop(t,32.4)
                    g.man(X,Y+D,370*pop(t,31.3),shirt=RED,pants=INK,arms=(((-17,-60),(-9,-48)),((17,-60),(9,-48))))
                    if p>0:crown(g,X,Y+D-400,.62*p)
                g.path((X-150,Y+D-4),[(X-110,Y+D+70,X+110,Y+D+70,X+150,Y+D-4)],hx('A3203F'))
            g.line([(540-330*cos(a),1010-330*sin(a)),(540+330*cos(a),1010+330*sin(a))],26,hx('8A5138'));g.circ(540,1010,34,GOLD)
        else:
            q=sm((t-33.45)/.4);s=1-.34*sm((t-36.2)/.7)
            with P(g,640,1290+500*(1-q),.03*sin(t*1.5),1):
                phone(g,1,hx('4F86D9'));c.save();c.rectangle(-208,-393,416,786);c.clip()
                for r in range(12):b=r*pi/6+t*.4;g.poly([(0,20),(700*cos(b),20+700*sin(b)),(700*cos(b+.26),20+700*sin(b+.26))],LITE,.28)
                g.man(0,395,620,shirt=RED,pants=INK,arms=(((-17,-60),(-9,-48)),((17,-60),(9,-48))));crown(g,0,-262,.95*pop(t,35.3));c.restore()
                for r in range(5):
                    k=pop(t,34.2+r*.16)
                    if k>0:heart(g,250,280-r*130+8*sin(t*4+r),30*k,RED,1,0,0)
            g.man(200,1706,560*s,shirt=mix(TEAL,hx('9A8F86'),1-s),arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))))
    elif i==10: # panah ke hati, hadiah jatuh
        ground(g,1700,hx('4E0B17'))
        if t<39.05:
            d=cl((t-37.95)/.16);sh=14*sin(t*70)*exp(-6*max(0,t-38.1)) if t>38.1 else 0
            hlamp(g,540+sh,960,2.5,L,t,sm((t-38.12)/.35))
            if t>37.95:arrow(g,1500-900*d+sh,1300-60*d,pi-.07,2.0)
            [g.line([(620+(30+500*(t-38.1))*cos(a),1240+(30+500*(t-38.1))*sin(a)),(620+(70+620*(t-38.1))*cos(a),1240+(70+620*(t-38.1))*sin(a))],12,GOLD,1-cl((t-38.1)/.4)) for a in[q*pi/5 for q in range(10)]] if 38.1<t<38.5 else 0
        else:
            f=cl((t-40.42)/.45);o=sm((t-40.95)/.3);w=sm((t-39.9)/.8);g.man(290,1706,600,shirt=TEAL,arms=(((-14,-62),(14,-60)),((17,-62),(29,-60))) if f<=0 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))))
            wphone(g,800+130*w,1712,550,1);gift(g,500+60*f,1346+350*f*f,1.05,.25*sin(pi*f),o)
            if o>0:
                for q,(x,y) in enumerate(((350,1330),(560,1180),(760,1330))):
                    k=pop(t,41.0+q*.16);X=560+(x-560)*cl(k);Y=1600+(y-1600)*cl(k)+8*sin(t*3+q)
                    if k<=0:continue
                    g.glow(X,Y,190,LITE,.7);g.circ(X,Y,92*k,CREAM)
                    with P(g,X,Y,0,k):
                        if q==0:coin(g,0,0,.55,cos(t*2))
                        elif q==1:g.circ(0,0,54,hx('F2B23A'));g.circ(24,-14,46,CREAM);txt(g,'Z',30,24,40,BLUE)
                        else:g.path((0,-58),[(14,-24,44,4,40,30),(34,66,-34,66,-40,30),(-44,4,-14,-24,0,-58)],BLUE)
    elif i==11: # siang malam berulang, lalu pudar jadi biasa
        d=(t-42.3)/1.12;a=d*2*pi;dk=.5-.5*cos(a+.5);nn=sm(dk)
        g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],NIGHT,.62*nn);stars(g,t,nn,40,1250);R=520
        for q in(0,1):
            b=-pi/2+a+q*pi+.5;x=540+R*cos(b)*.9;y=1480+R*1.0*sin(b)
            if y<1480:(g.glow(x,y,260,LITE,.7),g.circ(x,y,84,hx('FFE08A'))) if q==0 else (g.glow(x,y,200,CREAM,.4),g.circ(x,y,70,CREAM),g.circ(x+28,y-14,60,mix(hx('A05040'),NIGHT,.75)))
        off=(t*120)%1170;c.save();c.translate(-off,0);city(g,1610,mix(hx('7A2F55'),hx('1A1638'),nn),nn);c.restore();c.save();c.translate(-off+1170,0);city(g,1610,mix(hx('7A2F55'),hx('1A1638'),nn),nn);c.restore()
        ground(g,1610,hx('2A0F30'));g.line([(-60,1700),(1140,1700)],8,hx('55264F'));[g.rr((q*220-(t*330)%220)-60,1770,110,12,6,CREAM,.35) for q in range(7)]
        g.man(500,1706,620,walk=t*2.6,arms=(((-14,-60),(-14+9*sin(t*2.6*pi),-46)),CARRY[1]),shirt=TEAL);hlamp(g,500+24*6.2,1706-56*6.2,.72,L,t)
        n=int(cl((t-42.5)/2)*7)
        for q in range(7):
            if q<=n and t>42.6+q*.26:k=pop(t,42.6+q*.26);g.rr(140+q*118-38*k,1840-38*k,76*k,76*k,14,CREAM);g.line([(140+q*118-16,1840),(140+q*118-4,1854),(140+q*118+20,1826)],10,hx('2F9F7C'),cl(k))
        gy=.8*sm((t-46.2)/.45)
        if gy>0:g.poly([(-90,-90),(1170,-90),(1170,2050),(-90,2050)],hx('5C5860'),gy)
    elif i==12: # dada suami: hati, perasaan, meter sabar
        with P(g,470,2330,0,14.6):
            g.path((-17,-76),[(-24,-60,-22,-40,-22,-20),(22,-20),(22,-40,24,-60,17,-76),(8,-83,-8,-83,-17,-76)],TEAL);g.line([(0,-78),(0,-85)],9,SKIN);g.path((-6,-80),[(0,-72),(6,-80),(4,-81.5,-4,-81.5,-6,-80)],SKIN);g.circ(0,-94,9.4,SKIN,1,.94,1.08)
            c.new_path();c.arc(-.3,-95.6,10.2,pi*.9,pi*2.02);c.curve_to(6,-98,-3,-99.5,-9.6,-92);c.close_path();g.col(INK);c.fill()
            bl=.15 if (t%2.3)<.12 else 1
            for s in(-1,1):g.circ(s*3.4,-93,.95,INK,1,1,bl);g.line([(s*2,-95.6-.2*s),(s*4.8,-95.4+.3)],.7,INK)
            g.line([(-2.4,-88.6),(0,-89.2),(2.4,-88.6)],.8,hx('8E4A3A'))
            if t>50.3:d=((t-50.3)*.8)%1;g.circ(3.6,-91.4+7*d,.9,hx('9CC4FF'),1-d*.5,.8,1.25)
        k=pop(t,49.55,.5)
        if k>0:hlamp(g,470,1330,1.15*k*(1+.04*sin(t*8)),max(L,.24)+.5*exp(-1.6*(t-49.6)),t,1)
        for q,(x,y) in enumerate(((165,900),(790,870),(150,1130))):
            k=pop(t,50.35+q*.14)
            if k>0:
                g.circ(x,y,72*k,CREAM)
                if k>.5:
                    [g.circ(x+s*24,y-14,8,INK) for s in(-1,1)];m=(1,-1,0)[q];g.line([(x-28,y+24-6*m),(x,y+24+10*m),(x+28,y+24-6*m)],9,INK)
                    if q==1:g.circ(x+30,y+16,9,BLUE,1,.8,1.3)
        k=pop(t,51.05)
        if k>0:
            f=.45+.55*sm((t-51.2)/.85);j=6*sin(t*60)*cl((t-51.8)*3)
            with P(g,925+j,1420,0,k):g.rr(-54,-390,108,700,50,CREAM);g.rr(-36,-372,72,664,34,hx('2A3560'));y=292-630*f;c.save();c.rectangle(-36,y,72,300-y);c.clip();g.rr(-36,-372,72,664,34,mix(GOLD,RED,cl((f-.5)*2)));c.restore();g.line([(-74,-300),(74,-300)],12,RED)
    elif i==13: # payung untuk keluarga, dia basah
        cloud(g,300,850,.8,hx('0A3A3E'));cloud(g,800,820,.95,hx('0A3A3E'));rain(g,t,-20,400,880,1680,24,.7);rain(g,t,400,1080,850,1080,18,.7);ground(g,1700,hx('083235'));g.glow(760,1420,420,LITE,.5)
        s=.05*sin(t*2.6);wife(g,700,1708,470);kid(g,880,1710,290,(((-17,-66),(-25,-78)),((17,-66),(25,-78))));kid(g,560,1710,240,co=ROSE)
        g.man(270,1706,620,arms=(((-15,-60),(-14,-44)),((20,-72),(40,-82))),shirt=mix(TEAL,INK,.18),lean=.03+s*.3)
        ux,uy=720,1130;g.line([(270+40*6.2+14,1706-82*6.2+0),(ux,uy+20)],14,hx('5B3A2A'))
        with P(g,ux,uy,.10+s,1.16):
            c.save();c.new_path();c.arc(0,0,320,pi,2*pi);c.close_path();c.clip()
            for w,co in((1,CREAM),(.6,RED),(.2,CREAM)):g.circ(0,0,322,co,1,w,1)
            c.restore();[g.circ(-256+q*128,0,64,RED if q%2 else CREAM,1,1,.3) for q in range(5)];g.rr(-7,-352,14,40,7,hx('5B3A2A'))
        for q in range(6):
            d=(t*1.7+q*.3)%1;b=pi+.25+q*.5;x=ux+372*cos(b);y=uy+372*sin(b);g.circ(x+40*d*cos(b),y-30*sin(pi*d),7,hx('BFD6FF'),1-d)
        for q in range(3):d=(t*1.2+q*.33)%1;g.circ(215+q*55,1330+d*330,9,hx('9CC4FF'),1-d,.8,1.3)
    elif i==14: # pelita padam; dalam senyap, dinyalakan semula
        w=sm((t-59.75)/.9);stars(g,t,.8,50,1350);g.glow(520,1450,900,hx('FF9A3D'),.55*w);ground(g,1700,mix(hx('060918'),hx('3A1C2C'),w))
        sit(g,350,1706,640,TEAL,NAVY,cl(w)*.6);g.rr(520,1640,200,66,14,hx('4A3140'));hlamp(g,620,1395,.86,L,t,1-w)
        a=sm((t-58.45)/.85)
        if a>0:
            X=1260-370*a;r=sm((t-59.2)/.45);wife(g,X,1712,540,(((-16,-58),(-13-13*r,-44-10*r)),((15,-58),(13,-42))));hx_,hy=X-26*5.4,1712-54*5.4
            if t>59.2:
                d=cl((t-59.35)/.4);x=hx_+(620-hx_)*d;y=hy+(1560-hy)*d-60*sin(pi*d)
                if t<59.85:g.glow(x,y,130,LITE,.9);g.circ(x,y,20*cl(r*2),GOLD);g.circ(x,y,11*cl(r*2),WHITE)
        if t>60:drift(g,t,620,1350,6,ROSE,60.0,70)
def words(i,g,t):
    _,k,_,cards=S[i];co,em=PAL[k][2:];act=[q for q in cards if t>=q[0]-1e-6]
    if not act:return
    cd=act[-1]
    if len(act)>1 and t-cd[0]<.1:card(g,act[-2],t,co,em,1-(t-cd[0])/.1)
    card(g,cd,t,co,em,1 if i<N-1 else 1-sm((t-59.0)/.5))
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
