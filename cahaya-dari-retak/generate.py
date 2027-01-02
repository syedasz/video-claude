"""Motion teks + imej ikut rentak lagu. python3 generate.py sheet [beat] | at <saat ...> | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=68.1;NF=2043
T0,BT=.837,.39498            # hentakan pertama, saat setiap beat (~152 BPM)
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
WHITE=(1,1,1);LITE=hx('FFE3A0');API=hx('FFB547');CLAY=hx('C9673F');CLAYD=hx('8E3F27');KAIN=hx('3E8C93');DAUN=hx('3F9A68')
PAL={'malam':('1F5163','081824',CREAM,hx('FFC766')),'biru':('2D6F86','0D2A3E',CREAM,hx('FFD27D')),'fajar':('FFE0B0','E98A68',hx('4A1D2B'),hx('B3323A')),
'hangat':('FFC879','D9633F',hx('3A1524'),hx('8F1F33')),'tanah':('7A3B33','2A1219',CREAM,hx('FFC766')),'hijau':('CFE8C4','5FA58A',hx('123B3A'),hx('B3432F')),'rumah':('3B4F7A','121A38',CREAM,hx('FFD27D'))}
# babak: bar mula (1 bar = 8 beat), palet, peralihan, tajuk, 'baris|baris'. * = ditekankan. Teks ditulis baharu, bukan lirik.
S=[(0,'malam',None,'GELAP','Malam ini aku berjalan|*tanpa *lampu.'),
(1,'biru','left','CARI','*Satu *cahaya kecil|pun sudah cukup.'),
(2,'fajar','up','FAJAR','Malam paling panjang|pun *ada *hujungnya.'),
(3,'hangat','iris','DAKAP','Hangatnya sampai,|walau *tak *kupinta.'),
(4,'malam','left','IKUT','*Selangkah dahulu.|Lepas itu, selangkah lagi.'),
(5,'tanah','left','KOSONG','Datang pun|dengan *tangan *kosong.'),
(6,'hijau','up','BEZA','Yang lain semua elok.|*Aku *tidak.'),
(7,'tanah','cut','PECAH','Ada hari|yang *pernah *jatuh.'),
(8,'biru','left','TUTUP','Kubalut kemas,|supaya *tiada *siapa *tahu.'),
(9,'rumah','up','SEGAN','Cahaya itu ada.|Aku yang *menyorok.'),
(10,'malam','left','SEPI','Bangku ini|muat untuk *dua.'),
(11,'biru','left','PINTU','Dari jauh kunampak:|ia *tak *berkunci.'),
(12,'hangat','iris','MASUK','Belum sempat mengetuk,|*sudah *dibuka.'),
(13,'rumah','left','JALAN','Sejauh mana pun,|*ada *jalan *balik.'),
(14,'hijau','left','SAMPAI','Lambat pun,|*tetap *disambut.'),
(15,'fajar','up','TUMBUH','Di tempat yang retak,|*ada *yang *bercambah.'),
(16,'tanah','iris','','Rupa-rupanya...|*dari *retak *itulah|*cahaya *keluar.'),
(18,'malam','left','KITA','Semua orang|*ada *retaknya.'),
(19,'rumah','iris','TERANG','Kongsikan dengan dia|yang *masih *mencari.')]
N=len(S);ST=[0]+[T0+BT*8*s[0] for s in S[1:]]
B=lambda t:(t-T0)/BT
def pulse(t,k=4):
    b=B(t);return exp(-k*(b%1)) if b>0 else 0
def pop(n,k,d=.7):return back((n-k)/d) if n>k else 0
on=lambda n,a,d=1.:sm((n-a)/d)
_b={}
def bg(i):
    k=S[i][1]
    if k not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/960,(y-1180)/1180),0,1)[...,None];a,b=[np.array(hx(q))*255 for q in PAL[k][:2]];o=np.zeros((H,W,4),np.uint8)
        o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(3).normal(0,3,(H,W,1)),0,255)[...,::-1];_b[k]=C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(o.tobytes()),W*4)
    return _b[k]
class P:
    def __init__(s,g,x,y,r=0,k=1,ky=None):s.g,s.a=g,(x,y,r,k,k if ky is None else ky)
    def __enter__(s):
        c=s.g.c;x,y,r,k,ky=s.a;f=lambda v:v if abs(v)>.001 else .001;c.save();c.translate(x,y);c.rotate(r);c.scale(f(k),f(ky))
    def __exit__(s,*_):s.g.c.restore()
# ---- alat lukisan
def ground(g,y,co):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co)
def hill(g,y,amp,co,ph=0,f=210):g.poly([(-90,2050)]+[(x,y+amp*sin(x/f+ph)) for x in range(-90,1190,20)]+[(1170,2050)],co)
def stars(g,t,a=1,n=50,y0=740,y1=1400):
    for q in range(n):g.circ((q*397)%1080,y0+(q*241)%(y1-y0),2+(q%4),CREAM,a*(.4+.35*sin(t*2+q*1.7)))
def halo(g,x,y,t,co=LITE,a=1,n=14,r=1900):
    for q in range(n):b=q*2*pi/n+t*.14;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.22),y+r*sin(b+.22))],co,.16*a)
def debu(g,x,y,t,n=12,w=260,h=520,co=LITE,a=1):
    for q in range(n):d=(t*.28+q*.137)%1;g.circ(x+((q*71)%11/5-1)*w+20*sin(d*6+q),y-h*d,5+q%3*2,co,a*sin(pi*d))
def kelip(g,x,y,t,r=11):g.glow(x,y,150+40*sin(t*6),API,.95);g.circ(x,y,r,CREAM)
RETAK=[[(9,-89),(5,-80),(13,-72),(8,-63),(18,-55),(12,-45),(18,-36),(13,-27)],[(13,-72),(21,-68),(25,-61)],[(18,-55),(27,-50),(29,-43)],[(12,-45),(5,-40),(7,-32)]]
LAIN=[[[(-20,-82),(-14,-74),(-21,-67),(-12,-60)],[(-21,-67),(-28,-62)]],[[(0,-30),(-6,-24),(2,-18),(-3,-12)],[(-6,-24),(-14,-26)]],[[(20,-76),(13,-68),(22,-62),(17,-52),(25,-44)]],[[(-29,-44),(-20,-38),(-25,-30),(-14,-24)],[(-20,-38),(-12,-37)]]]
def potong(L,f):
    """sebahagian garisan, f 0..1"""
    if f>=1:return L
    d=[((a[0]-b[0])**2+(a[1]-b[1])**2)**.5 for a,b in zip(L,L[1:])];r=sum(d)*f;o=[L[0]]
    for a,b,m in zip(L,L[1:],d):
        if r<=m:o.append((a[0]+(b[0]-a[0])*r/m,a[1]+(b[1]-a[1])*r/m));break
        o.append(b);r-=m
    return o
def badan(g):
    c=g.c;c.new_path();c.move_to(-15,-89);c.curve_to(-15,-80,-35,-76,-35,-50);c.curve_to(-35,-28,-24,-16,-19,-8);c.line_to(19,-8);c.curve_to(24,-16,35,-28,35,-50);c.curve_to(35,-76,15,-80,15,-89);c.close_path()
def balang(g,x,y,h,t,cahaya=1.,walk=None,lean=0,arms=None,retak=1.,corak=None,kain=0.,mata=(0,0),pejam=0.,co=CLAY,kaki=1,lompat=0,senyum=0):
    """balang tanah. (x,y)=tapak kaki, h=tinggi. cahaya 0..1 dalam retak, retak 0..1 panjang retak, kain 0..1 balutan, pejam 0..1 mata tertutup"""
    c=g.c;K=h/100;D=mix(co,INK,.42);ck=corak or RETAK
    if cahaya>0 and retak>0:g.glow(x,y-50*K,(95+6*sin(t*3))*K,API,.5*cahaya)
    with P(g,x,y-lompat,lean,K):
        if kaki:
            w=0 if walk is None else sin(walk*pi)
            for e in(-1,1):f=e*(9 if walk is None else 13*w);up=max(0,e*cos(walk*pi))*5 if walk is not None else 0;g.line([(e*8,-12),(f,-2-up)],5.4,D);g.line([(f,-2-up),(f+(5 if walk is not None else e*3),-2-up)],5.4,D)
        A=arms or (((-38,-44),(-37,-30)),((38,-44),(37,-30)))
        g.line([(-31,-58),*A[0]],5.2,D);g.circ(*A[0][-1],3.7,D)
        c.save();badan(g);g.col(co);c.fill_preserve();c.clip()
        g.path((8,-95),[(44,-90),(44,0),(0,0),(34,-22,30,-66,8,-95)],mix(co,INK,.22));g.path((-22,-76),[(-31,-66,-31,-46,-27,-36),(-26,-52,-25,-64,-22,-76)],mix(co,WHITE,.38),.8)
        for Y in(-77,-20):g.line([(-40,Y),(0,Y+4),(40,Y)],2,mix(co,INK,.3),.8)
        for j,L in enumerate(ck):
            q=cl(retak*1.5-(.35 if j else 0),0,1)
            if q<=0:continue
            M=potong(L,q);g.line(M,3.6,mix(co,INK,.65))
            if cahaya>0:g.line(M,8,API,.35*cahaya);g.line(M,2.9,LITE,cahaya);g.line(M,1.2,WHITE,cahaya)
        if kain>0:
            for j,(Y,r) in enumerate(((-66,-.16),(-52,.12),(-38,-.10))):
                q=cl(kain*3-j)
                if q>0:
                    c.save();c.translate(0,Y);c.rotate(r);g.rr(-46,-6.4,92*q,12.8,1,mix(KAIN,WHITE,.1*j));g.line([(-44,-3.4),(-44+88*q,-3.4)],.8,mix(KAIN,INK,.3));c.restore()
        c.restore()
        g.rr(-20,-96,40,9,4,mix(co,WHITE,.14));g.rr(-20,-90,40,3.4,1.6,mix(co,INK,.25))
        my=-51 if kain<.35 else -50;bk=.1 if (t+1.4)%3.1<.12 else 1
        for e in(-13,3):
            X=e+mata[0]*3;Y=my+mata[1]*3
            if kain>.34:g.circ(X,Y,6.4,CREAM)
            if pejam>.5 or bk<1:g.line([(X-3.6,Y),(X,Y+1.8),(X+3.6,Y)],1.7,INK)
            else:g.circ(X,Y,3.7,INK,1,1,1.15);g.circ(X+1.2,Y-1.5,1.2,WHITE)
        if senyum>.2:g.line([(-9+mata[0]*3+q*1.1,my+9+mata[1]*3+2.2*sin(q*pi/8)*senyum) for q in range(9)],1.7,INK)
        g.line([(31,-58),*A[1]],5.2,mix(D,co,.25));g.circ(*A[1][-1],3.7,mix(D,co,.25))
def rumah(g,x,y,k,lit=1,buka=0):
    with P(g,x,y,0,k):
        g.glow(0,-90,330,LITE,.55*lit);g.rr(-150,-200,300,200,4,hx('E9D3B4'));g.poly([(-196,-190),(0,-345),(196,-190)],hx('A94A3A'));g.rr(-36,-126,72,126,4,LITE if buka else hx('6B3526'))
        if buka:g.poly([(-36,-126),(-70,-112),(-70,10),(-36,0)],hx('6B3526'))
        for X in(-122,68):g.rr(X,-142,54,56,4,mix(hx('3A4468'),LITE,lit));g.line([(X+27,-142),(X+27,-86)],4,hx('B98F6A'))
UP=(((-41,-66),(-46,-84)),((41,-66),(46,-84)));TUTUPM=(((-36,-40),(-14,-36)),((36,-40),(14,-36)));BUKA=(((-44,-50),(-54,-60)),((44,-50),(54,-60)))
def pintu(g,x,y,k,buka,t):
    """pintu lengkung, buka 0..1"""
    with P(g,x,y,0,k):
        c=g.c
        def lengkung(w,h):c.new_path();c.move_to(-w,0);c.line_to(-w,-h);c.arc(0,-h,w,pi,2*pi);c.line_to(w,0);c.close_path()
        g.glow(0,-150,380,LITE,.35+.6*buka);lengkung(112,190);g.col(hx('6F4A3A'));c.fill();lengkung(90,190);g.col(mix(API,LITE,.7));c.fill_preserve();c.save();c.clip();g.glow(0,-120,200,WHITE,.9)
        c.restore();s=1-.86*buka
        c.save();c.translate(-90,0);c.scale(max(s,.02),1);c.translate(90,0);lengkung(90,190);g.col(hx('2F7077'));c.fill()
        for X in(-45,0,45):g.line([(X,-8),(X,-262+abs(X)*.35)],4,hx('1D4C55'))
        g.circ(66,-130,9,GOLD);c.restore()
def art(i,g,t,n):
    c=g.c;p=pulse(t);j=-10*abs(sin(B(t)*pi))
    if i==0: # berjalan dalam gelap
        stars(g,t,.5,34);hill(g,1480,50,hx('123A4A'),t*.05,190);hill(g,1590,34,hx('0C2836'),1+t*.09,240);ground(g,1690,hx('061019'))
        for q in range(6):X=(q*260-t*150)%1560-240;g.line([(X,1700),(X,1560-q%3*40)],14,hx('04101A'));g.line([(X,1610),(X+46,1560)],9,hx('04101A'))
        balang(g,520,1735+j*.5,640,t,.28,B(t),.03*sin(B(t)*pi),(((-40,-50),(-46,-58)),((42,-52),(54,-56))),mata=(.9,.2))
    elif i==1: # satu cahaya jauh
        stars(g,t,.25,24);L=(800,930);k=.5+.5*on(n,1);g.glow(*L,420*k+40*p,API,.9);g.circ(*L,20+8*p,CREAM)
        for q in range(4):b=q*pi/2+pi/4;r=54+30*p;g.line([(L[0]+r*cos(b),L[1]+r*sin(b)),(L[0]+(r+46)*cos(b),L[1]+(r+46)*sin(b))],8,LITE,.8)
        hill(g,1560,70,hx('164B5E'),.4,200);hill(g,1680,26,hx('0A2232'),2,260);balang(g,350,1760,620,t,.3+.3*on(n,2),None,.05*on(n,1),(((-38,-44),(-37,-30)),((42,-62),(48,-62-18*on(n,2)))),mata=(1,-1.1))
    elif i==2: # fajar terbit
        v=on(n,0,6);Y=1560-430*v;halo(g,540,Y,t,WHITE,1.1*v);g.glow(540,Y,620,WHITE,.8);g.circ(540,Y,190+10*p,hx('FFF3CF'));g.circ(540,Y,160+10*p,hx('FFD36B'))
        hill(g,1540,60,hx('E0785C'),.8,180);hill(g,1640,44,hx('B34F4D'),2.4,230);hill(g,1740,20,hx('6E2A3B'),.3,280)
        for q in range(5):X=(q*230+n*46)%1250-90;Y2=900+q*58+12*sin(t*3+q);f=16*sin(t*8+q);g.line([(X-30,Y2-f),(X,Y2),(X+30,Y2-f)],7,hx('6E2A3B'))
        balang(g,540,1800,430,t,.5,mata=(0,-1.2),senyum=1,arms=UP if n>4 else None)
    elif i==3: # cahaya mendakap
        g.glow(540,1290,760,WHITE,.8);halo(g,540,1290,t,WHITE,.9)
        for q in range(5):
            f=on(n,.3+q*.6,3.5);R=300+q*52;a0=-pi/2+q*1.25;L=[(540+R*cos(a0+z*.09)*(1+.02*sin(t*2+q)),1300+R*.98*sin(a0+z*.09)) for z in range(int(2+48*f))];g.line(L,44-q*3,(hx('FFF1C4'),hx('FFD978'),hx('FFE9AE'),hx('FFC45C'),WHITE)[q],.85)
        balang(g,540,1590+6*sin(t*2),620,t,.8,lean=.03*sin(B(t)*pi/2),pejam=on(n,2),senyum=1,arms=TUTUPM if n>2 else None,kaki=0)
    elif i==4: # jejak cahaya
        stars(g,t,.5,34);g.poly([(-90,1560),(1170,1420),(1170,2050),(-90,2050)],hx('0B2735'))
        X=200+76*max(n,0);f=lambda x:1650-(x-200)*.11
        for q in range(-1,int(n)+1):x=200+76*q;g.glow(x,f(x)+22,80,API,.8);g.circ(x,f(x)+22,24,LITE,1,1,.4)
        balang(g,X,f(X)+18+j,520,t,.5,n,.03,BUKA,mata=(1,-.4));kelip(g,X+215+18*sin(t*2.3),f(X)-420+36*sin(t*3.1),t,14)
    elif i==5: # tangan kosong
        g.glow(540,1400,600,hx('E08A5A'),.4);v=pop(n,.6,1);g.c.save();g.circ(540,1740,360,INK,.35,1,.13);g.c.restore()
        A=(((-46,-46),(-37-21*v,-34-16*v)),((46,-46),(37+21*v,-34-16*v)));balang(g,540,1740,800,t,.45,arms=A,mata=(0,.9),lean=.025*sin(B(t)*pi/2))
        for e in(-1,1):
            X,Y=540+e*8*58,1740-8*50
            if n>2:
                for q in range(3):b=-pi/2+(q-1)*.6;r=60+10*p;g.line([(X+r*cos(b),Y+r*sin(b)),(X+(r+42)*cos(b),Y+(r+42)*sin(b))],9,hx('FFC766'),on(n,2+q*.5,.3))
    elif i==6: # rak balang elok
        for Y in(1240,1700):g.rr(60,Y,960,34,8,hx('7C4B33'));g.rr(60,Y+34,960,12,4,hx('4F2C20'))
        CO=(hx('E8D7B8'),hx('2F7F86'),hx('E3A23A'),hx('E8D7B8'),hx('2F7F86'))
        for q,(X,Y) in enumerate(((220,1242),(540,1242),(860,1242),(230,1702),(850,1702))):balang(g,X,Y,370,t,0,retak=0,co=CO[q],mata=((540-X)/320*on(n,4),.3*on(n,4)) if Y>1300 else ((540-X)/400*on(n,4),on(n,4)),kaki=0,lompat=10*p if q%2 else 0,senyum=1-on(n,4))
        v=back(cl((n-1.6)/1.2));balang(g,540,1702+380*(1-v),370,t,.35+.5*on(n,4),kaki=0,mata=(0,1),lean=.04*sin(t*16)*(1-on(n,3,2)))
    elif i==7: # retak dari dekat
        v=(int(max(n,0))+eo((n%1)*2.5))/8 if n>0 else 0;s=12*exp(-6*(n%1)) if n>0 else 0
        with P(g,540+s*sin(t*70),1290+s*cos(t*57),0,1.0):balang(g,-60,1010,1500,t,.15+.3*v,retak=.08+.9*v,mata=(.8,.4) if n<6 else (0,1),kaki=0,pejam=n%1<.25 and n>0)
        for q in range(8):
            if n>q:
                d=(n-q)*.9
                if d<2:g.poly([(690+(q%3-1)*90+(q*67%7-3)*60*d+a,1090+q*70+620*d*d+b) for a,b in((-16,-8),(14,-14),(8,16))],CLAYD,1-d/2)
    elif i==8: # balut dengan kain
        ground(g,1730,hx('0A2232'));v=on(n,.5,5);balang(g,540,1770,820,t,.7*(1-.55*v),kain=v,mata=(.9*cos(n*1.6),.1),arms=TUTUPM if n<5.5 else None,lean=.05*sin(n*pi)*(n<5.5))
        for q in range(3):
            if 0<cl(v*3-q)<1:f=cl(v*3-q);Y=1770+8.2*(-66+q*14);X=540+8.2*(-36+72*f);g.line([(X,Y),(X+90,Y-50+20*sin(t*9)),(X+190,Y-20+30*sin(t*9+1))],70,mix(KAIN,WHITE,.1*q))
    elif i==9: # menyorok dalam kotak
        g.glow(540,1560,560,API,.22+.2*p);ground(g,1700,hx('0D1330'));v=on(n,1.5,1.2)*(1-on(n,5.5,.8));Y=1700-60-130*v
        balang(g,540,1740,520,t,.9,retak=1,mata=(.7*sin(t*1.3),.3),kaki=0)
        with P(g,540,Y,-.10*v,1):
            g.rr(-300,-560,600,560,10,hx('B98552'));g.poly([(-300,-560),(300,-560),(250,-620),(-250,-620)],hx('D3A06A'));g.rr(-46,-560,92,190,0,hx('E6C48F'));g.line([(-220,-120),(-120,-120)],12,hx('8A5E36'));g.line([(-220,-90),(-150,-90)],12,hx('8A5E36'))
        for q in range(7):b=pi*(.06+q*.147);g.line([(540+330*cos(b)*1.0,1735+60*sin(b)),(540+(480+50*p)*cos(b),1735+(150+30*p)*sin(b))],12,LITE,.55)
    elif i==10: # bangku, hujan
        g.poly([(770,960),(900,960),(1120,1760),(330,1760)],LITE,.13);ground(g,1730,hx('06131D'));g.line([(860,1740),(860,930),(800,900)],18,hx('06131D'));g.glow(810,930,300,LITE,.9);g.poly([(750,950),(870,950),(840,895),(780,895)],hx('2B4956'));g.circ(810,952,24,CREAM,1,1,.6)
        for X in(200,800):g.rr(X,1590,26,140,4,hx('3C2A22'))
        g.rr(140,1400,760,36,8,hx('8A5A3C'));g.rr(140,1460,760,36,8,hx('75492F'));balang(g,350,1620,400,t,.45,kain=.0,mata=(1,.5),kaki=0);g.rr(120,1572,800,38,8,hx('A26C48'))
        for e in(-1,1):X=350+e*36;g.line([(X,1600),(X,1672+14*sin(B(t)*pi/2+e))],21,mix(CLAY,INK,.42))
        for q in range(46):X=(q*173+t*90)%1180-50;Y=740+(q*307+t*1500)%1000;g.line([(X,Y),(X-10,Y+54)],4,hx('A9D3E0'),.42)
        for q in range(6):d=(t*1.9+q*.17)%1;X=100+(q*331)%900;g.c.save();g.c.translate(X,1780+q*18);g.c.scale(1,.3);g.ring(0,0,10+54*d,5,hx('A9D3E0'),.6*(1-d));g.c.restore()
    elif i==11: # pintu dari jauh
        stars(g,t,.5,30);hill(g,1430,40,hx('123B50'),1.2,230);z=1+.05*n
        for q in range(7):w=150+q*52;Y=1440+q*48;g.rr(560-w,Y,2*w,50,6,mix(hx('1A4A5E'),API,.42*(1-q/7)));g.rr(560-w,Y+36,2*w,14,4,hx('0A2232'))
        pintu(g,560,1442,1.55,.16+.16*on(n,2,2)+.03*p,t);g.poly([(530,1442),(600,1442),(800,1960),(420,1960)],LITE,.20+.1*p);balang(g,250,1830,480,t,.5,mata=(1,-.9),lean=.04*on(n,3))
    elif i==12: # pintu terbuka
        v=back(cl((n-.4)/1.5));halo(g,540,1180,t,WHITE,1.3*v);ground(g,1690,hx('A83F33'));g.poly([(330,1690),(750,1690),(1010,2000),(70,2000)],LITE,.55*v);pintu(g,540,1692,2.75,.08+.9*v,t)
        balang(g,540,1800+j*(n>3),520,t,.9,lompat=70*abs(sin((n-1.2)*pi))*(1.2<n<2.2),arms=UP if n>1.2 else (((-38,-44),(-37,-30)),((42,-60),(34,-76))),mata=(0,-.8),senyum=on(n,1.5));debu(g,540,1600,t,14,300,640,WHITE)
    elif i==13: # jalan berliku, lampu menyala satu demi satu
        stars(g,t,.6,30,740,1000);rumah(g,620,1060,.5,.5+.5*on(n,7,.4),1);g.poly([(-90,2050),(-90,1120)]+[(x,1085+34*sin(x/170+1)) for x in range(-90,1190,20)]+[(1170,2050)],hx('1B2A52'))
        F=lambda u:(560+60*(1-u)+300*sin(u*6.6)*u**.6,1090+800*u);L=[F(q/60) for q in range(61)]
        for (a,b),(d,e),q in zip(L,L[1:],range(60)):g.line([(a,b),(d,e)],20+150*(q/60),hx('D9B98A'))
        for q in range(8):
            u=1-(q+.6)/8.6;X,Y=F(u);k=.35+.9*u;o=on(n,q,.25);e=1 if q%2 else -1;X+=e*(30+125*u);g.line([(X,Y),(X,Y-150*k)],9*k,hx('0B1230'))
            if o:g.glow(X,Y-165*k,190*k,API,.95*o)
            g.rr(X-20*k,Y-195*k,40*k,52*k,8*k,mix(hx('4A5578'),LITE,o))
        u=1-.07-.085*max(n,0);X,Y=F(max(u,.15));balang(g,X,Y+10,90+270*max(u,.15),t,.7,n,.03*sin(n*pi),mata=(.3,-1))
    elif i==14: # disambut
        g.glow(250,1350,560,WHITE,.6);rumah(g,310,1660,1.75,1,1);ground(g,1655,hx('2F7A66'));v=on(n,0,4.5);X=960-330*v;w=n<4.5
        for q,(x,h,co) in enumerate(((180,300,hx('E3A23A')),(400,340,hx('2F7F86')))):balang(g,x,1760+q*20,h,t,.9,corak=LAIN[q],co=co,arms=UP,lompat=26*abs(sin(B(t)*pi+q)),mata=(1,-.2),senyum=1)
        balang(g,X,1830,470,t,.8,n if w else None,.03*sin(n*pi)*w,mata=(-1,-.1),senyum=on(n,4),arms=UP if n>5 else None,lompat=30*abs(sin(B(t)*pi))*(n>5))
        for q in range(16):
            if n>4.5:d=(n-4.5)/4;g.circ(540+(q*137%17/8-1)*560,840+(q*53%9)*40+620*d,10,(API,hx('B3432F'),WHITE,KAIN)[q%4],1-d*.6)
    elif i==15: # tumbuh dari retak
        g.glow(540,1300,640,WHITE,.8);ground(g,1740,hx('B34F4D'));balang(g,470,1790,780,t,.75,mata=(1,-.7),senyum=on(n,4));v=on(n,.3,5)
        K=7.8;ax,ay=470+18*K,1790-55*K;T=[(ax+130*sin(z/30*1.5)*1.3+12*sin(t*1.6)*(z/30)**2,ay-420*(z/30)) for z in range(31)];M=potong(T,v);g.line(M,17,DAUN)
        for q,(u,e) in enumerate(((.28,1),(.46,-1),(.64,1),(.8,-1))):
            s=pop(v*8,u*8)
            if s>.01:
                with P(g,*T[int(u*30)],(-.5 if e>0 else .5)+.08*sin(t*2+q),s*e,s):g.path((0,0),[(30,-54,110,-54,140,-10),(100,20,40,24,0,0)],mix(DAUN,WHITE,.12*(q%2)))
        s=pop(n,5.2,1)
        if s>.01:
            with P(g,*T[-1],.1*sin(t*2),s*(1+.05*p)):
                for q in range(7):b=q*2*pi/7;g.circ(50*cos(b),50*sin(b),36,hx('FFF6E2'))
                g.circ(0,0,32,API)
    elif i==16: # bilik gelap: retak memancar jadi bintang di dinding
        v=on(n,6,2);z=on(n,0,6);O=(540+8*18,1740-8*55);g.col(INK,.35*(1-v));c.paint();ground(g,1730,hx('1A0B12'))
        for q in range(15):
            b=-pi*.5+(q-7)*.33;a=(.10+.26*v)*(.7+.3*sin(t*1.7+q*2))*on(n,1+q%5*.5)
            g.poly([(O[0]-60,O[1]),(O[0]+1900*cos(b),O[1]+1900*sin(b)),(O[0]+1900*cos(b+.11),O[1]+1900*sin(b+.11))],LITE,a)
        for q in range(34):
            k=pop(n,7+q*.2,.6);X=50+(q*283)%990;Y=800+(q*197)%760
            if k>.01 and not(300<X<800 and Y>980):s=(13+q%4*6)*k*(1+.25*p*(q%2));g.glow(X,Y,s*4,API,.6);g.poly([(X+s*(1 if w%2==0 else .36)*cos(w*pi/4+t*.15),Y+s*(1 if w%2==0 else .36)*sin(w*pi/4+t*.15)) for w in range(8)],CREAM)
        balang(g,540,1770,800,t,.25+.75*on(n,2,5),pejam=n<5,mata=(0,-1.1),arms=BUKA if n>7 else None,senyum=on(n,7))
    elif i==17: # semua ada retak
        ground(g,1700,hx('061019'));stars(g,t,.3,20,740,960);g.rr(50,1412,980,40,8,hx('6B4636'));g.rr(50,1452,980,10,4,hx('3E271D'))
        for q,(X,Y,h,co,m) in enumerate(((200,1414,330,hx('2F7F86'),1),(540,1414,370,hx('E3A23A'),2),(880,1414,330,hx('E8D7B8'),3),(200,1810,400,hx('8C5A86'),3),(880,1810,400,hx('5F8F5A'),0))):
            o=on(n,[1,2,3,4,5][q],.35);balang(g,X,Y,h,t,o*.95,corak=LAIN[m],co=mix(co,INK,.35*(1-o)),mata=((540-X)/360,.2),lompat=24*abs(sin(B(t)*pi))*(n>6),senyum=o,pejam=o<.5)
        balang(g,540,1850,500,t,1,lompat=24*abs(sin(B(t)*pi))*(n>6),senyum=1,mata=(.9*sin(n*.8),-.3),arms=UP if n>6 else None)
    else: # malam penuh cahaya kecil menuju rumah
        stars(g,t,.8,50,740,1150);rumah(g,800,1180,.62,1,1)
        for l,(Y,a,co,ph,f) in enumerate(((1200,40,'263A68',.2,210),(1370,46,'1C2C55',2.1,190),(1560,40,'131F42',4.0,230))):
            hill(g,Y,a,hx(co),ph,f)
            for q in range(5+(2-l)):
                k=on(n,.5+l*1.3+q*.55,.5);X=(90+q*(900/(4+2-l))+l*40+n*6*(l+1))%1180-40
                if k>.01:balang(g,X,Y+a*sin(X/f+ph)+16+l*26,(95,140,200)[l]*k,t+q,1,n+q*.5,corak=([RETAK]+LAIN)[(q+l)%5],co=(CLAY,hx('2F7F86'),hx('E3A23A'),hx('E8D7B8'),hx('8C5A86'))[(q*2+l)%5],mata=(.8,-.5))
        ground(g,1780,hx('0A122B'));balang(g,300+14*min(n,9),1850,430,t,1,n if n<9 else None,.02*sin(n*pi)*(n<9),mata=(1,-.5) if n<10 else (0,0),senyum=1,arms=(((-38,-44),(-37,-30)),((44,-60),(50,-82+6*sin(t*7)))) if n>9 else None)
def words(i,g,t,n):
    c=g.c;_,k,_,T,sub=S[i];co,em=PAL[k][2:];dk=co!=CREAM;y=250;m=n if i else n+5.5
    if T:
        c.select_font_face('Lora',0,1);c.set_font_size(100);ws=[c.text_extents(z)[4] for z in T];sp=6;s=min(250,100*880/(sum(ws)+sp*(len(T)-1)));c.set_font_size(s);ws=[w*s/100 for w in ws];x=540-(sum(ws)+sp*(len(T)-1))/2;y=430
        for q,(z,w) in enumerate(zip(T,ws)):
            f=(m+.35-q*.16)/.8 if i else 1
            if f>0:
                b=-16*max(0,sin((B(t)-q*.35)*pi))*(.35+.65*ENV[min(len(ENV)-1,int(t*FPS))])
                with P(g,x+w/2,y+b+(1-eo(f))*90,(1-eo(f))*.25*(-1)**q,.6+.4*back(f)):
                    if not dk:g.col(INK,.3*cl(f*3));c.move_to(-w/2+5,8);c.show_text(z)
                    g.col(em,cl(f*3));c.move_to(-w/2,0);c.show_text(z)
            x+=w+sp
        y+=70
    L=[q.split() for q in sub.split('|')];big=not T;j=0
    for l in L:
        c.select_font_face('Poppins',0,1);sz=104 if big else 62;c.set_font_size(sz);ws=[c.text_extents(q.lstrip('*'))[4] for q in l];sp=sz*.3;tw=sum(ws)+sp*(len(l)-1);q_=min(1,930/tw);sz*=q_;sp*=q_;ws=[w*q_ for w in ws];x=540-(sum(ws)+sp*(len(l)-1))/2;y+=sz*1.3
        for q,w in zip(l,ws):
            f=(m-((1.2+j*1.15) if big else (1+j*.45)))/.5;j+=1
            if f>0:
                with P(g,x+w/2,y+(1-eo(f))*26,0,.8+.2*back(f)):
                    z=q.lstrip('*');c.select_font_face('Poppins',0,1);c.set_font_size(sz)
                    if not dk:g.col(INK,.35*cl(f*2));c.move_to(-w/2+3,4);c.show_text(z)
                    g.col(em if q[0]=='*' else co,cl(f*2));c.move_to(-w/2,0);c.show_text(z)
            x+=w+sp
def scene(g,i,t):
    c=g.c;n=B(t)-8*S[i][0];c.set_source_surface(bg(i));c.paint();b=B(t);z=1.015+.0035*max(n,0)+(.012*exp(-5*(b%2)) if b>0 else 0);c.save();c.translate(540,1350);c.scale(z,z);c.translate(-540,-1350);art(i,g,t,n);c.restore();words(i,g,t,n)
def frame(c,t):
    g=G(c);i=max(q for q in range(N) if t>=ST[q]-1e-6);u=t-ST[i];m=S[i][2];T=.3
    if i and u<T and m!='cut':
        f=sm((u+.02)/T);ex=ST[i]-.001
        if m=='iris':scene(g,i-1,ex);c.save();c.new_path();c.arc(540,1300,1550*f,0,2*pi);c.clip();scene(g,i,t);c.restore()
        else:
            X,Y={'left':(-W,0),'up':(0,-H)}[m]
            for j,tt,q in((i-1,ex,f),(i,t,f-1)):c.save();c.translate(X*q,Y*q);c.rectangle(0,0,W,H);c.clip();scene(g,j,tt);c.restore()
    else:scene(g,i,t)
    if t>DUR-1:g.col((0,0,0),cl((t-DUR+1)/.95)*.9);c.paint()
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='cuts':print(*[int(np.ceil(b*FPS-1e-6)) for b in ST],NF)
    elif sys.argv[1] in('sheet','at'):
        os.makedirs('st',exist_ok=True);k=float((sys.argv[2:] or [6])[0])
        for t in (map(float,sys.argv[2:]) if sys.argv[1]=='at' else [T0+BT*(8*b[0]+k) for b in S]):frame(c,t);s.write_to_png(f'st/{t:05.2f}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
