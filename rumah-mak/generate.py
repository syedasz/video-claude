"""Motion teks + imej ikut rentak. python3 generate.py sheet <beat> | r <frame_a> <frame_b> <out.mp4>"""
import cairocffi as C,numpy as np,math,sys,subprocess,os,random
from math import sin,cos,pi,exp
W,H=1080,1920;FPS=30;B=.4412;T0=1.0;SC=8*B;DUR=36.44;N=10
hx=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4))
LAMP,CREAM,ROSE,DEEP=hx('FFC45C'),hx('FBEBD3'),hx('D9828B'),hx('1B1230')
SKIN,TEAL,PLUM,BRICK=hx('D9A27C'),hx('4FA3A0'),hx('5A3357'),hx('B9543F')
TF,SF='TeX Gyre Bonum','Lora'
# (tajuk, subtajuk, gerakan huruf, warna tengah, warna tepi)
S=[('MAK','Masih menunggu|di muka pintu.','bloom','6E3A4C','21132B'),
('TANGAN','Yang membuai kita|sampai lena.','sway','A85D4E','3E1F36'),
('PINDAH','Dua beg baju.|Selebihnya ditinggalkan.','walk','5B6C8C','1E2440'),
('SEWA','Bumbung orang lain,|rindu rumah sendiri.','rain','2F4663','0F1730'),
('ABANG','Tiga kali berdering.|Angkatlah.','ring','4A3A6B','150F2B'),
('RUMAH','Di sinilah kita|belajar jadi keluarga.','build','D9825A','5A2A48'),
('KENANGAN','Semua tergantung|di dinding yang sama.','drop','3F7470','17323D'),
('JEJAK','Tinggi kita masih|bertanda di tiang.','grow','8A5A3C','35202A'),
('WANG','Habis dikira, tinggal|anak kunci lama.','blow','3C5A50','121F26'),
('DOA','Nama abang tetap|disebut setiap malam.','fade','4B4272','120D26')]
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
eo=lambda x:1-(1-cl(x))**3
sm=lambda x:(lambda y:y*y*(3-2*y))(cl(x))
def back(x):
    x=cl(x);k=1.7;return 1+(k+1)*(x-1)**3+k*(x-1)**2
def pulse(b,k=4.5):return exp(-k*(b%1))
def steps(b,p=.5):return math.floor(b)+eo((b%1)/p)
_b={}
def bg(i):
    if i not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/950,(y-1150)/1180),0,1)[...,None]
        a,b=[np.array(hx(k))*255 for k in S[i][3:5]]
        o=np.zeros((H,W,4),np.uint8);o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(i).normal(0,3,(H,W,1)),0,255)[...,::-1]
        _b[i]=C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(o.tobytes()),W*4)
    return _b[i]
class G:
    def __init__(s,c):s.c=c
    def col(s,c,a=1):s.c.set_source_rgba(*c,a)
    def circ(s,x,y,r,c,a=1,sx=1,sy=1):
        k=s.c;s.col(c,a);k.save();k.translate(x,y);k.scale(sx,sy);k.new_path();k.arc(0,0,max(r,0),0,2*pi);k.restore();k.fill()
    def ring(s,x,y,r,w,c,a=1):s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.arc(x,y,max(r,0),0,2*pi);s.c.stroke()
    def line(s,pts,w,c,a=1):
        s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.set_line_cap(1);s.c.set_line_join(1)
        for p in pts:s.c.line_to(*p)
        s.c.stroke()
    def poly(s,pts,c,a=1):
        s.col(c,a);s.c.new_path()
        for p in pts:s.c.line_to(*p)
        s.c.close_path();s.c.fill()
    def path(s,m,cs,c,a=1):
        s.col(c,a);s.c.new_path();s.c.move_to(*m)
        for q in cs:(s.c.curve_to if len(q)==6 else s.c.line_to)(*q)
        s.c.close_path();s.c.fill()
    def rr(s,x,y,w,h,r,c,a=1):
        k=s.c;k.new_path();k.arc(x+w-r,y+r,r,-pi/2,0);k.arc(x+w-r,y+h-r,r,0,pi/2);k.arc(x+r,y+h-r,r,pi/2,pi);k.arc(x+r,y+r,r,pi,1.5*pi);k.close_path();s.col(c,a);k.fill()
    def glow(s,x,y,r,c,a=1):
        g=C.RadialGradient(x,y,0,x,y,r);g.add_color_stop_rgba(0,*c,a);g.add_color_stop_rgba(.35,*c,a*.36);g.add_color_stop_rgba(1,*c,0)
        s.c.set_source(g);s.c.new_path();s.c.arc(x,y,r,0,2*pi);s.c.fill()
    # watak tanpa wajah; tinggi 100 unit, tapak kaki di (x,y)
    def mak(s,x,y,h,d=1,arms=((-19,-42),(19,-42)),walk=None,lean=0,tud=ROSE,baju=PLUM,kain=hx('8C4B63'),bow=0):
        k=s.c;k.save();k.translate(x,y);k.rotate(lean);k.scale(d*h/100,h/100);w=0 if walk is None else 4*sin(walk*pi)
        for q in(-1,1):s.circ(q*7+q*w,-1.5,5,SKIN,1,1.2,.6)
        s.path((-15,-45),[(15,-45),(18+w,-3),(-18+w*-1,-3)],kain)
        s.line([(-11,-68),arms[0]],8,baju);s.circ(*arms[0],4,SKIN)
        s.path((-12,-73),[(-17,-60,-18,-40,-20,-26),(20,-26),(18,-40,17,-60,12,-73)],baju)
        for q in range(5):s.circ(-15+q*7.5,-30,1.5,LAMP,.75)
        s.line([(11,-68),arms[1]],8,tuple(v*1.18 for v in baju));s.circ(*arms[1],4,SKIN)
        k.translate(0,-76);k.rotate(bow);k.translate(0,76)
        s.path((0,-99),[(14,-99,14,-84,12,-76),(19,-68,14,-58,1,-55),(-14,-57,-19,-68,-12,-76),(-14,-84,-14,-99,0,-99)],tud)
        s.circ(2.2,-85.5,7.6,SKIN,1,.92,1.1);k.restore()
    def kid(s,x,y,h,d=1,shirt=TEAL,pants=hx('2B3A55'),arms=((-15,-42),(15,-42)),walk=None,hair=hx('24161F')):
        k=s.c;k.save();k.translate(x,y);k.scale(d*h/100,h/100);w=5 if walk is None else 11*sin(walk*pi)
        s.line([(-3,-36),(-w,-4)],10,pants);s.line([(3,-36),(w,-4)],10,pants)
        s.line([(-9,-63),arms[0]],7,shirt);s.circ(*arms[0],3.8,SKIN)
        s.path((-10,-69),[(-14,-55,-13,-42,-13,-32),(13,-32),(13,-42,14,-55,10,-69)],shirt)
        s.line([(9,-63),arms[1]],7,tuple(min(1,v*1.18) for v in shirt));s.circ(*arms[1],3.8,SKIN)
        s.circ(0,-82,13,SKIN);k.new_path();k.arc(-.5,-84,13.8,pi*.92,pi*1.98);k.curve_to(6,-86,-4,-88,-13,-80);k.close_path();s.col(hair);k.fill();k.restore()
    def house(s,x,y,k,n=9,lit=1,p=0):
        """rumah kampung; n = bilangan bahagian yang sudah siap (boleh pecahan)"""
        c=s.c;c.save();c.translate(x,y);c.scale(k,k);WD,WL,RF=hx('3A1F2C'),hx('8E4A3E'),hx('4B2338')
        def part(q):
            f=cl(n-q);return f>0,back(f/.7)
        def pop(q,cx,cy,dy,fn):
            ok,f=part(q)
            if ok:c.save();c.translate(0,dy*(1-f));fn();c.restore()
        pop(0,0,0,300,lambda:[s.poly([(a-13,-150),(a+13,-150),(a+13,0),(a-13,0)],WD) for a in(-300,-150,0,150,300)])
        pop(1,0,0,-260,lambda:s.rr(-345,-172,690,34,8,WD))
        def wall():
            s.poly([(-315,-400),(315,-400),(315,-172),(-315,-172)],WL)
            for a in range(-285,316,30):s.line([(a,-398),(a,-174)],2.5,WD,.35)
        pop(2,0,0,-320,wall)
        def wins():
            for a in(-215,215):
                s.rr(a-62,-355,124,130,6,WD);s.rr(a-50,-343,100,106,4,LAMP if n>=6.0 else hx('5C3340'),1)
                s.line([(a,-343),(a,-237)],6,WD);s.line([(a-50,-290),(a+50,-290)],6,WD)
        pop(3,0,0,-420,wins)
        def door():s.rr(-55,-368,110,196,6,WD);s.rr(-43,-356,86,184,4,LAMP if n>=6.0 else hx('5C3340'))
        pop(4,0,0,260,door)
        def roof():
            s.path((-385,-388),[(-300,-420,-190,-520,-150,-610),(150,-610),(190,-520,300,-420,385,-388)],RF)
            s.line([(-168,-612),(168,-612)],20,WD);s.line([(-168,-612),(-196,-646)],14,WD);s.line([(168,-612),(196,-646)],14,WD)
            for q in range(1,5):
                u=q/5;s.line([(-150-u*u*190-20*u,-610+u*215),(150+u*u*190+20*u,-610+u*215)],4,WL,.45)
            s.line([(-385,-388),(385,-388)],14,WD)
        pop(5,0,0,-560,roof)
        def stair():
            for q in range(5):s.rr(-70-q*7,-150+q*30,140+q*14,15,4,hx('6E3B38'))
        pop(5.4,0,0,240,stair)
        if n>=6:
            for a in(-215,0,215):s.glow(a,-285,240,LAMP,(.42+.25*p)*lit)
        c.restore()
def drop(g,x,y,r,c,a=1):g.path((x,y-1.9*r),[(x+.5*r,y-.9*r,x+r,y-.4*r,x+r,y+.1*r),(x+r,y+1.35*r,x-r,y+1.35*r,x-r,y+.1*r),(x-r,y-.4*r,x-.5*r,y-.9*r,x,y-1.9*r)],c,a)
def note(g,w,h,co=hx('7FB08A')):
    g.rr(-w/2,-h/2,w,h,10,co);g.c.set_line_width(4);g.col(CREAM,.6);g.c.rectangle(-w/2+14,-h/2+14,w-28,h-28);g.c.stroke();g.circ(0,0,h*.27,CREAM,.75);g.circ(-w*.33,0,h*.1,CREAM,.6);g.circ(w*.33,0,h*.1,CREAM,.6)
def key(g,x,y,k,r):
    c=g.c;c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);g.ring(-75,0,34,17,LAMP);g.line([(-40,0),(100,0)],17,LAMP)
    for a,l in((60,34),(92,44)):g.line([(a,0),(a,l)],15,LAMP)
    c.restore()
MEM=['bayi','adik','ketupat','wau','basikal','raya']
def memory(g,q,w,h):
    c=g.c;c.save();c.rectangle(-w/2,-h/2,w,h);c.clip();co=['E9A27B','7DB3A8','E7C06A','8FB7D6','D98C7A','B98FB0'][q];g.poly([(-w,-h),(w,-h),(w,h),(-w,h)],hx(co))
    g.circ(0,h*.95,w*.8,CREAM,.25)
    if q==0:g.mak(-8,h*.62,h*1.12,arms=((-8,-50),(12,-50)),bow=.12);g.circ(4,h*.02,27,CREAM,1,1.5,.8);g.circ(30,-2,15,SKIN)
    elif q==1:g.kid(-38,h*.46,h*.86,shirt=BRICK,arms=((-15,-42),(17,-48)));g.kid(46,h*.46,h*.62,arms=((-18,-52),(15,-42)))
    elif q==2:
        for a,b in((-48,14),(44,34)):
            c.save();c.translate(a,b);g.line([(0,-54),(0,-150)],5,hx('6E7F3A'));c.rotate(pi/4);g.rr(-42,-42,84,84,8,hx('6E9A4B'))
            for u in(-21,0,21):g.line([(u,-38),(u,38)],7,hx('B7CF6B'));
            for u in(-21,0,21):g.line([(-38,u),(38,u)],7,hx('D9E08C'),.75)
            c.restore()
    elif q==3:
        g.line([(-10,-10),(-30,40),(-70,120)],3,CREAM);c.save();c.translate(10,-30);c.rotate(.35);g.path((-85,0),[(-40,-46,40,-46,85,0),(40,-10,-40,-10,-85,0)],BRICK);g.line([(0,-50),(0,58)],6,PLUM);g.path((-42,62),[(-30,32,30,32,42,62),(20,52,-20,52,-42,62)],BRICK);g.circ(0,-24,9,LAMP);c.restore()
    elif q==4:
        for a in(-55,55):g.ring(a,42,36,7,PLUM)
        g.line([(-55,42),(-20,-14),(38,-14),(0,42),(-55,42)],7,PLUM);g.line([(0,42),(-24,-30)],7,PLUM);g.line([(55,42),(34,-40),(52,-48)],7,PLUM);g.line([(-40,-32),(-10,-32)],11,PLUM)
    else:g.mak(0,h*.47,h*.92);g.kid(-62,h*.47,h*.8,shirt=BRICK);g.kid(60,h*.47,h*.58)
    c.restore()
def art(i,g,b,t,p):
    c=g.c
    if i==0: # pintu, pelita berayun
        on=.22+.78*sm((b+1.6)/1.6);WD=hx('2A1622');g.poly([(-80,0),(1160,0),(1160,2000),(-80,2000)],WD,.55)
        for a in range(-40,1160,86):g.line([(a,700),(a,1620)],3,hx('8C4B52'),.28)
        g.glow(540,1180,820,LAMP,(.32+.16*p)*on);g.rr(270,790,540,840,10,hx('4A2530'));g.rr(306,826,468,804,4,tuple(LAMP[q]*(.35+.65*on) for q in range(3)))
        g.glow(540,1130,330,CREAM,.55*on);g.poly([(-80,1625),(1160,1625),(1160,2000),(-80,2000)],hx('1C0F1C'))
        g.poly([(306,1628),(774,1628),(960,2000),(120,2000)],LAMP,.30*on);g.mak(540,1622,650,arms=((-19,-42),(23,-60)),bow=.03*sin(b*pi/4))
        an=.13*sin((b-.0)*pi/2);c.save();c.translate(170,640);c.rotate(an);g.line([(0,0),(0,240)],5,CREAM,.6);g.glow(0,300,260+40*p,LAMP,.8*on);g.poly([(-46,250),(46,250),(30,228),(-30,228)],BRICK);g.rr(-34,250,68,96,16,CREAM,.4+.55*on);drop(g,0,312,14+3*p,BRICK,on);g.rr(-44,344,88,22,6,BRICK);c.restore()
    elif i==1: # buaian
        g.glow(640,1150,640,LAMP,.3+.14*p);g.poly([(-80,1560),(1160,1560),(1160,2000),(-80,2000)],hx('2C1530'))
        g.rr(-60,690,1200,34,4,hx('2C1530'));sw=.17*sin(b*pi/2);yb=26*pulse(b,3.2)
        for a in range(4):g.rr(80+a*250,1590+a%2*20,190,12,6,hx('4B2540'))
        c.save();c.translate(720,712);c.rotate(-sw)
        for q in range(15):
            y=q*(11+yb*.09);g.line([(-15,y),(15,y+6)],6,CREAM,.9)
        y=165+yb*1.2;g.line([(0,y),(0,y+60)],9,CREAM);Y=y+50
        g.path((-4,Y),[(-120,Y+140,-250,Y+230,-205,Y+380),(-150,Y+500,150,Y+500,205,Y+380),(250,Y+230,120,Y+140,4,Y)],TEAL)
        g.path((-4,Y+60),[(-90,Y+190,-150,Y+250,-150,Y+330),(-70,Y+375,70,Y+375,150,Y+330),(150,Y+250,90,Y+190,4,Y+60)],hx('2D6468'))
        g.circ(-62,Y+320,50,SKIN);c.new_path();c.arc(-66,Y+308,48,pi*.95,pi*1.75);c.close_path();g.col(hx('24161F'));c.fill()
        c.new_path();c.set_line_width(5);g.col(hx('24161F'));c.arc(-46,Y+320,9,.1*pi,.9*pi);c.stroke();g.circ(52,Y+342,64,CREAM,1,1.35,.62)
        g.path((-207,Y+365),[(-120,Y+335,120,Y+335,207,Y+365),(150,Y+500,-150,Y+500,-207,Y+365)],TEAL)
        for q in range(5):g.circ(-130+q*65,Y+415-abs(q-2)*5,11,LAMP,.85)
        ex,ey=-190,Y+330;xx=720+ex*cos(sw)+ey*sin(sw);yy=712-ex*sin(sw)+ey*cos(sw);c.restore()
        h=700;x0,y0=250,1590;hx_,hy=(xx-x0)/(h/100),(yy-y0)/(h/100);g.mak(x0,y0,h,arms=((-15,-42),(hx_,hy)),lean=0,bow=.16)
        for q in range(3):
            u=(b/4+q/3)%1;xx,yy=860+60*sin(u*5+q),1010-u*230;c.save();c.translate(xx,yy);c.rotate(.2);g.ring(0,0,0,1,CREAM);g.line([(0,0),(0,-62),(30,-50)],7,CREAM,sin(u*pi)*.8);g.circ(-11,2,13,CREAM,sin(u*pi)*.8);c.restore()
    elif i==2: # berjalan pergi
        st=steps(b,.75);g.circ(800,930,95,hx('F3D9B8'),.75);g.glow(800,930,420,CREAM,.3)
        for q,(yy,co,v) in enumerate([(1330,'46567A',12),(1430,'34416180'[:6],26)]):g.poly([(-80,2000)]+[(x,yy+55*sin((x+st*v)/190+q*2)) for x in range(-80,1170,20)]+[(1160,2000)],hx(co))
        hxp=250-st*42;g.house(hxp,1500,.48,9,.5*(1-b/9),p)
        g.poly([(-80,1500),(1160,1500),(1160,2000),(-80,2000)],hx('1A1F38'))
        for q in range(-1,12):x=(q*150-st*95)%1500-160;g.line([(x,1640),(x+70,1640)],9,hx('46567A'))
        for x,h,w in((600,560,95),(850,350,65)):g.path((x-w,1590),[(x+w,1590),(x-250,1790),(x-440,1790)],DEEP,.45)
        bob=-12*abs(sin(st*pi));g.mak(600,1590+bob,570,walk=st,arms=((-22,-42),(27,-46)),lean=.03,bow=.1)
        c.save();c.translate(476,1590+bob-235);c.rotate(.05*sin(st*pi));g.rr(-85,20,150,112,14,BRICK);g.line([(-48,20),(-40,-4),(14,-4),(22,20)],9,CREAM);g.line([(-85,72),(65,72)],7,CREAM,.6);c.restore()
        g.kid(845,1590+bob*.7,350,walk=st+1,arms=((-26,-60),(16,-40)));g.line([(600+27*5.7,1590+bob-46*5.7),(845-26*3.5,1590+bob*.7-60*3.5)],24,SKIN)
        c.save();c.translate(845+58,1590+bob*.7-128);g.rr(-36,8,88,72,12,LAMP);g.line([(-14,8),(-6,-8),(20,-8),(28,8)],7,CREAM);c.restore()
        for q in range(7):
            u=(b*.3+q*.31)%1;c.save();c.translate(1100-u*1250,1000+q*75+60*sin(u*7+q));c.rotate(u*9+q);g.circ(0,0,15,hx('D9825A'),.75,1.5,.6);c.restore()
    elif i==3: # flat sewa, hujan
        z=1+.10*sm(b/8);c.save();c.translate(540,1250);c.scale(z,z);c.translate(-540,-1250)
        g.poly([(-80,1000),(150,1000),(150,2000),(-80,2000)],hx('17233D'));g.poly([(930,930),(1160,930),(1160,2000),(930,2000)],hx('17233D'))
        g.poly([(150,800),(930,800),(930,2000),(150,2000)],hx('22304F'));g.rr(125,775,830,42,4,hx('17233D'));random.seed(4)
        off={(r,q):random.uniform(.5,6.6) for r in range(5) for q in range(4)}
        for r in range(5):
            for q in range(4):
                if r in(1,2) and q in(1,2):continue
                x,y=195+q*180,850+r*165;o=math.ceil(off[(r,q)]);on=b<o;g.rr(x,y,140,112,5,hx('E2B06A') if on else hx('141D35'),.75 if on else 1);g.line([(x+70,y),(x+70,y+112)],5,hx('22304F'))
                g.line([(x-8,y+124),(x+148,y+124)],9,hx('17233D'))
        g.glow(540,1150,480,LAMP,.45+.2*p);g.rr(362,1005,356,300,8,hx('101830'));g.rr(378,1021,324,268,4,LAMP)
        c.save();c.rectangle(378,1021,324,268);c.clip();g.mak(480,1400,330,bow=.18,arms=((-16,-45),(26,-58)));g.kid(612,1400,265,arms=((-20,-50),(14,-42)));c.restore()
        g.line([(540,1021),(540,1100)],0.1,DEEP);g.line([(350,1312),(730,1312)],16,hx('101830'))
        for q in range(13):g.line([(362+q*30,1255),(362+q*30,1312)],5,hx('101830'))
        g.line([(355,1252),(725,1252)],8,hx('101830'));c.restore()
        random.seed(9)
        for q in range(75):
            x,s,l=random.uniform(-40,1180),random.uniform(1300,2000),random.uniform(40,85);y=(random.uniform(0,2000)+t*s)%2050-60;g.line([(x-y*.08,y),(x-(y+l)*.08,y+l)],3.2,hx('B9D3EA'),.42)
        g.poly([(-80,1730),(1160,1730),(1160,2000),(-80,2000)],hx('0C1226'))
        for q in range(5):
            u=(b+q*.37)%1;c.save();c.translate(150+q*200,1790+(q%2)*46);c.scale(1,.26);g.ring(0,0,20+75*u,8,hx('B9D3EA'),.7*(1-u));c.restore()
    elif i==4: # telefon
        ringing=b<6;k=1 if ringing else 0;q8=(b%2)<1.3;sh=(8*sin(t*78) if ringing and q8 else 0);dim=sm((b-6)/.35)
        if ringing:
            for q in range(3):
                u=(b/2+q/3)%1;g.ring(540,1220,330+430*u,12*(1-u)+2,LAMP,.5*(1-u))
        g.glow(540,1200,700,LAMP,(.28+.2*p)*(1-dim));c.save();c.translate(540+sh,1215);c.rotate(-.06+.012*sin(t*70)*(ringing and q8));e=back((b+.15)/.8);c.scale(e,e)
        g.rr(-232,-452,464,904,58,hx('0E0A1C'));g.rr(-210,-430,420,860,42,tuple(a*(1-dim)+d*dim for a,d in zip(hx('F6D9B0'),hx('241B3E'))))
        g.rr(-60,-412,120,24,12,hx('0E0A1C'))
        c.save();c.new_path();c.arc(0,-130,118,0,2*pi);c.clip();g.circ(0,-130,118,tuple(a*(1-dim*.55) for a in hx('E08F6E')));g.mak(-4,250,460,bow=.05);
        if dim:g.circ(0,-130,120,hx('241B3E'),.5*dim)
        c.restore();g.ring(0,-130,118+(10*p if ringing else 0),9,CREAM if not dim else ROSE,.9)
        def tx(s,y,z,co,f=SF,a=1):
            c.select_font_face(f,0,1);c.set_font_size(z);e=c.text_extents(s)[4];g.col(co,a);c.move_to(-e/2,y);c.show_text(s)
        tx('Mak',90,92,DEEP if dim<.5 else CREAM,TF);tx('memanggil'+'.'*(1+int(b*1)%3) if dim<.5 else 'Tidak dijawab',150,40,PLUM if dim<.5 else ROSE)
        for a,co,r in((-105,'D2553F',2.36),(105,'4E9E6A',0)):
            z=62+(9*p if ringing and a>0 else 0);al=1-dim;g.circ(a,300,z,hx(co),al)
            c.save();c.translate(a,300);c.rotate(r);c.scale(1,1);g.col(CREAM,al);c.new_path();c.set_line_width(15);c.set_line_cap(1);c.arc(16,-16,38,.5*pi+.15,pi-.15);c.stroke();g.circ(-20,-20,11,CREAM,al,1,1.2);g.circ(20,20,11,CREAM,al,1.2,1);c.restore()
        if dim:tx('3 panggilan',290,44,CREAM,SF,dim);tx('tidak dijawab',345,44,CREAM,SF,dim)
        c.restore()
    elif i==5: # rumah dibina ikut beat
        g.circ(790,1010,150,hx('FFD9A0'),.8);g.glow(790,1010,560,hx('FFD9A0'),.35)
        for x,h,s in((60,560,1),(985,470,-1)):
            g.line([(x,1570),(x+s*12,1570-h*.5),(x+s*36,1570-h)],24,hx('4A2242'))
            for q in range(7):
                a=-pi+q*pi/6;a+=.05*sin(b*pi/2+q);X,Y=x+s*36,1570-h;c.new_path();c.move_to(X,Y);c.curve_to(X+90*cos(a),Y+90*sin(a)-50,X+160*cos(a),Y+130*sin(a)-20,X+190*cos(a),Y+120*sin(a)+70);c.curve_to(X+140*cos(a),Y+100*sin(a)+10,X+80*cos(a),Y+60*sin(a),X,Y);g.col(hx('4A2242'));c.fill()
        g.poly([(-80,1560)]+[(x,1560-14*sin(x/210)) for x in range(-80,1170,30)]+[(1160,2000),(-80,2000)],hx('3B1B3A'))
        n=steps(b,1)*1+1 if b<7 else 9
        g.house(540,1575,1.18*(1+.012*p),min(b+1,9) if b<5.0 else 6+(b-5),1,p)
        if b>6:
            f=back((b-6)/.8);
            for a,h,fn in((420,190,'k'),(650,205,'m'),(735,135,'a')):
                h*=max(f,.01)*1.25
                if fn=='m':g.mak(a,1655,h*1.15)
                else:g.kid(a,1655,h,shirt=BRICK if fn=='k' else TEAL)
    elif i==6: # gambar di dinding
        for a in range(-60,1160,90):g.line([(a,680),(a,2000)],3,hx('17323D'),.35)
        g.glow(540,1180,720,LAMP,.18+.12*p);P=[(210,960,-.05),(545,925,.03),(870,975,-.03),(235,1370,.04),(560,1345,-.04),(870,1395,.05)]
        for q,(x,y,r) in enumerate(P):
            d=b-q
            if d<-.02:continue
            f=back(d/.7);sw=.16*exp(-d*.9)*sin(d*pi*2);w,h=(250,300);c.save();c.translate(x,y-215-(1-f)*500);c.rotate(r+sw);g.line([(-60,65),(0,0),(60,65)],5,CREAM,.7);g.circ(0,0,9,LAMP);c.translate(0,215)
            s=1+.02*p;c.scale(s,s);g.rr(-w/2-20+10,-h/2-20+16,w+40,h+40,8,DEEP,.35);g.rr(-w/2-20,-h/2-20,w+40,h+40,8,[hx('6B3A35'),hx('C98F4E'),PLUM][q%3]);g.poly([(-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)],CREAM);memory(g,q,w-32,h-32);c.restore()
        g.poly([(-80,1700),(1160,1700),(1160,2000),(-80,2000)],hx('10252E'));g.rr(-60,1680,1200,26,4,hx('6B3A35'))
    elif i==7: # tanda tinggi
        g.glow(540,1200,720,LAMP,.25+.12*p);g.poly([(-80,1620),(1160,1620),(1160,2000),(-80,2000)],hx('24141F'));g.rr(455,730,170,900,6,hx('5A3228'));g.rr(470,730,30,890,4,hx('7A4838'))
        for q in range(5):
            c.new_path();c.set_line_width(3);g.col(hx('3A1F1E'),.6);c.move_to(530+q*18,740);c.curve_to(520+q*18,1000,548+q*16,1200,530+q*18,1610);c.stroke()
        s=min(steps(b,.6),6);ha=300+s*62;hb=215+s*48;ha*=1+.012*p
        g.kid(300,1622,ha,shirt=BRICK,arms=((-15,-42),(15,-42)));g.kid(770,1622,hb,-1)
        c.select_font_face(SF,0,1);c.set_font_size(38)
        for q in range(7):
            f=eo((b-q-.15)/.45)
            if f<=0:continue
            y1=1622-(300+q*62)*.965;y2=1622-(215+q*48)*.965
            g.line([(455,y1),(455+66*f,y1)],8,LAMP);g.line([(625,y2),(625-66*f,y2)],8,hx('8FD6CF'))
        f=eo((b-6.6)/.8)
        if f>0:
            c.set_font_size(46);g.col(LAMP,f);c.move_to(150,1622-672*.965-40);c.show_text('Abang');g.col(hx('8FD6CF'),f);c.move_to(725,1622-503*.965-40);c.show_text('Adik')
        for q in range(12):
            u=(t*.12+q*.083)%1;g.circ(120+q*78+20*sin(t+q),1560-u*800,5,CREAM,.5*sin(u*pi))
    elif i==8: # wang terbang
        g.glow(540,1330,560,LAMP,.12+.10*p+.3*sm((b-5)/2));g.rr(-80,1540,1240,460,4,hx('0E181D'));g.rr(-80,1530,1240,24,4,hx('6B3A35'))
        if b>4:
            k=eo((b-5)/1.2);key(g,540,1500-40*k*0-0,1.0+.55*k+.05*p*k,-.0-.10*k)
        n=8
        for q in range(n):
            d=b-(q*.85+.35)
            if d<=0:
                y=1500-(n-1-q)*46;c.save();c.translate(540+(q*37%23)-11,y+26-10*(q==math.ceil((b-.35)/.85))*p);c.scale(1,.34);note(g,480,220,[hx('7FB08A'),hx('6BA0A8'),hx('A9B56C')][q%3]);c.restore();g.line([(306,y+66),(774,y+66)],6,hx('0E181D'),.35)
        for q in range(n):
            d=b-(q*.85+.35)
            if 0<d<3:
                y=1500-(n-1-q)*46+26;dr=[1,-1][q%2];u=d/2.4;x=540+dr*(720*u**1.4)+60*sin(d*4);yy=y-330*sin(min(u,1)*pi*.62)-260*u;c.save();c.translate(x,yy);c.rotate(dr*u*1.7+.2*sin(d*6));c.scale(1-.25*u,.34+.6*abs(sin(d*2.6))*min(1,d*3));note(g,480,220,[hx('7FB08A'),hx('6BA0A8'),hx('A9B56C')][q%3]);c.restore()
        for q in range(7):
            u=(b*.5+q*.143)%1;y=980+q*80;x=-200+u*1500;c.new_path();c.set_line_width(5);g.col(CREAM,.22*sin(u*pi));c.move_to(x,y);c.curve_to(x+80,y-30,x+130,y+30,x+220,y);c.stroke()
    else: # doa, telekung
        end=1-.92*sm((b-8+.05)/.14) if b>7.9 else 1
        c.new_path();c.arc(815,905,82,-1.35+2.05,-1.35+2*pi-.25);c.arc_negative(852,882,72,-1.35+2*pi-.62,-1.35+2.42);c.close_path();g.col(CREAM,.9);c.fill();g.glow(790,915,330,CREAM,.22);random.seed(12)
        for q in range(34):x,y=random.uniform(30,1050),random.uniform(720,1300);g.circ(x,y,3+3*pulse(b-q*.3,2)*random.random(),CREAM,.6)
        X,Y=520,1700+6*sin(b*pi/4);g.glow(X,1260,620,LAMP,(.32+.18*p)*end);TL=hx('F7ECDD');SH=hx('D8C6C4')
        g.path((X,Y-690),[(X+190,Y-690,X+205,Y-520,X+180,Y-400),(X+290,Y-320,X+430,Y-160,X+470,Y+330),(X-450,Y+330),(X-420,Y-160,X-290,Y-320,X-180,Y-400),(X-205,Y-520,X-190,Y-690,X,Y-690)],TL)
        for s,a in((-1,.5),(1,.8)):
            c.new_path();c.set_line_width(7);g.col(SH,a);c.move_to(X+s*150,Y-400);c.curve_to(X+s*210,Y-240,X+s*250,Y-60,X+s*250,Y+200);c.stroke()
        c.save();c.translate(X+12,Y-500);c.rotate(.10);g.circ(0,0,116,SKIN,1,.93,1.16);BR=hx('5B3230')
        for s in(-1,1):
            c.new_path();c.set_line_width(8);c.set_line_cap(1);g.col(BR);c.arc(s*46+6,2,25,.14*pi,.86*pi);c.stroke()
            c.new_path();c.set_line_width(6);g.col(BR,.65);c.move_to(s*70+6,-40 +8);c.curve_to(s*56+6,-48,s*40+6,-50,s*24+6,-46);c.stroke()
            for q in range(2):c.new_path();c.set_line_width(3);g.col(BR,.35);c.arc(s*86+6,8+q*12,14,pi*(.0 if s<0 else .85),pi*(.15 if s<0 else 1));c.stroke()
        c.new_path();c.set_line_width(6);g.col(BR,.55);c.move_to(8,22);c.curve_to(16,38,14,44,4,45);c.stroke();c.new_path();c.set_line_width(8);g.col(hx('9C4F4B'));c.move_to(-20,78);c.curve_to(-6,73,16,73,30,79);c.stroke();c.restore()
        # titis air mata: satu setiap beat, bertukar jadi cahaya
        for q in range(-1,8):
            d=b-q
            if 0<=d<1.9:
                s=-1 if q%2 else 1;x=X+18+s*46-s*4;y=Y-468+min(d,.6)*110+max(d-.6,0)**2*330;a=cl(d*6)*cl((1.9-d)*3);g.glow(x,y,70,LAMP,.55*a);drop(g,x,y,11+3*min(d,1),hx('CFEAF5'),a)
        # tapak tangan menadah
        for s in(-1,1):
            c.save();c.translate(X+s*92,Y-120-10*p*0);c.scale(s,1);g.path((170,190),[(90,120,70,60,60,20),(150,-10,210,10,270,90)],SH)
            g.path((-78,8),[(-88,40,-40,92,40,84),(96,78,130,40,120,-6),(116,-30,92,-26,90,-4),(60,-22,-10,-22,-78,8)],SKIN)
            for q in range(3):g.line([(-60+q*36,12+q*3),(-14+q*34,24+q*4)],4,hx('B57C5C'),.7)
            c.restore()
        g.glow(X,Y-150,260+40*p,LAMP,.5*end)
        if end<1:g.poly([(-80,0),(1160,0),(1160,2000),(-80,2000)],hx('0A0716'),.8*(1-end))
def words(i,c,b,t,p):
    kw,sub,mode=S[i][:3];c.select_font_face(TF,0,1);c.set_font_size(300);e=[c.text_extents(z)[4] for z in kw];w=sum(e);fs=min(300*850/w,290);k=fs/300;e=[x*k for x in e];w=sum(e);x=540-w/2;by=432;n=len(kw);c.set_font_size(fs)
    for q,ch in enumerate(kw):
        d=b-q*min(.5,2.0/n)*(.5 if mode in('bloom','fade','ring') else 1)+.06;o=eo(d/.55);a=cl(d*5);dx=dy=r=0;s=1
        if mode=='bloom':s=1+.35*(1-eo(d/1.2));a=sm(d/.7)
        elif mode=='sway':r=.10*sin(b*pi/2+q*.5)*1-.5*(1-o);dy=10*sin(b*pi/2+q*.5)
        elif mode=='walk':dx=-260*(1-o);dy=-14*abs(sin((b+q*.5)*pi))
        elif mode=='rain':dy=-240*(1-eo(d/.4))+ (18*exp(-6*max(d-.4,0)))
        elif mode=='ring':s=.5+.5*back(d/.7);sh=(b%2<1.3 and b<6);dx=5*sin(t*78+q)*sh;r=.02*sin(t*70+q*2)*sh;a*=1-.55*sm((b-6)/.4)
        elif mode=='build':dy=220*(1-back(d/.7))
        elif mode=='drop':dy=-280*(1-back(d/.7));r=.18*exp(-max(d,0)*1.2)*sin(d*pi*2)
        elif mode=='grow':pass
        elif mode=='blow':
            f=max(b-6.2-q*.22,0) if q else 0;s=.6+.4*back(d/.6);r=.05*sin(b*pi+q)
        elif mode=='fade':a=sm(d/1.3);dy=26*(1-sm(d/1.5))
        s*=1+.022*p;c.save()
        if mode=='grow':c.translate(x+e[q]/2,by);c.scale(1,max(back(d/.8),.01));oy=0
        else:c.translate(x+e[q]/2+dx,by+dy-fs*.36);c.rotate(r);c.scale(s,s);oy=fs*.36
        c.move_to(-e[q]/2,oy);c.set_source_rgba(*CREAM,a);c.show_text(ch);c.restore();x+=e[q]
    c.select_font_face(SF,0,1);c.set_font_size(58);y=527;m=0
    for ln in sub.split('|'):
        ws=ln.split(' ');sp=c.text_extents(' ')[4];tw=sum(c.text_extents(z)[4] for z in ws)+sp*(len(ws)-1);x=540-tw/2
        for z in ws:
            o=eo((b-1-m*.5)/.5);c.set_source_rgba(*LAMP,o);c.move_to(x,y+24*(1-o));c.show_text(z);x+=c.text_extents(z)[4]+sp;m+=1
        y+=74
def scene(c,i,t):
    b=(t-T0-i*SC)/B;p=pulse(b)*(1 if int(b//1)%2==0 else .6);c.save();c.set_source_surface(bg(i));c.paint()
    z=1+.03*cl(b/8)+.01*p+.05*(1-eo(b/.9))*(b>=0 and i>0);c.save();c.translate(540,1200);c.scale(z,z);c.translate(-540,-1200);art(i,G(c),b,t,p);c.restore()
    g=C.LinearGradient(0,150,0,720);e=hx(S[i][4]);g.add_color_stop_rgba(0,*e,.55);g.add_color_stop_rgba(.75,*e,.35);g.add_color_stop_rgba(1,*e,0);c.set_source(g);c.rectangle(0,0,W,720);c.fill()
    words(i,c,b,t,p);c.restore()
TR=[None,'fade','push','fade','cut','iris','push','fade','cut','fade']
def frame(c,t):
    i=int(cl((t-T0)//SC,0,N-1));u=t-T0-i*SC;m=TR[i]
    if i and u<.24 and m!='cut':
        f=sm(u/.24);ex=T0+i*SC-.001
        if m=='push':
            c.save();c.translate(-W*f,0);c.rectangle(0,0,W,H);c.clip();scene(c,i-1,ex);c.restore();c.save();c.translate(W*(1-f),0);c.rectangle(0,0,W,H);c.clip();scene(c,i,t);c.restore()
        elif m=='iris':scene(c,i-1,ex);c.save();c.new_path();c.arc(540,1200,1450*f,0,2*pi);c.clip();scene(c,i,t);c.restore()
        else:scene(c,i-1,ex);c.push_group();scene(c,i,t);c.pop_group_to_source();c.paint_with_alpha(f)
    else:scene(c,i,t)
    if i and m in('cut','iris') and u<.2:c.set_source_rgba(*LAMP,.30*(1-u/.2));c.paint()
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for i in range(N):frame(c,T0+(i*8+float(sys.argv[2]))*B);s.write_to_png(f'st/{i:02d}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
