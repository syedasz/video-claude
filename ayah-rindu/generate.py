"""Motion teks + imej 'Ayah, Rindu'. python3 generate.py sheet <pecahan 0-1> | r <frame_a> <frame_b> <out.mp4>
Enjin lukisan (kelas G, words, scene) dikongsi dari ../rumah-mak/generate.py"""
import importlib.util,os,sys,subprocess,random
from math import sin,cos,pi,exp,hypot,atan2,acos
import cairocffi as C
_p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../rumah-mak/generate.py')
_s=importlib.util.spec_from_file_location('enjin',_p);E=importlib.util.module_from_spec(_s);_s.loader.exec_module(E)
from types import SimpleNamespace
W,H,FPS=E.W,E.H,E.FPS
hx,cl,eo,sm,back,pulse,steps=E.hx,E.cl,E.eo,E.sm,E.back,E.pulse,E.steps
LAMP,CREAM,DEEP,SKIN,TEAL,BRICK=E.LAMP,E.CREAM,E.DEEP,E.SKIN,E.TEAL,E.BRICK
GREEN,NAVY,HAIR,WOOD,SAMPIN,SONG=hx('4F7F68'),hx('3D5F92'),hx('24161F'),hx('4A2A26'),hx('B4803C'),hx('15101C')
B=.4614;T0=.6;CLIP=73.60          # saat setiap beat, beat pertama dalam video, mula potongan dalam lagu
# (tajuk, subtajuk, gerakan huruf, warna tengah, warna tepi, bilangan beat, peralihan masuk)
SC=[('AYAH','Tangan pertama yang|ajar aku melangkah.','bloom','D98A56','4A2347',16,None),
('BASIKAL','Dunia paling luas,|dari tempat duduk belakang.','walk','6FA39A','24474F',8,'push'),
('BAHU','Dari atas sini,|langit nampak dekat.','build','6C86B8','2B2F5E',8,'fade'),
('RINDU','Aku duduk seorang.|Air ingat kita berdua.','sway','34508A','0C1230',16,'iris'),
('SELIPAR','Masih di tangga.|Tiada siapa sampai hati alihkan.','rain','4A5470','161A30',8,'fade'),
('KOPI','Aku bancuh dua.|Satu sejuk sendiri.','drop','8A5638','2A1620',8,'cut'),
('CERMIN','Makin aku berusia,|makin nampak wajah ayah.','bloom','8C6A4A','2B1B2A',16,'iris'),
('KERUSI','Berayun perlahan,|macam baru ditinggalkan.','sway','7A4B58','231430',8,'fade'),
('GILIRAN','Kini aku yang memimpin.|Ayah masih mengiringi.','walk','E0A066','5A2F4A',8,'push'),
('DOA','Yang tak sempat dipeluk,|aku peluk dalam doa.','fade','3A3F78','0B0D26',16,'fade')]
ST=[T0+B*sum(s[5] for s in SC[:i]) for i in range(len(SC)+1)];N=len(SC);DUR=ST[-1]+1.4
class G(E.G):
    mono=None
    def col(s,c,a=1):
        if s.mono:c=s.mono
        s.c.set_source_rgba(*c,a)
    def lelaki(s,x,y,h,d=1,shirt=GREEN,pants=None,songkok=True,sampin=True,arms=((-19,-40),(19,-40)),walk=None,back_=False,hair=HAIR,lean=0,head=True):
        """lelaki dewasa tanpa wajah; tinggi 100 unit, tapak kaki di (x,y)"""
        k=s.c;pants=pants or tuple(v*.72 for v in shirt);w=6 if walk is None else 9*sin(walk*pi);v=w
        k.save();k.translate(x,y);k.rotate(lean);k.scale(d*h/100,h/100)
        for q in(-w,v):z=q*(.8 if walk is None else 1.05);s.line([(q*.6,-38),(z,-4)],11 if walk is None else 9.5,pants);s.circ(z,-1.8,4.6,SKIN,1,1.25,.55)
        s.line([(-12,-68),arms[0]],8.5,shirt);s.circ(*arms[0],4.3,SKIN)
        s.path((-12,-74),[(-18,-60,-16,-42,-17,-30),(17,-30),(16,-42,18,-60,12,-74)],shirt)
        if sampin:
            s.path((-16.5,-47),[(16.5,-47),(17.5,-24),(-17.5,-24)],SAMPIN)
            for q in range(4):s.line([(-13+q*8.6,-46),(-14+q*9.2,-25)],.9,LAMP,.55)
        if not back_:s.line([(0,-73),(0,-58)],1.1,CREAM,.5)
        s.line([(12,-68),arms[1]],8.5,tuple(min(1,q*1.16) for q in shirt));s.circ(*arms[1],4.3,SKIN)
        s.rr(-4,-80,8,9,3,tuple(q*.88 for q in SKIN))
        if head:s.kepala(back_,songkok,hair)
        k.restore()
    def kepala(s,back_,songkok,hair=HAIR):
        k=s.c;s.circ(-9,-85,2.2,SKIN);s.circ(9,-85,2.2,SKIN);s.circ(0,-85.5,9.4,SKIN,1,1,1.12)
        if back_:s.path((-9.4,-90),[(9.4,-90),(9.6,-84,8,-80,6.5,-79),(3,-77.6,-3,-77.6,-6.5,-79),(-8,-80,-9.6,-84,-9.4,-90)],hair)
        if songkok:s.path((-9.8,-88),[(-9,-101),(-4,-103,4,-103,9,-101),(9.8,-88),(4,-89.6,-4,-89.6,-9.8,-88)],SONG)
        else:
            k.new_path();k.arc(0,-87.5,10.2,pi*.98,pi*2.02);k.curve_to(5,-91,-3,-92,-10.2,-87);k.close_path();s.col(hair);k.fill()
    def duduk(s,x,y,h,shirt,songkok,sw=0):
        """duduk di tepi jeti, pinggul di (x,y)"""
        k=s.c;k.save();k.translate(x,y);k.scale(h/100,h/100);pn=tuple(v*.72 for v in shirt)
        k.translate(0,30)
        s.line([(-11,-67),(-19,-34)],8,shirt);s.circ(-19,-32,4,SKIN)
        s.path((-12,-74),[(-17,-60,-15,-42,-15,-28),(15,-28),(15,-42,17,-60,12,-74)],shirt);s.line([(11,-67),(19,-34)],8,shirt);s.circ(19,-32,4,SKIN)
        for q in(-1,1):s.line([(q*7,-30),(q*8+sw*q*3,2)],11,pn);s.circ(q*8+sw*q*3.4,7,4.4,SKIN,1,.9,1.2)
        s.rr(-4,-80,8,9,3,tuple(q*.88 for q in SKIN));s.kepala(False,songkok);k.restore()
def ik(ax,ay,bx,by,l1,l2,sg):
    d=min(hypot(bx-ax,by-ay),l1+l2-.1);a=atan2(by-ay,bx-ax)+sg*acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return ax+l1*cos(a),ay+l1*sin(a)
def palma(g,x,y,h,s,b,co):
    c=g.c;X,Y=x+s*36,y-h;g.line([(x,y),(x+s*12,y-h*.5),(X,Y)],22,co)
    for q in range(7):
        a=-pi+q*pi/6+.05*sin(b*pi/4+q);c.new_path();c.move_to(X,Y);c.curve_to(X+90*cos(a),Y+90*sin(a)-50,X+160*cos(a),Y+130*sin(a)-20,X+190*cos(a),Y+120*sin(a)+70);c.curve_to(X+140*cos(a),Y+100*sin(a)+10,X+80*cos(a),Y+60*sin(a),X,Y);c.close_path();g.col(co);c.fill()
def bukit(g,y,co,a=40,f=190,o=0):g.poly([(-80,2000)]+[(x,y+a*sin((x+o)/f)) for x in range(-80,1180,20)]+[(1160,2000)],co)
def curve(g,pts,w,co,a=1):
    c=g.c;c.new_path();c.set_line_width(w);c.set_line_cap(1);g.col(co,a);c.move_to(*pts[0]);c.curve_to(*pts[1],*pts[2],*pts[3]);c.stroke()
def wajah(g,x,y,r,tua,tutup=False,a=1):
    """wajah besar; tua = versi ayah (songkok, misai putih, kedut)"""
    c=g.c;BR=hx('5B3230');GY=hx('D9D3CC');c.save();c.translate(x,y);c.scale(r/100,r/100);c.push_group()
    for q in(-1,1):g.circ(q*94,8,20,tuple(v*.92 for v in SKIN))
    g.circ(0,0,100,SKIN,1,.95,1.18);hc=hx('8E8788') if tua else HAIR
    g.path((-97,2),[(-108,-60,-80,-100,-60,-104),(60,-104),(80,-100,108,-60,97,2),(88,-20,84,-46,80,-54),(-80,-54),(-84,-46,-88,-20,-97,2)],hc)
    if tua:g.path((-101,-44),[(-94,-150),(-40,-168,40,-168,94,-150),(101,-44),(40,-62,-40,-62,-101,-44)],SONG);curve(g,[(-94,-60),(-40,-78),(40,-78),(94,-60)],4,hx('3A3148'))
    else:g.path((-92,-40),[(-110,-120,-40,-146,20,-138),(90,-136,112,-90,92,-40),(70,-78,20,-84,-20,-76),(-50,-74,-80,-66,-92,-40)],HAIR)
    for q in(-1,1):
        curve(g,[(q*62,-20),(q*52,-31),(q*32,-32),(q*20,-24)],8 if tua else 9,GY if tua else HAIR)
        if tutup:c.new_path();c.set_line_width(6);g.col(BR);c.arc(q*40,2,17,.14*pi,.86*pi);c.stroke()
        else:g.circ(q*40,8,8.5,HAIR,1,1,1.15);g.circ(q*40+3,4,2.6,CREAM)
        if tua:
            for z in range(3):curve(g,[(q*66,4+z*8),(q*72,2+z*10),(q*76,2+z*11),(q*82,2+z*13)],2.6,BR,.45)
            curve(g,[(q*30,42),(q*46,52),(q*50,64),(q*48,74)],3,BR,.4)
    curve(g,[(2,12),(12,32),(12,38),(-2,39)],5,BR,.55)
    if tua:g.path((0,50),[(18,44,40,52,48,64),(28,64,10,62,0,60),(-10,62,-28,64,-48,64),(-40,52,-18,44,0,50)],GY);curve(g,[(-22,74),(-10,83),(10,83),(22,74)],6,hx('9C4F4B'))
    else:curve(g,[(-22,66),(-10,72 if not tutup else 68),(10,72 if not tutup else 68),(22,66)],6,hx('9C4F4B'))
    c.pop_group_to_source();c.paint_with_alpha(a);c.restore()
def cawan(g,x,y,k,b,panas):
    c=g.c;c.save();c.translate(x,y);c.scale(k,k)
    g.circ(0,84,150,DEEP,.3,1,.16);g.circ(0,74,140,hx('E9D9C0'),1,1,.17);g.circ(0,70,92,hx('CDB79A'),1,1,.15)
    c.new_path();c.set_line_width(17);g.col(CREAM);c.arc(100,-6,36,-pi/2,pi/2);c.stroke()
    g.path((-100,-70),[(-98,10,-70,66,-44,72),(44,72),(70,66,98,10,100,-70)],CREAM);g.circ(0,-70,100,hx('E9D9C0'),1,1,.2);g.circ(0,-68,88,hx('3B1D16'),1,1,.17)
    for q in range(5):g.circ(-56+q*28,-14+3*abs(q-2)*-1+6,7,TEAL,.8)
    for q in range(3):
        for w,al in((22,.10),(9,.30)):g.line([(-36+q*36+20*sin(z/20*6-b*.9+q*2)*(.3+z/20),-90-z*13*(.85+.15*q)) for z in range(21)],w,CREAM,al*panas)
    c.restore()
def selipar(g,x,y,k,r,co,st,m=1):
    c=g.c;c.save();c.translate(x,y);c.scale(k,k*.62);c.rotate(r);c.scale(m,1)
    sole=[(-34,-96,-50,-40,-40,6),(-34,40,-38,60,-32,88),(-20,120,22,120,32,88),(38,60,30,40,38,6),(50,-50,34,-124,0,-124)]
    c.save();c.translate(8,24);g.path((0,-124),sole,DEEP,.45);c.restore();c.save();c.translate(0,12);g.path((0,-124),sole,tuple(v*.6 for v in co));c.restore();g.path((0,-124),sole,co)
    curve(g,[(0,-70),(-24,-62),(-44,-30),(-43,8)],15,st);curve(g,[(0,-70),(24,-62),(44,-30),(41,8)],15,st);g.circ(0,-72,10,st);c.restore()
BIN=[(420,760),(420,850),(420,985),(372,1105),(468,1105),(340,905),(530,960),(650,905),(650,955),(650,1035),(618,1110),(686,1110),(738,985)]
TALI=[(0,1),(1,2),(2,3),(2,4),(1,5),(1,6),(6,8),(7,8),(8,9),(9,10),(9,11),(8,12)]
def bintang(g,seed,n,b,y0=640,y1=1250):
    random.seed(seed)
    for q in range(n):x,y,z=random.uniform(20,1060),random.uniform(y0,y1),random.random();g.circ(x,y,2+2.4*z*(.6+.4*sin(b*pi/4+q)),CREAM,.25+.4*z)
_r={}
def art(i,g,b,t,p):
    c=g.c;nb=SC[i][5]
    if i==0: # berjalan pulang waktu senja
        g.circ(540,1110,250+6*p,hx('FFD79A'),.95);g.glow(540,1110,760,LAMP,.42+.12*p)
        for q in range(3):g.rr(120+q*300+b*(5+q*2),900+q*85,240,10,5,CREAM,.28)
        bukit(g,1330,hx('8E4A55'),36,170);bukit(g,1410,hx('6B3650'),24,120,300);g.poly([(-80,1470),(1160,1470),(1160,2000),(-80,2000)],hx('3F2142'))
        g.poly([(470,1470),(610,1470),(980,2000),(100,2000)],hx('8A5148'));st=steps(b/2,.8)+.5;palma(g,70,1500,520,1,b,hx('321A38'));palma(g,1010,1500,420,-1,b,hx('321A38'))
        random.seed(3)
        for q in range(46):
            x=random.uniform(-40,1120);y=random.uniform(1500,1900);hw=60+(y-1470)*.72
            if abs(x-540)>hw:sw=9*sin(b*pi/4+x*.01);[g.line([(x+z*9,y),(x+z*15+sw,y-52)],5,hx('C98A4E'),.6) for z in(-1,0,1)]
        z=1-.012*b;c.save();c.translate(540,1690-b*5);c.scale(z,z);bob=-9*abs(cos(st*pi))
        for x,w,h in((-90,95,190),(150,62,120)):g.path((x-w,0),[(x+w,0),(x+w*1.3,h),(x-w*1.3,h)],DEEP,.32)
        hd=-265;g.lelaki(-90,bob,640,walk=st,back_=True,arms=((-19,-40),(25,-43)));g.kid(150,bob*.6,350,walk=st+1,arms=((-26,-76),(16,-42)),shirt=BRICK);g.circ(150,-.835*350+bob*.6,47,HAIR)
        c.restore()
        for q in range(4):
            x=250+q*85+b*16;y=830-q%2*42-b*4;f=16*sin(b*pi+q);g.line([(x-26,y-f),(x,y),(x+26,y-f)],5,hx('4A2347'),.8)
    elif i==1: # basikal
        g.circ(830,880,95,hx('FFE3AE'),.9);g.glow(830,880,420,CREAM,.35);d=b*150
        bukit(g,1260,hx('4F8783'),44,210,d*.12);bukit(g,1360,hx('3A6C6C'),30,140,d*.3)
        for q in range(4):palma(g,(q*430-d*.7)%1720-250,1560,520+(q%2)*90,1 if q%2 else -1,b,hx('24504F'))
        g.poly([(-80,1545),(1160,1545),(1160,2000),(-80,2000)],hx('1D3A42'));g.rr(-80,1655,1260,12,2,hx('2E545A'))
        for q in range(8):g.rr((q*190-d*1.6)%1520-220,1790,100,12,6,CREAM,.4)
        c.save();c.translate(0,130-7*abs(sin(b*pi)));IR=hx('1A2430');X1,X2,Y,R=330,760,1470,122;a=b*150/R
        for x in(X1,X2):
            g.ring(x,Y,R,15,IR);g.ring(x,Y,R-13,4,CREAM,.6)
            for q in range(6):g.line([(x+R*cos(a+q*pi/6),Y+R*sin(a+q*pi/6)),(x-R*cos(a+q*pi/6),Y-R*sin(a+q*pi/6))],2.5,CREAM,.5)
        px,py=530,Y+6;seat=(478,1275);hb=(706,1262);ca=b*pi/2;foot=lambda o:(px+52*cos(ca+o),py+52*sin(ca+o))
        def leg(o,co):
            f=foot(o);kx=ik(478,1262,f[0],f[1]-12,145,150,-1);g.line([(478,1262),kx,(f[0],f[1]-12)],42,co);g.rr(f[0]-20,f[1]-16,64,20,10,IR)
        leg(pi,hx('2A4A3C'))
        for l in([(X1,Y),(px,py),(700,1300),(490,1310),(px,py)],[(X1,Y),(490,1310)],[(X2,Y),(696,1255)],[seat,(490,1310)]):g.line(l,14,BRICK)
        g.line([(X1-70,1330),(478,1330)],14,IR);g.line([(X1,Y),(X1-30,1330)],8,IR);g.rr(432,1262,96,20,10,IR);g.line([(696,1255),(690,1226),(740,1222)],12,IR);g.ring(px,py,34,8,CREAM,.8)
        # anak di belakang
        g.line([(338,1300),(395,1330),(388,1420)],30,hx('2B3A55'));g.path((300,1312),[(294,1250,304,1190,318,1168),(368,1168),(384,1200,384,1270,376,1312)],TEAL)
        c.save();c.translate(346,1118);c.rotate(.05*sin(b*pi/2));g.circ(0,0,50,SKIN);c.new_path();c.arc(-4,-8,53,pi*.8,pi*1.95);c.curve_to(26,-20,-10,-24,-40,20);c.close_path();g.col(HAIR);c.fill();c.restore()
        # ayah
        leg(0,hx('3A6350'));g.path((436,1282),[(420,1190,476,1050,532,1010),(600,1000),(612,1070,570,1200,532,1288)],GREEN);g.line([(576,1052),(640,1170),(700,1222)],34,tuple(v*1.16 for v in GREEN));g.circ(706,1224,20,SKIN)
        g.line([(352,1200),(440,1226),(500,1218)],24,tuple(v*1.18 for v in TEAL));g.circ(506,1217,15,SKIN)
        c.save();c.translate(600,1010+85*6.1);c.rotate(0);c.scale(6.1,6.1);c.translate(0,-13);g.rr(-6,-81,8,12,3,SKIN);g.kepala(False,True);c.restore();c.restore()
    elif i==2: # atas bahu ayah
        g.glow(540,1080,760,CREAM,.25+.1*p)
        for q,(x,y,k) in enumerate(((180,840,1),(930,1130,.8),(120,1230,.7))):
            x+=b*9*(1 if q%2 else -1)
            for a,z,r in((-70,8,42),(0,-14,62),(72,6,46)):g.circ(x+a*k,y+z*k,r*k,CREAM,.75)
            g.rr(x-112*k,y+6*k,230*k,46*k,23*k,CREAM,.75)
        bukit(g,1610,hx('3E5B52'),20,170);bukit(g,1690,hx('2A4240'),14,120);sw=.035*sin(b*pi/4)
        kx,ky=850+36*sin(b*pi/4),800+22*sin(b*pi/2);c.save();c.translate(520,1720);c.rotate(sw)
        g.line([(-46,-585),(-66,-745)],30,TEAL)
        g.path((-62,-560),[(-72,-640,-62,-690,-50,-706),(50,-706),(62,-690,72,-640,62,-560)],TEAL);g.circ(0,-770,60,SKIN);c.new_path();c.arc(-2,-780,64,pi*.92,pi*1.98);c.curve_to(28,-790,-20,-800,-62,-762);c.close_path();g.col(HAIR);c.fill()
        hd=(132,-812-14*p);g.line([(46,-690),hd],28,tuple(v*1.18 for v in TEAL));g.circ(*hd,17,SKIN);g.line([(-46,-690),(-92,-790)],28,TEAL);g.circ(-94,-796,17,SKIN)
        g.lelaki(0,0,690,arms=((-12,-68),(12,-68)))
        for q in(-1,1):g.line([(q*58,-560),(q*76,-440)],36,hx('2B3A55'));g.circ(q*76,-424,20,SKIN);g.line([(q*96,-455),(q*118,-380),(q*70,-452)],30,tuple(v*(1.16 if q>0 else 1) for v in GREEN));g.circ(q*72,-458,25,SKIN)
        X=520+hd[0]*cos(sw)-hd[1]*sin(sw);Y=1720+hd[0]*sin(sw)+hd[1]*cos(sw);c.restore()
        curve(g,[(X,Y),(X+60,Y+40),(kx-60,ky+130),(kx,ky)],3,CREAM,.9)
        c.save();c.translate(kx,ky);c.rotate(.16+.1*sin(b*pi/2));k=1.4*back((b+.4)/.9);c.scale(k,k)
        g.line([(0,-66),(0,120)],6,WOOD);g.path((-118,-4),[(-70,-44,-30,-46,0,-40),(30,-46,70,-44,118,-4),(70,18,30,26,0,18),(-30,26,-70,18,-118,-4)],BRICK)
        c.new_path();c.arc(0,72,58,-.12*pi,1.12*pi);c.arc_negative(0,48,56,1.0*pi,0);c.close_path();g.col(LAMP);c.fill();g.circ(0,-58,13,LAMP)
        for q in range(5):g.circ(-68+q*34,-12-4*(2-abs(q-2)),7,CREAM)
        for q in(-1,1):g.circ(q*34,102,6,BRICK)
        c.restore()
    elif i==3: # jeti, pantulan dua orang
        WL=1500;bintang(g,5,46,b,640,1150);g.circ(790,850,84,CREAM,.95);g.glow(790,850,430,CREAM,.3+.12*p);bukit(g,1310,hx('1B2A58'),34,200);g.poly([(-80,1360),(1160,1360),(1160,2000),(-80,2000)],hx('14204A'))
        def atas(g,dua):
            for x in(110,330):g.line([(x,1290),(x,WL+10)],26,hx('2A1B30'))
            g.line([(690,1290),(690,WL+10)],26,hx('2A1B30'))
            if dua>0:
                if dua<1:g.c.push_group()
                g.duduk(575,1262,560,GREEN,True,.6*sin(b*pi/4+1))
                if dua<1:g.c.pop_group_to_source();g.c.paint_with_alpha(dua)
            g.duduk(385,1262,560,NAVY,False,.6*sin(b*pi/4));g.rr(-80,1262,830,30,6,hx('5A3A3A'))
            for q in range(7):g.line([(10+q*108,1264),(10+q*108,1290)],3,hx('2A1B30'))
            for x in(-8,8):g.line([(x*0+385-8*5.6+x*5.6+ (45 if x<0 else 45)*0+ (0),1262),(385,1262)],.01,DEEP)
        dua=sm((b-4.5)/3)
        if 's' not in _r:_r['s']=C.ImageSurface(C.FORMAT_ARGB32,W,560)
        s=_r['s'];k=C.Context(s);k.set_operator(C.OPERATOR_CLEAR);k.paint();k.set_operator(C.OPERATOR_OVER);k.scale(1,-.62);k.translate(0,-WL);g2=G(k);g2.circ(790,980,84,CREAM,.8);atas(g2,dua);s.flush()
        for y in range(0,420,4):
            o=(2+y*.02)*sin(y*.05-b*1.25)+3*sin(y*.021+b*.8);c.save();c.rectangle(-80,WL+y,1240,4);c.clip();c.set_source_surface(s,o,WL);c.paint_with_alpha(.72-.42*y/420);c.restore()
        g.glow(480,1690,330,LAMP,(.20+.12*p)*dua);random.seed(8)
        for q in range(26):x,y,w=random.uniform(0,1080),random.uniform(1400,1890),random.uniform(40,130);g.line([(x+12*sin(b*.7+q),y),(x+w+12*sin(b*.7+q),y)],3,CREAM,.10+.12*sin(b*.8+q)**2)
        atas(g,0)
    elif i==4: # selipar di tangga
        g.poly([(-80,640),(1160,640),(1160,1130),(-80,1130)],hx('3A2A38'));g.rr(250,690,580,440,4,hx('261A28'));g.rr(278,718,524,412,2,LAMP,.85);g.glow(540,980,620,LAMP,.35+.12*p)
        for q,y in enumerate((1130,1330,1540,1760)):
            g.poly([(-80,y),(1160,y),(1160,y+140),(-80,y+140)],[hx('7E5446'),hx('6F4A42'),hx('5D3E3D'),hx('4B3337')][q]);g.poly([(-80,y+140),(1160,y+140),(1160,y+230),(-80,y+230)],[hx('4A2F33'),hx('40292F'),hx('36232B'),hx('2A1C26')][q])
        g.poly([(278,1130),(802,1130),(930,1470),(150,1470)],LAMP,.16)
        selipar(g,455,1408,1.25,-.07,hx('8E5B38'),WOOD);selipar(g,600,1408,1.25,.07,hx('8E5B38'),WOOD,-1)
        for q,x in enumerate((760,846)):
            f=back((b-3-q)/.6)
            if b>3+q:selipar(g,x,1420-(1-f)*160,.72,.05,TEAL,CREAM,1-2*q)
        random.seed(9)
        for q in range(70):x,s,l=random.uniform(-40,1180),random.uniform(1300,2000),random.uniform(40,85);y=600+(random.uniform(0,1500)+t*s)%1450-60;g.line([(x-y*.06,y),(x-(y+l)*.06,y+l)],3,hx('C5D8EC'),.34)
        for q in range(6):u=(b+q*.37)%1;c.save();c.translate(90+q*185,1810+(q%2)*40);c.scale(1,.28);g.ring(0,0,14+60*u,7,hx('C5D8EC'),.6*(1-u));c.restore()
    elif i==5: # dua cawan kopi
        g.rr(200,700,680,560,8,hx('3A1F26'));g.rr(226,726,628,508,4,hx('E8A865'));g.circ(700,940,78,hx('FFE3AE'));c.save();c.rectangle(226,726,628,508);c.clip();bukit(g,1130,hx('A8604A'),30,110);bukit(g,1190,hx('7A3F44'),16,80);c.restore();g.line([(540,726),(540,1234)],14,hx('3A1F26'));g.line([(226,960),(854,960)],14,hx('3A1F26'));g.glow(620,980,620,LAMP,.24+.1*p)
        # kerusi kosong di seberang
        for x in(660,860):g.line([(x,1050),(x,1470)],24,WOOD)
        for y in(1070,1150,1230):g.rr(655,y,210,34,10,hx('6B3F33'))
        g.poly([(-80,1450),(1160,1450),(1160,2000),(-80,2000)],hx('6E4030'));g.rr(-80,1440,1260,30,4,hx('94583E'))
        for q in range(4):g.line([(-80,1560+q*100),(1160,1556+q*100)],3,hx('4E2A26'),.5)
        cawan(g,330,1590,1.18,b,.8+.2*p);cawan(g,745,1550,1.05,b,cl(1-(b-2)/3.5))
        d=b-5
        if d>0:g.glow(745,1490,200,hx('9FC1E0'),.3*sm(d))
    elif i==6: # cermin
        for x in range(-60,1160,120):g.line([(x,640),(x,2000)],3,hx('5B4038'),.35)
        X,Y=590,1130;g.glow(X,Y,740,LAMP,.25+.14*p);u=sm((b-5)/2.5);g.circ(X+14,Y+22,322,DEEP,.35,1,1.32);g.circ(X,Y,322,SAMPIN,1,1,1.32);g.circ(X,Y,300,hx('7A4E2C'),1,1,1.33);g.circ(X,Y,286,hx('B9C6C9'),1,1,1.34)
        for q in range(28):a=q*pi/14;g.circ(X+311*cos(a),Y+311*1.32*sin(a),7+2*p,LAMP)
        c.save();c.translate(X,Y);c.scale(286,286*1.34);c.new_path();c.arc(0,0,1,0,2*pi);c.restore();c.save();c.clip();g.glow(X,Y,480,CREAM,.45);sway=5*sin(b*pi/8)
        def bust(tua,a):
            c.push_group();sh=GREEN if tua else NAVY;g.rr(X-34+sway,Y+90,68,120,20,tuple(v*.85 for v in SKIN));g.path((X-60+sway,Y+182),[(X-200,Y+215,X-265,Y+270,X-275,Y+460),(X+275,Y+460),(X+265,Y+270,X+200,Y+215,X+60+sway,Y+182),(X+30,Y+215,X-30,Y+215,X-60+sway,Y+182)],sh)
            if tua:g.line([(X+sway,Y+212),(X,Y+330)],7,CREAM,.6);[g.circ(X+sway*.5,Y+235+q*42,6,LAMP) for q in range(3)]
            wajah(g,X+sway,Y+20,118,tua);c.pop_group_to_source();c.paint_with_alpha(a)
        bust(False,1)
        if u>0:bust(True,u)
        f=(b-5)/2.5
        if 0<f<1:
            x=X-420+840*f;c.new_path();c.move_to(x-60,700);c.line_to(x+60,700);c.line_to(x-40,1560);c.line_to(x-160,1560);c.close_path();g.col(CREAM,.45*sin(f*pi));c.fill()
        g.poly([(X-260,Y-240),(X-150,Y-370),(X-100,Y-370),(X-270,Y-120)],CREAM,.25);c.restore()
        # aku, dari belakang
        g.path((-20,2000),[(-40,1720,40,1640,150,1610),(330,1610),(450,1640,520,1740,520,2000)],tuple(v*.62 for v in NAVY));g.rr(190,1530,100,110,30,tuple(v*.7 for v in SKIN));g.circ(240+sway,1450,108,tuple(v*.8 for v in HAIR),1,.95,1.15)
        for q in(-1,1):g.circ(240+sway+q*104,1465,20,tuple(v*.7 for v in SKIN))
    elif i==7: # kerusi malas kosong
        for x in range(-60,1160,90):g.line([(x,640),(x,1600)],3,hx('3A2136'),.45)
        g.rr(90,760,330,400,6,WOOD);g.rr(110,780,290,360,3,hx('F0B878'));g.line([(255,780),(255,1140)],10,WOOD);g.line([(110,955),(400,955)],10,WOOD);g.poly([(110,1140),(400,1140),(900,1700),(420,1700)],LAMP,.13+.05*p);g.glow(255,960,460,LAMP,.3+.1*p)
        g.poly([(-80,1600),(1160,1600),(1160,2000),(-80,2000)],hx('2A1830'));g.circ(560,1712,330,hx('8C4B45'),.8,1,.17);g.circ(560,1712,270,hx('B4803C'),.45,1,.16)
        # songkok di rak
        g.rr(640,896,240,20,4,hx('9A5B40'));g.poly([(670,916),(690,916),(670,950)],WOOD);g.poly([(850,916),(830,916),(850,950)],WOOD);c.save();c.translate(760,804);g.path((-78,96),[(-70,6),(-30,-10,30,-10,70,6),(78,96),(30,84,-30,84,-78,96)],SONG);curve(g,[(-74,82),(-30,70),(30,70),(74,82)],4,hx('4A3F5C'));c.restore()
        a=.115*exp(-.05*b)*sin(b*pi/2);cx=560+a*330;c.save();c.translate(cx,1700);c.rotate(a);WD,WL=hx('6B3A2E'),hx('9A5B40')
        c.new_path();c.set_line_width(22);c.set_line_cap(1);g.col(WD);c.arc(0,-760,770,pi/2-.36,pi/2+.36);c.stroke()
        for l in([(-150,-10),(-130,-250)],[(150,-10),(140,-230),(140,-370)],[(-130,-250),(-250,-690)]):g.line(l,22,WD)
        g.line([(-150,-240),(170,-262)],30,WL);g.line([(-195,-400),(180,-388)],22,WL)
        g.line([(-110,-250),(-228,-690)],16,WL);g.rr(-300,-722,110,40,16,WL)
        g.path((-262,-655),[(-190,-668,-168,-640,-160,-600),(-130,-500,-110,-380,-92,-300),(-130,-290,-170,-300,-186,-330),(-210,-440,-240,-560,-262,-655)],GREEN)
        for q in range(4):g.line([(-240+q*20,-600+q*76),(-172+q*20,-612+q*76)],7,CREAM,.5)
        c.restore()
        # radio lama
        g.rr(800,1420,230,24,4,WOOD);[g.line([(x,1440),(x,1640)],16,WOOD) for x in(825,1005)];g.rr(815,1290,200,132,16,BRICK);g.circ(875,1356,42,hx('3A1F26'));[g.ring(875,1356,12+q*11,3,CREAM,.5) for q in range(3)];g.rr(932,1318,66,26,4,LAMP);g.circ(948,1380,11,CREAM);g.circ(984,1380,11,CREAM);g.line([(980,1292),(1026,1190)],4,CREAM)
        for q in range(3):u=(b/4+q/3)%1;x,y=880+50*sin(u*5+q),1260-u*230;g.line([(x,y),(x,y-56),(x+28,y-46)],6,CREAM,sin(u*pi)*.7);g.circ(x-11,y+2,12,CREAM,sin(u*pi)*.7)
    elif i==8: # dua orang, tiga bayang
        g.circ(540,1080,200+6*p,hx('FFE3AE'));g.glow(540,1080,800,LAMP,.5+.14*p);bukit(g,1250,hx('B86A58'),30,180,b*8);g.poly([(-80,1330),(1160,1330),(1160,2000),(-80,2000)],hx('D08A5A'));g.poly([(430,1330),(650,1330),(1160,2000),(-80,2000)],hx('E8B27A'));st=steps(b,.75)+.5;bob=-10*abs(cos(st*pi));Y=1500
        c.save();c.rectangle(-80,Y-6,1240,600);c.clip();c.translate(0,Y);c.transform(C.Matrix(1.12,0,0,-.62,-62,0));m=G(c);m.mono=hx('5A2F4A');c.push_group()
        m.lelaki(470,0,560,walk=st,songkok=False,sampin=False,arms=((-22,-42),(25,-44)));m.kid(690,0,310,walk=st+1,arms=((-26,-78),(16,-42)))
        c.pop_group_to_source();c.paint_with_alpha(.62);u=sm((b-2)/2)
        c.push_group();m.lelaki(238,0,560,walk=st+1,arms=((-19,-40),(24,-66)));c.pop_group_to_source();c.paint_with_alpha(.62*u);c.restore()
        g.glow(238,1690,210,LAMP,.35*u*(.6+.4*p))
        g.lelaki(470,Y+bob,560,walk=st,shirt=NAVY,songkok=False,sampin=False,arms=((-20,-40),(25,-44)));g.kid(690,Y+bob*.6,310,walk=st+1,arms=((-26,-78),(16,-42)),shirt=BRICK)
        for q in range(8):u=(b*.12+q*.125)%1;g.circ(80+q*135+25*sin(b*.5+q),1650-u*800,5,CREAM,.6*sin(u*pi))
    else: # doa jadi buruj
        bintang(g,12,40,b,640,1300);g.glow(540,960,560,hx('8FA2E8'),.16+.08*p)
        X,Y=540,1720+4*sin(b*pi/4);tiba=lambda q:1.6+q*.72
        for a,z in TALI:
            f=eo((b-max(tiba(a),tiba(z))-.2)/1.0)
            if f>0:A,Z=BIN[a],BIN[z];g.line([A,(A[0]+(Z[0]-A[0])*f,A[1]+(Z[1]-A[1])*f)],4,LAMP,.75)
        for q,(x,y) in enumerate(BIN):
            d=b-tiba(q)
            if d>=0:g.glow(x,y,46+26*exp(-2*d)*2+8*p,LAMP,.75);g.circ(x,y,9 if q not in(0,7) else 13,CREAM)
            elif d>-1.7:
                f=sm(1+d/1.7);xx=X+(x-X)*f+60*sin(f*pi)*(1 if q%2 else -1);yy=Y-150+(y-Y+150)*f;g.glow(xx,yy,54,LAMP,.8);g.circ(xx,yy,7,CREAM)
        g.glow(X,1560,560,LAMP,.26+.12*p);SH=tuple(v*1.16 for v in NAVY)
        g.path((X-52,Y-268),[(X-190,Y-240,X-270,Y-170,X-330,Y+300),(X+330,Y+300),(X+270,Y-170,X+190,Y-240,X+52,Y-268)],NAVY);g.rr(X-30,Y-320,60,78,18,tuple(v*.88 for v in SKIN));g.line([(X,Y-250),(X,Y-120)],6,CREAM,.5)
        c.save();c.translate(X,Y-390);c.rotate(-.0);wajah(g,0,0,84,False,True);g.path((-86,-34),[(-80,-122),(-34,-138,34,-138,80,-122),(86,-34),(34,-50,-34,-50,-86,-34)],SONG);c.restore()
        for s in(-1,1):
            c.save();c.translate(X+s*70,Y-90);c.scale(s*.86,.86);g.path((210,230),[(130,160,80,90,54,40),(140,0,220,10,300,150)],SH)
            g.path((-70,8),[(-80,40,-36,92,40,84),(96,78,130,40,120,-6),(116,-30,92,-26,90,-4),(60,-22,-10,-22,-70,8)],SKIN);[g.line([(-54+q*36,12+q*3),(-10+q*34,24+q*4)],4,hx('B57C5C'),.7) for q in range(3)];c.restore()
        g.glow(X,Y-110,230+40*p,LAMP,.5)
E.S=[s[:5] for s in SC];E.art=art;E.G=G;E.B=B
_sc=E.scene
def scene(c,i,t):E.T0=ST[i]-i*E.SC;_sc(c,i,t)
def frame(c,t):
    i=max([k for k in range(N) if t>=ST[k]] or [0]);u=t-ST[i];m=SC[i][6];d=.4 if m=='fade' else .3
    if i and u<d and m!='cut':
        f=sm(u/d);ex=ST[i]-.001
        if m=='push':
            for k,x in((i-1,-W*f),(i,W*(1-f))):c.save();c.translate(x,0);c.rectangle(0,0,W,H);c.clip();scene(c,k,ex if k<i else t);c.restore()
        elif m=='iris':scene(c,i-1,ex);c.save();c.new_path();c.arc(540,1200,1450*f,0,2*pi);c.clip();scene(c,i,t);c.restore()
        else:scene(c,i-1,ex);c.push_group();scene(c,i,t);c.pop_group_to_source();c.paint_with_alpha(f)
    else:scene(c,i,t)
    if i and m in('cut','iris') and u<.22:c.set_source_rgba(*LAMP,.28*(1-u/.22));c.paint()
    e=sm((t-(DUR-1.3))/1.2)
    if e>0:c.set_source_rgba(*hx('0A0716'),e);c.paint()
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='info':print(CLIP,round(DUR,3),round(DUR*FPS))
    elif sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for i in range(N):frame(c,ST[i]+float(sys.argv[2])*SC[i][5]*B);s.write_to_png(f'st/{i:02d}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
