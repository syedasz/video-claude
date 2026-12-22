import cairocffi as C,numpy as np,math,sys,subprocess,os,random
from math import sin,cos,pi,exp
W,H=1080,1920;T0=.07;SC=3.506;B=SC/8;DUR=71.15;FPS=30
hx=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4))
GOLD,BONE,RED=hx('F2B441'),hx('F3E7CF'),hx('E5472E')
BG=[('17474A','081C22')]*8+[('6B1A1C','24080C')]*4+[('34364A','0D0E16')]*4+[('4A3566','171029'),('7A4A5E','1E1430'),('B4664A','3A1E3A'),('F0C98A','C9743F')]
INK=[hx('061418')]*8+[hx('170406')]*4+[hx('07070C')]*4+[hx('0E0819'),hx('140C20'),hx('220F22'),hx('3A1420')]
S=[('NAFSU','Diberi sedikit,|ia minta semua.','slam'),('DUNIA','Umpan yang|paling berkilau.','swing'),
('WAKTU','Pinjaman yang tak|boleh disambung.','rise'),('IKHLAS','Biar tiada siapa nampak,|asalkan Dia tahu.','fade'),
('AKHIRAT','Destinasi sebenar,|bukan persinggahan.','zoom'),('SYUKUR','Kira apa yang ada,|bukan apa yang tiada.','drop'),
('AMANAH','Berat dipikul,|jangan dilepaskan.','slam'),('GUGUR','Bersedialah sebelum|tiba giliran.','fall'),
('LIDAH','Halus bunyinya,|dalam bekasnya.','slam'),('SENYUM','Yang manis di luar,|belum tentu di dalam.','swing'),
('GHIBAH','Satu bisikan,|hangus satu simpanan.','shake'),('HATI','Rasa tenang pun|boleh menipu.','fade'),
('MENILAI','Silap orang lain,|cepat kita jumpa.','rise'),('JIWA','Silap sendiri,|kita padamkan lampu.','flick'),
('MENUDING','Satu jari ke depan,|tiga ke arah diri.','slam'),('CERMIN','Ia jujur.|Kita yang berpaling.','split'),
('HAKIM','Timbang diri dahulu|sebelum orang lain.','swing'),('CAHAYA','Semua pernah jatuh.|Semua boleh pulang.','rise'),
('SUCI','Tepukan manusia|bukan ukurannya.','drop'),('TULUS','Hari ini,|baiki satu perkara.','zoom')]
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
eo=lambda x:1-(1-cl(x))**3
def back(x):
    x=cl(x);c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2
sm=lambda x:(lambda y:y*y*(3-2*y))(cl(x))
def pulse(b,k=5):
    return exp(-k*(b%1)) if b>=0 else 0
def steps(b,p=.45): # advances one unit each beat, eased
    return math.floor(b)+eo((b%1)/p)
def bgs(i):
    y,x=np.mgrid[0:H,0:W].astype(np.float32)
    d=np.clip(np.hypot((x-540)/900,(y-1120)/1150),0,1)[...,None]
    a,b=[np.array(hx(c))*255 for c in BG[i]]
    im=a*(1-d)+b*d+np.random.default_rng(3).normal(0,3.2,(H,W,1))
    o=np.zeros((H,W,4),np.uint8);o[...,:3]=np.clip(im,0,255)[...,::-1];return o
_b={}
def bgp(i):
    k=BG[i]
    if k not in _b:
        a=bgs(i);_b[k]=(C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(a.tobytes()),W*4))
    return _b[k]
class G:
    def __init__(s,c):s.c=c
    def col(s,c,a=1):s.c.set_source_rgba(*c,a)
    def circ(s,x,y,r,c,a=1):
        s.col(c,a);s.c.new_path();s.c.arc(x,y,max(r,0),0,2*pi);s.c.fill()
    def ring(s,x,y,r,w,c,a=1):
        s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.arc(x,y,max(r,0),0,2*pi);s.c.stroke()
    def line(s,pts,w,c,a=1,close=False):
        s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.set_line_cap(1);s.c.set_line_join(1)
        for p in pts:s.c.line_to(*p)
        if close:s.c.close_path()
        s.c.stroke()
    def poly(s,pts,c,a=1):
        s.col(c,a);s.c.new_path()
        for p in pts:s.c.line_to(*p)
        s.c.close_path();s.c.fill()
    def glow(s,x,y,r,c,a=1):
        g=C.RadialGradient(x,y,0,x,y,r);g.add_color_stop_rgba(0,*c,a);g.add_color_stop_rgba(.35,*c,a*.35);g.add_color_stop_rgba(1,*c,0)
        s.c.set_source(g);s.c.new_path();s.c.arc(x,y,r,0,2*pi);s.c.fill()
    def man(s,x,y,h,c,d=1,walk=None,lean=0,arm=None):
        k=s.c;k.save();k.translate(x,y);k.rotate(lean);k.scale(d*h/100,h/100)
        sw=7 if walk is None else 13*sin(walk*pi)
        s.line([(0,-40),(sw,-2)],11,c);s.line([(0,-40),(-sw,-2)],11,c)
        s.col(c);k.new_path();k.move_to(-5,-82);k.curve_to(-19,-74,-17,-45,-19,-15);k.line_to(19,-15);k.curve_to(17,-45,20,-74,6,-82);k.close_path();k.fill()
        s.circ(1,-88,9.5,c);k.new_path();k.move_to(-8.5,-90);k.line_to(-7.5,-101);k.line_to(9,-102);k.line_to(10.5,-91);k.close_path();s.col(c);k.fill()
        if arm:s.line([(4,-70)]+arm,7,c)
        k.restore()
def heart(c,x,y,r):
    c.new_path();c.move_to(x,y+r);c.curve_to(x-1.55*r,y-.05*r,x-.95*r,y-1.15*r,x,y-.42*r);c.curve_to(x+.95*r,y-1.15*r,x+1.55*r,y-.05*r,x,y+r);c.close_path()
def flame(g,x,y,w,h,c,t,a=1):
    k=g.c;s1=w*.16*sin(t*5);s2=w*.13*sin(t*7+1)
    g.col(c,a);k.new_path();k.move_to(x,y);k.curve_to(x-w*.75,y,x-w*.62+s2,y-h*.42,x-w*.2+s1,y-h*.62);k.curve_to(x-w*.05+s1,y-h*.75,x+s2,y-h*.86,x+s1*1.6,y-h)
    k.curve_to(x+w*.2+s1,y-h*.72,x+w*.75+s2,y-h*.45,x+w*.55,y-h*.18);k.curve_to(x+w*.45,y,x+w*.2,y,x,y);k.close_path();k.fill()
CRK=[(0,-.42),(.1,-.2),(-.12,0),(.1,.22),(-.05,.45),(0,1)]
def art(i,g,b,t,p,ink):
    c=g.c
    if i==0:
        s=.62+.42*b/8+.07*p
        g.glow(540,1150,760,RED,.55+.25*p)
        flame(g,540,1520,560*s,690*s,RED,t);flame(g,540,1520,380*s,480*s,hx('F07A2B'),t+.7);flame(g,540,1520,210*s,270*s,GOLD,t+1.3)
        g.poly([(-50,1520),(1130,1500),(1130,2000),(-50,2000)],ink);g.man(540,1522,170,ink)
    elif i==1:
        a=.2*sin(b*pi/2)*1;c.save();c.translate(540,640);c.rotate(a)
        gr=C.LinearGradient(0,130,0,250);gr.add_color_stop_rgba(0,*BONE,0);gr.add_color_stop_rgba(1,*BONE,.9);c.new_path();c.move_to(0,130);c.line_to(0,260);c.set_source(gr);c.set_line_width(6);c.stroke();y=480;r=215+10*p
        c.save();c.new_path();c.arc(0,y,r,0,2*pi);c.clip();g.circ(0,y,r,hx('2F9C95'));
        off=(b*55)%520
        for q in(-520,0,520):
            for dx,dy,w,h in((-160,-90,120,70),(-60,60,90,120),(120,-40,110,95),(210,110,70,50)):
                c.save();c.translate(dx+q+off-60,y+dy);c.scale(w,h);g.circ(0,0,1,GOLD);c.restore()
        g.circ(70,y+60,r*1.15,ink,.22);c.restore()
        g.ring(0,y,r,8,BONE);g.line([(-120,y-110),(-85,y-145),(-40,y-168)],14,BONE,.9)
        c.new_path();c.set_line_width(20);g.col(BONE);c.move_to(0,190);c.line_to(0,y+r+120);c.curve_to(0,y+r+270,-190,y+r+260,-170,y+r+90);c.stroke();g.poly([(-170,y+r+60),(-205,y+r+135),(-140,y+r+120)],BONE)
        for q in range(6):
            an=q*1.05+.4;f=pulse(b+q*.5,3);R=r+60;X,Y=R*cos(an),y+R*sin(an);z=34*f
            g.poly([(X,Y-z),(X+z*.22,Y-z*.22),(X+z,Y),(X+z*.22,Y+z*.22),(X,Y+z),(X-z*.22,Y+z*.22),(X-z,Y),(X-z*.22,Y-z*.22)],GOLD)
        c.restore()
    elif i==2:
        f=cl(b/8);X,Y=540,1190;w,h=225,340
        g.glow(X,Y,600,GOLD,.25+.15*p)
        def bulb():
            c.new_path();c.move_to(X-w,Y-h);c.line_to(X+w,Y-h);c.curve_to(X+w,Y-120,X+16,Y-70,X+16,Y);c.curve_to(X+16,Y+70,X+w,Y+120,X+w,Y+h);c.line_to(X-w,Y+h);c.curve_to(X-w,Y+120,X-16,Y+70,X-16,Y);c.curve_to(X-16,Y-70,X-w,Y-120,X-w,Y-h);c.close_path()
        bulb();g.col(BONE,.13);c.fill();c.save();bulb();c.clip();s=steps(b)/8
        ty=Y-h+70+270*s;g.poly([(X-w,ty-14),(X,ty+26),(X+w,ty-14),(X+w,Y),(X-w,Y)],GOLD)
        by=Y+h-250*s;g.poly([(X-w,Y+h),(X-w,by+60),(X,by-50),(X+w,by+60),(X+w,Y+h)],GOLD)
        for q in range(26):
            yy=(q*37+t*900)%h;g.circ(X+5*sin(q*9),Y+yy,6,GOLD)
        c.restore();bulb();g.col(BONE);c.set_line_width(9);c.stroke()
        for yy in(Y-h-22,Y+h+22):g.line([(X-w-30,yy),(X+w+30,yy)],44,BONE)
    elif i==3:
        gy=960;g.poly([(-60,gy),(1140,gy),(1140,2000),(-60,2000)],ink)
        g.man(850,gy,165,ink,-1);k=sm(b/6);Y=1230
        g.glow(540,Y,420+60*p,GOLD,.75)
        random.seed(5)
        def root(x,y,an,L,w,d):
            if L<18:return
            q=cl(k*5-d*.8)
            if q<=0:return
            xx,yy=x+cos(an)*L*q,y+sin(an)*L*q
            g.line([(x,y),(xx,yy)],w,GOLD)
            for s in(-1,1):root(x+cos(an)*L,y+sin(an)*L,an+s*random.uniform(.25,.6),L*.74,w*.72,d+1)
        for an in(pi/2,pi/2-.75,pi/2+.75):root(540,Y,an,125,13,0)
        g.line([(540,Y),(540,Y-(Y-gy-60)*k)],12,GOLD);c.save();c.translate(540,Y);c.scale(1,1.3);g.circ(0,0,46+7*p,BONE);c.restore()
    elif i==4:
        hy=1110;g.glow(540,hy-60,640,GOLD,.55+.25*p);z=1+.35*b/8
        w,h=105*z,225*z;c.new_path();c.move_to(540-w,hy);c.line_to(540-w,hy-h*.6);c.curve_to(540-w,hy-h*.85,540-20,hy-h*.95,540,hy-h*1.1);c.curve_to(560,hy-h*.95,540+w,hy-h*.85,540+w,hy-h*.6);c.line_to(540+w,hy);c.close_path();g.col(BONE);c.fill_preserve();g.col(GOLD);c.set_line_width(12);c.stroke()
        g.poly([(-60,hy),(1140,hy),(1140,2000),(-60,2000)],ink);g.poly([(540-w*.8,hy),(540+w*.8,hy),(1000,2000),(80,2000)],hx('24605F'))
        for q in range(12):
            d=(q-steps(b)%1)
            if d<0:continue
            s=lambda d:hy+1000/(1+d*.9)-70
            y1,y2=s(d),s(d+.45);W1,W2=(y1-hy)*.05,(y2-hy)*.05
            if y2>hy:g.poly([(540-W1,y1),(540+W1,y1),(540+W2,y2),(540-W2,y2)],GOLD)
        g.man(540,1540-130*b/8,300-60*b/8,ink,1,walk=b)
    elif i==5:
        Y=1330;n=cl(b/8);g.glow(540,Y-60,620,GOLD,.2+.35*n+.15*p)
        c.save();c.new_path();c.arc(540,Y,290,0,pi);c.close_path();c.clip();g.circ(540,Y,290,ink)
        ly=Y+270-250*steps(b)/8;pts=[(240,Y+320)]+[(x,ly+10*sin(x/50+t*6)*(.4+p)) for x in range(240,850,12)]+[(850,Y+320)];g.poly(pts,GOLD);c.restore()
        c.new_path();c.arc(540,Y,290,0,pi);g.col(BONE);c.set_line_width(18);c.set_line_cap(1);c.stroke();g.line([(230,Y),(850,Y)],22,BONE);g.line([(440,Y+320),(640,Y+320)],36,BONE)
        for q in range(-1,9):
            f=b-q+1 # falls during beat q-1..q
            if 0<=f<1:
                x=540+[-120,60,-40,130,0,-90,100,-20,40,0][q+1];y=870+(ly-870)*f*f;c.new_path();c.move_to(x,y-60);c.curve_to(x+40,y,x+30,y+34,x,y+34);c.curve_to(x-30,y+34,x-40,y,x,y-60);g.col(BONE);c.fill()
        0
    elif i==6:
        c.save();c.translate(540,1330);c.rotate(-.33);g.poly([(-900,0),(900,0),(900,1200),(-900,1200)],ink)
        st=steps(b,.6);x=-330+st*62
        for q in range(-5,12):g.line([(q*150-40,24),(q*150+30,24)],8,hx('24605F'))
        c.translate(x,0);r=168;c.rotate(.33);g.man(0,0,300,ink,1,walk=st,lean=.42);c.rotate(-.33)
        c.save();c.translate(60,-345-14*p);c.rotate(st*.05);pts=[(r*(1+.13*sin(q*2.4))*cos(q*pi/5.5),r*(1+.13*sin(q*2.4))*sin(q*pi/5.5)) for q in range(11)];g.poly(pts,GOLD);g.line([pts[1],(20,10),pts[5]],9,hx('B87A1E'));g.line([(20,10),pts[8]],9,hx('B87A1E'));c.restore();c.restore()
    elif i==7:
        g.glow(700,980,480,BONE,.22);wy=1500;g.poly([(-60,wy),(1140,wy),(1140,2000),(-60,2000)],ink)
        c.new_path();c.move_to(1150,760);c.curve_to(900,790,760,740,560,820);g.col(ink);c.set_line_width(34);c.stroke();g.line([(840,775),(700,870)],16,ink)
        def leaf(x,y,a,s,co,al=1):
            c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.new_path();c.move_to(0,-60);c.curve_to(48,-20,40,35,0,70);c.curve_to(-40,35,-48,-20,0,-60);g.col(co,al);c.fill();g.line([(0,-40),(0,95)],5,ink,al);c.restore()
        for q,(x,y) in enumerate([(1000,840),(900,700),(880,850),(700,940)]):
            f=b-(q*1.5+.8);leaf(x,y+(max(f,0)*.44)**2*700,2.7+.1*sin(b*pi/2+q)+max(f,0),1.,hx('2C7A72'),cl(4-f) if y+(max(f,0)*.44)**2*700<wy else 0)
        f=cl((b-1)/6);x=560+130*sin(f*8)*(1-f*.4)-60*f;y=890+(wy-890)*f**1.25;leaf(x,y,3.1+.8*cos(f*8)*(f>0),1.75,GOLD)
        if b>7:
            for q in range(3):
                r=(b-7)*420-q*90
                if r>0:c.save();c.translate(500,wy+20);c.scale(1,.2);g.ring(0,0,r,12,GOLD,1-(b-7)*.7);c.restore()
    elif i==8:
        X,Y=540,1200;k=steps(b)/8;n=26;pts=[];R=290
        for q in range(n*2):
            an=q*pi/n;sp=0 if q%2==0 else (eo(b*1.0-(q%7)*.7))*(130+40*sin(q*5))*(1+.25*p)
            pts.append((X+(R*1.15+sp)*cos(an),Y+(R*.85+sp)*sin(an)))
        g.glow(X,Y,700,RED,.35+.3*p);g.poly([(X-190,Y+180),(X-20,Y+230),(X-250,Y+430)],BONE);g.poly(pts,BONE)
        for q in range(3):
            z=30+8*pulse(b-q*.33,4);g.circ(X-130+q*130,Y,z,RED)
        for q in range(0):
            f=eo(b-2-q*1.4)
            if f>0:
                bx,by=X-260+q*170,1520;g.line([(bx,by),(bx+20*f,by+50*f),(bx-15*f,by+105*f)],9,RED,.9)
    elif i==9:
        X,Y=540,1160;k=sm((b-3)/2.2);
        def face(co,ic,up):
            c.new_path();c.move_to(-230,-270);c.curve_to(-120,-320,120,-320,230,-270);c.curve_to(260,40,170,290,0,350);c.curve_to(-170,290,-260,40,-230,-270);c.close_path();g.col(co);c.fill()
            for s in(-1,1):
                c.new_path();c.set_line_width(26);c.set_line_cap(1);g.col(ic)
                if up:c.arc(s*100,-60,48,pi*1.1,pi*1.9)
                else:c.move_to(s*150,-110);c.line_to(s*60,-60)
                c.stroke()
            c.new_path();c.set_line_width(30)
            if up:c.arc(0,60,120,.15*pi,.85*pi)
            else:c.arc(0,235,105,1.2*pi,1.8*pi)
            c.stroke()
        g.glow(X,Y,650,RED,.35+.2*p)
        c.save();c.translate(X,Y);face(ink,RED,0);c.restore()
        c.save();c.translate(X+190*k,Y+110*k);c.rotate(.42*k+.03*sin(b*pi));c.scale(1.04,1.04);face(BONE,hx('6B1A1C'),1);c.restore()
        g.line([(X+190+190*k,Y-60+110*k),(X+560,Y+60)],8,BONE,.7*k)
    elif i==10:
        X,Y,R=540,1190,300;N=16;st=b*2;g.glow(X,Y,680,RED,.25+.3*p);g.ring(X,Y,R,7,BONE,.5)
        for q in range(N):
            an=-pi/2+q*2*pi/N;x,y=X+R*cos(an),Y+R*sin(an);f=st-q
            if f<0:g.circ(x,y,46,BONE);g.circ(x-13,y-13,11,(1,1,1),.8)
            elif f<2.2:g.glow(x,y,150,GOLD,.6);flame(g,x,y+48,100,200*(1+.2*p)*(1-f/4),RED,t+q);flame(g,x,y+44,56,110,GOLD,t+q+1)
            else:
                g.circ(x,y,30,ink)
                for z in range(4):
                    u=(f*.16+z*.25)%1;g.circ(x+26*sin(z*4+t*2),y-u*240,8*(1-u),ink,.8*(1-u))
        g.line([(X,Y+R+46),(X,Y+R+130)],10,BONE,.7);g.poly([(X-26,Y+R+230),(X,Y+R+120),(X+26,Y+R+230)],BONE)
    elif i==11:
        X,wy=540,1190;r=205*(1+.05*p);g.glow(X,wy-230,480,BONE,.25)
        heart(c,X,wy-235,r);g.col(BONE);c.fill()
        g.poly([(-60,wy),(1140,wy),(1140,2000),(-60,2000)],ink);k=sm((b-1)/3)
        c.save();c.new_path();c.rectangle(-60,wy,1300,900);c.clip();g.glow(X,wy+230,520,RED,.7*k)
        pts=[];
        for q in range(64):
            a=q*2*pi/64;hxx=16*sin(a)**3;hy=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));m=1+(.13*k*(1+.6*p) if q%2 else 0)
            y=wy+235-hy*12.6*m;pts.append((X+hxx*13.2*m+10*sin(y/28+t*5),y))
        g.poly(pts,RED,.95);g.line([(X+a*190+10*sin(y/3+t*5),wy+235-y*190) for a,y in CRK],14*k+.1,ink,k)
        c.restore()
        for q in range(0):g.line([(X-330+q*40+30*sin(t*2+q),wy+24+q*74),(X-150+q*40+30*sin(t*2+q),wy+24+q*74)],6,BONE,.25)
    elif i==12:
        gy=1420;xs=[210,365,520,675,830]
        for q,x in enumerate(xs):g.man(x,gy,330,hx('5B5F7C'))
        g.line([(60,gy),(1020,gy)],8,hx('5B5F7C'));j=cl(steps(b/2,.4),0,4);j=[0,3,1,4,2];q=b/2;a=int(cl(q,0,3.99));f=sm((q-a)/.4) if a else 1
        px=xs[j[a-1]] if a else 210;x=px+(xs[j[a]]-px)*f;y=gy-215;R=165+8*p
        c.save();c.new_path();c.arc(x,y,R,0,2*pi);c.clip();g.circ(x,y,R,hx('F3E7CF'));
        for xx in xs:
            g.man(x+(xx-x)*1.55,y+(gy-y)*1.55,330*1.55,hx('34364A'));sx=x+(xx-x)*1.55;g.circ(sx,y+20,26+8*p,RED)
        c.restore();g.ring(x,y,R,24,GOLD);g.line([(x+R*.75,y+R*.75),(x+R*1.6,y+R*1.6)],44,GOLD)
    elif i==13:
        X,Y=560,1160;on=(b<2.0 or 2.5<b<3 or 3.5<b<4 or 5<b<5.25 or 6<b<6.12)
        c.new_path();P=[(380,1560),(370,1400)];c.move_to(330,1600);c.line_to(350,1420);c.curve_to(190,1290,200,850,560,840);c.curve_to(800,840,860,1000,850,1100);c.line_to(910,1230);c.line_to(850,1255);c.curve_to(860,1330,850,1400,800,1410);c.line_to(700,1410);c.line_to(710,1600);c.close_path()
        g.col(hx('E9B94E') if on else hx('1B1C2A'));c.fill_preserve();g.col(BONE,.9 if on else .45);c.set_line_width(8);c.stroke()
        if on:g.glow(530,1090,420,BONE,.8)
        g.line([(530,850),(530,980)],7,ink if on else BONE,.8);g.circ(530,1070,76,BONE if on else hx('3A3C52'));g.line([(530,985),(530,1000)],58,ink if on else hx('55587A'))
        if not on:
            for q in range(3):
                z=1 if (b*1.3+q)%3>.3 else .1
                for s in(-1,1):c.save();c.translate([430,640,560][q]+s*22,[1230,1180,1330][q]);c.scale(1,z);g.circ(0,0,10,RED,sm((b-4)/1.5));c.restore()
    elif i==14:
        k=back(b/.8);X=-60+0*k;dx=-500*(1-k)+22*p;c.save();c.translate(dx,0);SK=BONE;D=hx('B9A98A')
        g.line([(-80,1235),(330,1210)],210,SK);g.line([(330,1130),(330,1290)],190,SK);g.line([(390,1060),(850,1050)],88,SK)
        for q in range(3):
            y=1150+q*88;g.line([(400,y),(505-q*14,y)],82,SK);g.line([(410,y+44),(530-q*14,y+44)],7,D)
        g.line([(300,1040),(430,1120),(520,1130)],70,D);c.restore()
        for q in range(3):
            f=eo((b-3-q)/.6)
            if f>0:
                y=1172+q*88;x0=690;x1=690-0;L=230*f;g.line([(860,y),(860-L,y)],16,RED);g.poly([(860-L-50,y),(860-L+6,y-34),(860-L+6,y+34)],RED)
        for q in range(3):
            r=(b%1+q)*70;g.col(GOLD,(1-(b%1))*.8);c.new_path();c.set_line_width(9);c.arc(870,1045,40+r,-.5,.5);c.stroke()
    elif i==15:
        fy=1560;g.poly([(-60,fy),(1140,fy),(1140,2000),(-60,2000)],ink);mx,my=720,1190
        g.glow(mx,my,560,GOLD,.3+.2*p);c.save();c.translate(mx,my);c.scale(1,1.75);g.circ(0,0,215,GOLD);g.circ(0,0,190,hx('DCE3E6'));c.new_path();c.arc(0,0,190,0,2*pi);c.clip();c.scale(1,1/1.75);c.translate(-mx,-my)
        g.man(mx+30,fy-50,520,hx('34364A'),-1);g.circ(mx-5,1220,34+12*p,RED);g.glow(mx-5,1220,130,RED,.6)
        g.poly([(mx-250,my-100),(mx-200,my-100),(mx+60,my-400),(mx+10,my-400)],(1,1,1),.4);c.restore()
        k=cos(pi*sm((b-3.6)/1));d=k if abs(k)>.06 else .06;x=290-90*sm((b-4.6)/3);c.save();c.translate(x,fy);c.scale(d,1);g.man(0,0,540,ink,1);c.restore()
        g.line([(mx-110,fy+4),(mx+110,fy+4)],30,GOLD)
    elif i==16:
        X=540;a=.3*cos(b*pi/2)*(1-.75*b/8);g.glow(X,1000,620,GOLD,.25+.2*p)
        g.line([(X,850),(X,1520)],26,GOLD);g.line([(X-150,1540),(X+150,1540)],44,GOLD);g.circ(X,840,38,GOLD);L=330
        for s in(-1,1):
            x,y=X+s*L*cos(a),860+s*L*sin(a);g.line([(X,860),(x,y)],20,GOLD);g.line([(x,y),(x-120,y+300)],6,BONE);g.line([(x,y),(x+120,y+300)],6,BONE)
            if s<0:heart(c,x,y+225,82);g.col(RED);c.fill()
            else:
                for q in range(3):g.man(x-60+q*60,y+300,150,BONE)
            c.new_path();c.arc(x,y+300,150,0,pi);c.close_path();g.col(BONE if s<0 else GOLD);c.fill()
    elif i==17:
        g.glow(840,1180,900,GOLD,.35+.5*b/8);g.circ(840,1330-190*b/8,150+8*p,GOLD)
        for q,(yy,co) in enumerate([(1290,'5E3A56'),(1390,'3A2442')]):
            g.poly([(-60,2000)]+[(x,yy+45*sin(x/170+q*2)-x*.06) for x in range(-60,1160,20)]+[(1140,2000)],hx(co))
        g.poly([(-60,2000)]+[(x,1530+20*sin(x/210)) for x in range(-60,1160,20)]+[(1140,2000)],ink);st=steps(b,.7)
        for q in range(4):
            if b<q*1.5-.01:continue
            x=120+st*62-q*150+150;h=300-q*22
            if x<-60:continue
            al=eo(b-q*1.5) if q else 1;c.push_group();g.man(x,1535,h,ink,1,walk=st+q,arm=[(26,-60)]);lx,ly=x+h*.27,1535-h*.5;g.glow(lx,ly,150+30*p,GOLD,.9);g.line([(lx,ly-34),(lx,ly-14)],5,ink);g.circ(lx,ly,17,BONE);c.pop_group_to_source();c.paint_with_alpha(al)
    elif i==18:
        fy=1440;n=[1,3,5,7]
        for q,(x,s) in enumerate([(-40,1),(1120,-1),(260,1),(820,-1)]):
            if b<n[q]:g.poly([(x,790),(x+s*20,790),(540+150,fy),(540-150,fy)],BONE,.2+.1*p)
        k=b>=7;g.poly([(390,fy),(690,fy),(730,1620),(350,1620)],ink);g.line([(370,fy),(710,fy)],26,GOLD)
        g.man(540,fy-12,400,ink)
        for q in range(9):
            x=40+q*125;u=0 if k else 1;h=70*abs(sin(pi*b+q))*u if b<n[3] else 0
            al=1-sm(b-5) ;g.line([(x-22,1900),(x-14-8*p,1730-h)],38,ink,al);g.line([(x+22,1900),(x+14+8*p,1730-h)],38,ink,al)
        if b>5:g.glow(540,fy-250,240*(1+.2*p),GOLD,sm((b-5)/2));heart(c,540,fy-255,30+5*p);g.col(GOLD,sm(b-5));c.fill()
    else:
        X,Y=540,1160;r=330*(1+.045*p);k=eo(b/2.6);g.glow(X,Y,760,BONE,.6+.25*k)
        for q in range(24):
            a=q*pi/12+b*.05;f=eo((b-3)/2)*(sin(a)>-.72);g.line([(X+470*cos(a),Y+470*sin(a)),(X+(470+(90 if q%2 else 150)*f*(1+.3*p))*cos(a),Y+(470+(90 if q%2 else 150)*f*(1+.3*p))*sin(a))],10,BONE,f)
        gap=70*(1-k)
        for s in(-1,1):
            c.save();c.translate(s*gap,0);c.rotate(0);c.new_path();c.move_to(X+s*900,Y-900)
            c.line_to(X,Y-900)
            for a,y in CRK:c.line_to(X+a*r,Y+y*r)
            c.line_to(X,Y+900);c.line_to(X+s*900,Y+900);c.close_path();c.clip();heart(c,X,Y,r);g.col(hx('A3262A'));c.fill();c.restore()
        pts=[(X+a*r,Y+y*r) for a,y in CRK];f=cl((b-2.4)/2.6)*5;m=int(f);q=pts[:m+1]
        if m<5:q=q+[(pts[m][0]+(pts[m+1][0]-pts[m][0])*(f-m),pts[m][1]+(pts[m+1][1]-pts[m][1])*(f-m))]
        if f>0:g.line(q,24,GOLD);g.line(q,8,BONE)
        for q,(z,a1,l) in enumerate([(1,1,.5),(3,-1,.45)]):
            f=eo(b-4.2-q*.6)
            if f>0:x,y=pts[z];g.line([(x,y),(x+a1*r*l*f*.55,y-30*f),(x+a1*r*l*f,y+40*f)],15,GOLD)
def words(i,c,b,t,p,ink):
    kw,sub,mode=S[i];lt=i==19;co=ink if lt else BONE
    c.select_font_face('Anton');c.set_font_size(300);e=[c.text_extents(z)[4] for z in kw];w=sum(e);fs=min(300*860/w,330);k=fs/300;e=[x*k for x in e];w=sum(e);c.set_font_size(fs)
    x=540-w/2;by=250+fs*.86
    if i==0 and b<1.2:b0=9
    else:b0=b
    for q,ch in enumerate(kw):
        d=b0-q*.25*min(1,6/len(kw));o=eo(d/.5);dx=dy=0;s=1;r=0;a=cl(d*5)
        if mode=='slam':s=1+.7*(1-o)
        elif mode=='swing':r=-.5*(1-back(d/.9));dy=-60*(1-o)
        elif mode=='rise':dy=190*(1-o)
        elif mode=='fade':a=sm(d/1.2);dy=0
        elif mode=='zoom':s=.4+.6*back(d/.7)
        elif mode=='drop':dy=-260*(1-back(d/.7))
        elif mode=='split':dx=(-1 if q<len(kw)/2 else 1)*300*(1-o)
        elif mode=='shake':s=1+.4*(1-o);dx=7*sin(t*50+q*2)*p;dy=6*cos(t*43+q)*p
        elif mode=='flick':a=a*(1 if (b0<2 or 2.5<b0<3 or 3.5<b0<4) else .55)
        elif mode=='fall':
            f=max(b-(5.2+[1.0,.2,1.4,0,.6][q]),0);dy=1500*(f*.44)**2;r=f*.5*(-1)**q;a*=cl(1.6-f*.7)
        s*=1+.025*p
        c.save();c.translate(x+e[q]/2+dx,by+dy-fs*.42);c.rotate(r);c.scale(s,s);c.move_to(-e[q]/2,fs*.42)
        c.set_source_rgba(*co,a);c.show_text(ch);c.restore();x+=e[q]
    c.select_font_face('Crimson Text',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD);c.set_font_size(70);y=by+100;n=0
    for ln in sub.split('|'):
        ws=ln.split(' ');sp=c.text_extents(' ')[4];tw=sum(c.text_extents(z)[4] for z in ws)+sp*(len(ws)-1);x=540-tw/2
        for z in ws:
            o=eo((b-1.5-n*.5)/.5);c.set_source_rgba(*(ink if lt else GOLD if i not in(8,9,10,11) else hx('FFC9A0')),o);c.move_to(x,y+26*(1-o));c.show_text(z);x+=c.text_extents(z)[4]+sp;n+=1
        y+=78
def scene(c,i,t):
    b=(t-T0-i*SC)/B;p=pulse(b,4.5)*(1 if int(max(b,0))%4==0 else .7)
    if i==19 and b>7.6:p*=max(0,1-(b-7.6))
    ink=INK[i];c.save();c.set_source_surface(bgp(i));c.paint()
    z=1.0+.035*cl(b/8)+.012*p;c.save();c.translate(540,1150);c.scale(z,z);c.translate(-540,-1150);art(i,G(c),b,t,p,ink);c.restore()
    words(i,c,b,t,p,ink)
    if i%2 and 7<=i<19 and b>7.35:c.set_source_rgba(0,0,0,.45*sm((b-7.35)/.3));c.paint()
    c.restore()
def frame(c,t):
    i=int(cl((t-T0)//SC,0,19));u=t-T0-i*SC
    if i and u<.2:
        scene(c,i-1,T0+i*SC-.001);c.save();c.new_path();c.arc(540,1150,60+1350*sm(u/.2),0,2*pi);c.clip();scene(c,i,t);c.restore()
    else:scene(c,i,t)
    if t>70.75:c.set_source_rgba(0,0,0,cl((t-70.75)/.35));c.paint()
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for i in range(20):
            for j,bb in enumerate((float(sys.argv[2]),)):frame(c,T0+i*SC+bb*B);s.write_to_png(f'st/{i:02d}.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);out=sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
