"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=95.03;NF=2851
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'resah',None,[(0,.82,'Suami|*baik,'),(.92,2.52,'tapi belum|*luck|bab rezeki,'),(2.62,3.68,'tapi dah|*makan *tahun.'),(3.76,4.95,'Macam mana|nak *positif|bab ni?')]),
(5.04,'tahu','up',[(5.08,6.3,'Pertama, awak|kena *belajar|*faham.'),(6.4,7.65,'Rezeki tu yang|tentukan|*Allah.')]),
(8.02,'tahu','cut',[(8.14,9.0,'*Bukan|awak,'),(9.08,10.05,'bukan|*anak awak,'),(10.12,11.0,'bukan|*orang *lain.'),(11.18,11.97,'*Allah|tentukan rezeki.')]),
(12.14,'tenang','iris',[(12.3,13.85,'Apa-apa yang|terjadi dalam|*hidup kita ni,'),(14.0,15.25,'selagi mana|kita *bernyawa,'),(15.5,16.68,'rezeki kita|*belum *lagi|*habis.')]),
(16.76,'sayang','left',[(16.86,18.55,'So, awak kena|*bersangka *baik|dengan Allah.'),(18.68,20.3,'Bukan awak kena|bersangka *buruk|dengan suami awak.')]),
(20.4,'tahu','left',[(20.45,21.45,'*Cadangan|saya,'),(21.6,23.4,'awak kena belajar|untuk *faham|*agama.')]),
(23.48,'rumah','up',[(23.55,24.8,'Ramai orang|fikir rezeki ni|*duit.'),(24.9,26.45,'*Tak!|Rezeki bukan duit|*semata-mata.')]),
(26.52,'tenang','down',[(26.58,28.75,'Ada *macam-macam|cara Allah beri|rezeki kepada kita.')]),
(28.84,'tahu','left',[(28.9,31.1,'Kadang-kadang|mungkin Allah *tak|*bagi rezeki duit'),(31.2,32.62,'ataupun|*kesenangan|kepada lelaki awak,'),(32.7,33.88,'kepada|*keluarga awak,'),(34.0,35.5,'tapi Allah bagi|rezeki|*ketenangan.')]),
(35.56,'sayang','iris',[(35.65,37.12,'Lelaki awak tak|pernah langsung|*mencapap'),(37.2,38.15,'dekat mana-mana|wanita.'),(38.3,39.55,'Dia *tak *pandang|langsung mana-mana|wanita.'),(39.65,40.48,'Dia pandang|*awak *je.')]),
(40.54,'tenang','left',[(40.6,42.02,'Sebab dia|seorang lelaki|*bertanggungjawab.')]),
(42.12,'rumah','up',[(42.18,43.9,'Kadang-kadang|Allah bagi rezeki|dari segi *anak.'),(44.0,45.1,'Anak awak|tak banyak|*cekadak'),(45.2,45.95,'macam anak|orang lain,'),(46.02,47.5,'nak kena makan|*McDonald’s|sebagai breakfast.')]),
(47.6,'rumah','left',[(47.65,48.4,'Anak awak|*tak *kisah,'),(48.48,49.68,'apa ada kat rumah,|dia *melantak|je.')]),
(49.74,'tenang','iris',[(49.82,50.98,'Awak *dikurniakan|rezeki'),(51.05,52.5,'yang mana|suami awak|*dapat *kerja,'),(52.6,54.18,'walaupun masih lagi|pendapatan|*tak *cukup'),(54.3,55.9,'untuk berikan awak|*keselesaan.')]),
(55.98,'rumah','up',[(56.08,57.8,'Tapi segala apa|yang berlaku dalam|*hidup awak,'),(57.88,58.72,'dalam *rumah|*tangga awak,'),(58.8,59.55,'semuanya|*cukup.')]),
(59.76,'tahu','left',[(59.95,60.98,'So, itu pun|*satu *rezeki.'),(61.08,62.3,'Dan awak dapat|*seorang *lelaki'),(62.4,64.68,'yang mana sentiasa|ingin *berusaha|dan *mencuba.'),(64.8,65.7,'Itu pun|*satu *rezeki.')]),
(65.8,'marah','cut',[(65.86,66.74,'Sedangkan|dekat *luar *sana,'),(66.82,68.1,'awak tengok ramai|*kaum-kaum *awak'),(68.2,71.0,'yang terkahwin|dengan suami|*narsis.'),(71.15,72.9,'Yang terkahwin|dengan|*biawak *hidup.')]),
(73.0,'sayang','iris',[(73.03,73.84,'Sebab tu,|*bagi *saya,'),(73.92,76.22,'awak bukan kena|*buruk *sangka|dengan suami awak,'),(76.32,78.05,'awak kena|*bersangka *baik|dengan takdir Allah.')]),
(78.14,'tahu','down',[(78.2,79.5,'Sebab yang|*memberi|rezeki itu,'),(79.6,80.8,'yang *Maha *Memberi|adalah|*Allah.')]),
(80.86,'tenang','iris',[(80.92,82.92,'Jadilah wanita,|seorang *isteri'),(83.0,84.22,'yang ada sifat|*qanaah,'),(84.3,85.52,'sentiasa|rasa *cukup'),(85.6,86.72,'dengan apa|yang awak *ada.')]),
(86.78,'resah','left',[(86.82,88.24,'*Jangan tengok|apa yang awak|*tak *ada.'),(88.32,89.08,'Tengok apa|yang awak *ada.')]),
(89.14,'senja','up',[(89.2,90.22,'Belajarlah|*bersyukur,'),(90.3,91.74,'kerana apa yang|awak ada|*sekarang ni'),(91.85,93.02,'takkan mungkin|akan *berkekalan'),(93.1,94.1,'sehingga|*selama-lamanya.'),(94.3,94.8,'*Amin.')])]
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
# ---- alat lukisan projek ini
def rez(g,x,y,r,a=1,t=0):
    """cahaya emas = satu rezeki"""
    if r<=0:return
    g.glow(x,y,r*3.1,LITE,.6*a);g.circ(x,y,r,GOLD,a);g.circ(x,y,r*.6,hx('FFF6D0'),a)
    for q in range(4):
        b=q*pi/2+t*1.2;g.line([(x+r*1.3*cos(b),y+r*1.3*sin(b)),(x+r*1.65*cos(b),y+r*1.65*sin(b))],max(3,r*.14),GOLD,a)
def rezrain(g,t,s0,x0,x1,y0,y1,n=14,r=17,sp=.55):
    for q in range(n):
        k=(t-s0)*sp-q/n
        if k<0:continue
        d=k%1;x=x0+(x1-x0)*((q*.618+int(k)*.27)%1);rez(g,x,y0+(y1-y0)*d**1.25,r*(.7+.5*(q%3)/2),min(1,6*d,6*(1-d)),t+q)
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
def jar(g,x,y,k,n,t,new=None,glow=1):
    """balang rezeki, tapak di (x,y). n cahaya; new = masa jatuhnya cahaya terakhir"""
    c=g.c;m=int(min(n,12))
    if m:g.glow(x,y-180*k,(230+16*m)*k,LITE,(.25+.045*m)*glow)
    with P(g,x,y,0,k):
        g.circ(0,4,165,INK,.28,1,.12)
        def body():c.new_path();c.move_to(-112,-372);c.curve_to(-112,-330,-160,-330,-160,-270);c.line_to(-160,-44);c.curve_to(-160,-10,-140,0,-110,0);c.line_to(110,0);c.curve_to(140,0,160,-10,160,-44);c.line_to(160,-270);c.curve_to(160,-330,112,-330,112,-372);c.close_path()
        body();g.col(WHITE,.16);c.fill()
        for q in range(m):
            X=(-84,2,86)[q%3]+(12 if (q//3)%2 else -6);Y=-52-(q//3)*76;R=32
            if new is not None and q==m-1:
                d=t-new
                if d<0:continue
                f=cl(d/.35);Y=Y-(1-f*f)*620-(26*sin(pi*cl((d-.35)/.25)) if d>.35 else 0);X*=f
            rez(g,X,Y+4*sin(t*2+q),R,1,t*.5+q)
        body();g.col(WHITE,.75);c.set_line_width(9);c.stroke();g.rr(-128,-394,256,30,14,hx('F4E6C8'));g.line([(-132,-250),(-132,-90)],12,WHITE,.6)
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
def burger(g,x,y,k):
    with P(g,x,y,0,k):
        g.rr(-104,34,208,50,22,hx('D88B3C'));g.rr(-112,8,224,34,15,hx('6B3420'));g.line([(-112+q*28,4+10*(q%2)) for q in range(9)],18,hx('6DBB5A'));g.poly([(-104,-12),(104,-12),(60,26),(20,-6)],GOLD)
        g.path((-108,-14),[(-108,-112,108,-112,108,-14)],hx('E9A04C'))
        for X,Y in((-50,-50),(0,-70),(48,-48),(-10,-40)):g.circ(X,Y,6,CREAM,1,1.5,.9)
def fries(g,x,y,k):
    with P(g,x,y,.08,k):
        for q in range(7):g.rr(-62+q*18,-110-(q*37)%44,14,130,4,GOLD if q%2 else hx('F2B23A'))
        g.path((-74,-30),[(-30,0,30,0,74,-30),(58,96),(-58,96)],hx('4F86D9'))
def umbrella(g,x,y,k,r=0):
    c=g.c
    with P(g,x,y,r,k):
        g.line([(0,-10),(0,330)],13,hx('5B3A2A'));c.save();c.new_path();c.arc(0,0,320,pi,2*pi);c.close_path();c.clip()
        for w,co in((1,CREAM),(.6,RED),(.2,CREAM)):g.circ(0,0,322,co,1,w,1)
        c.restore();[g.circ(-256+q*128,0,64,RED if q%2 else CREAM,1,1,.3) for q in range(5)];g.rr(-7,-352,14,40,7,hx('5B3A2A'))
def car(g,x,y,k,co,a=1,fill=1):
    with P(g,x,y,0,k):
        with A(g,a):g.path((-200,0),[(-204,-60,-170,-66,-120,-72),(-80,-140,60,-146,104,-74),(170,-66,204,-56,200,0)],co);g.path((-92,-74),[(-64,-122,-20,-122,-8,-122),(-8,-74)],hx('CFE4FF'));g.path((8,-74),[(8,-122),(40,-122,62,-110,80,-74)],hx('CFE4FF'));[(g.circ(X,2,36,INK),g.circ(X,2,16,hx('CFCFDA'))) for X in(-112,112)]
def handbag(g,x,y,k,co,a=1):
    with P(g,x,y,0,k):
        with A(g,a):g.ring(0,-70,54,14,mix(co,INK,.3));g.path((-110,-60),[(110,-60),(130,70),(-130,70)],co);g.rr(-18,-30,36,40,8,GOLD)
def book(g,x,y,k,op=1):
    with P(g,x,y,0,k):
        for s in(-1,1):
            w=s*(20+190*op);g.poly([(0,24),(w,-14),(w,-150),(0,-112)],hx('2F6F5A'));g.poly([(0,10),(w*.95,-26),(w*.95,-160),(0,-124)],CREAM)
            for q in range(4):g.line([(w*.14,-96+q*25),(w*.82,-126+q*25)],7,hx('CDB98F'))
def rehal(g,x,y,k):
    with P(g,x,y,0,k):g.line([(-120,-40),(90,90)],22,hx('8A5138'));g.line([(120,-40),(-90,90)],22,hx('A8623C'))
def crown(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.poly([(-70,30),(-84,-46),(-38,-10),(0,-66),(38,-10),(84,-46),(70,30)],GOLD);[g.circ(X,Y,9,RED) for X,Y in((-84,-50),(0,-70),(84,-50))]
def sofa(g,x,y,k,co=hx('7C4FA0')):
    with P(g,x,y,0,k):
        g.rr(-390,-300,780,250,60,mix(co,INK,.25));g.rr(-350,-150,700,110,36,co)
        for s in(-1,1):g.rr(s*370-60,-200,120,190,48,mix(co,WHITE,.12));g.rr(s*320-16,-20,32,34,6,INK)
def biawak(g,x,y,k,t):
    """biawak baring atas sofa, kepala di kiri"""
    GR,DK,BL=hx('6F8F3F'),hx('48602A'),hx('D9D79A');br=1+.04*sin(t*3)
    with P(g,x,y,0,k):
        n=30;T=[(215+u*u*150+70*u,-10+u*210+18*sin(t*3+u*4)*u) for u in[q/n for q in range(n+1)]]
        for q,(X,Y) in enumerate(T):g.circ(X,Y,58*(1-q/n)**.8+7,GR if (q//3)%2 else DK)
        g.line([(140,-20),(205,-120),(262,-52)],34,DK);g.line([(262,-52),(300,-70)],22,DK)
        g.circ(20,-20,120,GR,1,1.95,.62*br);g.circ(10,-52,96,BL,1,1.75,.46*br)
        for q in range(9):g.circ(-150+q*42,20+10*(q%2),11,DK,.7)
        g.line([(150,-10),(236,-128),(330,-104)],38,GR);g.line([(326,-106),(352,-134)],15,GR);g.line([(326,-106),(362,-106)],15,GR)
        g.line([(-190,-40),(-262,-92)],92,GR);g.circ(-300,-116,66,GR,1,1.3,.86);g.circ(-366,-102,44,GR,1,1.35,.7);g.line([(-408,-88),(-330,-74)],6,DK)
        g.circ(-300,-150,20,CREAM);g.circ(-304,-148,9,INK);g.rr(-324,-174,50,18+5*(sin(t*1.7)>.8),8,DK);g.circ(-398,-116,5,DK)
        z=cl(sin(t*5)*3)
        if z>0:g.line([(-414,-92),(-414-50*z,-86)],7,RED);g.line([(-414-50*z,-86),(-414-70*z,-98)],5,RED);g.line([(-414-50*z,-86),(-414-70*z,-74)],5,RED)
        g.line([(-120,-50),(-70,-150+8*sin(t*6)),(-140,-190+10*sin(t*6))],32,GR);g.rr(-172,-232+10*sin(t*6),40,76,10,INK);g.circ(-152,-214+10*sin(t*6),7,RED)
def ghost(g,x,y,r,a=1):
    """wanita lain: avatar pudar bertudung"""
    c=g.c
    with A(g,a):g.circ(x,y,r,hx('E7A9BC'));c.save();c.new_path();c.arc(x,y,r,0,2*pi);c.clip();g.circ(x,y+r*.95,r*.72,hx('B77A92'));g.circ(x,y-r*.02,r*.56,hx('B77A92'));g.circ(x,y-r*.1,r*.34,hx('E9C7B6'));c.restore()
def cross(g,x,y,r,z,co=hx('E4473A')):
    if z>0:f=min(z,.5)*2;h=cl(z*2-1);g.line([(x-r,y-r),(x-r+2*r*f,y-r+2*r*f)],24,co);(g.line([(x+r,y-r),(x+r-2*r*h,y-r+2*r*h)],24,co) if h>0 else 0)
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
HOLD=(((-16,-60),(-3,-58)),((16,-60),(3,-58)));DOA=(((-15,-62),(-9,-72)),((15,-62),(9,-72)))
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
def kid(g,x,y,h,arm=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),co=GOLD,walk=None,d=1):g.man(x,y,h,d=d,arms=arm,shirt=co,pants=hx('7A2E4A'),walk=walk)
def art(i,g,t,u,e):
    c=g.c;p=hit(t)
    if i==0: # suami isteri, dompet kosong, kalendar
        g.glow(540,1300,640,hx('B98AE0'),.4);ground(g,1610,hx('1A0E2C'));sh=6*sin(t*34)*cl((t-1.3)*4)*cl((2.55-t)*4);tp=eo((t-1.25)/.3)
        g.man(330,1625,590,arms=(((-16,-62),(2,-64)),((18,-60),(16,-66))),shirt=TEAL);wife(g,775,1625,555,(((-15,-58),(-13,-42)),((16,-60),(7,-76))) if t>3.7 else (((-15,-58),(-13,-42)),((15,-58),(13,-42))))
        wallet(g,385+sh,1250,.82,-.1+tp*2.75)
        if 1.7<t<3.8:f=(t-1.7)/2.1;moth(g,410+60*sin(f*9),1330-420*f*(1 if f>0 else 0),.95*min(1,f*8),t)
        if t<2.7:
            z=pop(t,.35)*cl((2.7-t)*6);heart(g,330,985,54*z*(1+.08*sin(t*9)),RED)
        z=pop(t,2.55,.35)
        if z>0:
            with P(g,560,1010,.03*sin(t*8),z*.92):
                g.rr(-130,-120,268,270,22,INK,.3);g.rr(-134,-130,268,270,22,CREAM);g.rr(-134,-130,268,70,22,RED);g.rr(-134,-90,268,30,1,RED);[g.rr(X,-152,18,48,8,INK) for X in(-80,62)]
                n=int(cl((t-2.75)/1.0)*4);txt(g,str(1+n),0,92,132,INK);txt(g,'TAHUN',0,-76,38,WHITE)
                for q in range(4):
                    d=(t-2.95-q*.25)/.7
                    if 0<d<1:
                        with P(g,-60-330*d*(1 if q%2 else -1),20-190*sin(d*2.6)+240*d*d,d*4*(1 if q%2 else -1),1-.3*d):g.rr(-110,-90,220,180,16,WHITE,1-d);txt(g,str(1+q),0,44,120,hx('B7A9C4'),1-d)
        for q,(x,y,s) in enumerate(((800,1000,150),(925,1085,100),(700,1085,80))):
            with P(g,x,y+8*sin(t*4+q),.14*sin(t*3+q),pop(t,3.85+q*.16)):txt(g,'?',0,0,s,hx('FF9F8F'))
    elif i==1: # buku faham, cahaya turun
        stars(g,t);ground(g,1610,hx('0C1432'));b=eo((t-6.75)/.5);beam(g,540,110,430,1640,.9*b);op=eo((t-5.2)/.5)
        wife(g,540,1625,620,(((-17,-60),(-9,-54)),((17,-60),(9,-54))));book(g,540,1330,.95,op);g.glow(540,1200,330,LITE,.5*op)
        for q in range(6):
            d=((t-5.6)*.7+q/6)%1
            if t-5.6>q*.16 and b<1:g.circ(540+(q*67%240-120)*(1+d*.6),1190-d*320,9*(1-d)+3,GOLD,(1-d)*(1-b))
        if b>0:rezrain(g,t,6.75,210,870,800,1560,12,24,.75)
    elif i==2: # bukan awak, bukan anak, bukan orang lain
        stars(g,t);L=((8.75,230,0),(9.75,540,1),(10.75,850,2));b=eo((t-11.2)/.4);beam(g,540,160,520,1650,b)
        for q,(s,x,k) in enumerate(L):
            z=pop(t,(8.05,9.05,10.1)[q],.3);off=eo((t-s)/.25);fl=cl((t-11.1)/.45)**2
            with P(g,x,1250+fl*900,fl*(q-1)*.9,z*(1+.05*p*(1-off))):
                g.circ(0,14,150,INK,.3);g.circ(0,0,150,mix(CREAM,hx('8D94AE'),off));c.save();c.new_path();c.arc(0,0,140,0,2*pi);c.clip();g.circ(0,0,142,mix((hx('F6C6D2'),hx('FFE3A0'),hx('BFD6F6'))[q],hx('707896'),off*.6))
                if k==0:wife(g,0,330,440)
                elif k==1:kid(g,0,255,340)
                else:g.man(-60,300,370,shirt=BLUE);g.man(66,300,370,shirt=hx('8E5BC0'))
                c.restore();cross(g,0,0,92,cl((t-s+.1)/.25))
        if b>0:
            g.glow(540,1180,560,LITE,.55*b);rez(g,540,1190,120*pop(t,11.22,.4)*(1+.05*sin(t*6)),1,t);rezrain(g,t,11.3,120,960,1000,1650,12,20,1.0)
    elif i==3: # denyut nadi, rezeki belum habis
        g.glow(540,1180,640,hx('A6F0DC'),.4);bt=exp(-6*((t*1.25)%1));al=eo((t-14.6)/.3)
        def ecg(x):
            q=((x+0)/360)%1;return 1180-(230*exp(-((q-.5)/.022)**2)-110*exp(-((q-.56)/.022)**2)+46*exp(-((q-.36)/.05)**2)+52*exp(-((q-.76)/.06)**2))
        X=cl(u/1.5)*1200-40;pts=[(x,ecg(x+t*260)) for x in range(-40,int(X),6)]
        if len(pts)>1:g.line(pts,26,WHITE,.12);g.line(pts,12,CREAM)
        if pts:g.circ(*pts[-1],20,WHITE)
        r=pop(t,14.0,.4)*200*(1+.10*bt)
        if r>5:g.glow(540,1190,r*2.3,RED,.5);heart(g,540,1204,r+8,hx('8E2236'),shine=0);heart(g,540,1190,r,hx('F0505A'))
        if t>14.6:
            for q in range(2):z=((t-14.6)*1.25+q*.5)%1;g.ring(540,1190,210+240*z,9*(1-z),CREAM,.7*(1-z))
        if t>15.5:rezrain(g,t,15.45,90,990,840,1660,18,25,1.05)
    elif i==4: # awan fikiran: cerah lawan ribut
        dk=eo((t-18.95)/.35);ps=eo((t-19.75)/.4);g.glow(540,1200,650,hx('FF9FB4'),.4);ground(g,1610,hx('4E1230'));wife(g,300,1625,570,DOA if dk<.5 else (((-15,-58),(-13,-42)),((16,-62),(27,-70))))
        g.man(790,1625,590,d=-1,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),shirt=TEAL)
        if dk<1:
            z=pop(t,17.0,.4)
            with A(g,1-dk):
                [g.circ(320+q*24,1020-q*40,12+q*7,WHITE,z) for q in range(2)];cloud(g,440,915,.98*max(z,.01),WHITE);g.glow(440,915,220,GOLD,.6*z);rez(g,440,915,58*z,1,t)
        if dk>0:
            X=790+ps*620;cloud(g,X,960+10*sin(t*5),1.02*pop(t,18.95,.3),hx('3A1230'))
            for s,x in((19.1,720),(19.45,850)):
                if 0<t-s<.3:bolt(g,x,1090,1.2,1-(t-s)/.3)
            if t<19.85:
                for q in range(10):d=(t*2+q*.31)%1;g.line([(660+(q*61)%270,1040+d*200),(656+(q*61)%270,1072+d*200)],5,hx('E9B9C8'),(1-d)*dk)
            if ps>0:
                with P(g,430+ps*60,1215,0,1):[g.line([(q*42,-20),(q*42+26,0),(q*42,20)],10,CREAM,1-cl((t-20.2)*5)) for q in range(3)]
                heart(g,790,985,66*pop(t,19.95)*(1+.08*sin(t*9)),RED)
    elif i==5: # belajar agama
        stars(g,t,1,60,1400);ground(g,1610,hx('0C1432'));g.glow(540,1350,560,LITE,.4+.1*sin(t*3))
        # tingkap kubah
        c.new_path();c.move_to(210,1610);c.line_to(210,1130);c.curve_to(210,960,420,900,540,790);c.curve_to(660,900,870,960,870,1130);c.line_to(870,1610);c.close_path();g.col(hx('22336B'));c.fill_preserve();g.col(GOLD,.8);c.set_line_width(10);c.stroke()
        g.circ(700,1040,52,LITE);g.circ(722,1028,46,hx('22336B'))
        z=eo((t-20.5)/.4)
        with P(g,540,1625,0,1):
            g.path((-150,0),[(-160,-60,-90,-110,-58,-190),(58,-190),(90,-110,160,-60,150,0)],PURP);wf=560
            c.save();c.rectangle(-300,-700,600,470);c.clip();wife(g,0,70,wf,(((-17,-60),(-9,-52)),((17,-60),(9,-52))));c.restore()
        rehal(g,540,1540,1.0);book(g,540,1510,1.0,z);k=eo((t-22.5)/.4);g.glow(540,1400,200+190*k,LITE,.5+.3*k)
        for q in range(9):
            d=((t-21.5)*.55+q/9)%1
            if t-21.5>q*.12:rez(g,540+(q*83%360-180)*(.5+d*.8),1360-d*470,15*sin(pi*d)**.6,1,t+q)
    elif i==6: # duit sahaja? syiling berpusing jadi hati, rumah, anak
        g.glow(540,1230,640,hx('FFF6D6'),.8);tk=eo((t-24.95)/.4)
        if tk<1:
            for q in range(16):
                k=(t-23.45)*1.15-q*.075
                if k>0:d=k%1;X=60+(q*397)%960;(note if q%2 else (lambda g,x,y,r,k,a:coin(g,x,y,k*.42,cos(t*7+q))))(g,X+tk*(X-540)*1.6,800+d*980,sin(t*3+q)*.6,.72,1)
        fl=1;fc=0
        if t>24.95:
            a=(t-24.95);sp=(1-exp(-2.2*a))/2.2*13;fl=cos(sp);fc=1+int(a*2.1)%3 if a>.2 else 0
        g.circ(540,1610,210,hx('C96A2E'),.4,1,.12);k=2.55*pop(u+.2,0,.4)*(1+.04*e);Y=1250+12*sin(t*3);coin(g,540,Y,k,fl,'RM' if fc==0 else '')
        if fc:
            with P(g,540,Y,0,max(abs(fl),.04)*1.0,1):
                if fc==1:heart(g,0,0,120,RED)
                elif fc==2:house(g,0,150,.95,0)
                else:kid(g,0,175,360,(((-17,-72),(-22,-90)),((17,-72),(22,-90))),RED)
            for q in range(12):b=q*pi/6+t*.4;g.line([(540+300*cos(b),Y+300*sin(b)),(540+(340+16*(q%2))*cos(b),Y+(340+16*(q%2))*sin(b))],13,hx('A3203F'),tk)
    elif i==7: # hadiah rezeki turun dengan payung terjun
        g.glow(540,1200,650,hx('A6F0DC'),.4);beam(g,540,170,560,1650,.6);hill(g,1600,22,hx('083638'),t*0)
        for q,(x,yy,s,kk) in enumerate(((250,1030,26.62,1),(800,1000,26.95,2),(530,1290,27.2,0),(225,1430,27.55,3),(840,1400,27.8,4))):
            f=eo((t-s)/1.0)
            if t>s:
                X=x+16*sin(t*1.8+q);Y=yy-(1-f)*900+10*sin(t*2+q)
                with P(g,X,Y,.09*sin(t*1.8+q),1.0):
                    c.save();c.new_path();c.arc(0,-96,116,pi,2*pi);c.close_path();c.clip();[g.rr(-116+v*58,-220,58,130,1,(RED,CREAM)[v%2] if q%2 else (GOLD,CREAM)[v%2]) for v in range(4)];c.restore()
                    for v in(-112,-40,40,112):g.line([(v,-96),(v*.35,-6)],4,CREAM,.8)
                    g.circ(0,56,84,CREAM);g.ring(0,56,84,8,GOLD)
                    if kk==0:heart(g,0,58,46,RED)
                    elif kk==1:house(g,0,104,.33,0)
                    elif kk==2:bowl(g,0,48,.42,1,t,0)
                    elif kk==3:kid(g,0,116,120,co=CORAL)
                    else:book(g,0,100,.34)
    elif i==8:
        if t<34.0:
            stars(g,t);ground(g,1610,hx('0C1432'));g.glow(540,1300,540,hx('6E94E8'),.35);w1=sm((t-31.1)/.3);w2=sm((t-32.62)/.3)
            if w1<1:
                with A(g,1-w1):
                    wallet(g,540,1330,2.1*pop(u+.2,0,.4),.05*sin(t*22)*cl((t-29.9)*3)*cl((30.9-t)*3));
                    for q in range(5):
                        d=cl((t-29.9-q*.1)/.8)
                        if d<1:note(g,540+(q-2)*62+(q-2)*170*d,1130-330*d*d,(q-2)*.14+d*(q-2)*.4,1.0,1-d)
                    wallet(g,540,1330,2.1*pop(u+.2,0,.4),.05*sin(t*22)*cl((t-29.9)*3)*cl((30.9-t)*3))
                    if t>30.6:moth(g,560+110*sin(t*3),1080-40*sin(t*5),1.5*pop(t,30.6),t)
            if w1>0:
                with A(g,w1):
                    fa=1-.72*eo((t-31.95)/.5);g.man(300,1625,560,arms=(((-15,-60),(-14,-44)),((16,-62),(26,-66))),shirt=TEAL)
                    c.set_dash([26,18]);
                    for z,(X,Y,f) in enumerate(((760,1150,house),(760,1560,None))):
                        with A(g,fa):(house(g,X,Y,1.15,1,WHITE,hx('8E5BC0')) if f else car(g,X,Y,1.0,RED))
                    c.set_dash([])
                    if w2>0:
                        wife(g,150,1625,520*w2);kid(g,440,1625,290*pop(t,32.8,.3))
        else: # rumah yang tenang
            v=t-33.95;stars(g,t,1,70,1350);g.circ(800,900,72,LITE);g.circ(832,880,64,hx('20387A'));hill(g,1480,26,hx('16245A'),.4);ground(g,1590,hx('0C1432'));lit=eo((t-34.75)/.5);z=pop(v+.2,0,.4)
            house(g,540,1600,1.95*z,lit)
            for q in range(3):
                d=((t-34.7)*.55+q/3)%1
                if t>34.7:g.ring(540,1330,200+420*d,9*(1-d),LITE,.6*(1-d))
            rez(g,540,880+(1-eo((t-34.5)/.6))*-200,36*cl((t-34.5)*4),1,t);drift(g,t,540,930,5,hx('FFB3C2'),35.0,40) if t>35 else 0
    elif i==9: # dia pandang awak je
        g.glow(540,1250,640,hx('FF9FB4'),.4);ground(g,1610,hx('4E1230'));je=eo((t-39.7)/.35);mv=(t-35.56)
        for q in range(7):
            x=1250-((mv*230+q*250)%1750);y=930+110*(q%2)+10*sin(t*2+q)
            if t<40.4:ghost(g,x,y,74,.85*(1-je)*(.55 if t>38.3 else 1))
        hx0=330;st=mv*2.0 if je==0 else None
        with A(g,1):g.man(hx0,1625,600,walk=st,arms=(((-15,-60),(-14,-44)),((15,-62),(20,-52))) if je<.5 else (((-15,-60),(-14,-44)),((17,-66),(28,-70))),shirt=TEAL)
        wx=780+420*(1-eo((t-37.9)/.6));wife(g,wx,1625,565,(((-15,-58),(-13,-42)),((15,-58),(13,-42))) if je<.5 else (((-17,-64),(-27,-69)),((15,-58),(13,-42))))
        if t>38.4: # garis pandangan
            f=eo((t-38.5)/.5);y=1085;a=.35+.65*je;x1=375+(wx-425)*f
            for q in range(int((x1-375)/34)):g.circ(380+q*34+((t*60)%34),y+4,7,GOLD,a)
        if je>0:g.glow(wx,1150,360,LITE,.5*je);heart(g,555,960,100*pop(t,39.8)*(1+.1*sin(t*9)),RED);drift(g,t,555,930,7,hx('FFD9DF'),39.9,45)
    elif i==10: # memayungi keluarga
        g.glow(540,1300,560,hx('A6F0DC'),.35);ground(g,1610,hx('083638'));cloud(g,215,880,.72,hx('0A3B44'));cloud(g,865,870,.72,hx('0A3B44'))
        for q in range(54):
            d=(t*2.0+q*.173)%1;x=(q*157)%1140-30;y=880+d*760;top=1200-max(0,365**2-(x-520)**2)**.5
            if abs(x-520)<345 and y>top-20:continue
            g.line([(x,y),(x-6,y+42)],5,hx('BDE8FF'),.65)
        z=pop(u+.1,0,.4);umbrella(g,520,1190,1.12*z,.02*sin(t*3))
        g.man(430,1625,540,arms=(((-15,-60),(-14,-44)),((17,-60),(17,-66))),shirt=TEAL);wife(g,660,1625,500);kid(g,550,1632,270,(((-15,-60),(-14,-44)),((17,-70),(24,-84))))
        heart(g,520,960,46*pop(t,41.2),GOLD)
    elif i==11:
        g.glow(540,1230,640,hx('FFF6D6'),.8);ground(g,1610,hx('C96A2E'));s2=sm((t-45.12)/.25)
        if s2<1:
            with A(g,1-s2):
                j=abs(sin(t*5.2))*70*cl((t-42.9)*3);beam(g,540,150,400,1640,.9,WHITE);b=eo((t-43.0)/.4)
                kid(g,540,1625-j,470,(((-17,-72),(-23,-90)),((17,-72),(23,-90))) if b>.5 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))));rezrain(g,t,42.3,240,840,820,1400,8,22,.7)
                if t<43.95:g.man(200,1625,560,shirt=TEAL);wife(g,880,1625,530)
                else:tick(g,770,1180,2.0*pop(t,44.75))
        if s2>0:
            with A(g,s2):
                sh=7*sin(t*36);kid(g,300+sh*.5,1625,430,(((-17,-72),(-24,-86+5*sin(t*30))),((17,-72),(24,-86-5*sin(t*30)))),hx('E8584A'))
                for q in range(4):a=-.6-q*.62;g.line([(300+150*cos(a),1230+150*sin(a)),(300+(195+12*sin(t*30))*cos(a),1230+(195+12*sin(t*30))*sin(a))],12,hx('A3203F'))
                z=pop(t,45.95,.35);[g.circ(430+q*52,1165-q*52,14+q*8,WHITE,cl(z)) for q in range(2)];cloud(g,735,1010,1.05*max(z,.01),WHITE)
                burger(g,675,1010,.98*pop(t,46.35,.3));fries(g,865,1010,.92*pop(t,46.65,.3))
                if t>47.0:g.circ(885,1290,74*pop(t,47.0),WHITE);g.ring(885,1290,74*pop(t,47.0),12,hx('A3203F'));g.line([(885,1290),(885,1244)],10,INK);g.line([(885,1290),(855,1310)],10,INK)
    elif i==12: # melantak di rumah
        g.glow(540,1200,640,hx('FFF6D6'),.8);WD=hx('8A4A2C');ml=cl((t-49.1)*6);b=6*abs(sin(t*15))*ml
        g.line([(540,740),(540,830)],8,INK);g.poly([(440,900),(480,820),(600,820),(640,900)],hx('A3203F'));g.glow(540,930,260,WHITE,.5)
        ar=sin(t*15)*ml;kid(g,540,1840+b,720,(((-19,-62),(-16,-52+0)),((19,-62),(6+4*ar,-66-9*abs(ar)))))
        g.rr(90,1470,900,52,18,hx('A8623C'));g.rr(90,1512,900,18,8,WD);g.rr(120,1524,840,420,4,hx('F6E3BE'));[g.rr(120+q*168,1524,84,420,2,hx('E8785A'),.55) for q in range(5)]
        f=1-.9*cl((t-49.05)/.6);bowl(g,540,1380,1.12,f if ml else 1,t,1)
        for q,(x,s) in enumerate(((235,48.5),(845,48.75))):
            with P(g,x,1460,0,pop(t,s,.3)):
                g.circ(0,0,120,CREAM,1,1,.2);g.circ(0,-8,92,hx('E8DCC2'),1,1,.18)
                if q==0:g.circ(0,-18,74,WHITE,1,1,.34);g.circ(4,-28,28,hx('FFB52E'),1,1,.7)
                else:[g.circ(v*36,-22-8*(v==0),30,hx('B5602C'),1,1.1,.7) for v in(-1,0,1)]
        if ml:
            for q in range(8):
                d=((t-49.1)*2.4+q/8)%1;g.circ(540+(q-3.5)*80*d,1330-240*sin(pi*d),8,WHITE if q%2 else RED,1-d)
    elif i==13:
        g.glow(540,1060,460,LITE,.5);s2=sm((t-52.55)/.3)
        if s2<1:
            with A(g,1-s2):
                sy=1240-190*eo((t-50.0)/2);g.circ(700,sy,110,LITE)
                for q in range(9):hh=170+(q*97)%230;X=((q*150-(t-49.7)*60)%1350)-150;g.rr(X,1560-hh,120,hh+60,6,hx('126059'));[g.rr(X+22+v%2*46,1590-hh+v//2*56,26,30,4,GOLD,.55) for v in range(4)]
                ground(g,1600,hx('083638'));w=(t-49.74)*2.3;x=250+260*eo((t-49.7)/2.6)
                g.man(x,1625,600,walk=w,arms=(((-15,-60),(-12-5*sin(w*pi),-44)),((15,-60),(15,-42))),shirt=TEAL);g.rr(x+45,1360,130,100,14,hx('6E3F2C'));g.rr(x+84,1338,52,30,10,hx('4A2A20'));g.rr(x+100,1398,22,20,5,GOLD)
                rez(g,x+20,960+8*sin(t*3),44*pop(t,51.9),1,t)
        if s2>0:
            with A(g,s2):
                ground(g,1610,hx('083638'));jx=262;c.save();c.new_path();c.rectangle(jx-152,1200,304,404);c.clip()
                for q in range(9):
                    f=cl((t-52.75-q*.09)/.25);X=jx+(-84,2,86)[q%3]+(q//3)*9;Y=1575-(q//3)*36
                    if f>0:g.circ(X,Y-(1-f*f)*420,46,hx('B87A1E'),1,1,.42);g.circ(X,Y-10-(1-f*f)*420,46,GOLD,1,1,.42)
                c.restore();jar(g,jx,1615,1.0,0,t);g.c.set_dash([18,14]);g.line([(jx-146,1330),(jx+146,1330)],7,RED);g.c.set_dash([])
                cm=eo((t-54.35)/.4);f=1-.55*0
                with P(g,762,1625,0,1):
                    if cm>0:sofa(g,0,0,.6*pop(t,54.3,.35),hx('C95A6A'))
                    else:wallet(g,0,-150,1.2*pop(t,53.6,.3),0)
                if cm>0:
                    g.c.set_dash([20,16]);g.ring(762,1500,275,7,CREAM,.75);g.c.set_dash([])
                    txt(g,'?',762,1195+8*sin(t*4),130,GOLD)
    elif i==14: # rumah tangga yang cukup
        g.glow(540,1230,700,hx('FFF6D6'),.8);ground(g,1610,hx('C96A2E'));z=pop(u+.25,0,.45);lt=eo((t-57.95)/.4)
        with P(g,540,1620,0,z):
            g.poly([(-470,-520),(0,-850),(470,-520)],hx('A3203F'));g.rr(-410,-530,820,530,8,CREAM);g.rr(-410,-20,820,24,2,hx('B5602C'));g.glow(0,-330,420,GOLD,.55*lt)
            g.line([(0,-530),(0,-450)],7,INK);g.poly([(-60,-400),(-34,-454),(34,-454),(60,-400)],hx('2F8F8C'))
            g.rr(-350,-430,130,130,8,hx('9CC8F0'));g.line([(-285,-430),(-285,-300)],7,WHITE);g.line([(-350,-365),(-220,-365)],7,WHITE);g.rr(225,-430,120,100,8,hx('E8785A'));heart(g,285,-382,30,CREAM,shine=0)
            g.man(-250,-14,330,shirt=TEAL,arms=(((-15,-60),(-14,-44)),((16,-62),(25,-56))));wife(g,250,-14,310,(((-16,-60),(-25,-56)),((15,-58),(13,-42))));kid(g,0,-64,240,(((-17,-70),(-23,-88)),((17,-70),(23,-88))) if t>58.8 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))))
            g.rr(-170,-120,340,22,8,hx('8A4A2C'));[g.rr(X,-100,22,86,4,hx('8A4A2C')) for X in(-150,128)];bowl(g,0,-160,.42,1,t,1);[g.circ(X,-124,40,WHITE,1,1,.2) for X in(-110,110)]
        for q,(x,y) in enumerate(((175,1180),(905,1180),(540,905))):tick(g,x,y,1.5*pop(t,58.85+q*.16,.28))
    elif i==15:
        stars(g,t);ground(g,1610,hx('0C1432'));m=sm((t-60.98)/.25)*(1-sm((t-64.72)/.25))
        if m<1:
            with A(g,1-m):n=4 if t<62 else 5;jar(g,540,1615,1.75,n,t,60.4 if n==4 else 65.05);z=t-(60.75 if n==4 else 65.4);(g.ring(540,1300,300+260*z*2,12*(1-z*2),GOLD,1-z*2) if 0<z<.5 else 0)
        if m>0:
            with A(g,m): # tangga usaha: naik, tergelincir, cuba lagi
                sx=lambda q:85+q*138;sy=lambda q:1640-q*95
                for q in range(7):g.rr(sx(q)-69,sy(q),148,900,6,mix(hx('2B4B8F'),hx('5F86D8'),q/6));g.rr(sx(q)-69,sy(q),148,14,6,hx('8FB0F0'))
                rez(g,sx(6)+5,sy(6)-150+10*sin(t*3),64*(1+.06*sin(t*7)),1,t)
                K=[(61.0,0),(61.5,1),(62.0,2),(62.5,2),(62.9,3),(63.25,2),(63.7,3),(64.05,4),(64.45,5)];q=0;h=0
                for (a,pa),(b,pb) in zip(K,K[1:]):
                    if t>=a:f=sm((t-a)/(b-a)) if t<b else 1;q=pa+(pb-pa)*f;h=sin(pi*f)*(70 if pb>pa else 20 if pb<pa else 0)
                fall=1 if 62.9<t<63.3 else 0;x=sx(q);y=sy(q)-h
                g.man(x,y+4,400,walk=t*2 if not fall else None,lean=-.35 if fall else .14,arms=(((-16,-68),(-24,-82)),((16,-68),(26,-82))) if h>5 else (((-15,-60),(-14,-44)),((16,-62),(24,-58))),shirt=TEAL,pants=hx('3E4F86'))
                if 63.0<t<63.5:[g.line([(x-70-v*26,y-250+v*70),(x-110-v*26,y-265+v*70)],9,hx('FF9F8F')) for v in range(3)]
    elif i==16:
        if t<68.15: # tingkap ke luar sana
            g.glow(540,1230,640,GOLD,.3);ground(g,1610,hx('4A0A14'))
            for q in range(7):
                z=pop(t,66.85+q*.12,.3);x=(180,360,540,720,900,270,810)[q];y=1625 if q<5 else 1500
                if q in(5,6):continue
                ibu(g,x,y+30*(q%2),(400+30*(q%2))*max(z,.001),(PURP,BLUE,hx('2F8F8C'),hx('8E5BC0'),hx('C95A4A'))[q],(ROSE,CREAM,GOLD,hx('F6C6D2'),hx('CFE4FF'))[q],((-15,-60),(-5,-74)),((15,-60),(5,-74)))
                if z>.9:g.line([(x,y-470+30*(q%2)+d*8+18*sin(t*4+q)*0,) if 0 else (x-24+d*12,y-450-14*sin(d*1.6+t*7+q)) for d in range(5)],8,hx('FFB9A8'),.8)
            z=pop(u+.2,0,.35)*(1-eo((t-66.75)/.3))
            if z>.02:
                with P(g,540,1230,0,z):
                    g.rr(-330,-360,660,720,20,hx('8A3A22'));g.rr(-300,-330,600,660,8,hx('FFC27A'));[g.rr(-290+q*100,40-(q*83)%190,84,300+(q*83)%190,4,hx('A8261F')) for q in range(6)];g.circ(150,-190,60,CREAM);g.line([(0,-330),(0,330)],20,hx('8A3A22'));g.line([(-300,0),(300,0)],20,hx('8A3A22'))
        elif t<71.08: # suami narsis dan cermin
            v=t-68.15;g.glow(690,1180,480,GOLD,.45);ground(g,1610,hx('4A0A14'));na=eo((t-70.0)/.3)
            with P(g,770,1615,0,pop(v+.15,0,.35)):
                g.circ(0,-340,238,hx('C98A2A'),1,1,1.42);g.circ(0,-340,206,hx('BFE0F2'),1,1,1.46);g.rr(-150,-30,300,40,14,hx('8A5A1A'));c.save();c.translate(0,-340);c.scale(1,1.46);c.new_path();c.arc(0,0,206,0,2*pi);c.restore();c.save();c.clip()
                g.man(10,40,560,d=-1,arms=(((-15,-60),(-14,-44)),((17,-66),(8,-82))),shirt=hx('8E5BC0'));crown(g,10,-542+4*sin(t*6),1.0*pop(t,70.0,.3));g.poly([(-190,-560),(-130,-640),(140,-60),(60,0)],WHITE,.18);c.restore()
            g.man(380,1625,600,arms=(((-15,-60),(-14,-44)),((17,-66),(8,-84))),shirt=hx('8E5BC0'));crown(g,380,1012+4*sin(t*6),1.05*pop(t,70.0,.3))
            wife(g,120,1640,400,(((-15,-60),(-6,-72)),((15,-60),(6,-72))))
            if na>0:
                for q in range(6):d=((t-70)*1.1+q/6)%1;heart(g,430+300*d,1130-110*sin(pi*d)+10*q,26*sin(pi*d),hx('FFD98A'),1,0,0)
                for q in range(5):s=22*abs(sin(t*5+q*1.3));X,Y=((560,960),(985,980),(560,1420),(990,1400),(240,960))[q];g.line([(X-s,Y),(X+s,Y)],7,CREAM);g.line([(X,Y-s),(X,Y+s)],7,CREAM)
        else: # biawak hidup atas sofa
            v=t-71.08;g.glow(540,1250,640,GOLD,.4);ground(g,1590,hx('4A0A14'));z=pop(v+.15,0,.35);sofa(g,560,1620,1.12*z);bz=eo((t-71.95)/.3)
            if t<72.0:g.rr(300,1330,560,150,70,hx('E8B04A'),1);[g.line([(330+q*90,1340),(330+q*90,1470)],14,hx('C98A2A')) for q in range(7)];g.circ(320,1370,70,hx('E8B04A'));txt(g,'?',560,1440,120,INK)
            else:
                biawak(g,625,1430+(1-bz)*-60,1.0*pop(t,71.95,.35),t)
                for q in range(3):d=((t-72)*.6+q/3)%1;txt(g,'z',262-60*d,1220-230*d,60+50*d,CREAM,1-d)
            g.circ(890,1690,80,CREAM,1,1,.2);[g.circ(860+q*30,1676,18,hx('C97A3A')) for q in range(3)];wife(g,112,1655,430,(((-15,-60),(-6,-88)),((15,-60),(6,-88))))
    elif i==17: # kanta: pandangan gelap jadi terang
        f=eo((t-76.75)/.6);g.glow(540,1230,650,mix(hx('8A3060'),LITE,f),.5);R=345;cx,cy=540,1200
        g.line([(cx+R*.72,cy+R*.72),(cx+R*.72+190,cy+R*.72+190)],64,hx('5B3324'));g.line([(cx+R*.72+40,cy+R*.72+40),(cx+R*.72+190,cy+R*.72+190)],40,hx('8A5138'))
        c.save();c.new_path();c.arc(cx,cy,R,0,2*pi);c.clip();g.rr(100,800,900,900,0,hx('2A1030'));sk=5*sin(t*30)*hit(t,4)
        g.man(cx+sk,1600,640,shirt=hx('150A1C'),pants=hx('150A1C'));g.circ(cx+sk,1025,66,hx('150A1C'));dk=cl((t-74.6)*3)
        for s in(-1,1):g.poly([(cx+sk+s*12,1020),(cx+sk+s*44,1002),(cx+sk+s*38,1032)],RED,dk);g.poly([(cx+sk+s*30,972),(cx+sk+s*66,905),(cx+sk+s*62,990)],hx('150A1C'),dk)
        cloud(g,360,930,.7,hx('4A2050'),dk);cloud(g,730,930,.7,hx('4A2050'),dk)
        for s,x in((74.75,360),(75.1,730),(75.6,360)):
            if 0<t-s<.3:bolt(g,x,1040,1.1,1-(t-s)/.3)
        if f>0:
            c.save();c.new_path();c.arc(cx,cy,R*1.02*f,0,2*pi);c.clip();g.rr(100,800,900,900,0,hx('FFDDA0'));g.glow(cx,1000,520,WHITE,.8);g.man(cx,1600,640,arms=HOLD,shirt=TEAL);heart(g,cx,1262,60*(1+.1*sin(t*9)),RED);rezrain(g,t,76.9,240,840,840,1540,10,18,.8);c.restore()
        c.restore();g.ring(cx,cy,R,34,hx('E9B949'));g.ring(cx,cy,R-15,6,hx('FFE9A8'));c.new_path();c.arc(cx,cy,R-46,pi*1.1,pi*1.35);g.col(WHITE,.5);c.set_line_width(14);c.set_line_cap(1);c.stroke()
    elif i==18: # Maha Memberi: cahaya ke setiap rumah
        stars(g,t);k=eo((t-79.7)/.5);beam(g,540,200+100*k,560+200*k,1650,.6+.4*k);hill(g,1470,24,hx('16245A'),.8);ground(g,1600,hx('0C1432'))
        for q,(x,y,s,h) in enumerate(((190,1480,.62,78.9),(520,1465,.62,79.15),(870,1480,.62,79.4),(330,1620,.95,79.75),(745,1620,.95,80.05))):
            l=eo((t-h)/.3);house(g,x,y,s,l,mix(hx('8D94AE'),hx('F4DDBB'),l),(hx('B5483A'),hx('2F8F8C'),hx('8E5BC0'),hx('2F8F8C'),hx('B5483A'))[q])
            d=(t-h+.7)/.7
            if 0<d<1:rez(g,540+(x-540)*d,820+(y-330*s-820)*d*d,34,1,t)
            z=(t-h)/.5
            if 0<z<1:g.ring(x,y-150*s,60+160*z,9*(1-z),GOLD,1-z)
        if k>0:rezrain(g,t,79.9,80,1000,820,1400,12,16,.8)
    elif i==19: # qanaah: isteri dan balang yang penuh
        g.glow(540,1300,650,hx('A6F0DC'),.4);ground(g,1610,hx('083638'));n=5+int(cl((t-84.35)/1.1)*7.01);f=eo((t-82.95)/.5)
        beam(g,540,120,420,1640,.5*f);wife(g,540-250*f,1625,650-20*f,(((-15,-58),(-13,-42)),((15,-58),(13,-42))) if f<.4 else (((-15,-58),(-4,-60)),((17,-62),(10,-66))))
        if f>0:jar(g,720,1615,1.55*pop(t,82.95,.4),n,t)
        if 84.3<t<85.7:
            for q in range(7):
                d=(t-84.2-q*.157)/.3
                if 0<d<1:rez(g,720+(q%3-1)*50*d,780+330*d*d,34,1,t)
        if t>85.5:
            for q in range(2):d=((t-85.5)*.8+q*.5)%1;g.ring(720,1320,290+230*d,10*(1-d),LITE,.7*(1-d))
            drift(g,t,300,1000,5,hx('FFB3C2'),85.7,40)
    elif i==20: # yang tak ada lawan yang ada
        f=sm((t-88.25)/.4);g.glow(540,1230,640,mix(hx('B98AE0'),LITE,f),.4+.3*f);ground(g,1610,hx('1A0E2C'));X=-1080*f
        c.save();c.translate(X,0);wife(g,250,1625,540,(((-15,-58),(-13,-42)),((17,-66),(27,-80))))
        for q,(a,b) in enumerate(((720,1090),(830,1420),(560,1300))):
            z=pop(t,86.95+q*.18,.3);y=b+14*sin(t*3+q);g.circ(a,y,(150,140,105)[q]*z,WHITE,.10);g.c.set_dash([20,16]);g.ring(a,y,(150,140,105)[q]*z,7,hx('FF9F8F'),.8);g.c.set_dash([])
            with A(g,.5*cl(z)):(house(g,a,y+95,.62,0,hx('C9C0D6'),hx('8D8398')) if q==0 else car(g,a,y+40,.55,hx('A79DB5')) if q==1 else handbag(g,a,y+12,.55,hx('A79DB5')))
        cross(g,720,1250,190,cl((t-87.75)/.3));c.restore()
        c.save();c.translate(1080+X,0);beam(g,540,170,460,1640,.8*f);g.man(340,1625,590,arms=(((-15,-60),(-14,-44)),((16,-62),(20,-50))),shirt=TEAL);wife(g,740,1625,555);kid(g,545,1632,320,(((-17,-66),(-25,-78)),((17,-66),(25,-78))));heart(g,540,1000,88*pop(t,88.6)*(1+.09*sin(t*9)),RED);rezrain(g,t,88.3,180,900,830,1300,8,18,.9);c.restore()
    elif i==21: # senja, semuanya sementara
        sn=sm((t-91.6)/2.4);HZ=1430;sy=1130+330*sn;n=cl((t-92.6)/1.5);g.glow(540,sy,760,LITE,.75*(1-.5*n));g.circ(540,sy,170,hx('FFE7A0'));stars(g,t,n,50,1300)
        g.poly([(-90,HZ),(1170,HZ),(1170,2050),(-90,2050)],mix(hx('8C3A55'),hx('331540'),n))
        for q in range(8):w=(330-q*30)*(.85+.15*sin(t*2.5+q));g.rr(540-w/2,HZ+16+q*24,w,8,4,LITE,.55*(1-.6*n))
        ground(g,1600,hx('2A0F30'))
        g.man(350,1625,520,arms=(((-15,-60),(-14,-44)),((16,-60),(21,-46))),shirt=TEAL,back_view=1);kid(g,520,1628,290,(((-16,-66),(-23,-76)),((16,-66),(23,-76))));wife(g,680,1625,490)
        with P(g,680,1625,0,4.9):g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-66,12,-56,0,-52),(-12,-56,-15,-66,-11,-78),(-12,-88,-11,-101,0,-101)],ROSE)
        g.circ(350,1155,45,INK,1,.97,1.06)
        g.circ(520,1628-.90*290,.082*290*1.05,INK,1,.94,1.08)
        jar(g,900,1625,.62,12,t,None,.8+.6*pop(t,94.2))
        if t>91.6: # daun gugur
            for q in range(9):
                d=((t-91.6)*.33+q*.137)%1
                if (t-91.6)*.33+q*.137>.14*q:
                    with P(g,(q*173)%1000+80*sin(d*7+q),800+d*820,d*9+q,1):g.path((0,-26),[(24,-10,18,20,0,30),(-18,20,-24,-10,0,-26)],(hx('F2A03A'),hx('E4633A'),GOLD)[q%3],1-d*.4)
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
