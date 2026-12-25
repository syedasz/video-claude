"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=53.5;NF=1605
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'rumah',None,[(.03,1.41,'Di sebuah|*meja *makan,')]),
(1.66,'senja','up',[(1.82,2.85,'seekor|*ikan *goreng'),(2.87,4.27,'sudah pun|terbahagi *dua.')]),
(4.74,'tenang','left',[(4.89,6.25,'Bahagian yang|*kurang *tulang'),(6.27,7.64,'diletakkan di|pinggan *isteri.')]),
(8.08,'marah','left',[(8.24,8.96,'Di sebelahnya,'),(9.31,11.05,'si isteri pula|sedang|*mengasingkan'),(11.07,12.5,'*sambal|kegemaran|*suami')]),
(12.5,'rumah','left',[(12.55,14.34,'sebelum|*anak-anak|menghabiskannya.')]),
(15.42,'sayang','iris',[(16.03,17.28,'Begitulah|*indahnya'),(17.3,18.95,'apabila|*kedua-duanya'),(18.97,20.0,'terbiasa|memikirkan'),(20.02,21.14,'*keselesaan|pasangan.')]),
(21.68,'tahu','left',[(21.83,22.73,'Selesai|*makan,'),(23.07,24.34,'seorang|membasuh|*pinggan,'),(24.55,25.93,'seorang lagi|mengelap|*meja.')]),
(26.34,'tenang','left',[(26.48,27.59,'Kerja *cepat|selesai'),(27.77,28.7,'dan masih|ada *masa')]),
(28.72,'senja','up',[(28.77,29.95,'untuk duduk|*bersama'),(29.97,31.1,'menikmati|secawan *teh.')]),
(32.6,'resah','iris',[(32.77,33.35,'Cuba|*perhatikan'),(33.37,34.35,'satu perkara|*kecil'),(34.37,36.05,'yang selalu|dilakukan'),(36.07,37.36,'pasangan kita|*setiap *hari.')]),
(37.86,'malam','left',[(38.02,38.6,'Malam *ini,'),(39.0,40.05,'*ambil *alih|tugas itu'),(40.07,41.34,'sebelum dia|sempat *bangun.')]),
(41.78,'tahu','left',[(41.93,43.25,'Mungkin dengan|*membasuh'),(43.27,44.72,'beberapa|biji *pinggan|sahaja,')]),
(44.93,'sayang','iris',[(45.08,46.15,'kita sudah|*menghadiahkan'),(46.17,47.1,'kepadanya|*sesuatu'),(47.12,48.91,'yang sangat|dia *perlukan|hari ini.')]),
(49.38,'malam','up',[(49.55,50.48,'Sedikit *masa'),(50.66,51.22,'untuk|*berehat.')])]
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
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def periuk(g,x,y,k,t):
    with P(g,x,y,0,k):[g.line([(q*30+8*sin(t*4+q+v),-60-v*15) for v in range(5)],8,WHITE,.6) for q in(-1,0,1)];g.rr(-84,-40,168,110,26,hx('8FA6D9'));g.rr(-94,-50,188,24,12,hx('6F86BD'));g.circ(0,-58,13,INK);[g.rr(s*104-20,-20,40,18,8,INK) for s in(-1,1)]
def bakul(g,x,y,k):
    with P(g,x,y,0,k):[g.rr(X,Y,96,54,20,c_) for X,Y,c_ in((-84,-62,BLUE),(-6,-70,ROSE),(-46,-96,GOLD))];g.path((-104,-26),[(104,-26),(84,74),(-84,74)],hx('E9C48E'));[g.line([(-90+q*4,-4+q*24),(90-q*4,-4+q*24)],5,hx('B5865A')) for q in range(3)]
def sapu(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.line([(0,-110),(0,30)],12,hx('8A5138'));g.path((-14,24),[(14,24),(46,100),(-46,100)],GOLD);g.rr(-18,18,36,14,5,RED)
SAMBAL=hx('C7261B');IKAN=hx('D98A34');KAYU=hx('8A5138')
def tangan(g,x,y,k,d,co,r=0):
    """tangan besar; d=1 datang dari kiri, d=-1 dari kanan; (x,y) = tapak tangan"""
    with P(g,x,y,r,k):
        D=mix(SKIN,INK,.14);g.line([(-d*900,150),(-d*150,26)],150,co);g.line([(-d*190,32),(-d*150,26)],162,mix(co,WHITE,.18));g.line([(-d*130,22),(-d*20,8)],84,SKIN)
        for q in(2,1,0):g.line([(d*20,14-q*10),(d*92,20-q*13),(d*158,2-q*15)],30,D if q else SKIN)
        g.circ(d*4,4,52,SKIN,1,1.2,.86);g.line([(-d*18,-22),(d*26,-66),(d*74,-70)],31,SKIN)
def ikan(g,x,y,k,r=0,part=0,xr=0):
    """ikan goreng; part 0 penuh, -1 separuh kepala (banyak tulang), 1 separuh ekor; xr = nampak tulang"""
    c=g.c
    with P(g,x,y,r,k):
        c.save()
        if part:c.rectangle(-420 if part<0 else 6,-300,414,600);c.clip()
        D=mix(IKAN,INK,.28);g.poly([(210,0),(345,-105),(318,0),(345,105)],D);g.path((-60,-96),[(0,-168,80,-160,120,-84)],D);g.path((-20,96),[(20,150,70,146,90,86)],D)
        g.path((-290,6),[(-220,-128,60,-140,236,-14),(236,14),(60,140,-220,128,-290,6)],IKAN);g.path((-250,34),[(-160,110,60,116,200,20),(60,78,-140,80,-250,34)],mix(IKAN,INK,.14))
        for q in range(4):g.line([(-96+q*72,-66+q*6),(-70+q*72,0),(-92+q*72,62-q*6)],9,D)
        g.line([(-176,-80),(-150,0),(-178,78)],7,D);g.circ(-222,-22,19,WHITE);g.circ(-222,-22,10,INK)
        if xr>0:
            g.path((-290,6),[(-220,-128,60,-140,236,-14),(236,14),(60,140,-220,128,-290,6)],hx('5A3216'),.5*xr);g.line([(-150,0),(225,0)],11,WHITE,xr)
            for q in range(6 if part<0 else 1):X=-132+q*24 if part<0 else 110;g.line([(X-16,-58),(X,0),(X-16,58)],8,WHITE,xr)
        c.restore()
def pinggan(g,x,y,r,co=WHITE):
    """pinggan dari atas"""
    g.circ(x+8,y+16,r,INK,.2);g.circ(x,y,r,co);g.ring(x,y,r*.93,r*.035,hx('4F86D9'),.75);g.circ(x,y,r*.7,mix(co,INK,.05))
def nasi(g,x,y,k):
    for q in range(16):b=q*2.4;R=(q/16)**.5*70*k;g.circ(x+R*cos(b),y+R*sin(b)*.9,36*k,mix(CREAM,WHITE,.4+.3*(q%3)/2))
    for q in range(16):b=q*2.4;R=(q/16)**.5*84*k;g.line([(x+R*cos(b),y+R*sin(b)*.9),(x+R*cos(b)+11*k*cos(q),y+R*sin(b)*.9+9*k*sin(q))],7*k,mix(CREAM,INK,.13),.8)
def pg(g,x,y,k,isi=1,co=WHITE):
    """pinggan dari sisi, atas meja"""
    with P(g,x,y,0,k):
        if isi:g.c.save();g.c.rectangle(-100,-100,200,92);g.c.clip();g.circ(-14,-8,48,CREAM);g.circ(34,-8,28,IKAN,1,1.3,.8);g.circ(-48,-8,17,SAMBAL);g.c.restore()
        g.path((-96,-12),[(-80,14,-50,16,0,16),(50,16,80,14,96,-12)],co);g.rr(-100,-18,200,12,6,mix(co,hx('4F86D9'),.35))
def tumpuk(g,x,y,k,n,co=WHITE,kotor=0):
    for q in range(n):
        with P(g,x+(5 if q%2 else -5)*kotor,y-q*27*k,(.05 if q%2 else -.04)*kotor,k):
            g.path((-100,-22),[(-84,2,-50,4,0,4),(50,4,84,2,100,-22)],mix(co,INK,.05*(q%2)));g.rr(-104,-28,208,11,5,hx('8FB4EA'))
            if kotor:g.circ(-40+q*31%90,-28,13,SAMBAL,1,1.5,.5);g.circ(30-q*17%60,-29,9,IKAN,1,1.6,.5)
def mangkuk(g,x,y,k,isi=1,co=hx('3F7FC4')):
    """mangkuk sambal"""
    with P(g,x,y,0,k):
        if isi>.02:g.c.save();g.c.rectangle(-200,-160,400,158);g.c.clip();g.circ(0,0,120,SAMBAL,1,1,.7*isi);[g.circ((q*47)%170-85,-(10+(q*13)%34)*isi,8,hx('F2B134') if q%2 else hx('E8564A')) for q in range(9)];g.c.restore()
        g.path((-140,-4),[(-130,80,-70,100,0,100),(70,100,130,80,140,-4)],co);g.rr(-150,-16,300,24,12,mix(co,WHITE,.4));g.rr(-50,94,100,16,8,mix(co,INK,.25))
def meja(g,y,co=KAYU):
    """meja makan panjang, menutup separuh bawah badan"""
    g.rr(20,y,1040,58,20,mix(co,WHITE,.12));g.rr(50,y+58,980,40,4,mix(co,INK,.2));[g.rr(X,y+98,56,420,6,mix(co,INK,.3)) for X in(96,928)]
def buih(g,t,x,y,w,n=14,up=150,s0=0):
    for q in range(n):
        d=(t*.6+q*.618)%1
        if t>s0+q*.03:X,Y,r=x+((q*83)%100/100-.5)*w+10*sin(t*3+q),y-up*d,(13+(q*7)%22)*sin(pi*d)**.5;g.circ(X,Y,r,hx('DFF1FF'),.6);g.ring(X,Y,r,3,WHITE,.8);g.circ(X-r*.3,Y-r*.35,r*.2,WHITE)
def kilau(g,x,y,r,a=1):
    if r>.5:g.path((x,y-r),[(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y),(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r),(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y),(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r)],WHITE,a)
def jam(g,x,y,r,h1,m1,sek=None):
    """muka jam; sek=(mula,akhir) sektor masa emas"""
    c=g.c;g.circ(x+10,y+16,r*1.09,INK,.22);g.circ(x,y,r*1.09,GOLD);g.circ(x,y,r,CREAM)
    if sek and sek[1]>sek[0]:c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,sek[0],sek[1]);c.close_path();g.col(hx('FFC93C'),.85);c.fill()
    for q in range(12):b=q*pi/6;s=.8 if q%3==0 else .87;g.line([(x+r*.94*cos(b),y+r*.94*sin(b)),(x+r*s*cos(b),y+r*s*sin(b))],r*.045 if q%3==0 else r*.024,INK)
    g.line([(x,y),(x+r*.5*cos(h1),y+r*.5*sin(h1))],r*.075,INK);g.line([(x,y),(x+r*.76*cos(m1),y+r*.76*sin(m1))],r*.045,INK);g.circ(x,y,r*.07,RED)
def tidur(g,x,y,k,t,sel=1):
    """isteri baring di sofa; sel = selimut 0..1"""
    with P(g,x,y,0,k):
        sofa(g,0,0,1.18,hx('CF4C70'));g.rr(-392,-270,190,96,40,CREAM)
        g.path((-190,-226),[(-60,-272,190,-250,330,-190),(350,-140),(-200,-140),(-210,-170,-210,-200,-190,-226)],PURP);g.circ(338,-160,24,INK,1,1.2,.8)
        g.line([(-120,-214),(-40,-176),(44,-190)],40,mix(PURP,WHITE,.14));g.circ(50,-190,20,SKIN)
        g.path((-330,-262),[(-280,-330,-190,-316,-170,-240),(-150,-190,-190,-160,-250,-164),(-330,-168,-352,-214,-330,-262)],ROSE);g.circ(-262,-238,42,SKIN)
        for e in(-1,1):g.line([(-262+e*18-9,-240),(-262+e*18,-234),(-262+e*18+9,-240)],5,INK)
        g.line([(-272,-218),(-262,-213),(-252,-218)],5,hx('8E3A36'));[g.circ(-262+e*27,-224,9,RED,.35) for e in(-1,1)]
        if sel>0:
            br=4*sin(t*2);X=330-430*sel;g.path((X,-236-br),[(X+100*sel,-286-br,260,-276-br,372,-206),(384,-120),(X-10,-120),(X-20,-160,X-16,-200,X,-236-br)],hx('4F86D9'));g.path((X,-236-br),[(X-16,-200,X-20,-160,X-10,-120),(X+40,-120),(X+30,-160,X+34,-210,X+48,-252-br)],hx('8FB4EA'))
def label(g,x,y,s,k,co):
    if k>.02:
        with P(g,x,y,0,k):w=34*len(s)+60;g.rr(-w/2,-40,w,80,40,co);txt(g,s,0,17,50,CREAM)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # meja makan
        g.rr(60,850,960,830,14,hx('FFEBC4'));ground(g,1680,hx('C9652B'));g.rr(710,900,210,180,8,KAYU);g.rr(724,914,182,152,4,hx('26325F'));g.circ(850,965,24,CREAM);g.rr(130,920,150,120,8,KAYU);g.rr(142,932,126,96,4,ROSE);heart(g,205,978,30,RED)
        lampu(g,540,1010,1.15,.9);k=back((t+.15)/.4)
        g.man(235,1800,650,shirt=TEAL,arms=(((-15,-62),(-9,-58)),((15,-62),(22,-58))));wife(g,845,1804,610,(((-15,-62),(-21,-60)),((15,-62),(9,-58))))
        j=8*abs(sin(t*6));kid(g,455,1770-j,430,(((-15,-64),(-20,-74)),((15,-64),(20,-74))));ibu(g,640,1770-8*abs(sin(t*6+1)),400,hx('4F86D9'),CREAM)
        meja(g,1470)
        for q,X in enumerate((235,440,640,845)):pg(g,X,1466,.82*pop(t,.1+q*.08))
        k=pop(t,.5);g.rr(400,1500,280,20,10,WHITE,cl(k));ikan(g,540,1478-14*k,.42*max(k,.01));mangkuk(g,340,1494,.34*max(pop(t,.65),.01));[g.line([(500+q*40+9*sin(t*4+v+q),1400-v*17) for v in range(5)],8,WHITE,.6) for q in range(3)]
    elif i==1: # ikan terbahagi dua
        g.glow(540,1240,640,LITE,.35);s=sm((t-3.0)/.45);n=sm((t-3.55)/.4);pinggan(g,540,1250,430*back((u+.1)/.35))
        for q in range(6):b=q*pi/3+.3;g.circ(540+330*cos(b),1250+330*sin(b),44,hx('9AD07A'));g.circ(540+330*cos(b),1250+330*sin(b),32,hx('D8F0C0'))
        k=pop(t,1.95)
        if k>0:
            if s<=0:ikan(g,540,1250,.98*k,.04*sin(t*4))
            else:ikan(g,540-46*s-20*n,1250,.98,-.10*s,-1);ikan(g,540+46*s+20*n,1250,.98,.10*s,1)
        if 0<s<1:g.line([(540,980),(540,980+540*s)],10,WHITE,1-s*.3);kilau(g,540,980+540*s,80)
        for q in range(4):g.line([(360+q*120+12*sin(t*3+v*.9+q),1060-v*22) for v in range(6)],10,WHITE,.4)
        if t>3.7:
            for q in(-1,1):tangan(g,540+q*(760-300*sm((t-3.65)/.4)),1560,.86,-q,(PURP if q>0 else TEAL),q*.28)
    elif i==2: # bahagian kurang tulang ke pinggan isteri
        ground(g,1640,hx('083235'),.0);yL,yR=1420,1420;pinggan(g,285,yL,232);pinggan(g,795,yR,232);nasi(g,240,yL+60,.95);nasi(g,840,yR+60,.95);label(g,285,1710,'Suami',pop(t,4.95),TEAL);label(g,795,1710,'Isteri',pop(t,5.05),PURP)
        x=sm((t-5.25)/.35)*(1-sm((t-7.55)/.3)*0);m1=sm((t-6.35)/.6);m2=sm((t-6.0)/.5)
        ax,ay=330+(300-330)*m2,960+(yL-60-960)*m2;bx,by=720+(790-720)*m1,960+(yR-60-960)*m1
        g.glow(bx+60,by,300,LITE,.6*x);ikan(g,ax+70,ay,.62,0,-1,x);ikan(g,bx-70,by,.70,0,1,x)
        if t<7.4 and t>6.05:tangan(g,bx-150-500*(1-sm((t-6.05)/.3))-600*sm((t-7.05)/.35),by+70,.8,1,TEAL,-.12)
        tick(g,bx+110,by-110,1.3*pop(t,5.75));k=pop(t,7.1)
        if k>0:heart(g,795,1110-10*sin(t*5),74*k,RED);drift(g,t,795,1080,4,RED,7.1,50)
    elif i==3: # sambal diasingkan
        lampu(g,540,1030,1.0,.7);st=sm((t-9.3)/.3);g.man(250,1810,650,shirt=TEAL,arms=(((-15,-62),(-9,-58)),((15,-62),(10,-58))),d=1)
        ph=(t-9.4)*1.7;f=ph%1;on=9.4<t<11.75;hx_=(-24-6*sin(pi*f)*0,-62)
        wife(g,700,1812,620,(((-15,-64),(-13+22*(f if on else .4)*st,-60-10*sin(pi*f)*on)),((15,-62),(19,-58))))
        meja(g,1480,hx('5B2A1E'));n=cl((t-9.6)/2.0);mangkuk(g,540,1392,.88,1-.35*n);mangkuk(g,890,1424,.56*max(pop(t,9.35),.01),n,hx('F2B134'));pg(g,250,1476,.95)
        if on:
            X=580+290*f;Y=1340-262*sin(pi*f);g.line([(X-6,Y-6),(X-92,Y-86)],13,hx('D7DCE8'));g.circ(X+8,Y+6,34,hx('D7DCE8'),1,1.2,.6);g.circ(X+8,Y-4,27,SAMBAL,1,1.2,.8)
        k=pop(t,11.6)
        if k>0:
            g.glow(890,1400,260,LITE,.7);heart(g,890,1250-8*sin(t*5),46*k,RED);suX=250;bubble(g,330,985,330,170,CREAM,-1,1,k);mangkuk(g,330,975,.42*k,1,hx('F2B134'))
            pts=[(890-560*v/14,1190-150*sin(pi*v/14)) for v in range(int(1+14*sm((t-11.7)/.5)))]
            [g.circ(X,Y,7,GOLD) for X,Y in pts]
    elif i==4: # sebelum anak-anak menghabiskannya
        g.rr(60,850,960,830,14,hx('FFEBC4'));ground(g,1680,hx('C9652B'));n=sm((t-12.8)/1.4);j=lambda q:-26*abs(sin(t*9+q))
        for q,(X,H_) in enumerate(((160,500),(560,470))):
            s=sm((t-12.55-q*.12)/.4);XX=X+(-500 if q==0 else 200)*(1-s)*(1 if q==0 else 1);w=sin(t*13+q);d=1 if q==0 else -1
            if q==0:kid(g,XX,1800+j(q),H_,(((-15,-66),(-20,-84)),((15,-66),(27,-62-5*w))))
            else:ibu(g,XX,1800+j(q),H_,hx('4F86D9'),CREAM,((-15,-66),(-27,-64+5*w)),((15,-66),(20,-84)))
        wife(g,850,1808,620,(((-15,-62),(-9,-62)),((15,-62),(14,-60))));meja(g,1480);mangkuk(g,365,1384,.92,1-n*.97)
        for q in range(9):
            d=(t*1.5+q/9)%1
            if n<1:g.circ(365+(q%2*2-1)*150*d,1360-190*sin(pi*d),11,SAMBAL,1-d)
        sd=sm((t-12.75)/.4);X=790;mangkuk(g,X,1428,.52,1,hx('F2B134'));Y=1452-330*(1-sd);c.save();c.rectangle(X-140,Y-150,280,152);c.clip();g.circ(X,Y,122,hx('E9C48E'));[g.line([(X+110*cos(b)*r,Y+110*sin(b)*r) for b in[pi+q*pi/12 for q in range(13)]],6,hx('B5865A')) for r in(.35,.7,1)];c.restore();g.circ(X,Y-124,14,RED)
        if sd>=1:heart(g,X,Y-58,30*pop(t,13.15),RED)
        k=pop(t,14.2)
        if k>0:
            for q,XX in enumerate((160,560)):txt(g,'?',XX+(20 if q==0 else 0),1240+10*sin(t*5+q),120*k,RED)
            kilau(g,930,1120,70*k*(.8+.2*sin(t*8)))
    elif i==5: # dua tangan yang memberi
        s=sm((t-15.6)/.7);p=sm((t-17.35)/.7);w=sm((t-19.0)/.9);z=pop(t,20.05);halo(g,540,1230,t,.6+.9*cl(z));g.glow(540,1230,620,LITE,.35+.35*w)
        b=7*sin(t*2.6);xl=-260+430*s+95*p;xr=1340-430*s-95*p;yl,yr=1430+b,1190-b
        tangan(g,xl,yl,.92,1,TEAL,-.06);tangan(g,xr,yr,.92,-1,PURP,.06)
        A0,B0=(xl+75,yl-74),(xr-75,yr-74);arc=lambda P0,P1,v,h:(P0[0]+(P1[0]-P0[0])*v,P0[1]+(P1[1]-P0[1])*v-h*sin(pi*v))
        fx,fy=arc(A0,B0,w,190);sx,sy=arc(B0,A0,w,-150)
        pg(g,fx,fy+22,1.15,0);ikan(g,fx-44,fy-16,.36,0,1);nasi(g,fx-40,fy-18,.42);mangkuk(g,sx,sy-14,.62,1,hx('F2B134'))
        if z>0:heart(g,540,1010-8*sin(t*4),104*z*(1+.05*sin(t*7)),RED);drift(g,t,540,1000,6,RED,20.2,45)
        for q in range(8):
            d=((t-15.8)*.4+q/8)%1
            if t>16+q*.1:g.circ(120+(q*223)%860,1700-820*d,8,LITE,sin(pi*d))
    elif i==6: # basuh pinggan, lap meja
        g.rr(-60,840,1200,820,4,hx('E8F0FF'),.12);[g.line([(-60,900+q*110),(1140,900+q*110)],3,WHITE,.10) for q in range(7)];ground(g,1660,hx('0B1430'))
        g.rr(120,880,230,220,10,hx('5C74C4'));g.rr(134,894,202,192,4,hx('1B2450'));g.circ(280,960,30,CREAM);bintang(g,190,1010,18,1,.1*sin(t*3),.6)
        a=pop(t,23.1);b=pop(t,24.6);k0=pop(t,21.9);ws=5*sin(t*11)*cl(a)
        g.man(250,1730,640,shirt=TEAL,arms=(((-15,-62),(1+ws*.6,-56)),((15,-62),(16+ws,-55+ws*.5))))
        g.rr(-40,1420,560,40,8,hx('D7DCE8'));g.rr(-20,1460,520,250,6,hx('4F6FB8'));[g.rr(X,1490,220,190,8,hx('6A8AD0')) for X in(10,256)];g.line([(120,1420),(120,1300),(190,1290),(196,1330)],18,hx('AEB9D0'))
        nk=min(3,int(max(0,(t-23.3)/.42)));kt=3-nk
        if k0>0 and kt:tumpuk(g,440,1422,.6*k0,kt,WHITE,1)
        if a>0:
            with P(g,318,1392,.5*sin(t*5)*.3,.6*a):pinggan(g,0,0,130)
            buih(g,t,300,1410,280,16,190,23.1);g.line([(196,1330),(198,1410)],12,hx('9ED0E8'),.8)
        if nk:tumpuk(g,54,1422,.5,nk);kilau(g,90,1350,40*(.6+.4*sin(t*7)))
        g.rr(590,1470,470,34,12,KAYU);[g.rr(X,1504,28,200,4,mix(KAYU,INK,.25)) for X in(620,1000)]
        sw=70*sin((t-24.6)*8) if t>24.6 else 0;wx=830+sw*.35
        wife(g,wx,1740,600,(((-15,-62),(-17+sw*.10,-49)),((15,-60),(14,-44))) if b>0 else (((-15,-60),(-14,-44)),((15,-60),(14,-44))))
        g.rr(590,1470,470,34,12,KAYU)
        if b>0:g.rr(wx-150+sw*.6,1450,96,24,10,GOLD);[kilau(g,X,1440-20*(q%2),46*pop(t,25.0+q*.2)*(.7+.3*sin(t*8+q))) for q,X in enumerate((640,1010,900))]
        elif k0>0:tumpuk(g,720,1470,.55*k0,2,WHITE,1);[g.circ(860+q*50,1464,9,SAMBAL,1,1.5,.5) for q in range(3)]
        if t>25.3:heart(g,545,1130-8*sin(t*5),62*pop(t,25.3),RED)
    elif i==7: # kerja cepat selesai, masih ada masa
        v=sm((t-26.45)/.95);w=sm((t-27.75)/.6);halo(g,540,1260,t,1.1*w);g.glow(540,1260,620,LITE,.3+.4*w);m=-pi/2+2*pi*(1+.35*0)*v+pi*2/3*0
        jam(g,540,1260,360*back((u+.08)/.35),-pi/2+pi/6*(8+v),-pi/2+4*pi*v,(-pi/2,-pi/2+pi*1.15*w))
        for q in range(5):
            if 0<v<1:b=m-q*.18+2*pi*v;g.circ(540+430*cos(b),1260+430*sin(b),16-2*q,GOLD,1-q*.18)
        tick(g,870,1580,2.3*pop(t,27.3))
        if w>.3:
            for q in(-1,1):cup(g,540+190+q*62-70,1190+(q+1)*70+20,.5*pop(t,27.95+.12*(q+1)),t)
    elif i==8: # minum teh bersama
        y=1090+45*sm(u/4);halo(g,540,y,t,.7);g.glow(540,y,560,hx('FFD98A'),.7);g.circ(540,y,150,hx('FFF1BE'));hill(g,1430,30,hx('A63F5A'),.5);hill(g,1520,22,hx('7A2E55'),2,180);ground(g,1620,hx('4A1B4E'))
        for q in range(4):X=(q*290+t*44)%1240-80;Y=860+(q*83)%130;f=14*sin(t*9+q);g.line([(X-28,Y-f),(X,Y),(X+28,Y-f)],7,hx('4A1B4E'))
        g.rr(90,1590,900,40,10,KAYU);[g.rr(X,1630,40,110,4,mix(KAYU,INK,.3)) for X in(130,910)]
        sit(g,300,1690,590,TEAL,up=1);wsit(g,780,1690,560,arm=((-17,-32),(-25,-40)))
        g.rr(440,1500,200,26,10,hx('B5703F'));g.rr(524,1526,32,170,4,mix(KAYU,INK,.3))
        L_=sm((t-30.2)/.4)*(1-sm((t-31.6)/.4));cup(g,495,1464-44*L_,.52*pop(t,29.0),t);cup(g,590,1464-44*L_,.52*pop(t,29.15),t+1)
        if t>30.35:kilau(g,540,1390,54*pop(t,30.45)*(1-sm((t-30.9)/.4)))
        if t>30.6:heart(g,540,1290-26*sm((t-30.6)/1.5)-6*sin(t*4),70*pop(t,30.6),CREAM,.95)
        if t>31.0:
            s=sm((t-31.0)/.7);kid(g,-120+300*s,1840,300,(((-15,-70),(-22,-92)),((15,-70),(22,-92))),walk=t*3 if s<1 else None);ibu(g,1200-300*s,1846-24*abs(sin(t*6)),285,hx('4F86D9'),CREAM,((-15,-66),(-22,-88)),((15,-66),(22,-88)))
    elif i==9: # perhatikan perkara kecil
        g.glow(540,1230,560,LITE,.25);cal_=sm((t-36.0)/.3);PS=((270,980),(810,980),(270,1300),(810,1300))
        v1=sm((t-32.9)/.45);v2=sm((t-33.35)/.45);lx=270+540*v1-540*v2+0;ly=980+320*v2;lx+=6*sin(t*3)
        def ic(q,k):
            if q==0:periuk(g,0,16,.9*k,t)
            elif q==1:bakul(g,0,16,.9*k)
            elif q==2:tumpuk(g,0,46,.86*k,4,WHITE,1)
            else:sapu(g,0,2,.95*k,.15*sin(t*4))
        for q,(X,Y) in enumerate(PS):
            k=pop(t,32.68+q*.06);foc=q==2 and t>33.8
            if k>0:
                with P(g,X,Y,0,k):g.circ(0,0,136,CREAM,.95 if (foc or t<33.8) else .45);ic(q,1)
        if t>33.8:g.ring(270,1300,150+8*sin(t*5),10,GOLD)
        r=170*pop(t,32.75);g.line([(lx+r*.72,ly+r*.72),(lx+r*1.55,ly+r*1.55)],40,INK);g.line([(lx+r*1.0,ly+r*1.0),(lx+r*1.55,ly+r*1.55)],28,hx('B5703F'));c.save();c.new_path();c.arc(lx,ly,max(r,1),0,2*pi);c.clip();g.circ(lx,ly,r,mix(CREAM,WHITE,.4))
        for q,(X,Y) in enumerate(PS):
            with P(g,lx+(X-lx)*1.35,ly+(Y-ly)*1.35,0,1.35):ic(q,1)
        g.circ(lx-r*.45,ly-r*.5,r*.22,WHITE,.35,1.4,.7);c.restore();g.ring(lx,ly,max(r,1),20,GOLD)
        for q,s in enumerate('ISRKJSA'):
            k=pop(t,36.08+q*.13);X=141+q*133
            if k>0:g.circ(X,1640,56*k,CREAM);txt(g,s,X,1660,58*k,INK);tick(g,X+34,1690,.62*pop(t,36.3+q*.13))
    elif i==10: # ambil alih tugas
        ground(g,1660,hx('070B1C'));g.rr(90,860,250,250,10,hx('3A4F96'));g.rr(106,876,218,218,4,hx('0F1A44'));g.circ(262,946,40,CREAM);g.circ(280,934,34,hx('0F1A44'));bintang(g,160,1020,16,1,0,.6);lampu(g,860,1010,.9,.7)
        sofa(g,800,1700,.92,hx('CF4C70'));up=sm((t-38.3)/.4)*(1-sm((t-39.5)/.5));wsit(g,820,1650-40*up,545,arm=((-17,-32),(-26,-44+8*up)))
        g.rr(60,1500,330,30,10,KAYU);[g.rr(X,1530,24,150,4,mix(KAYU,INK,.3)) for X in(84,342)]
        a=sm((t-38.05)/.75);car=t>39.2;ex=sm((t-39.75)/1.4);X=-140+600*a-0;mx=X-0;d=-1
        if not car:tumpuk(g,225,1500,.78,4,WHITE,1)
        X=460 if a>=1 else X
        if car:
            X=460-70*ex;g.man(X,1752,630,shirt=TEAL,walk=t*1.8 if 0<ex<1 else None,arms=(((-15,-64),(-22,-52)),((13,-62),(-10,-50))));lf=sm((t-39.2)/.35);tumpuk(g,225+(X-150-225)*lf,1500-90*lf,.78,4,WHITE,1);g.circ(X-128,1752-.52*630+6,20,SKIN)
        else:g.man(X,1752,630,shirt=TEAL,walk=t*2 if a<1 else None,arms=(((-15,-62),(-24,-54)),((15,-60),(14,-44))) if a>=1 else REACH and (REACH,((15,-60),(14,-44))))
        k=pop(t,40.15)
        if k>0:bubble(g,430,960,430,130,CREAM,-1,1,k);
        if k>.5:txt(g,'Biar abang buat',430,977,46*k,INK)
        if t>40.7:heart(g,820,1200-8*sin(t*5),52*pop(t,40.7),RED);drift(g,t,820,1190,4,RED,40.8,55)
        if t<38.75 and up>0:g.circ(900,1235,11,hx('9CC4FF'),1,.8,1.25)
    elif i==11: # membasuh beberapa biji pinggan
        g.rr(-60,1520,1200,460,1,hx('D7DCE8'));g.rr(-60,1520,1200,30,1,WHITE);g.rr(150,1570,780,420,60,hx('8FA6D9'));g.circ(540,1620,340,hx('BFE3F7'),1,1,.2);n=min(2,int(max(0,(t-42.75)/.68)));f=(max(0,(t-42.75))/.68)%1 if t>42.75 and n<2 else (cl((t-44.1)/.3) if t>42.75 else 0)
        g.line([(540,860),(540,1010)],52,hx('AEB9D0'));g.rr(430,850,220,46,20,hx('C6CFE2'));g.line([(540,1010),(540,1600)],26,hx('CDEBFA'),.7)
        ang=t*7;y=1310;pinggan(g,540,y,235);cl_=cl((t-42.0)/.6)
        for q in range(5):
            if q>=1+int(max(0,(t-42.1)/.42)):g.circ(540+(q*97)%220-110,y+(q*71)%200-100,24,SAMBAL if q%2 else IKAN,1,1.3,.8)
        X,Y=540+105*cos(ang),y+95*sin(ang)
        for q in range(16):b=ang-q*.24;g.circ(540+(105+(q*31)%40)*cos(b),y+(95+(q*17)%36)*sin(b),(30-q*1.3),WHITE,.75-.03*q)
        tangan(g,250,1390,.95,1,TEAL,-.1);tangan(g,X+80,Y+46,.86,-1,TEAL,.25);g.rr(X-62,Y-36,124,74,20,GOLD);g.rr(X-62,Y+8,124,30,14,hx('2F9F7C'))
        buih(g,t,540,1540,820,20,520,41.9);k=[pop(t,s) for s in(43.35,43.75,44.15)]
        for q,kk in enumerate(k):
            if kk>0:
                with P(g,880,1010-q*0+0,0,1):tumpuk(g,0,60-q*34,.92*min(kk,1.1),1);
        if k[0]>0:kilau(g,960,950-40,60*(.7+.3*sin(t*8)));txt(g,str(sum(q>0 for q in k)),880,900-20,100*max(k[sum(q>0 for q in k)-1],.01),CREAM)
    elif i==12: # hadiah: masa
        o=sm((t-46.55)/.45);k=pop(t,45.0);z=pop(t,47.05);halo(g,540,1200,t,.5+1.2*o);g.glow(540,1230,620,LITE,.25+.55*o);b=7*sin(t*2.6);s=sm((t-45.05)/.6)
        tangan(g,-230+630*s,1590+b,1.0,1,TEAL,-.04)
        X,Y=390+150*sm((t-45.4)/.5),1545+b-30
        if k>0:
            with P(g,X,Y,.02*sin(t*5),k):
                if o>0:g.glow(0,-330,430,LITE,.8*o)
                g.rr(-165,-220,330,220,14,hx('4F86D9'));g.rr(-26,-220,52,220,2,GOLD)
                with P(g,-150*o*1.4,-220-110*o,-.55*o,1):g.rr(-185,-62,370,70,14,hx('6A9BE6'));g.rr(-26,-62,52,70,2,GOLD);g.circ(-46,-88,38,GOLD,1,1.25,.75);g.circ(46,-88,38,GOLD,1,1.25,.75);g.circ(0,-78,19,mix(GOLD,INK,.15))
        if z>0:
            Y2=1330-250*sm((t-46.9)/.6)+b;jam(g,540,Y2,150*z,-pi/2+pi/6*9,-pi/2+.6*(t-47)*pi,(-pi/2,-pi/2+pi*1.4*sm((t-47.3)/.8)));r=t*1.1
            for q in range(6):heart(g,540+285*cos(r+q*pi/3),Y2+190*sin(r+q*pi/3),24*cl(z),RED if q%2 else CREAM,1,0,0)
        tk=sm((t-47.4)/.5);tangan(g,1400-710*tk,1596+b,1.0,-1,PURP,.04) if tk>0 else 0
    else: # sedikit masa untuk berehat
        ground(g,1680,hx('070B1C'));g.rr(560,840,420,400,12,hx('3A4F96'));g.rr(578,858,384,364,4,hx('FFD98A'));g.glow(770,1040,320,LITE,.55)
        c.save();c.rectangle(578,858,384,364);c.clip();g.man(735,1420,480,shirt=TEAL,arms=(((-15,-62),(1+3*sin(t*9),-56)),((15,-62),(15+3*sin(t*9),-55))));g.rr(578,1160,384,70,2,hx('D7DCE8'));buih(g,t,750,1170,240,9,130);tumpuk(g,900,1162,.42,4);c.restore();g.line([(770,858),(770,1222)],8,hx('3A4F96'),.5)
        jam(g,250,1000,120*pop(t,49.6),-pi/2+pi/6*9.2,-pi/2+(t-49)*.5,(-pi/2,-pi/2+pi*1.5*sm((t-49.7)/.9)))
        g.rr(120,1690,840,46,22,hx('2C3A78'));tidur(g,540,1690,1.0,t,sm((t-50.6)/.8))
        g.rr(890,1560,150,20,8,KAYU);g.rr(955,1580,22,110,4,mix(KAYU,INK,.3));cup(g,962,1528,.5,t)
        for q in range(3):
            d=((t-50.7)*.4+q/3)%1
            if t>50.7+q*.3:txt(g,'z',330+70*d+q*12,1330-190*d,44+34*d,CREAM,sin(pi*d))
        if t>51.4:heart(g,560,1330-8*sin(t*3),50*pop(t,51.5),RED)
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
