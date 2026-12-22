"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=55.43
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
HF,SF='Archivo Black','Poppins'
PAL={'tanya':('4A4FA8','22245C',CREAM,GOLD),'tak':('24967A','0D5247',CREAM,GOLD),'kena':('FFB838','EE7F22',INK,hx('B3261A')),'susah':('3A5080','131C38',CREAM,hx('FF9C7A'))}
# babak: mula, palet, peralihan, kad. kad = (mula, [baris]); baris = [(saat sebutan, perkataan, 1 jika ditekankan)]
S=[(0,'tanya',None,[(0,[[(.0,'JUAL',0),(.45,'RUMAH,',0)],[(1.05,'KENA',1)],[(1.38,'ZAKAT?',1)]])]),
(2.27,'tak','iris',[(2.27,[[(2.35,'TAK',1)],[(2.5,'KENA.',1)]]),(3.72,[[(3.82,'MANA',0),(4.12,'ADA',0)],[(4.4,'ZAKAT',1)],[(4.62,'JUAL',0),(4.89,'RUMAH.',0)]])]),
(6.1,'kena','up',[(6.1,[[(6.33,'YANG',0),(6.55,'KENA:',0)],[(7.29,'PENIAGA',1)],[(7.82,'RUMAH',1)]])]),
(8.95,'kena','left',[(8.95,[[(9.12,'DIA',0)],[(9.47,'BERNIAGA',1)]]),(10.95,[[(11.28,'JUAL',0),(11.58,'BELI',0)],[(12.0,'RUMAH',0)]]),(12.7,[[(12.79,'DIKENAKAN',0)],[(13.4,'ZAKAT',1)]])]),
(15.72,'kena','left',[(15.72,[[(15.85,'ITU',0)],[(16.11,'BERNIAGA',1)]]),(16.75,[[(16.83,'SETAHUN',1)]]),(18.22,[[(18.3,'JUAL',1)],[(18.55,'RUMAH',0)]]),(18.88,[[(18.94,'BELI',1)],[(19.24,'RUMAH',0)]]),(19.5,[[(19.59,'JUAL',1)],[(19.96,'RUMAH',0)]]),(20.3,[[(20.39,'BELI',1)],[(20.75,'RUMAH',0)]]),(21.0,[[(21.1,'ITU',0)],[(21.48,'BERNIAGA',1)]])]),
(22.38,'kena','down',[(22.38,[[(22.49,'KENA',0)],[(22.73,'ZAKAT.',1)]]),(23.08,[[(23.18,'ZAKAT',0)],[(23.58,'APA?',0)]]),(23.86,[[(23.95,'ZAKAT',0)],[(24.3,'PERNIAGAAN',1)]])]),
(25.0,'tak','iris',[(25.0,[[(25.13,'KITA',0),(25.47,'BUKAN',1)],[(25.76,'BERNIAGA.',0)]]),(26.8,[[(26.91,'KITA',0),(27.15,'ADA',0)],[(27.52,'RUMAH.',1)]])]),
(29.6,'susah','down',[(29.6,[[(30.15,'TERPAKSA',1)],[(30.74,'JUAL',0),(31.02,'RUMAH',0)]]),(31.5,[[(31.6,'TAK',0),(31.9,'ADA',0)],[(32.25,'DUIT.',1)]])]),
(35.0,'tak','left',[(35.0,[[(35.77,'JUAL',0),(36.04,'RUMAH',0)],[(36.5,'SENDIRI,',1)]]),(37.4,[[(37.55,'PINDAH',0)],[(37.92,'BALIK',0)],[(38.33,'JOHOR.',1)]])]),
(39.1,'tak','cut',[(39.1,[[(39.3,'TIDAK',1)],[(39.59,'KENA',0)],[(39.85,'ZAKAT.',0)]]),(41.35,[[(41.46,'ITU',0),(41.78,'BUKAN',1)],[(42.03,'PENIAGA',0)],[(42.47,'RUMAH.',0)]])]),
(43.55,'kena','up',[(43.55,[[(43.7,'TAPI',0)],[(44.12,'KALAU...',0)]]),(46.75,[[(46.86,'SETAHUN',1)]]),(47.95,[[(48.02,'JUAL',0),(48.35,'BELI',0)],[(48.7,'RUMAH',0)]]),(49.05,[[(49.14,'JADI',0)],[(49.69,'PENDAPATAN',1)]]),(50.6,[[(50.71,'SUMBER',0)],[(51.3,'CARI',0)],[(51.6,'MAKAN',1)]])]),
(52.35,'kena','cut',[])]
N=len(S)
HITS=sorted({w[0] for s in S for k in s[3] for l in k[1] for w in l}|{52.5,53.25,54.5,54.74})
def hit(t,k=7):
    v=[exp(-k*(t-h)) for h in HITS if 0<=t-h<1];return max(v or [0])
def pr(t,*cs):return sum(eo((t-c)/.35) for c in cs)
_b={}
def bg(i):
    k=S[i][1]
    if k not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/980,(y-1180)/1200),0,1)[...,None];a,b=[np.array(hx(q))*255 for q in PAL[k][:2]];o=np.zeros((H,W,4),np.uint8)
        o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(3).normal(0,3,(H,W,1)),0,255)[...,::-1];_b[k]=C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(o.tobytes()),W*4)
    return _b[k]
def txt(g,s,x,y,sz,co,a=1,f=HF,al=.5):
    c=g.c;c.select_font_face(f,0,1 if f==SF else 0);c.set_font_size(sz);w=c.text_extents(s)[4];g.col(co,a);c.move_to(x-w*al,y);c.show_text(s);return w
class P:
    """ruang setempat: translate, rotate, scale"""
    def __init__(s,g,x,y,r=0,k=1,ky=None):s.g,s.a=g,(x,y,r,k,k if ky is None else ky)
    def __enter__(s):
        c=s.g.c;x,y,r,k,ky=s.a;c.save();c.translate(x,y);c.rotate(r);c.scale(k if abs(k)>.001 else .001,ky if abs(ky)>.001 else .001)
    def __exit__(s,*_):s.g.c.restore()
def house(g,x,y,k=1,roof=CORAL,wall=CREAM,lit=1,r=0,sh=1):
    """rumah 300 unit lebar, tapak di (x,y)"""
    with P(g,x,y,r,k):
        if sh:g.circ(0,2,185,INK,.22,1,.09)
        g.rr(-128,-178,256,178,6,wall);g.poly([(20,-178),(128,-178),(128,0),(20,0)],mix(wall,INK,.10));g.poly([(-172,-160),(-96,-292),(96,-292),(172,-160)],roof);g.poly([(20,-292),(96,-292),(172,-160),(20,-160)],mix(roof,INK,.14));g.rr(-178,-168,356,18,8,mix(roof,INK,.32))
        g.rr(-88,-126,82,70,5,mix(roof,INK,.45));g.rr(-81,-119,68,56,3,mix(hx('5A6A86'),hx('FFE08A'),lit));g.line([(-47,-119),(-47,-63)],5,mix(roof,INK,.45));g.line([(-81,-91),(-13,-91)],5,mix(roof,INK,.45))
        g.rr(38,-122,60,122,5,mix(roof,INK,.45));g.circ(86,-58,5,GOLD);g.rr(26,-8,84,12,4,mix(wall,INK,.35))
def coin(g,x,y,r,a=0,al=1):
    s=max(.12,abs(cos(a)));g.circ(x+r*.10,y+r*.06,r,hx('A85F12'),al,s);g.circ(x,y,r,hx('FFD25E'),al,s)
    with P(g,x,y,0,s,1):g.ring(0,0,r*.78,r*.08,hx('D98E1F'),al);txt(g,'RM',0,r*.26,r*.72,hx('B86E12'),al)
def note(g,x,y,k,r=0,sx=1):
    with P(g,x,y,r,k*sx,k):g.rr(-110,-55,220,110,8,hx('2E8B62'));g.rr(-98,-43,196,86,5,hx('8FD3A8'));g.circ(0,0,30,hx('2E8B62'));txt(g,'RM',0,12,32,CREAM)
def sign(g,x,y,k,s,co,sw=0):
    with P(g,x,y,0,k):
        g.rr(-9,-330,18,330,5,hx('5B3A2A'));g.rr(-9,-330,210,16,5,hx('5B3A2A'))
        with P(g,105,-318,sw):g.line([(-60,0),(-60,42)],5,INK);g.line([(60,0),(60,42)],5,INK);g.rr(-92,40,184,92,10,co);g.rr(-83,49,166,74,6,CREAM);txt(g,s,0,101,38,co)
def tick(g,x,y,r,ok,s):
    with P(g,x,y,0,s):
        g.circ(5,8,r,INK,.25);g.circ(0,0,r,CREAM);g.circ(0,0,r*.86,hx('D9341F') if not ok else hx('1E8F6B'))
        for l in ([[(-.36,.02),(-.1,.3),(.4,-.3)]] if ok else [[(-.32,-.32),(.32,.32)],[(-.32,.32),(.32,-.32)]]):g.line([(a*r,b*r) for a,b in l],r*.2,CREAM)
def floor(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2020),(-90,2020)],co,a)
def awning(g,x,y,w,h,n=8):
    for q in range(n):
        u=w/n;co=CORAL if q%2==0 else CREAM;g.poly([(x+q*u,y),(x+q*u+u,y),(x+q*u+u,y+h),(x+q*u,y+h)],co);g.circ(x+q*u+u/2,y+h,u/2,co)
    g.rr(x-14,y-16,w+28,24,8,hx('5B2A22'))
CO=[CORAL,TEAL,hx('6B4FA0'),hx('2F6FB0')]
def art(i,g,t,u,e):
    c=g.c;p=hit(t)
    if i==0: # rumah dijual, tanda soal
        g.glow(540,1300,640,hx('9EA4F0'),.35);floor(g,1560,hx('1B1D4A'));k=back((u+.45)/.5)
        house(g,440,1560,1.75*(1+.02*p),CORAL,CREAM,1);sign(g,770,1590,1.25,'DIJUAL',hx('D9341F'),.16*sin(t*6)*(.5+p))
        for q,(x,y,s) in enumerate([(170,1010,1.),(880,1000,1.3),(560,930,.8)]):
            z=back((t-1.05-q*.16)/.35);
            if z>0:
                with P(g,x,y+10*sin(t*4+q),.2*sin(t*3+q*2),s*z):txt(g,'?',0,50,190,GOLD)
    elif i==1: # syiling melantun dari rumah
        g.glow(540,1300,650,hx('8FE3C4'),.35);floor(g,1560,hx('0B4238'));sq=.05*hit(t,9)
        g.circ(540,1310,400+14*e,CREAM,.10);g.ring(540,1310,400+14*e,10,CREAM,.55)
        with P(g,540,1560,0,1+sq*.6,1-sq):house(g,0,0,1.6)
        for q in range(9):
            s=2.3+q*.38;d=(t-s)/.32;a=-pi*(.12+.76*((q*5)%9)/8);R=410
            if -1<d<0:r=R+(-d)*700;coin(g,540+r*cos(a),1310+r*sin(a),46,t*9+q)
            elif d>=0:
                z=t-s;v=520;X=540+(R+v*z)*cos(a);Y=1310+(R+v*.6*z)*sin(a)+1500*z*z
                if Y<2000:coin(g,X,Y,46,t*14+q)
                if z<.25:g.ring(540+R*cos(a),1310+R*sin(a),30+300*z,8*(1-z*4),GOLD,1-z*4)
    elif i==2: # peniaga menjunjung dulang rumah
        g.glow(540,1250,700,hx('FFF0B8'),.6);floor(g,1610,hx('B9501A'));g.circ(540,1612,130,INK,.25,1,.14);bo=-16*p
        ax=[6.33,7.29,7.82]
        g.man(540,1610,520,squat=.35*p,arms=(((-22,-80),(-21,-105)),((22,-80),(21,-105))),shirt=TEAL,pants=NAVY)
        with P(g,540,1052+bo+.35*47*p,.03*sin(t*5)):
            g.rr(-370,0,740,30,14,hx('7A3A1C'));g.rr(-370,0,740,10,5,hx('A65A2C'))
            for q in range(3):
                z=back((t-ax[q])/.4)
                if t>ax[q]:house(g,-235+q*235,2-140*(1-z),.62*max(.2,z),CO[q],sh=0)
    elif i==3: # kedai rumah
        g.glow(540,1250,700,hx('FFF0B8'),.5);floor(g,1610,hx('B9501A'));r=back((u+.05)/.45);op=eo((t-10.02)/.4)
        with P(g,540,1610,0,r*(1+.012*p)):
            g.rr(-400,-660,800,660,10,hx('6B2F22'));g.rr(-368,-540,736,380,6,mix(hx('3A1C1C'),hx('FFE3A0'),op))
            for y in(-352,-170):g.rr(-368,y,736,16,3,hx('8A4A2C'))
            for q,h in enumerate([10.3,10.65,11.28,11.58,11.86,12.14]):
                z=back((t-h)/.35)
                if t>h:house(g,-235+(q%3)*235,-352+(q//3)*182,.5*max(.2,z),CO[(q*3)%4],sh=0)
            g.rr(-420,-160,840,160,8,hx('8A4A2C'));g.rr(-420,-160,840,26,6,hx('B0683C'));awning(g,-430,-640,860,86)
            with P(g,0,-86,.05*sin(t*7)*(1-op)):g.rr(-130,-38,260,86,12,hx('1E8F6B') if t>10.02 else hx('8C2A1E'));txt(g,'BUKA' if t>10.02 else 'TUTUP',0,24,52,CREAM)
        z=eo((t-12.79)/.55)
        if z>0:
            k=back((t-13.4)/.4) if t>13.4 else 0;coin(g,800,1700-(1-z)*900-abs(sin((t-13.3)*5))*60*exp(-3*max(0,t-13.3)),92+26*k,(1-z)*12+(t-13.3)*.6)
    elif i==4: # kitaran setahun: rumah <-> duit
        cx,cy=540,1260;g.glow(cx,cy,680,hx('FFF0B8'),.6);yr=cl((t-16.83)/4.1);g.ring(cx,cy,372,62,hx('C2521B'),.35)
        if yr>0:c.new_path();g.col(CREAM);c.set_line_width(62);c.set_line_cap(0);c.arc(cx,cy,372,-pi/2,-pi/2+2*pi*yr);c.stroke()
        for q in range(12):
            a=-pi/2+(q+.5)*pi/6;on=yr*12>q+.5
            with P(g,cx+372*cos(a),cy+372*sin(a),0,1+.35*max(0,1-abs(yr*12-q-.8))*(0<yr<1)):txt(g,str(q+1),0,14,40,hx('B3261A') if on else hx('8A3512'))
        fl=[18.3,18.94,19.59,20.39];n=pr(t,*fl);a=n*pi;s=cos(a);k=1+.08*p
        with P(g,cx,cy,0,k):
            g.circ(0,0,268,hx('E86A2A') if round(n)%2==0 else hx('2C9A72'),1,max(.05,abs(s)));
            if abs(s)>.08:
                with P(g,0,0,0,abs(s),1):
                    if round(n)%2==0:house(g,0,150,1.05,sh=0)
                    else:
                        for q in range(3):note(g,-14+q*14,58-q*58,1.45,-.12+q*.1)
        for q in range(2):
            a=t*1.1+q*pi;R=482;c.new_path();g.col(INK);c.set_line_width(16);c.set_line_cap(1);c.arc(cx,cy,R,a,a+1.9);c.stroke();b=a+1.98
            with P(g,cx+R*cos(b),cy+R*sin(b),b+pi/2):g.poly([(-12,-32),(38,0),(-12,32)],INK)
    elif i==5: # sebahagian kecil timbunan dikeluarkan
        g.glow(540,1250,700,hx('FFF0B8'),.6);floor(g,1610,hx('B9501A'));m=t>23.86
        hs=[4,6,8,6,4]
        for q,h in enumerate(hs):
            for j in range(h):
                s=22.4+j*.045+abs(q-2)*.05;z=eo((t-s)/.2);x=540+(q-2)*158;y=1590-j*52
                if z>0:
                    top=(q==2 and j==h-1);dy=0
                    if top:dy=-(230*back((t-23.95)/.5) if t>23.95 else 0)
                    y=y-(1-z)*400+dy
                    if top and m:g.glow(x,y,240,hx('FFFFFF'),.9*cl((t-23.95)*3))
                    g.rr(x-70,y-26,140,50,20,hx('B86E12'));g.rr(x-70,y-32,140,44,20,hx('FFD25E'))
                    for v in range(5):g.line([(x-46+v*23,y-20),(x-46+v*23,y)],4,hx('D98E1F'))
        if 23.1<t<24.0:
            z=back((t-23.18)/.3)*(1-eo((t-23.8)/.15))
            with P(g,540,1030,.12*sin(t*9),z):txt(g,'?',0,80,260,hx('B3261A'))
        if t>24.3:
            z=back((t-24.3)/.35)
            for q in range(10):a=q*pi/5+t*.4;g.line([(540+120*cos(a),985+120*sin(a)),(540+(120+60*z)*cos(a),985+(120+60*z)*sin(a))],12,CREAM)
    elif i==6: # keluarga di rumah sendiri
        g.glow(540,1250,700,hx('8FE3C4'),.4);r=sm(u/3);g.circ(850,1010-60*r,80,GOLD);g.poly([(-90,2020)]+[(x,1590+22*sin(x/210)) for x in range(-90,1180,20)]+[(1170,2020)],hx('0B4238'))
        lit=eo((t-27.52)/.3);g.glow(400,1430,430,hx('FFE08A'),.55*lit);house(g,420,1600,1.8*(1+.015*p),CORAL,CREAM,lit)
        z=eo((t-25.13)/.4)
        wv=.5+.5*sin(t*9) if t>26.9 else 0
        g.man(850,1650,400,arms=(((-15,-60),(-14,-44)),((19,-76),(20+6*wv,-98)) if t>26.9 else ((15,-60),(14,-44))),shirt=TEAL,pants=NAVY)
        g.man(710,1670,250,arms=(((-15,-60),(-14,-44)),((19,-68),(27,-82))),shirt=GOLD,pants=hx('7A2E4A'))
        if t<26.75:
            with P(g,230,960,0,back((t-25.13)/.35)*.95):
                g.rr(-130,-70,260,150,20,CREAM);awning(g,-100,-34,200,26,6);g.rr(-92,10,184,48,5,hx('8A4A2C'))
            tick(g,330,1035,58,0,back((t-25.47)/.3))
        else:
            for q in range(3):
                d=(t-27.5-q*.3)
                if d>0:X,Y=400+q*40+20*sin(d*3+q),1040-d*70;s=back(d/.3)*(1-.1*q);g.path((X,Y+34*s),[(X-60*s,Y-8*s,X-34*s,Y-46*s,X,Y-14*s),(X+34*s,Y-46*s,X+60*s,Y-8*s,X,Y+34*s)],CORAL,cl(2.2-d))
    elif i==7: # dompet kosong
        g.glow(540,1300,620,hx('7F9BD8'),.32);floor(g,1610,hx('0F1730'));op=eo((t-31.4)/.5);sk=8*sin(t*40)*hit(t,8)*(t>31.5)
        # rumah pudar di belakang
        c.push_group();house(g,240,1610,1.15,hx('5A6C9C'),hx('8B9AC0'),0);sign(g,380,1620,.85,'DIJUAL',hx('B8432F'),.1*sin(t*4));c.pop_group_to_source();c.paint_with_alpha(.75*back((t-29.8)/.4) if t>29.8 else 0)
        with P(g,610+sk,1560,-.06+.02*sin(t*2)):
            BR=hx('8A5233');g.rr(-260,-330-120*op,520,330,34,mix(BR,INK,.35));g.rr(-232,-306-120*op,464,240,20,hx('2A1A1C'));g.rr(-270,-290,540,310,36,BR);g.rr(-250,-270,500,270,28,mix(BR,(1,1,1),.08));g.rr(-270,-290,540,60,30,mix(BR,INK,.18))
            g.rr(150,-190,150,96,40,mix(BR,INK,.3));g.circ(196,-142,22,GOLD)
        for q in range(3): # rama-rama
            d=t-31.6-q*.35
            if d>0:
                X=560+(q-1)*150+60*sin(d*2+q)+(q-1)*d*40;Y=1120-d*95-30*sin(d*5);f=.35+.65*abs(sin(t*16+q))
                with P(g,X,Y,.3*sin(d*3),1.1*back(d/.3)):
                    for s in(-1,1):g.path((0,0),[(s*20*f,-60,s*86*f,-58,s*70*f,-8),(s*78*f,34,s*28*f,44,0,8)],hx('D8C7A8'))
                    g.line([(0,-18),(0,22)],9,hx('6B5640'))
        if t>32.2:
            d=t-32.25;y=1190+900*d*d
            if y<1585:coin(g,850,y,48,t*12)
            else:coin(g,850+60*(d-.66),1562,48,1.2*exp(-2*(d-.66))+.2)
    elif i==8: # lori pindah balik ke Johor
        g.glow(540,1200,700,hx('8FE3C4'),.45);v=t*520
        for q,(y,co,s,a) in enumerate([(1420,'1B7A64',.10,60),(1500,'136052',.22,44)]):g.poly([(-90,2020)]+[(x,y+a*sin((x+v*s)/190+q)) for x in range(-90,1180,18)]+[(1170,2020)],hx(co))
        for q in range(5):
            X=(q*330-v*.5)%1650-250;g.rr(X-9,1400,18,150,5,hx('4A3426'));
            for a in range(6):z=a*pi/3+.1*sin(t*3);g.path((X,1400),[(X+60*cos(z),1370+50*sin(z),X+110*cos(z),1400+50*sin(z),X+120*cos(z),1430+60*sin(z)),(X+80*cos(z),1410+40*sin(z),X+40*cos(z),1410+20*sin(z),X,1400)],hx('0D5A48'))
        floor(g,1600,hx('20303A'));
        for q in range(7):X=(q*230-v)%1610-250;g.rr(X,1690,130,18,6,CREAM,.7)
        z=eo((t-37.92)/.5)
        if t>37.9:
            with P(g,860,1600,0,1):g.rr(-10,-560*z,20,560*z,4,hx('C9D3D0'));
            with P(g,820,1600-560*z,.03*sin(t*8)*exp(-2*(t-38.3)) if t>38.3 else 0,.98):g.rr(-200,-90,400,190,18,CREAM);g.rr(-188,-78,376,166,12,hx('16603F'));txt(g,'JOHOR',0,20,82,CREAM);g.line([(-60,56),(60,56)],10,CREAM);g.poly([(56,34),(96,56),(56,78)],CREAM)
        x=-500+930*eo((t-35.05)/.7)-20*sin(t*2);y=1690+4*sin(t*22)-10*hit(t,8)
        with P(g,x,y,0,1.12):
            g.circ(20,2,330,INK,.3,1,.06)
            # perabot
            g.rr(-270,-370,120,150,6,hx('A8703C'));g.line([(-210,-370),(-210,-220)],5,hx('6B4423'));g.rr(-140,-300,150,80,16,hx('6B4FA0'));g.rr(-150,-262,170,46,14,hx('7F63B8'));g.rr(-132,-352,70,52,5,hx('D9A05A'));g.poly([(22,-262),(70,-262),(58,-222),(34,-222)],CORAL);g.path((46,-262),[(10,-300,20,-340,46,-350),(72,-340,82,-300,46,-262)],hx('3FAE7A'))
            g.rr(-300,-222,400,130,8,hx('2F6FB0'))
            for q in range(5):g.line([(-270+q*85,-212),(-270+q*85,-102)],5,hx('23548A'))
            g.path((112,-92),[(112,-290),(205,-290),(230,-290,240,-270,250,-215),(292,-206),(306,-200,308,-190,308,-92)],CREAM);g.path((140,-200),[(140,-262),(204,-262),(218,-262,224,-240,228,-200)],hx('6FB6CC'));g.circ(178,-212,24,SKIN);g.rr(-310,-98,630,30,8,INK);g.circ(300,-128,14,GOLD)
            for X in(-210,205):
                g.circ(X,-60,60,INK);g.circ(X,-60,28,hx('C9D3D0'))
                for q in range(3):a=t*12+q*2*pi/3;g.line([(X,-60),(X+24*cos(a),-60+24*sin(a))],6,INK)
        for q in range(3):
            d=(t*2.2+q/3)%1;g.circ(x-370-d*90,y-90-d*50,14+36*d,CREAM,.35*(1-d))
    elif i==9: # sebiji kunci bertukar tangan
        g.glow(540,1280,680,hx('8FE3C4'),.42);d=eo(u/.5);tr=sm((t-39.9)/.8)
        def hand(x,y,s,sl):
            with P(g,x,y,0,s*1.05,1.05):
                g.rr(-640,-62,400,150,30,sl);g.rr(-270,-52,60,130,18,CREAM);g.rr(-230,-44,190,112,44,SKIN)
                for q in range(4):g.rr(-90,-46+q*27,150-abs(q-1)*16,29,14,mix(SKIN,INK,.05*q))
                g.path((-200,-30),[(-150,-100,-70,-92,-14,-58),(0,-40,-20,-26,-50,-34),(-90,-40,-120,-20,-150,0)],mix(SKIN,(1,1,1),.12))
        hand(330-500*(1-d)-70*tr,1560,1,TEAL);hand(750+500*(1-d)-70*tr,1560,-1,CORAL)
        x=400+270*tr;y=1420-150*sin(tr*pi)
        with P(g,x,y-170,.16*sin(t*5)*(.4+hit(t,4)),1):
            g.ring(0,0,44,14,GOLD);g.line([(0,40),(0,90)],6,CREAM);house(g,0,235,.5,sh=0)
            with P(g,-34,30,.55):g.ring(0,52,36,20,hx('FFD98A'));g.rr(-10,86,20,170,6,hx('FFD98A'));g.rr(8,200,40,18,3,hx('FFD98A'));g.rr(8,232,30,18,3,hx('FFD98A'))
        if t>41.35:
            with P(g,845,1010,0,back((t-41.46)/.35)):
                g.rr(-130,-80,260,170,20,CREAM);awning(g,-100,-44,200,28,6)
                for q in range(3):house(g,-62+q*62,62,.19,CO[q],sh=0)
                g.rr(-100,58,200,14,4,hx('8A4A2C'))
            tick(g,945,1095,62,0,back((t-41.78)/.3))
        else:
            z=back((t-39.3)/.4);coin(g,850,1010,88*max(0,z),.25*sin(t*3));tick(g,925,1080,56,0,back((t-39.59)/.3))
    elif i==10: # deretan rumah membesar, wang masuk ke mangkuk nasi
        g.glow(540,1250,700,hx('FFF0B8'),.6);floor(g,1610,hx('B9501A'))
        hs=[(43.75,0),(44.52,1),(45.84,2),(46.86,3),(47.27,4),(48.02,5),(48.35,6),(48.7,7)];sh=eo((t-50.55)/.5)
        with P(g,540-190*sh,1610,0,1-.30*sh):
            for q,(h,j) in enumerate(hs):
                if t<h:continue
                z=back((t-h)/.4);row,col=(0,j) if j<4 else((1,j-4) if j<7 else(2,j-7));x=(-1.5+row*.5+col)*240;house(g,x,-row*182-160*(1-z),.62*max(.2,z)*(1+.03*p),CO[(j*3+row)%4],sh=row==0)
            if 49.05<t<50.7:
                for q in range(14):
                    d=t-49.14-q*.09
                    if d>0:X=(q*197%860)-430;Y=-700+d*1300;f=-30-(q*73%60);coin(g,X,min(Y,f),44,t*8+q if Y<f else .5)
        if sh>0:
            X,Y=800,1610;s=back((t-50.6)/.45)
            with P(g,X,Y,0,1.05*s):
                g.circ(0,2,190,INK,.25,1,.1);ric=eo((t-51.3)/.6);g.path((-165,-165),[(-150,-250-70*ric,-60,-280-90*ric,0,-275-80*ric),(70,-280-80*ric,150,-240-70*ric,165,-165)],hx('FFFDF6'))
                for q in range(16):a=q*2.4;g.line([(-110+q*14,-200-(q*37%50)),(-98+q*14,-206-(q*37%50))],5,hx('E3DCC8'))
                g.path((-190,-175),[(-180,-60,-110,0,-70,0),(70,0),(110,0,180,-60,190,-175)],hx('2F6FB0'));g.rr(-198,-188,396,26,12,hx('4A8CD0'));g.rr(-70,-8,140,16,6,hx('23548A'))
                for q in range(5):g.circ(-110+q*55,-96,13,CREAM)
                for q in range(3):
                    S0=[(-40+q*40+14*sin(t*4+q+v*.5),-390-v*16) for v in range(8)];g.line(S0,9,CREAM,.7*cl((t-51.6)*3))
            for q in range(7):
                d=(t-50.71-q*.13)/.55
                if 0<d<1:coin(g,350+450*d,1250-330*4*d*(1-d)+150*d,40,t*10+q)
def words(i,g,t):
    c=g.c;_,k,_,cards=S[i];co,em=PAL[k][2:];act=[q for q in cards if t>=q[0]-1e-6]
    if not act:return
    n=len(act);cd=act[-1]
    if n>1 and t-cd[0]<.1:card(g,act[-2],t,co,em,1-(t-cd[0])/.1)
    card(g,cd,t,co,em,1)
def card(g,cd,t,co,em,al):
    c=g.c;L=cd[1];c.select_font_face(HF,0,0);c.set_font_size(100);sp=26;sz=[]
    for l in L:w=sum(c.text_extents(q[1])[4] for q in l)+sp*(len(l)-1);sz.append(min(100*880/w,250 if len(L)<3 else 205))
    tot=sum(s*.80 for s in sz)+26*(len(L)-1);mx=560;f=min(1,mx/tot);y=210+max(0,(520-tot*f)/2)
    for l,s in zip(L,sz):
        s*=f;y+=s*.76;c.set_font_size(s);ws=[c.text_extents(q[1])[4] for q in l];x=540-(sum(ws)+sp*s/100*(len(l)-1))/2
        for (h,z,e),w in zip(l,ws):
            d=t-h+.05
            if d>0:
                q=back(d/.24);k=1.55-.55*q if e else .7+.3*q;r=(1-eo(d/.25))*(-.10 if e else .06);k*=1+.02*ENV[min(len(ENV)-1,int(t*FPS))]
                with P(g,x+w/2,y-s*.36,r,k):
                    if e:c.set_font_size(s);g.col(INK if co!=INK else CREAM,.28*al*cl(d*9));c.move_to(-w/2+s*.035,s*.36+s*.04);c.show_text(z)
                    c.select_font_face(HF,0,0);c.set_font_size(s);g.col(em if e else co,al*cl(d*9));c.move_to(-w/2,s*.36);c.show_text(z)
            x+=w+sp*s/100
        y+=s*.04+30*f
def final(g,t):
    """rumusan: atas hijau (tak kena), bawah jingga (kena)"""
    c=g.c;d=eo((t-52.35)/.35);c.set_source_surface(bg(1));c.paint();k=1+.015*hit(t)
    txt(g,'RUMAH SENDIRI',540,300,88,CREAM);txt(g,'TAK KENA',540,440,150,GOLD);house(g,540,850,1.15*k);tick(g,790,640,72,0,back((t-52.5)/.3))
    c.save();c.translate(0,980*(1-d));c.rectangle(0,900,W,1100);c.clip();c.save();c.translate(0,440);c.set_source_surface(bg(2),0,0);c.paint();c.restore();c.rectangle(0,900,W,1100)
    if t>53.0:txt(g,'BERNIAGA RUMAH',540,1050,88,INK,cl((t-53.17)*8+.4))
    if t>54.45:
        z=back((t-54.45)/.25)
        with P(g,540,1130,0,1.6-.6*z):txt(g,'KENA ZAKAT',0,60,126,hx('B3261A'),cl((t-54.45)*9))
    with P(g,540,1690,0,.86*k):
        g.circ(0,2,480,INK,.22,1,.05);g.rr(-400,-440,800,440,8,hx('6B2F22'));g.rr(-368,-340,736,190,6,hx('FFE3A0'))
        for q in range(4):house(g,-276+q*184,-150,.5,CO[q],sh=0)
        g.rr(-420,-150,840,150,8,hx('8A4A2C'));awning(g,-430,-430,860,70)
    tick(g,890,1335,80,1,back((t-54.5)/.3) if t>54.5 else 0);c.restore()
def scene(g,i,t):
    c=g.c
    if i==N-1:return final(g,t)
    e=ENV[min(len(ENV)-1,int(t*FPS))];u=t-S[i][0];c.set_source_surface(bg(i));c.paint();z=1.01+.006*u+.008*hit(t);c.save();c.translate(540,1300);c.scale(z,z);c.translate(-540,-1300);art(i,g,t,u,e);c.restore();words(i,g,t)
def frame(c,t):
    g=G(c);i=max(q for q in range(N) if t>=S[q][0]-1e-6);u=t-S[i][0];m=S[i][2]
    if i and u<.2 and m!='cut':
        f=eo((u+.02)/.2);ex=S[i][0]-.001
        if m=='iris':scene(g,i-1,ex);c.save();c.new_path();c.arc(540,1250,1500*f,0,2*pi);c.clip();scene(g,i,t);c.restore()
        else:
            X,Y={'left':(-W,0),'up':(0,-H),'down':(0,H)}[m]
            for j,tt,q in((i-1,ex,f),(i,t,f-1)):c.save();c.translate(X*q,Y*q);c.rectangle(0,0,W,H);c.clip();scene(g,j,tt);c.restore()
    else:scene(g,i,t)
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for t in map(float,sys.argv[2:] or [1.9,3.2,5.4,8.5,10.8,13.9,17.8,19.3,23.5,24.7,26.3,28.6,31.3,33,36.9,38.8,40.6,42.9,48.9,49.95,51.95,53,54.9]):frame(c,t);s.write_to_png(f'st/{t:05.2f}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
