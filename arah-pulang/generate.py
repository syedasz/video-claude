"""Motion teks + imej ikut rentak. python3 generate.py sheet <beat> | one <saat> <out.png> | r <frame_a> <frame_b> <out.mp4>"""
import cairocffi as C,numpy as np,math,sys,subprocess,os,random
from math import sin,cos,pi,exp
W,H=1080,1920;FPS=30;B=.4;T0=.93;SC=8*B;DUR=25.4;N=8
# hentakan sebenar dalam setiap bar (beat, kuat): kick 0, 3.5, 5 dan snare 2, 6
HITS=[(0,1),(2,.7),(3.5,.9),(5,1),(6,.7)]
hx=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4))
CREAM,INK,GOLD,CORAL=hx('FFF1DC'),hx('2A1526'),hx('FFC65A'),hx('FF6F59')
SKIN,TEAL,NAVY,STONE=hx('D9A27C'),hx('2F8F8C'),hx('1E2A4A'),hx('6C6A86')
TF,SF='TeX Gyre Adventor','Poppins'
# tajuk, subtajuk, gerakan huruf, warna tengah, warna tepi, warna tajuk, warna subtajuk
S=[('SESAT','Semua arah|nampak sama.','spin','4C5480','15172E',CREAM,GOLD),
('ARUS','Dayung ada,|tujuan tiada.','drift','3B7D8C','0F2A3D',CREAM,GOLD),
('DALAM','Di permukaan,|nampak tenang.','sink','1C5A66','061620',CREAM,hx('8FE0D2')),
('BISING','Kepala penuh,|mulut diam.','jitter','93354A','260C1D',CREAM,hx('FFB39E')),
('LEPAS','Pintunya dah terbuka.','fly','FFDB9A','E58145',INK,hx('6B1F2E')),
('RINGAN','Letakkan yang bukan|milik kita.','float','FBF0D4','86CBC8',INK,hx('0F5557')),
('LANGKAH','Cukup nampak|satu langkah.','step','6A63A8','1C1D48',CREAM,GOLD),
('FAJAR','Sampai juga.','settle','FFEDBE','F7A072',INK,hx('7A2336'))]
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
eo=lambda x:1-(1-cl(x))**3
sm=lambda x:(lambda y:y*y*(3-2*y))(cl(x))
mix=lambda a,b,u:tuple(p+(q-p)*u for p,q in zip(a,b))
def back(x):
    x=cl(x);k=1.7;return 1+(k+1)*(x-1)**3+k*(x-1)**2
def groove(b,k=3.6):
    q=b%8;return max(w*exp(-k*((q-h)%8)) for h,w in HITS)
def steps(b,at=(0,2,3.5,5,6),d=.6):return sum(eo((b-h)/d) for h in at)
_b={}
def bg(i):
    if i not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/950,(y-1200)/1180),0,1)[...,None]
        a,b=[np.array(hx(k))*255 for k in S[i][3:5]];o=np.zeros((H,W,4),np.uint8)
        o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(i).normal(0,3,(H,W,1)),0,255)[...,::-1]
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
    # lelaki tanpa wajah, tinggi 100 unit, tapak kaki di (x,y). arms: [(siku),(tangan)] kiri dan kanan
    def man(s,x,y,h,d=1,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),walk=None,squat=0,lean=0,shirt=CORAL,pants=NAVY,back_view=0):
        k=s.c;k.save();k.translate(x,y);k.rotate(lean);k.scale(d*h/100,h/100);q=squat*9;w=0 if walk is None else sin(walk*pi)
        for e in(-1,1):
            f=e*(5 if walk is None else 13*w);kn=(e*4+(e*squat*7 if walk is None else f*.55+2),-24+q*.4);ft=(e*5.5 if walk is None else f,-2-(max(0,e*cos(walk*pi))*4 if walk is not None else 0))
            s.line([(e*3.5,-46+q),kn,ft],8.4,pants if e<0 else mix(pants,(1,1,1),.08));s.line([ft,(ft[0]+(4 if walk is not None else e*2.5),ft[1])],5,INK)
        k.translate(0,q);sh=mix(shirt,(0,0,0),.14)
        if back_view==0:s.line([(-9,-73),*arms[0]],6.4,sh);s.circ(*arms[0][-1],3.4,SKIN)
        s.line([(0,-78),(0,-83)],6,SKIN);s.path((-10,-77),[(-12,-65,-10,-52,-9.5,-43),(9.5,-43),(10,-52,12,-65,10,-77),(5,-80,-5,-80,-10,-77)],shirt)
        s.line([(9,-73),*arms[1]],6.4,mix(shirt,(1,1,1),.12));s.circ(*arms[1][-1],3.4,SKIN)
        s.circ(0,-90,8.2,SKIN,1,.94,1.08);k.new_path();k.arc(-.3,-91.5,8.9,pi*.9,pi*2.02);k.curve_to(5,-94,-3,-95,-8.4,-88);k.close_path();s.col(INK);k.fill();k.restore()
    def bird(s,x,y,k,f,c,r=0,d=1):
        q=s.c;q.save();q.translate(x,y);q.rotate(r);q.scale(k*d,k);dk=mix(c,(0,0,0),.22)
        a=sin(f);s.path((6,-6),[(-6,-20-46*a,-34,-34-66*a,-62,-26-74*a),(-46,-12-36*a,-34,0-10*a,-22,2)],dk)
        s.path((52,-10),[(40,-30,16,-22,-10,-12),(-40,-4,-62,-2,-96,-14),(-80,4,-86,10,-92,22),(-50,14,-20,28,14,18),(36,12,46,2,52,-10)],c)
        s.poly([(50,-16),(70,-8),(49,-3)],GOLD);s.circ(38,-13,3.6,INK)
        s.path((16,-8),[(6,-26-50*a,-12,-40-76*a,-38,-34-86*a),(-34,-14-40*a,-26,2-12*a,-12,8)],mix(c,(1,1,1),.25));q.restore()
    def boat(s,x,y,k,r=0,c=CREAM):
        q=s.c;q.save();q.translate(x,y);q.rotate(r);q.scale(k,k);sh=mix(c,INK,.22);s2=mix(c,INK,.10)
        s.poly([(-62,-34),(0,-140),(0,-34)],s2);s.poly([(62,-34),(0,-140),(0,-34)],sh)
        s.poly([(-150,-62),(0,-26),(0,30),(-88,30)],c);s.poly([(150,-62),(0,-26),(0,30),(88,30)],mix(c,INK,.12));q.restore()
ROCK=[random.Random(7).uniform(.86,1.1) for _ in range(99)]
def rock(g,x,y,w,h,j,r=0,co=STONE,a=1):
    c=g.c;c.save();c.translate(x,y);c.rotate(r);n=9;P=[(w/2*cos(q/n*2*pi)*ROCK[j*9+q],h/2*sin(q/n*2*pi)*ROCK[j*9+q]) for q in range(n)]
    def shp(P,co,a):
        g.col(co,a);c.new_path();c.set_line_join(1)
        for p in P:c.line_to(*p)
        c.close_path();c.fill_preserve();c.set_line_width(22);c.stroke()
    shp(P,mix(co,INK,.35),a);c.save();c.translate(-w*.02,-h*.06);c.scale(.9,.82);shp(P,co,a);c.restore();g.line([(-w*.26,-h*.26),(-w*.02,-h*.33)],9,CREAM,.28*a);c.restore()
def wave(g,y,am,l,ph,c,a=1):g.poly([(-80,H+80)]+[(x,y+am*sin(x/l+ph)+am*.4*sin(x/l*2.3-ph*1.4)) for x in range(-80,1180,16)]+[(1160,H+80)],c,a)
def arrow(g,y,l,ang,co,tilt):
    """papan tanda berpaut pada tiang, berputar mengelilinginya"""
    c=g.c;s=cos(ang);w=l*s;c.save();c.translate(540,y);c.rotate(tilt*(1 if s>0 else -1))
    if abs(s)>.03:
        e=1 if s>0 else -1;A=abs(w);co=mix(co,INK,.45*(1-abs(s)));P=[(-70*abs(s),-46),(A-52*abs(s),-46),(A,0),(A-52*abs(s),46),(-70*abs(s),46)]
        g.poly([(p*e+5,q+9) for p,q in P],INK,.45);g.poly([(p*e,q) for p,q in P],co)
        for u,v in((-18,.1),(14,-.05)):g.line([((-40*abs(s))*e,u),((A*.72+v*30)*e,u+3)],3,INK,.22)
        g.circ(0,0,8,INK,.6)
    c.restore()
def art(i,g,b,t,p):
    c=g.c
    if i==0: # simpang: papan tanda berpusing setiap hentakan
        g.glow(540,1130,620,hx('8C93C9'),.30+.12*p)
        for q,(y,co) in enumerate([(1430,'39406A'),(1510,'2B3056')]):g.poly([(-80,H+80)]+[(x,y+34*sin(x/170+q*2)) for x in range(-80,1180,20)]+[(1160,H+80)],hx(co))
        g.poly([(-80,1570),(1160,1570),(1160,2000),(-80,2000)],hx('1D2040'))
        for a,w in((-760,150),(-250,110),(300,110),(820,150)):g.poly([(540-24,1590),(540+24,1590),(540+a+w,2000),(540+a-w,2000)],hx('5A608F'),.75)
        g.circ(540,1592,60,hx('5A608F'),.9,1.5,.35);g.rr(526,760,28,835,8,hx('241A33'));g.circ(540,758,24,GOLD)
        n=steps(b);wob=.05*sin(b*pi)*p
        for q,(y,l,co,o) in enumerate([(850,330,CORAL,.35),(972,290,GOLD,2.6),(1094,340,hx('6FC2B4'),.5),(1216,280,hx('E9DCC6'),2.8)]):
            arrow(g,y,l,o+(n+.05*b)*pi*(1 if q%2 else -1)*.82,co,-.05+.03*q+wob)
        lk=.07*sin(b*pi/2);g.circ(772,1742,95,INK,.35,1,.18);g.man(772,1740,440,squat=.12*p,arms=(((-15,-60),(-14,-44)),((19,-68),(10,-86))),lean=lk*.4)
        for q in range(3):
            u=(b/8+q/3)%1;x=-420+u*1700;g.circ(x,1400+q*90,230,hx('AEB4DC'),.10*sin(u*pi)+.02,1.7,.22)
    elif i==1: # bot kertas hanyut berpusing ikut arus
        g.glow(300,860,520,CREAM,.16);g.circ(300,880,70,CREAM,.75)
        d=b*.5+steps(b)*.42
        cs=['2D6B7D','235A6E','1A475C','133649','0D2637'];x=300+b*52+26*sin(b*pi/4);r=.24*sin(b*pi/2)-.08
        for q in range(5):
            wave(g,1050+q*150,34+q*7,130+q*24,d*(1.5-.12*q)+q*1.9,hx(cs[q]))
            if q==1:
                y=1258+30*sin(b*pi/2+.6)
                c.save();c.translate(x+215,y+42);c.rotate(.35+.3*sin(b*pi/2));g.line([(-90,0),(70,0)],13,hx('B9743F'));g.circ(92,0,22,hx('B9743F'),1,1.7,.8);c.restore()
                g.boat(x,y,1.28,r)
            for k in range(3):
                u=(d*.13+k/3+q*.21)%1;X=-200+u*1480;Y=1100+q*150+k*24;g.line([(X+z*26,Y+9*sin(z*.9)) for z in range(7)],6,CREAM,.30*sin(u*pi))
        e=b*2.2
        for q in range(26):
            a=q*.42-e;rr=14+q*9;P=(790+rr*cos(a),1660+rr*.34*sin(a));P2=(790+(rr+9)*cos(a+.42),1660+(rr+9)*.34*sin(a+.42));g.line([P,P2],7,CREAM,.5*(1-q/26))
    elif i==2: # permukaan tenang, sauh jauh di bawah
        sf=930;g.poly([(-80,0),(1160,0),(1160,sf),(-80,sf)],hx('17404E'));g.circ(800,790,48,CREAM,.85);g.glow(800,790,240,CREAM,.35)
        gr=C.LinearGradient(0,sf,0,H)
        for o,k in((0,'2B8288'),(.4,'12505F'),(1,'041018')):gr.add_color_stop_rgb(o,*hx(k))
        c.set_source(gr);c.new_path();c.move_to(-80,H+80)
        for x in range(-80,1180,20):c.line_to(x,sf+7*sin(x/120+b*.5))
        c.line_to(1160,H+80);c.fill()
        for q in range(4):
            x=130+q*250;g.poly([(x,sf+8),(x+80,sf+8),(x-60-q*20+18*sin(b*.6+q),1720),(x-260-q*20,1720)],hx('9FE8DC'),.055+.02*sin(b*.8+q))
        n=steps(b,(0,3.5,5),.9);y=1130+n*150+8*p;x=540+10*sin(b*.7)
        q=0;Y=sf+30
        while Y<y-62:
            u=(Y-sf)/(y-sf);X=540+(x-540)*u+14*sin(u*pi)*sin(b*.9);co=mix(hx('D7E3DC'),hx('7E9BA0'),u);c.save();c.translate(X,Y)
            if q%2:g.line([(0,-15),(0,15)],8,co)
            else:c.set_line_width(7);g.col(co);c.save();c.scale(.62,1);c.new_path();c.arc(0,0,20,0,2*pi);c.restore();c.stroke()
            c.restore();Y+=29;q+=1
        c.save();c.translate(x,y);c.rotate(.07*sin(b*pi/4));A=hx('E9B45A');AD=hx('A86F35')
        g.glow(0,60,300,A,.16+.2*p);g.ring(0,-42,24,11,A);g.line([(0,-16),(0,190)],24,A);g.line([(-70,22),(70,22)],20,A)
        c.new_path();c.set_line_width(26);g.col(A);c.arc(0,70,122,.06*pi,.94*pi);c.stroke()
        for s in(-1,1):g.poly([(s*160,96),(s*84,84),(s*124,20)],A)
        g.line([(6,0),(6,180)],5,AD,.6);c.restore()
        g.boat(540,sf-14+5*sin(b*.8),.92,.035*sin(b*.8))
        for q in range(16):
            u=(b*.09+q*.137)%1;g.ring(110+(q*197)%880+16*sin(u*9+q),1880-u*930,5+q%4*4,3,hx('BFF0E6'),.55*sin(u*pi))
        for q in range(5):
            u=(b*.045+q*.23)%1;X=(-100+u*1300) if q%2 else (1180-u*1300);Y=1260+q*105;s=1 if q%2 else -1
            g.path((X+s*26,Y),[(X+s*8,Y-17,X-s*14,Y-9,X-s*24,Y),(X-s*40,Y-14),(X-s*38,Y+14),(X-s*24,Y),(X-s*14,Y+9,X+s*8,Y+17,X+s*26,Y)],hx('0A2E3A'),.75)
    elif i==3: # kepala penuh serabut
        g.glow(500,1130,700,CORAL,.26+.24*p);HD=hx('2B0E20')
        for h,w in HITS:
            u=(b-h)/1.3
            if 0<u<1:
                for q in range(18):
                    a=-pi*1.08+q*pi*1.16/17;r0=330+120*eo(u);r1=r0+80*(1-u)*(1.4 if q%2 else 1);g.line([(500+r0*cos(a),1130+r0*sin(a)),(500+r1*cos(a),1130+r1*sin(a))],11*(1-u)+1,[GOLD,CORAL,CREAM][q%3],.9*(1-u))
        c.save();c.translate(490,1140);k=1.12+.018*p;c.scale(k,k)
        g.path((-160,440),[(-146,370,-150,300,-196,214),(-292,110,-296,-60,-236,-150),(-160,-292,90,-300,186,-196),(236,-142,240,-84,232,-24),(229,10,242,34,262,84),(280,118,300,138,292,152),(282,166,262,164,256,174),(272,192,274,206,260,216),(272,228,268,246,250,256),(264,292,250,336,204,346),(150,352,104,342,88,372),(82,420,110,440,220,474),(330,506,420,560,450,900),(-560,900),(-520,600,-420,520,-250,484),(-200,474,-166,470,-160,440)],HD)
        c.save();c.new_path();c.arc(-24,-34,212,0,2*pi);g.col(hx('47162F'));c.fill();c.restore()
        m=int(60+cl((b+.6)/7.6)*620);R=random.Random(3);ph=[R.uniform(0,6.28) for _ in range(6)];kk=1+.06*p
        def pt(q):
            u=q*.052;j=5*sin(t*47+q*1.7)*p
            return(-24+kk*168*(.62*sin(u*2.31+ph[0])+.42*sin(u*5.13+ph[1]))+j,-34+kk*168*(.62*cos(u*1.87+ph[2])+.42*sin(u*4.41+ph[3]))+j*.6)
        A=0
        for q0,co,w in((0,'FF6F59',9),(210,'FFC65A',8),(420,'FFF1DC',7)):
            e=min(m,q0+215)
            if e>q0+2:g.line([pt(q) for q in range(q0,e)],w,hx(co),.95)
        X,Y=pt(m);g.circ(X,Y,13+6*p,CREAM);c.restore()
        g.line([(490+232*k,1140+216*k),(490+262*k,1140+214*k)],7,hx('7A2A40'))
    elif i==4: # sangkar terbuka
        g.glow(540,1180,760,CREAM,.42+.2*p)
        for q in range(12):
            a=q*pi/6+b*.05;g.poly([(540,1190),(540+1300*cos(a),1190+1300*sin(a)),(540+1300*cos(a+.2),1190+1300*sin(a+.2))],CREAM,.13)
        sw=.05*sin(b*pi/4)+.03*p;op=back((b-1.95)/.7);BR=hx('4A1C2B');g.rr(-80,640,1240,30,8,BR);c.save();c.translate(440,730);c.rotate(sw)
        g.line([(0,-80),(0,70)],7,BR);g.ring(0,92,24,9,BR);g.rr(-240,820,480,46,14,BR);g.rr(-262,858,524,26,10,BR)
        def bars(f):
            for q in range(-3,4):
                if q in(1,2) and f:continue
                x=q*76;c.new_path();c.set_line_width(9 if f else 6);g.col(BR,1 if f else .4);c.move_to(x,825);c.line_to(x,360);c.curve_to(x,240,x*.6,150,0,118);c.stroke()
        bars(0);g.line([(-170,640),(120,640)],12,hx('8A4A34'))
        go=[(3.5,80,1.15,-.50),(5.0,-22,.95,-.85),(6.0,-124,1.0,-.28)];BC=[hx('D8433F'),TEAL,hx('5B3A7A')]
        for q,(h,x0,k,a) in enumerate(go):
            if b<h:g.bird(x0,592-12*groove(b+q*.1),.74,-.72 if groove(b)<.6 else .3,BC[q],-.5)
        bars(1)
        for y in(360,590):g.line([(-228,y),(76 if y==590 else 228,y)],9,BR)
        g.line([(228,590),(152,590)],9,BR)
        # daun pintu berengsel di kanan
        c.save();c.translate(228,0);s=1-1.62*op;c.scale(s if abs(s)>.02 else .02,1)
        for x in(0,-76,-152):g.line([(x,400),(x,800)],9,hx('8A2F33'))
        for y in(400,600,800):g.line([(0,y),(-152,y)],9,hx('8A2F33'))
        c.restore();c.restore()
        for q,(h,x0,k,a) in enumerate(go):
            d=b-h
            if d>=0:
                D=d*B;v=300*D+620*D*D;X=440+x0+100*eo(d)+v*cos(a)*1.0;Y=1328+v*sin(a)*1.05;g.bird(X,Y,.62+k*.75*cl(d/3.2),b*pi*2+q,BC[q],a*.45)
        for q in range(9):
            d=b-2-q*.42
            if d>0:X=560+q*47%420+40*sin(d*1.6+q);Y=1180+d*85;c.save();c.translate(X,Y);c.rotate(.8*sin(d*1.8+q));g.path((-24,0),[(-10,-13,14,-11,26,0),(14,8,-10,8,-24,0)],[CREAM,hx('F6B1A0')][q%2],cl(d*3)*cl((6-d)/2));c.restore()
    elif i==5: # batu diletak, naik ringan
        g.glow(540,1000,700,hx('FFFFFF'),.45+.15*p)
        for q in range(4):
            u=(b*.03+q*.27)%1;x=-250+u*1580;y=880+q*150
            for a,r in((-80,48),(0,74),(84,52)):g.circ(x+a,y,r,(1,1,1),.55)
            g.rr(x-130,y,268,50,24,(1,1,1),.55)
        for q,(y,co) in enumerate([(1560,'8CC7A6'),(1640,'5FAE93')]):g.poly([(-80,H+80)]+[(x,y+(x-540)**2*.00028+10*sin(x/90+q)) for x in range(-80,1180,20)]+[(1160,H+80)],hx(co))
        for q in range(17):
            x=30+q*66;y=1665+(x-540)**2*.00028;l=30+q*7%4*8;s=9*sin(b*pi/2+q*.6)
            g.line([(x,y),(x+s,y-l)],5,hx('3C8A74'))
            if q%3==0:g.circ(x+s,y-l,10,[CORAL,GOLD,CREAM][q//3%3])
        al=[0,2,3.5,5,6];f0=max([0]+[h for h in al if b>=h]);u=cl((b-f0)/1.35);jump=125*4*u*(1-u) if b>=0 else 0;lf=len([h for h in al if b>=h]);sq=.9*(1-cl(b/.4)) if b<1 else .45*exp(-8*abs(b-f0-1.4))
        X,Y=540,1645-jump*(.45+.11*lf);g.circ(540,1650,105*(1-jump/320),INK,.25,1,.16)
        SZ=[(330,120),(280,108),(236,100),(188,92),(140,80)];CO=['6C6A86','7F6FA6','E08A6A','F0B25A','FF7D6B'];yb=1645-505
        pos=[];yy=yb
        for w,h in SZ:pos.append(yy-h/2);yy-=h*.93
        for q in range(5): # batu teratas pergi dahulu
            j=4-q;h=al[q];d=b-h+.05
            if d<=0:x,y,r=540+3*sin(b*3+j)*j,pos[j]-(jump*(.45+.11*lf)*.55 if j==0 or 1 else 0)+sq*24,.02*(j%2*2-1);k=1
            else:
                s=[1,-1,1,-1,1][q];D=d;x=540+s*(150*eo(D/2)+52*D);y=pos[j]-75*D-8*D*D+12*sin(D*2);r=s*.28*D*.5;k=1-.05*D
            fa=cl((y-650)/110);c.push_group();rock(g,x,y,SZ[j][0]*k,SZ[j][1]*k,j,r,mix(STONE,hx(CO[j]),cl(d*1.2)),1)
            if d>0:g.line([(x,y+SZ[j][1]*k*.6),(x-10*sin(b*2+q),y+SZ[j][1]*k*.6+60),(x+8*sin(b*2+q),y+SZ[j][1]*k*.6+110)],4,INK,.4*cl(d*2))
            c.pop_group_to_source();c.paint_with_alpha(fa)
        spread=cl((b-5.6)/.8);hy=-98+0*spread;hxx=16+12*spread
        g.man(X,Y,500,squat=sq*.9,arms=(((-20-4*spread,-82),(-hxx,hy-1)),((20+4*spread,-82),(hxx,hy-1))))
    elif i==6: # satu langkah menyalakan satu lampu
        random.seed(5)
        for q in range(46):g.circ(random.uniform(0,1080),random.uniform(640,1300),random.uniform(1.5,4),CREAM,.35+.35*sin(b*1.5+q))
        st=steps(b,(0,2,3.5,5,6),1.1);cam=st*230
        for q,(y,co,v) in enumerate([(1360,'4B4788',.15),(1450,'37357A'[:6],.3)]):g.poly([(-80,H+80)]+[(x,y+70*sin((x+cam*v)/200+q*2.1)) for x in range(-80,1180,20)]+[(1160,H+80)],hx(co))
        g.poly([(-80,1600),(1160,1600),(1160,2000),(-80,2000)],hx('15163A'))
        for q in range(-2,9):
            x=560+q*230-cam
            if not -260<x<1340:continue
            on=eo((b-HITS[q-1][0])/.35) if 1<=q<=5 else(1 if q<=0 else 0)
            # batu pijak
            g.circ(x,1640,92,mix(hx('2C2D63'),GOLD,.75*on),1,1,.22)
            if on:g.glow(x,1640,190,GOLD,.5*on)
            # tiang lampu di belakang
            L=x+110;g.line([(L,1600),(L,1040)],12,hx('0F1030'));g.path((L,1040),[(L,960,L-90,960,L-90,1010),(L-80,1010),(L-80,972,L-12,972,L-10,1040)],hx('0F1030'))
            g.poly([(L-122,1034),(L-48,1034),(L-64,1004),(L-106,1004)],hx('0F1030'))
            if on:
                g.poly([(L-118,1036),(L-52,1036),(L+70,1620),(L-250,1620)],GOLD,.17*on);g.glow(L-85,1050,190,GOLD,.75*on)
            g.circ(L-85,1040,20,mix(hx('4B4788'),CREAM,on),1,1,.7)
        g.glow(430,1330,330,GOLD,.18+.15*p);X=440;w=st
        g.man(X,1640-14*abs(sin(st*pi)),500,walk=st+.35,arms=(((-13,-60),(-15*cos(st*pi)-4,-47)),((17,-62),(29,-66))),shirt=CORAL,pants=hx('2E3672'))
        lx,ly=X+29*5,1640-14*abs(sin(st*pi))-66*5;c.save();c.translate(lx,ly);c.rotate(.18*sin(b*pi));g.line([(0,0),(0,34)],5,CREAM);g.rr(-24,34,48,64,10,GOLD);g.rr(-28,28,56,12,4,INK);g.rr(-28,94,56,12,4,INK);g.glow(0,66,170,GOLD,.6+.3*p);c.restore()
    else: # fajar, bot sampai
        r=sm((b+.6)/4);sy=1330-250*r;hz=1290
        for q in range(14):
            a=-pi+q*pi/13+.0;R=310+14*(q%2)+40*p;g.line([(540+R*cos(a),sy+R*sin(a)),(540+(R+70+60*p)*cos(a),sy+(R+70+60*p)*sin(a))],15,hx('FFFFFF'),.75*r)
        g.glow(540,sy,700,hx('FFFFFF'),.75);g.circ(540,sy,235+10*p,hx('FF8A5C'));g.circ(540,sy,195+8*p,hx('FFB46B'))
        gr=C.LinearGradient(0,hz,0,H)
        for o,k in((0,'F2836B'),(.35,'B8506A'),(1,'4A2350')):gr.add_color_stop_rgb(o,*hx(k))
        c.set_source(gr);c.rectangle(-80,hz,1240,800);c.fill()
        for q in range(13):
            y=hz+14+q*q*3.6;w=(210-q*7)*(1+.16*sin(b*2+q*1.7));g.rr(540-w+14*sin(b+q),y,2*w,7+q*.9,3.5,hx('FFDFA0'),.85-q*.045)
        k=1.5-.35*sm(b/5);y=1590-60*sm(b/5)+7*sin(b*pi/2);c.save();c.translate(540,y);c.rotate(.03*sin(b*pi/2));g.man(0,-6*k,330*k*.8,arms=(((-20,-80),(-27,-97)),((20,-80),(27,-97))),shirt=hx('D8433F'),pants=NAVY)
        q=c;g.poly([(-190*k,-74*k),(0,-26*k),(190*k,-74*k),(110*k,40*k),(-110*k,40*k)],CREAM);g.poly([(190*k,-74*k),(110*k,40*k),(0,40*k),(0,-26*k)],mix(CREAM,INK,.13));c.restore()
        for s in(-1,1):g.line([(540+s*170*k,y+46*k),(540+s*300*k,y+70*k)],8,CREAM,.5)
        for q,(x,yy,k,h) in enumerate([(210,960,.62,0),(330,850,.45,.5),(850,900,.55,1)]):g.bird(x+b*22,yy-b*16,k*back((b-h+1)/.8),b*pi*1.5+q,[hx('D8433F'),TEAL,hx('5B3A7A')][q],-.15)
OFF=[(-.9,60),(.7,-80),(-.5,90),(1.1,-60),(-.8,70),(.6,-90),(-1,50)]
def words(i,c,b,t,p):
    kw,sub,mode,_,_,co,cs=S[i];c.select_font_face(TF,0,1);c.set_font_size(300);e=[c.text_extents(z)[4] for z in kw];w=sum(e);fs=min(300*880/w,270);k=fs/300;e=[x*k for x in e];w=sum(e);x=540-w/2;by=430;n=len(kw);c.set_font_size(fs)
    b0=b+2.8 if i==0 else b+.15
    for q,ch in enumerate(kw):
        d=b0-q*min(.35,1.4/n);o=eo(d/.5);a=cl(d*6);dx=dy=r=0;s=1;m=q-(n-1)/2
        if mode=='spin':r=(1-back(d/.9))*-2.4+.10*p*(1 if q%2 else -1);s=.5+.5*o
        elif mode=='drift':u=sm(d/1.2);dx=-240*(1-u)+10*sin(b*pi/2+q*.8);dy=17*sin(b*pi/2+q*.9);r=.07*sin(b*pi/2+q*.9+1)
        elif mode=='sink':u=eo(d/.6);dy=-60*(1-u)+(3+6*((q*2)%5))*sm((b-2)/6)*1.0+5*sin(b*.9+q);a*=1-.09*((q*2)%5)*sm((b-2)/6);r=.02*sin(b*.8+q)
        elif mode=='jitter':s=.4+.6*back(d/.45)+.10*p*(q%2);dx=9*sin(t*61+q*2.1)*p;dy=9*sin(t*53+q*3.7)*p;r=.09*sin(t*43+q)*p
        elif mode=='fly':
            s=.6+.4*back(d/.7);dy=60*(1-o);f=[0,2,3.5,5,6][q%5];z=(b-f)
            if z>0:dy-=34*exp(-1.6*z)*sin(min(z*2.2,pi))
        elif mode=='float':dy=200*(1-back(d/.9))-14*sin(b*pi/2+q*.7)*cl(d-.6);r=.05*sin(b*pi/2+q*1.1)
        elif mode=='step':d=b0-[0,.35,.7,1.05,1.4,1.75,2.1][q];a=.16+.84*eo(d/.35);dy=-26*sin(cl(d/.6)*pi);a*=cl((b0)*5)
        elif mode=='settle':u=eo(b0/1.6);dx=m*120*(1-u);a=cl(b0*3)
        s*=1+.03*p;c.save();c.translate(x+e[q]/2+dx,by+dy-fs*.36);c.rotate(r);c.scale(s,s);c.move_to(-e[q]/2,fs*.36);c.set_source_rgba(*co,cl(a));c.show_text(ch);c.restore();x+=e[q]
    c.select_font_face(SF,0,1);c.set_font_size(58);y=525;m=0;v=1.1 if i else .1
    if i==7:v=.7
    for ln in sub.split('|'):
        ws=ln.split(' ');sp=c.text_extents(' ')[4];x=540-(sum(c.text_extents(z)[4] for z in ws)+sp*(len(ws)-1))/2
        for z in ws:
            o=eo((b-v-m*.5)/.45);c.set_source_rgba(*cs,o);c.move_to(x,y+26*(1-o));c.show_text(z);x+=c.text_extents(z)[4]+sp;m+=1
        y+=72
def scene(c,i,t):
    b=(t-T0-i*SC)/B;p=groove(b) if b>=0 else 0;c.save();c.set_source_surface(bg(i));c.paint()
    z=1.02+.035*cl(b/8)+.012*p;c.save();c.translate(540,1200);c.scale(z,z);c.translate(-540,-1200);art(i,G(c),b,t,p);c.restore()
    g=C.LinearGradient(0,150,0,740);e=hx(S[i][4]);g.add_color_stop_rgba(0,*e,.6);g.add_color_stop_rgba(.75,*e,.4);g.add_color_stop_rgba(1,*e,0);c.set_source(g);c.rectangle(0,0,W,740);c.fill()
    words(i,c,b,t,p);c.restore()
TR=[None,'left','down','cut','iris','up','cut','iris']
def frame(c,t):
    i=int(cl((t-T0)//SC,0,N-1));u=t-T0-i*SC;m=TR[i]
    if i and u<.24 and m!='cut':
        f=eo(u/.24);ex=T0+i*SC-.001
        if m in('left','up','down'):
            X,Y={'left':(-W,0),'up':(0,H),'down':(0,-H)}[m]
            for j,tt,q in((i-1,ex,f),(i,t,f-1)):c.save();c.translate(X*q,Y*q);c.rectangle(0,0,W,H);c.clip();scene(c,j,tt);c.restore()
        else:scene(c,i-1,ex);c.save();c.new_path();c.arc(540,1200,1500*f,0,2*pi);c.clip();scene(c,i,t);c.restore()
    else:scene(c,i,t)
    if i and m=='cut' and u<.2:c.set_source_rgba(*CREAM,.35*(1-u/.2));c.paint()
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for i in range(N):frame(c,min(T0+(i*8+float(sys.argv[2]))*B,DUR-.04));s.write_to_png(f'st/{i:02d}.png')
    elif sys.argv[1]=='one':frame(c,float(sys.argv[2]));s.write_to_png(sys.argv[3])
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
