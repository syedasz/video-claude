"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=50.6;NF=1518
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0,'malam',None,[(.03,1.23,'Di sudut|sebuah *bilik,'),(1.49,2.7,'ada dua helai|*sejadah'),(2.72,4.84,'yang selalu|dibentangkan|*bersebelahan.')]),
(5.3,'sayang','iris',[(5.44,7.19,'Sejak|dikurniakan|*cahaya *mata,')]),
(7.41,'malam','left',[(7.55,9.3,'ada waktunya|*sehelai *sahaja'),(9.32,10.67,'yang sempat|digunakan|*dahulu.')]),
(11.05,'marah','left',[(11.19,12.76,'Ketika *bayi|mereka|*meragam,'),(13.11,14.75,'suami|*mendukung|si kecil')]),
(14.77,'tahu','left',[(14.8,15.85,'supaya|isterinya dapat'),(15.87,17.41,'menunaikan *solat|dengan *tenang.')]),
(17.94,'tenang','iris',[(18.08,19.68,'Kemudian|mereka|*bergilir.')]),
(20.05,'malam','up',[(20.19,21.22,'Ada|malamnya pula,'),(21.48,22.8,'ketika suami|*tertidur'),(22.82,24.04,'keletihan|sebelum *Isyak,')]),
(24.3,'resah','left',[(24.44,26.36,'isteri|*mengejutkannya|perlahan-lahan'),(26.51,28.77,'dan menyediakan|*kain *pelikat|di hujung katil.')]),
(29.13,'tahu','iris',[(29.27,31.4,'Begitulah pasangan|boleh *saling|*membantu'),(31.42,33.39,'untuk *mendekatkan|diri kepada|*Allah.')]),
(33.71,'senja','left',[(33.85,35.35,'walaupun|*rutin kehidupan'),(35.37,36.87,'berubah selepas|mendapat *anak.')]),
(37.24,'malam','left',[(37.38,38.02,'Malam *ini,'),(38.25,38.76,'cuba *lihat'),(38.98,41.22,'apa yang boleh|kita *mudahkan|untuk *pasangan.')]),
(41.64,'sayang','left',[(41.78,43.2,'Mungkin dengan|*mendukung *anak'),(43.22,44.4,'selama|*beberapa *minit,')]),
(44.55,'malam','iris',[(44.69,46.15,'kita memberi|*ruang kepadanya'),(46.17,47.8,'untuk *bersujud|dan *berdoa'),(47.82,48.59,'dengan lebih|*tenang.')])]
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
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66));DOWN=((15,-60),(14,-44))
UP=(((-15,-70),(-22,-92)),((15,-70),(22,-92)));KAYU=hx('8A5138');TEH=hx('B5662B');TK=hx('FFF6EA');SAMBAL=hx('C7261B');IKAN=hx('D98A34')
def bakul(g,x,y,k):
    with P(g,x,y,0,k):[g.rr(X,Y,96,54,20,c_) for X,Y,c_ in((-84,-62,BLUE),(-6,-70,ROSE),(-46,-96,GOLD))];g.path((-104,-26),[(104,-26),(84,74),(-84,74)],hx('E9C48E'));[g.line([(-90+q*4,-4+q*24),(90-q*4,-4+q*24)],5,hx('B5865A')) for q in range(3)]
def bayi(g,x,y,k,t):
    with P(g,x,y,.05*sin(t*3),k):g.path((-50,-22),[(-30,-52,60,-44,74,0),(66,40,-20,48,-50,22),(-60,6,-60,-8,-50,-22)],hx('BFE3F7'));g.circ(-38,-4,31,SKIN);g.line([(-50,-2),(-44,2),(-39,-2)],4,INK);g.line([(-33,-2),(-28,2),(-22,-2)],4,INK);g.circ(-36,12,5,RED);g.circ(-38,-33,9,INK)
def beam(g,x,w0,w1,y1,a,co=hx('FFE9A8')):
    if a<=0:return
    gr=C.LinearGradient(0,720,0,y1);gr.add_color_stop_rgba(0,*co,0);gr.add_color_stop_rgba(.25,*co,a*.55);gr.add_color_stop_rgba(.8,*co,a*.16);gr.add_color_stop_rgba(1,*co,0);c=g.c;c.set_source(gr);c.new_path()
    for p in((x-w0,720),(x+w0,720),(x+w1,y1),(x-w1,y1)):c.line_to(*p)
    c.fill()
def beg(g,x,y,k):
    with P(g,x,y,0,k):g.rr(-62,4,124,88,14,hx('6E3F2C'));g.rr(-62,36,124,10,2,hx('5B3324'));g.ring(0,2,22,9,hx('5B3324'));g.rr(-8,34,16,16,3,GOLD)
def bintang(g,x,y,r,a=1,rot=0,gl=1,co=hx('FFE08A')):
    """bintang"""
    if r<=.5 or a<=0:return
    if gl:g.glow(x,y,r*3.6,LITE,.8*a*gl)
    g.poly([(x+(r if q%2==0 else r*.46)*sin(rot+q*pi/5),y-(r if q%2==0 else r*.46)*cos(rot+q*pi/5)) for q in range(10)],co,a)
    g.poly([(x+(r*.55 if q%2==0 else r*.26)*sin(rot+q*pi/5)-r*.05,y-(r*.55 if q%2==0 else r*.26)*cos(rot+q*pi/5)-r*.05) for q in range(10)],WHITE,.55*a)
def bubble(g,x,y,w,h,co=CREAM,tail=-1,a=1,k=1):
    if k>.01:
        with P(g,x,y,0,k):
            with A(g,a):g.poly([(tail*w*.18,h*.36),(tail*w*.36,h*.36),(tail*w*.42,h*.8)],co);g.rr(-w/2,-h/2,w,h,min(w,h)*.38,co)
def bulan(g,x,y,r,co=CREAM):
    c=g.c;g.glow(x,y,r*3.4,co,.4);c.push_group();g.circ(x,y,r,co);c.set_operator(C.OPERATOR_DEST_OUT);g.circ(x+r*.44,y-r*.22,r*.86,(0,0,0));c.set_operator(C.OPERATOR_OVER);c.pop_group_to_source();c.paint()
def doaL(g,x,y,h,u=1,baju=TEAL):
    """suami duduk berdoa, kopiah putih"""
    with P(g,x,y,0,h/100):
        S_=hx('6E2F55');g.path((-13,-34),[(-24,-24,-33,-10,-32,0),(32,0),(33,-10,24,-24,13,-34)],S_)
        for q in range(4):g.line([(-22+q*14,-20),(-26+q*17,-1)],1.1,mix(S_,WHITE,.3),.7)
        g.line([(-27,-8),(27,-8)],1.1,mix(S_,WHITE,.3),.7);g.path((-12,-52),[(-15,-42,-14,-30,-13,-24),(13,-24),(14,-30,15,-42,12,-52),(5,-56,-5,-56,-12,-52)],baju)
        g.line([(0,-52),(0,-58)],6,SKIN);g.circ(0,-65,8.2,SKIN,1,.94,1.08)
        c=g.c;c.new_path();c.arc(0,-66.4,8.8,pi*.98,pi*2.02);c.close_path();g.col(INK);c.fill();g.path((-8.6,-68),[(-8.6,-79,8.6,-79,8.6,-68),(4,-70,-4,-70,-8.6,-68)],WHITE)
        for s in(-1,1):g.line([(s*11,-48),(s*18,-36),(s*(7+u),-40-6*u)],6.6,mix(baju,INK if s<0 else WHITE,.13));g.circ(s*(6.4+u),-43.5-6*u,3.2,SKIN)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def gerbang(g,x,y,w,h,langit_=hx('1B2A60')):
    """tingkap melengkung dengan bulan"""
    for d,co in((22,hx('5C74C4')),(0,langit_)):g.path((x-w/2-d,y),[(x-w/2-d,y-h*.55),(x-w/2-d,y-h*.85,x-w*.1,y-h*.92-d,x,y-h-d*1.6),(x+w*.1,y-h*.92-d,x+w/2+d,y-h*.85,x+w/2+d,y-h*.55),(x+w/2+d,y)],co)
    g.circ(x+w*.12,y-h*.62,w*.16,CREAM);g.circ(x+w*.19,y-h*.65,w*.135,langit_)
def ground(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co,a)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def heart(g,x,y,r,co=RED,a=1,rot=0,shine=1):
    with P(g,x,y,rot,r):
        g.path((0,-.38),[(.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)],co,a)
        if shine:g.path((-.72,-.3),[(-.7,-.55,-.5,-.66,-.36,-.62),(-.52,-.5,-.6,-.4,-.58,-.2),(-.62,-.14,-.72,-.18,-.72,-.3)],mix(co,WHITE,.45),a)
def ibu(g,x,y,h,co=hx('8E3B6E'),tud=ROSE,arms=((-15,-58),(-13,-42)),armr=((15,-58),(13,-42))):
    with P(g,x,y,0,h/100):
        g.rr(-6,-4,5,5,2,INK);g.rr(1,-4,5,5,2,INK);g.line([(-8,-70),*arms],6.4,mix(co,INK,.15));g.circ(*arms[-1],3.2,SKIN)
        g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(-6,-1,6,-1,16,-3),(14,-20,13,-50,9,-76)],co);g.line([(8,-70),*armr],6.4,mix(co,WHITE,.12));g.circ(*armr[-1],3.2,SKIN)
        g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],tud);g.circ(0,-88,6.6,SKIN,1,.92,1.08)
def jam(g,x,y,r,h1,m1,sek=None):
    """muka jam; sek=(mula,akhir) sektor masa emas"""
    c=g.c;g.circ(x+10,y+16,r*1.09,INK,.22);g.circ(x,y,r*1.09,GOLD);g.circ(x,y,r,CREAM)
    if sek and sek[1]>sek[0]:c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,sek[0],sek[1]);c.close_path();g.col(hx('FFC93C'),.85);c.fill()
    for q in range(12):b=q*pi/6;s=.8 if q%3==0 else .87;g.line([(x+r*.94*cos(b),y+r*.94*sin(b)),(x+r*s*cos(b),y+r*s*sin(b))],r*.045 if q%3==0 else r*.024,INK)
    g.line([(x,y),(x+r*.5*cos(h1),y+r*.5*sin(h1))],r*.075,INK);g.line([(x,y),(x+r*.76*cos(m1),y+r*.76*sin(m1))],r*.045,INK);g.circ(x,y,r*.07,RED)
def katil(g,x,y,k,t,tud=0):
    """orang tidur di katil; tud=1 isteri"""
    with P(g,x,y,0,k):
        g.rr(-210,-110,420,112,18,hx('6E3F2C'));g.rr(-230,-212,34,220,10,hx('5B3324'));g.rr(-194,-142,390,62,22,CREAM);b=3*sin(t*2)
        if tud:g.circ(-124,-160,48,ROSE,1,1.05,.95);g.circ(-120,-154,31,SKIN)
        else:g.circ(-124,-158,40,SKIN);c=g.c;c.new_path();c.arc(-128,-166,43,pi*.75,pi*1.95);c.close_path();g.col(INK);c.fill()
        for s in(-1,1):g.line([(-120+s*13-6,-154),(-120+s*13,-150),(-120+s*13+6,-154)],4,INK)
        g.path((-76,-150-b),[(40,-186-b,150,-168,200,-140),(200,-60),(-80,-60),(-86,-90,-84,-120,-76,-150-b)],BLUE)
def kilau(g,x,y,r,a=1):
    if r>.5:g.path((x,y-r),[(x+r*.12,y-r*.12,x+r*.12,y-r*.12,x+r,y),(x+r*.12,y+r*.12,x+r*.12,y+r*.12,x,y+r),(x-r*.12,y+r*.12,x-r*.12,y+r*.12,x-r,y),(x-r*.12,y-r*.12,x-r*.12,y-r*.12,x,y-r)],WHITE,a)
def lampu(g,x,y,k,on=1):
    if on:g.glow(x,y+40*k,420*k,LITE,.75*on)
    g.line([(x,y-240*k),(x,y-30*k)],6,INK);g.poly([(x-70*k,y+20*k),(x+70*k,y+20*k),(x+38*k,y-42*k),(x-38*k,y-42*k)],RED);g.circ(x,y+22*k,20*k,CREAM,on,1,.7)
def periuk(g,x,y,k,t):
    with P(g,x,y,0,k):[g.line([(q*30+8*sin(t*4+q+v),-60-v*15) for v in range(5)],8,WHITE,.6) for q in(-1,0,1)];g.rr(-84,-40,168,110,26,hx('8FA6D9'));g.rr(-94,-50,188,24,12,hx('6F86BD'));g.circ(0,-58,13,INK);[g.rr(s*104-20,-20,40,18,8,INK) for s in(-1,1)]
def sejadah(g,x,y,k,co=hx('2C8F7A')):
    g.path((x-290*k,y+50*k),[(x-215*k,y-70*k),(x+215*k,y-70*k),(x+290*k,y+50*k)],co);g.path((x-252*k,y+38*k),[(x-190*k,y-58*k),(x+190*k,y-58*k),(x+252*k,y+38*k)],mix(co,WHITE,.18))
def sit(g,x,y,h,shirt=CORAL,pants=NAVY,up=0):
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*14,-27),(e*8,-4)],8.6,mix(pants,WHITE,.05*(e+1)));g.line([(e*8,-3),(e*12,-2)],5.4,INK)
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt)
        for e in(-1,1):g.line([(e*10,-42),(e*17,-28),(e*3,-19)],6.4,mix(shirt,INK if e<0 else WHITE,.12))
        g.circ(0,-20,3.4,SKIN);Y=-55-4*up;g.line([(0,-48),(0,Y+4)],6,SKIN);g.circ(0,Y,8.2,SKIN,1,.94,1.08);c=g.c;c.new_path();c.arc(0,Y-1.6,9,pi*.92,pi*2.08);c.curve_to(5,Y-4+4*(1-up),-5,Y-4+4*(1-up),-8.6,Y);c.close_path();g.col(INK);c.fill()
def solat(g,x,y,h,u=1):
    """isteri bertelekung menadah tangan"""
    with P(g,x,y,0,h/100):
        D=hx('E3D3C4');g.path((-13,-44),[(-18,-24,-30,-10,-31,0),(31,0),(30,-10,18,-24,13,-44)],TK);g.path((-9,-14),[(-4,-20,4,-20,9,-14),(6,0),(-6,0)],D,.55)
        g.path((0,-76),[(12,-76,13.5,-62,12.5,-52),(17,-42,14,-34,0,-29),(-14,-34,-17,-42,-12.5,-52),(-13.5,-62,-12,-76,0,-76)],TK);g.circ(0,-61,7.3,D);g.circ(0,-60.6,6.5,SKIN,1,.92,1.08)
        for s in(-1,1):g.line([(s*13,-38),(s*18,-28),(s*(7+1*u),-34-6*u)],7.6,mix(TK,D,.55 if s<0 else .25));g.circ(s*(6.4+u),-37.5-6*u,3.3,SKIN)
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def wife(g,x,y,h,arm=(((-15,-58),(-13,-42)),((15,-58),(13,-42)))):ibu(g,x,y,h,PURP,ROSE,*arm)
# ---- alat lukisan projek ini
HJ=hx('2C8F7A');UG=hx('8E3B6E')
def gulung(g,x,y,k,co):
    """sejadah yang masih bergulung"""
    with P(g,x,y,0,k):g.rr(-150,-62,300,64,32,co);g.circ(150,-30,32,mix(co,WHITE,.2));g.ring(150,-30,18,6,mix(co,INK,.2));g.ring(150,-30,7,5,mix(co,INK,.2));[g.line([(X,-60),(X,0)],6,GOLD) for X in(-120,-104)];[g.line([(-150,-52+q*11),(-168,-50+q*11)],4,CREAM) for q in range(5)]
def bentang(g,x,y,k,co,v):
    """sejadah dibentang; v 0..1"""
    if v<=0:return
    if v<1:
        with P(g,x,y,0,1):g.c.save();g.c.rectangle(-300*k,-75*k+(1-v)*0,600*k,130*k*v);g.c.clip();sejadah(g,0,0,k,co);g.c.restore()
        gulung(g,x,y-70*k+125*k*v+20,k*(1.3-.3*v),co)
    else:sejadah(g,x,y,k,co)
def sujud(g,x,y,h,isteri=1,d=1):
    """sujud, dilihat dari sisi"""
    c=g.c;c.save();c.translate(x,y);c.scale(d*h/100,h/100)
    if isteri:
        D=hx('E3D3C4');g.path((-40,0),[(-44,-9,-38,-17,-28,-19),(-14,-22,2,-46,22,-44),(38,-42,42,-20,42,0)],TK);g.path((-6,-22),[(4,-16,6,-8,4,0),(-10,0),(-12,-10,-10,-18,-6,-22)],D,.6);g.circ(-33,-7.5,6,SKIN,1,1.05,.95);g.circ(-22,-2.5,3.2,SKIN);g.path((-29,-19),[(-40,-17,-43,-8,-39,0),(-37,-6,-34,-13,-26,-14)],D)
    else:
        S_=hx('6E2F55');g.path((2,0),[(0,-20,6,-42,24,-42),(40,-40,43,-18,42,0)],S_);[g.line([(8+q*10,-1),(10+q*9,-36+3*abs(q-1.5))],1.1,mix(S_,WHITE,.3),.7) for q in range(4)];g.path((-24,-12),[(-14,-24,2,-38,16,-41),(22,-30,14,-16,6,-10),(-8,-6,-18,-6,-24,-12)],TEAL);g.line([(-14,-14),(-12,-3),(-20,-2.5)],5.6,mix(TEAL,WHITE,.12));g.circ(-21,-2.6,3,SKIN);g.circ(-32,-8,7.4,SKIN);g.path((-29,-15.4),[(-38,-17,-41,-9,-39.5,-3),(-36,-6,-32,-11,-29,-15.4)],WHITE)
    c.restore()
def buaian(g,x,y,k,t,tidur=1):
    """buaian kain bergantung spring"""
    with P(g,x,y,.09*sin(t*2.2),k):
        g.line([(0,-560),(0,-330)],7,hx('AEB9D0'));[g.line([(-11,-520+q*22),(11,-510+q*22)],5,hx('8FA9B5')) for q in range(8)];g.path((0,-335),[(-70,-230,-150,-120,-150,-30),(-140,60,140,60,150,-30),(150,-120,70,-230,0,-335)],hx('FFD98A'),.42)
        g.path((-150,-40),[(-140,70,140,70,150,-40),(80,-4,-80,-4,-150,-40)],GOLD);bayi(g,0,-24,1.15,t);g.path((-150,-40),[(-140,70,140,70,150,-40),(90,18,-90,18,-150,-40)],GOLD);[heart(g,X,14+abs(X)*-.10,12,RED,1,0,0) for X in(-70,0,70)]
def menangis(g,x,y,k,t):
    """bayi menangis"""
    with P(g,x,y,.05*sin(t*22),k):
        g.path((-150,90),[(-160,10,160,10,150,90),(150,250),(-150,250)],hx('BFE3F7'));g.circ(0,-40,132,SKIN);g.circ(0,-172,26,INK);[g.circ(s*132,-30,22,SKIN) for s in(-1,1)];[g.circ(s*78,4,26,RED,.35) for s in(-1,1)]
        for s in(-1,1):g.line([(s*70,-78),(s*46,-62),(s*72,-48)],9,INK)
        o=1+.15*sin(t*18);g.circ(0,22,44*o,hx('8E3A36'),1,1,.9);g.circ(0,44,24,RED,1,1.2,.6)
        for s in(-1,1):
            for q in range(2):d=(t*1.6+q/2+(.25 if s>0 else 0))%1;g.circ(s*(72+60*d),-48+130*d*d,13*(1-d*.5),hx('6FB6E8'),1-d*.6,.8,1.25)
def botol(g,x,y,k,r=0):
    with P(g,x,y,r,k):g.rr(-36,-50,72,130,18,WHITE);g.rr(-36,0,72,80,18,hx('FFF1D6'));[g.line([(14,-14+q*24),(34,-14+q*24)],4,hx('9FB2D8')) for q in range(4)];g.rr(-42,-72,84,28,8,hx('F2A0B5'));g.path((-20,-72),[(-22,-104,-8,-100,-8,-122),(8,-122),(8,-100,22,-104,20,-72)],hx('F6C9A8'))
def pelikat(g,x,y,k):
    """kain pelikat berlipat"""
    with P(g,x,y,0,k):
        for q in range(3):
            Y=-34*(q+1);g.rr(-120,Y,240,34,10,hx('6E2F55') if q%2==0 else hx('8A3E6C'))
            for z in range(6):g.line([(-98+z*39,Y+3),(-98+z*39,Y+31)],4,hx('E9C48E'),.75)
            g.line([(-116,Y+17),(116,Y+17)],4,hx('E9C48E'),.75)
def bilik(g,t,w=1):
    """sudut solat"""
    stars(g,t,.5);gerbang(g,540,1330,330,470);ground(g,1560,hx('0E1533'));g.rr(-90,1546,1260,16,2,hx('3A4F96'));g.glow(540,1300,520,LITE,.3*w)
def rehal(g,x,y,k):
    with P(g,x,y,0,k):g.line([(-56,0),(40,-84)],14,KAYU);g.line([(56,0),(-40,-84)],14,KAYU);g.path((-86,-112),[(-50,-96,-20,-92,0,-76),(20,-92,50,-96,86,-112),(86,-94),(50,-78,20,-74,0,-58),(-20,-74,-50,-78,-86,-94)],CREAM);g.line([(0,-76),(0,-58)],4,GOLD)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # dua sejadah bersebelahan
        bilik(g,t);rehal(g,540,1590,.85);v1=sm((t-1.4)/.6);v2=sm((t-1.75)/.6);n=sm((t-3.2)/.6);dx=290-32*n
        if t<1.4:gulung(g,250,1660,1,HJ)
        else:bentang(g,540-dx,1700,.86,HJ,v1)
        if t<1.75:gulung(g,800,1660,1,UG)
        else:bentang(g,540+dx,1700,.86,UG,v2)
        k=sm((t-3.6)/.45)
        if k>0:
            with A(g,k):doaL(g,540-dx,1712,480,.9+.1*sin(t*2));solat(g,540+dx,1712,500,.9+.1*sin(t*2))
        if t>4.4:heart(g,540,1130-8*sin(t*4),58*pop(t,4.45),RED)
    elif i==1: # cahaya mata
        halo(g,540,1260,t,1.3);g.glow(540,1280,560,LITE,.7);ground(g,1700,hx('531436'));k=back((t-5.35)/.45);buaian(g,540,1400,1.12*max(k,.01),t)
        g.man(180,1780,570,shirt=TEAL,arms=(REACH,((16,-62),(26,-56))));wife(g,900,1784,540,(((-15,-62),(-25,-56)),((15,-60),(14,-44))))
        [bintang(g,250+q*145,870+34*abs(q-2),26*pop(t,6.3+q*.1),1,.1*sin(t*2+q),.8) for q in range(5)]
        drift(g,t,540,1130,6,RED,6.4,45)
    elif i==2: # sehelai sahaja
        bilik(g,t,.7);v=1-sm((t-8.1)/.6);bentang(g,790,1700,.86,HJ,v) if v>.02 else None;sejadah(g,290,1700,.86,UG);solat(g,290,1712,500,.9+.1*sin(t*2))
        g.man(790,1650 if v<.5 else 1660,520,shirt=TEAL,arms=(((-15,-62),(-2,-55)),((15,-62),(12,-57)))) if v<.6 else None
        if v<.6:bayi(g,800,1650-.60*520+30,.95,t);botol(g,955,1290,.6*pop(t,9.4),.2)
        if v<=.02:gulung(g,800,1790,1,HJ)
        g.glow(290,1480,300,LITE,.5)
    elif i==3: # bayi meragam, suami mendukung
        z=sm((t-12.95)/.35)
        if z<1:
            with A(g,1-z):
                g.glow(540,1300,560,LITE,.35);menangis(g,540,1310,1.55,t);[g.ring(540,1250,300+260*((t*1.2+q/3)%1),12*(1-((t*1.2+q/3)%1))+1,CREAM,.7*(1-((t*1.2+q/3)%1))) for q in range(3)]
        if z>0:
            with A(g,z):
                ground(g,1700,hx('4E0B17'));lampu(g,540,1000,.8,.8);b=.05*sin(t*3.4)
                with P(g,540,1790,b):g.man(0,0,680,shirt=TEAL,arms=(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,14,-.60*680+30,1.35,t)
                for q in range(3):d=((t-13.4)*.6+q/3)%1;txt(g,'sshh',720+60*d,1190-170*d,40+14*d,CREAM,sin(pi*d)) if t>13.4+q*.2 else None
    elif i==4: # isteri solat dengan tenang
        g.rr(-90,840,600,1210,1,hx('233A7A'));ground(g,1660,hx('0B1430'));g.rr(500,840,24,1220,2,hx('5C74C4'));gerbang(g,800,1300,250,360);g.glow(800,1440,420,LITE,.55*sm((t-15.6)/.6));sejadah(g,800,1720,.80,UG)
        s=t>16.6;(sujud(g,800,1716,430,1) if s else solat(g,800,1732,500,.9+.1*sin(t*2)));lampu(g,215,1020,.6,.5)
        with P(g,230,1790,.05*sin(t*3)):g.man(0,0,590,shirt=TEAL,arms=(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,12,-.60*590+26,1.12,t)
        [txt(g,'z',330+50*d,1330-150*d,36+24*d,CREAM,sin(pi*d)) for d in[((t-15)*.45+q/2)%1 for q in range(2)] if t>15.2]
    elif i==5: # bergilir
        v=sm((t-18.6)/.9);halo(g,540,1300,t,.7);g.glow(540,1300,560,LITE,.4);ground(g,1700,hx('083235'));a=t*1.3
        for q in(0,1):
            b=a+q*pi;pts=[(540+215*cos(b+z*.12),980+88*sin(b+z*.12)) for z in range(20)];g.line(pts,15,GOLD);X,Y=pts[-1];d=b+19*.12+pi/2;g.poly([(X+34*cos(d),Y+34*sin(d)*.6),(X+24*cos(d+2.3),Y+24*sin(d+2.3)),(X+24*cos(d-2.3),Y+24*sin(d-2.3))],GOLD)
        sejadah(g,270,1720,.86,mix(UG,HJ,v))
        if v<.5:
            q_=v*2;solat(g,270+270*q_,1732-60*q_,500*(1-.1*q_),.9);g.man(800-260*q_,1780+30*q_,590,shirt=TEAL,arms=(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,812-260*q_,1452+30*q_,1.12,t)
        else:
            q_=v*2-1;wife(g,540+260*q_,1784,560,(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,552+260*q_,1474,1.12,t);doaL(g,540-270*q_,1672+60*q_,460+20*q_,.9)
    elif i==6: # suami tertidur sebelum Isyak
        stars(g,t,.7);g.rr(620,860,350,330,10,hx('3A4F96'));g.rr(638,878,314,294,4,hx('0F1A44'));bulan(g,840,960,38);g.poly([(700,1172),(700,1110),(760,1060),(820,1110),(820,1172)],hx('3A4F96'));g.circ(760,1120,16,LITE);ground(g,1690,hx('070B1C'));jam(g,270,1000,118*pop(t,20.5),-pi/2+pi/6*8.75,-pi/2+2*pi*.75+.2*(t-20))
        katil(g,540,1690,1.55,t);k=pop(t,22.9);g.circ(150,1720,1,INK)
        for q in range(3):d=((t-21.6)*.45+q/3)%1;txt(g,'z',430+100*d,1360-230*d,50+46*d,CREAM,sin(pi*d)) if t>21.6+q*.2 else None
        g.rr(60,1610,96,70,10,hx('6E3F2C')) if 0 else None
        if k>0:g.circ(800,1370,84*k,hx('2F9F7C'));txt(g,'Isyak',800,1388,54*k,CREAM)
    elif i==7: # mengejutkan perlahan-lahan, kain pelikat
        lampu(g,330,1000,.8,.8);ground(g,1700,hx('160A26'));w=sm((t-26.2)/.3);katil(g,430,1700,1.35,t) if w<.5 else None
        if w>=.5:
            with P(g,430,1700,0,1.35):g.rr(-210,-110,420,112,18,hx('6E3F2C'));g.rr(-230,-212,34,220,10,hx('5B3324'));g.rr(-194,-142,390,62,22,CREAM);g.rr(-160,-150,250,70,24,BLUE)
            sit(g,330,1660,520,TEAL,up=1)
        r_=sm((t-24.4)/.4);tp=3*sin(t*7)*(t<26.1);X=860 if t>26.6 else 700
        X=700+170*sm((t-26.35)/.5);wife(g,X,1780,590,(((-15,-64),(-27,-55+tp)),((15,-60),(14,-44))) if t<26.3 else (((-15,-62),(-22,-52)),((15,-60),(14,-44))))
        k=pop(t,24.9)*(1-sm((t-27.2)/.3))
        if k>.02:bubble(g,700,1010,430,130,CREAM,1,1,k);txt(g,'Abang, Isyak...',700,1027,52*k,INK)
        z=pop(t,27.2)
        if z>0:pelikat(g,640,1512-60*(1-cl(z)),.78*z);kilau(g,745,1400,44*abs(sin(t*5)))
        if t>28.0:heart(g,540,1130-8*sin(t*4),58*pop(t,28.0),RED)
    elif i==8: # saling membantu mendekatkan diri kepada Allah
        s=sm((t-31.4)/.9);stars(g,t,.8);beam(g,540,130+80*s,420,1760,.7+.3*s);g.glow(540,900,620,LITE,.35+.5*s);n=6
        for q in range(n):w_=560-q*70;g.rr(540-w_/2,1720-q*74,w_,30,10,mix(hx('3A4F96'),LITE,q/n*(.4+.6*s)))
        f=max(0,(t-29.5)/.62);st=min(4,int(f));d=sm(cl((f-int(f))*1.6)) if f<4 else 0;ym=1720-(min(4,st)+(d if st<4 else 0))*74;yw=1720-(min(4,max(0,int(f-.5)))+(sm(cl(((f-.5)-int(f-.5))*1.6)) if 0<f-.5<4 else 0))*74;K=1-.05*min(f,4)
        g.man(455,ym,470*K,shirt=TEAL,arms=(REACH,((16,-62),(25,-58))));wife(g,455+225*K,yw,440*K,(((-15,-62),(-24,-60)),((15,-60),(14,-44))))
        for q in range(12):d=((t-29.2)*.4+q/12)%1;g.circ(540+((q*67)%11-5)*62,840+780*d,8,LITE,s*sin(pi*d))
    elif i==9: # rutin berubah
        g.glow(540,1260,600,LITE,.35);r=t*.9*(1+.0);k0=pop(t,33.9)
        for q in range(6):
            b=r+q*pi/3;X,Y=540+350*cos(b),1240+300*sin(b);k=pop(t,34.0+q*.1+(1.5 if q%2 else 0))
            if k>0:
                with P(g,X,Y,0,k*.98):
                    g.circ(0,0,112,CREAM)
                    if q==0:jam(g,0,0,76,-pi/2+t*2,-pi/2+t*14)
                    elif q==1:botol(g,0,16,.82,.2)
                    elif q==2:periuk(g,0,16,.76,t)
                    elif q==3:menangis(g,0,8,.44,t)
                    elif q==4:beg(g,0,-34,1.05)
                    else:bakul(g,0,14,.80)
        g.circ(540,1240,168*k0,hx('8E3B2E'),.25);sejadah(g,432,1262,.36*max(k0,.01),HJ);sejadah(g,648,1262,.36*max(k0,.01),UG);z=pop(t,36.2);heart(g,540,1170,46*z,RED)
    elif i==10: # apa yang boleh dimudahkan
        lampu(g,540,980,.7,.7);ground(g,1700,hx('070B1C'));s=sm((t-37.35)/.7);g.man(-60+270*s,1790,590,shirt=TEAL,walk=t*2 if s<.99 else None,arms=(REACH,((15,-64),(9,-80)) if 38.2<t<40 else ((16,-62),(26,-60))))
        with P(g,720,1794,.03*sin(t*3)):wife(g,0,0,565,(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,12,-.60*565+24,1.1,t)
        for q,(X,Y,s_) in enumerate(((330,1040,39.05),(560,960,39.35),(880,1040,39.65))):
            k=pop(t,s_);f=q==1 and t>40.4
            if k>0:
                with A(g,1 if f or t<40.4 else .4):
                    with P(g,X,Y,0,k*(1.15 if f else 1)):
                        g.circ(0,0,112,CREAM)
                        if q==0:botol(g,0,16,.85,.2)
                        elif q==1:bayi(g,0,8,1.15,t)
                        else:bakul(g,0,14,.8)
        if t>40.4:g.ring(560,960,138,11,GOLD);tick(g,660,1046,1.0*pop(t,40.55))
    elif i==11: # mendukung anak beberapa minit
        halo(g,480,1330,t,.7);g.glow(480,1300,560,LITE,.45);ground(g,1710,hx('531436'));k=pop(t,43.25)
        with P(g,440,1810,.05*sin(t*3)):g.man(0,0,760,shirt=TEAL,arms=(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,16,-.60*760+34,1.5,t)
        for q in range(4):d=((t-41.9)*.4+q/4)%1;heart(g,600+60*sin(d*5+q),1250-300*d,28,RED,sin(pi*d),0,0) if t>41.9+q*.1 else None
        jam(g,850,1080,140*max(k,.01),-pi/2+pi/6*9,-pi/2+2*pi/6*sm((t-43.4)/.8),(-pi/2,-pi/2+2*pi/6*sm((t-43.4)/.8)))
    else: # ruang untuk bersujud dan berdoa
        bilik(g,t,1);beam(g,320,80,250,1760,.8*sm((t-46)/.6));n=sm((t-48.75)/.7);sejadah(g,300,1700,.90,UG);sejadah(g,790,1700,.90,HJ);g.glow(300,1500,380,LITE,.6)
        if t<46.25:solat(g,300,1712,520,-.6)
        elif t<47.2:sujud(g,300,1694,450,1)
        else:solat(g,300,1712,520,.9+.1*sin(t*2))
        for q in range(7):d=((t-47.2)*.42+q/7)%1;g.circ(300+((q*53)%9-4)*30*d,1430-520*d,11*(1-d*.4),LITE,sin(pi*d)) if t>47.2+q*.08 else None
        Xm=1230-440*n
        if n>0:
            if n<1:g.man(Xm,1690,500,shirt=TEAL,walk=t*2,d=-1,arms=(((-15,-62),(-4,-54)),((15,-62),(13,-56))));bayi(g,Xm+8,1690-280,.9,t)
            else:
                doaL(g,790,1712,500,-1.1);bayi(g,800,1712-150,.95,t);heart(g,545,1120-8*sin(t*4),62*pop(t,49.55),RED)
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
