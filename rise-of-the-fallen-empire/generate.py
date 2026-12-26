#!/usr/bin/env python3
"""Rise of the Fallen Empire: motion cinematic 1080x1920, 30 fps, ikut rentak lagu.
  python3 generate.py sheet KELUAR.jpg saat ...   | python3 generate.py render <babak> KELUAR.mp4 | python3 generate.py list"""
import sys,os,json,ctypes,subprocess,random
import numpy as np,cv2,cairocffi as C
from math import *
from rig import *
D=os.path.dirname(os.path.abspath(__file__));W,H,FPS=1080,1920,30;NF=1810
E=ctypes.CDLL(os.environ.get('ENGINE',D+'/engine.so'));fp=ctypes.POINTER(ctypes.c_float);up=ctypes.POINTER(ctypes.c_uint8)
def fa(*a):
    v=[]
    for q in a:v.extend(q) if hasattr(q,'__len__') else v.append(q)
    return (ctypes.c_float*len(v))(*v)
ENV=json.load(open(D+'/env.json'));BT=.6;T0=.09
def kick(t):i=int(t*FPS+.5);return ENV['kick'][min(max(i,0),NF-1)]
def beat(t):return exp(-((t-T0)%BT)/.16)
def dec(t,t0,k=.3):return exp(-(t-t0)/k) if t>=t0 else 0.
class F:
    def __init__(s,t):
        s.t=t;s.c=np.zeros((H,W,3),'f4');s.cp=s.c.ctypes.data_as(fp);s.light=(W/2,800)
        s.b=1.;s.rays=.0;s.expo=1.;s.zoom=1.;s.dx=s.dy=s.rot=0.;s.ca=.0025;s.vig=.55;s.gr=.045;s.sat=1.;s.fl=(0,0,0);s.sn=None;s.tx=[]
    def snap(s):s.sn=np.zeros((H//4,W//4,3),'f4');E.snap(s.cp,W,H,s.sn.ctypes.data_as(fp))
    def sky(s,top,mid,hor,sun,dark,hy,sx,sy,size=.06,cover=.55,scale=1.,mv=0,seed=3,lg=1.,ca=1.):
        s.light=(sx,sy);E.sky(s.cp,W,H,fa(top,mid,hor,sun,dark,hy,sx,sy,size,cover,scale,mv,seed,lg,ca))
    def mask(s):
        z=np.zeros(H*W,'u1');a=z.reshape(H,W);sf=C.ImageSurface.create_for_data(memoryview(z),C.FORMAT_A8,W,H,W);return a,sf,C.Context(sf)
    def put(s,a,c0,c1=None,y=(0,H),rim=(0,0,0),rw=0,al=1.,tex=.0,ts=.02,light=None,box=(0,0,W,H)):
        l=light or s.light;E.layer(s.cp,W,H,a.ctypes.data_as(up),*[int(v) for v in box],fa(c0,c1 or c0,y,rim,l,rw,al,tex,ts))
    def draw(s,fn,c0,c1=None,blur=0,**k):
        a,sf,c=s.mask();r=fn(c);sf.flush()
        if blur:a=cv2.GaussianBlur(a,(0,0),blur)
        s.put(np.ascontiguousarray(a),c0,c1,**k);return r
    def rigged(s,fn,c0,c1=None,**k):
        """watak besar: setiap bahagian dapat cahaya tepi sendiri"""
        a,sf,c=s.mask();N={}
        def part(n):
            sf.flush();ys=np.flatnonzero(a.any(1))
            if len(ys):s.put(a,c0,c1,box=(0,ys[0],W,ys[-1]+1),**(dict(k,rim=tuple(v*.22 for v in k['rim'])) if n=='lipat' else k));a[:]=0
        r=fn(c,part);part('');return r
    def glow(s,fn,col,blur=0):
        a,sf,c=s.mask();fn(c);sf.flush()
        if blur:
            q=cv2.resize(a,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);a=cv2.resize(cv2.GaussianBlur(q,(0,0),blur/4),(W,H))
        E.addmask(s.cp,W,H,np.ascontiguousarray(a).ctypes.data_as(up),fa(col))
    def fog(s,col,dens,yc,yh,mv=0,seed=1,sx=.0022,sy=.0055,hard=.8):E.fog(s.cp,W,H,fa(col,dens,yc,yh,sx,sy,mv,seed,hard))
    def sparks(s,q):q=np.ascontiguousarray(q,'f4');E.sparks(s.cp,W,H,q.ctypes.data_as(fp),len(q))
    def puffs(s,q):q=np.ascontiguousarray(q,'f4');E.puffs(s.cp,W,H,q.ctypes.data_as(fp),len(q))
    def embers(s,n,seed,col=(3,1.1,.25),wind=60,rise=170,r=(1.2,4),y0=H+60,life=6.,al=1.,span=H*1.1,t=None):
        g=np.random.default_rng(seed);t=s.t if t is None else t;L=life*(.5+g.random(n));p=(t/L+g.random(n))%1;x=g.random(n)*(W+400)-200;sp=.6+.8*g.random(n);f=1+2*g.random(n);ph=g.random(n)*6.28
        rr=r[0]+(r[1]-r[0])*g.random(n)**3;X=x+wind*p*L*sp+28*np.sin(t*f+ph);Y=y0-(span*p*sp)-rise*.0;vx=(wind*sp+28*f*np.cos(t*f+ph))/22;vy=-(span*sp/L)/22
        a=np.sin(np.pi*np.clip(p,0,1))**.6*(.55+.45*np.sin(t*9*f+ph))*al
        s.sparks(np.stack([X,Y,-vx,-vy,rr]+[a*k for k in col],1))
    def ash(s,n,seed,wind=120,fall=150,col=(.35,.3,.33),r=(1.2,4.5)):
        g=np.random.default_rng(seed);z=.4+g.random(n);X=(g.random(n)*1400+s.t*wind*z+30*np.sin(s.t*1.3+g.random(n)*6))%1400-160;Y=(g.random(n)*2100+s.t*fall*z)%2100-90
        s.sparks(np.stack([X,Y,-wind*z/40,-fall*z/40,(r[0]+(r[1]-r[0])*g.random(n)**3)*z]+[z*k for k in col],1))
    def burst(s,x,y,t0,n,seed,col=(4,1.8,.5),v=900,g0=900,life=.9,r=2.6,ang=(0,2*pi),drag=1.8,sx=0,sy=0):
        t=s.t-t0
        if t<0 or t>life*1.6:return
        g=np.random.default_rng(seed);a=ang[0]+(ang[1]-ang[0])*g.random(n);sp=v*(.15+g.random(n)**1.6);L=life*(.4+1.1*g.random(n));k=(1-np.exp(-drag*t))/drag
        qa=g.random(n)*6.28;qr=np.sqrt(g.random(n));X=x+sx*qr*np.cos(qa)+np.cos(a)*sp*k;Y=y+sy*qr*np.sin(qa)-.2*sx*qr*np.cos(qa)+np.sin(a)*sp*k+g0*t*t*.5;vx=np.cos(a)*sp*exp(-drag*t);vy=np.sin(a)*sp*exp(-drag*t)+g0*t;f=np.clip(1-t/L,0,1)
        s.sparks(np.stack([X,Y,-vx/28,-vy/28,r*(.5+g.random(n))*(f>0)]+[f*q for q in col],1))
    def dust(s,x,y,t0,n,seed,col=(.3,.22,.2),spread=300,up_=160,r=130,life=1.8,al=.55):
        t=s.t-t0
        if t<0 or t>life:return
        g=np.random.default_rng(seed);u=t/life;e=1-exp(-3.2*u);X=x+(g.random(n)*2-1)*spread*(.35+e);Y=y-g.random(n)*up_*e*1.2
        s.puffs(np.stack([X,Y,r*(.45+g.random(n)*.6)*(.4+1.1*e)]+[np.full(n,k) for k in col]+[al*(1-u)**1.3*np.ones(n)*min(1,t/.06),g.random(n)*50],1))
    def text(s,*a,**k):s.tx.append((a,k))
    def _text(s,L,y,size,a=1.,font='Cinzel700',sp=.14,gap=1.28,col=((1.5,1.08,.62),(1.15,.68,.30)),sc=1.,sh=.75):
        """tajuk emas; L = senarai baris (atau (baris, saiz))"""
        if a<=.004:return
        def f(c):
            c.translate(W/2,y);c.scale(sc,sc);yy=0
            for li,q in enumerate(L):
                q,z=q if isinstance(q,tuple) else (q,size);c.select_font_face(font);c.set_font_size(z);ad=[c.text_extents(k)[4]+(z*sp) for k in q];w=sum(ad)-z*sp
                if w>W*.88:k=W*.88/w;z*=k;c.set_font_size(z);ad=[v*k for v in ad];w*=k
                yy+=z*(gap if li else .0);x=-w/2
                for k,d in zip(q,ad):c.move_to(x,yy);c.show_text(k);x+=d
        m,sf,c=s.mask();f(c);sf.flush()
        if sh:
            q=cv2.GaussianBlur(cv2.resize(m,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),9);q=cv2.resize(cv2.convertScaleAbs(q,alpha=2.6),(W,H));s.put(np.ascontiguousarray(q),(.01,.008,.012),al=a*sh)
        n=len(L);s.put(m,col[0],col[1],y=(y-size*.8,y+size*gap*(n-1)+size*.1),al=a)
    def done(s):
        if s.sn is None:s.snap()
        for a,k in s.tx:s._text(*a,**k)
        o=np.empty((H,W,3),'u1');E.post(s.cp,W,H,fa(s.b,s.rays,s.light,s.expo,s.zoom,s.dx,s.dy,s.rot,s.ca,s.vig,s.gr,int(s.t*FPS+.5),s.sat*1.12,s.fl),s.sn.ctypes.data_as(fp),o.ctypes.data_as(up));return o
    def shake(s,a,sd=0):
        t=s.t*FPS;s.dx+=a*(sin(t*1.9+sd)+.6*sin(t*3.1+1));s.dy+=a*(cos(t*2.3+sd)+.6*sin(t*2.9+2));s.rot+=a*.00012*sin(t*1.7);s.zoom=max(s.zoom,1+a*.0042)
def ns(x,sd):return sum(sin(x*f*.001+sd*(k*2.7+1.3)+k)*a for k,(f,a) in enumerate([(2.1,1),(4.7,.55),(9.3,.3),(21,.12),(47,.07),(101,.045),(223,.03)]))/1.2
def ridge(c,y,amp,sd,off=0,tilt=0,step=8,fill=True):
    g=lambda x:y-amp*ns(x+off,sd)+tilt*(x-W/2)
    if not fill:return g
    c.new_path();c.move_to(-80,H+80)
    for x in range(-80,W+81,step):c.line_to(x,g(x))
    c.line_to(W+80,H+80);c.close_path();c.fill();return g
def debris(c,g,sd,n,h,off=0,wrap=1500):
    """lembing, bilah dan panji patah tercacak di tanah"""
    r=random.Random(sd)
    for i in range(n):
        x=(r.random()*wrap-off)%wrap-200;a=pi+(r.random()-.5)*.9;L=h*(.5+.6*r.random());y=g(x)+8;p=P((x,y),a,L);k=r.random();w=h*.012
        if k<.6:limb(c,(x,y),p,w,w*.8);poly(c,[P(p,a+pi/2,w*2.8),P(p,a,h*.14),P(p,a-pi/2,w*2.8)])
        elif k<.85:sword(c,p,a+pi,L*1.05/1,.0)if 0 else None;c.save();c.translate(*p);c.scale(L*.95,L*.95);sword(c,(0,0),a+pi,1.0,.030);c.restore()
        else:limb(c,(x,y),p,w,w*.8);c.save();c.translate(*p);c.scale(h*.9,h*.9);flag(c,0,0,.42,.34,r.random()*6,1);c.restore()
def birds(c,t,n,sd,cx,cy,R,z=1.):
    r=random.Random(sd)
    for i in range(n):
        a=r.random()*6.28+t*(.35+.3*r.random());q=R*(.4+.7*r.random());x=cx+q*cos(a)*1.4;y=cy+q*sin(a)*.35+30*r.random()*sin(t+i);s=z*(9+11*r.random());f=sin(t*(7+3*r.random())+i)*.6
        c.new_path();c.move_to(x-s*1.6,y-s*f);c.curve_to(x-s*.8,y-s*(.55+f*.4),x-s*.3,y-s*.1,x,y);c.curve_to(x+s*.3,y-s*.1,x+s*.8,y-s*(.55+f*.4),x+s*1.6,y-s*f);c.curve_to(x+s*.7,y-s*.15*(1+f),x+s*.3,y+s*.25,x,y+s*.3);c.curve_to(x-s*.3,y+s*.25,x-s*.7,y-s*.15*(1+f),x-s*1.6,y-s*f);c.fill()
TW=[(-420,90,300,0),(-300,70,430,1),(-190,110,350,0),(-95,80,600,1),(0,130,760,1),(105,78,640,1),(200,105,390,0),(305,72,470,1),(425,95,290,0)]
def city(c,x,y,k,ruin,grow=None,sd=5,fl=None):
    for i,(dx,w,h,sp) in enumerate(TW):
        g=1 if grow is None else grow[i]
        if g>0.01:tower(c,x+dx*k,y+20,w*k,h*k*g*(.62 if ruin else 1),ruin,sp,sd+i)
        if fl is not None and sp and g>.97:
            q=(x+dx*k,y+20-h*k-w*k*(1.85+sp*.5));limb(c,q,(q[0],q[1]-60*k),2.5*k,2*k);c.save();c.translate(q[0],q[1]-58*k);c.scale(95*k,95*k);flag(c,0,0,1,.5,fl+i,1);c.restore()
    r=random.Random(sd)
    if ruin:
        p=[(x-500*k,y+40)];q=-470
        while q<470:p.append((x+q*k,y-k*(60+150*r.random())));q+=16+40*r.random();p.append((x+q*k,p[-1][1]+k*(r.random()-.5)*50))
        poly(c,p+[(x+500*k,y+40)])
    else:
        g=1 if grow is None else min(1,grow[0]*1.3);poly(c,[(x-520*k,y+40),(x-505*k,y-170*k*g),(x+505*k,y-170*k*g),(x+520*k,y+40)])
        for i in range(27):c.rectangle(x+(-505+i*38)*k,y-190*k*g,22*k,26*k*g)
        c.fill()
DK=(.012,.010,.018)
def dim(a,k):
    for q in('top','mid','hor','sun','dark'):a[q]=tuple(v*k for v in a[q])
def dusk(f,**k):
    a=dict(top=(.10,.085,.16),mid=(.26,.19,.27),hor=(.72,.42,.33),sun=(1.5,.80,.42),dark=(.085,.065,.105),hy=1150,sx=540,sy=930,size=.05,cover=.55,scale=1.,mv=f.t*.02);a.update(k);dim(a,.68);f.sky(**a)
def war(f,**k):
    a=dict(top=(.05,.018,.03),mid=(.24,.055,.04),hor=(1.0,.34,.10),sun=(2.4,.95,.28),dark=(.05,.022,.028),hy=1200,sx=540,sy=1000,size=.10,cover=.6,scale=1.1,mv=f.t*.06);a.update(k);dim(a,.60);f.sky(**a)
# ---------- plat cover ----------
_pl=None
def plate():
    global _pl
    if _pl is None:
        z=1.65;im=cv2.cvtColor(cv2.imread(D+'/assets/cover.png'),cv2.COLOR_BGR2RGB);im=cv2.resize(im,None,fx=z,fy=z,interpolation=cv2.INTER_LANCZOS4);b=cv2.GaussianBlur(im,(0,0),1.2);im=cv2.addWeighted(im,1.45,b,-.45,0)
        h,w=im.shape[:2];up_=620;dn=300;sk=im[3:363][::-1];sk=cv2.resize(sk,(w,up_),interpolation=cv2.INTER_CUBIC);R=np.linspace(0,1,up_)[:,None,None]
        bl=cv2.GaussianBlur(sk,(0,0),30);sk=(sk*R**1.5+bl*(1-R**1.5))*(.40+.60*R**.8)
        gr=im[-dn:][::-1]*np.linspace(.85,.0,dn)[:,None,None];_pl=np.ascontiguousarray(np.vstack([sk,im,gr]).clip(0,255).astype('u1'))
    return _pl
CR=[[(925,306),(934,328),(937,352),(929,384),(935,408),(943,432),(941,458),(935,480),(933,503)],[(941,456),(955,462),(970,461)],[(941,458),(926,449),(911,446)],[(937,352),(946,362)]]
def drumshot(f,z,ox,oy,g,heat,cyo=0):
    p=plate();cx,cy=842*1.65,392*1.65+620+cyo;E.plate(f.cp,W,H,p.ctypes.data_as(up),p.shape[1],p.shape[0],*[ctypes.c_float(v) for v in(cx,cy,z,ox,oy)],fa(g))
    m=lambda q:((q[0]*1.65-cx)*z+ox,(q[1]*1.65+620-cy)*z+oy)
    def cr(k):
        def d(c):
            for L in CR:
                n=len(L)-1;taper(c,[m(q) for q in L],[z*k*(.5+1.6*sin(pi*min(1,(i+.6)/(n+.8)))) for i in range(n+1)],4)
        return d
    if heat>0:
        f.glow(cr(1.25),(3.2*heat,1.25*heat,.28*heat));f.glow(cr(5),(.9*heat,.28*heat,.05*heat),12);f.glow(cr(18),(.5*heat,.14*heat,.02*heat),50)
    return m
# ================= BABAK =================
def s1(f,s):   # gendang retak di medan perang
    k=kick(f.t);b=max(k,.0);heat=.25+.9*sm((s-1.0)/3)*(.3+.9*b)
    m=drumshot(f,1.0+.030*s+.012*b,540,1130+ (3*b*sin(s*70)),(.95-.05*b,.86,.92),heat)
    f.light=(420,620);f.fog((.30,.24,.27),.30,1500,300,s*.10,4)
    for i,(t0,v) in enumerate(ENV['hits']):
        if t0<5 and v>.28:
            q=m((815,285));f.burst(q[0],q[1],t0,int(150*v)+30,i,(.55,.46,.40),520*v+160,1100,1.1,1.8,(-pi*.8,-pi*.2),1.2,270,70);f.dust(q[0],q[1]+10,t0,9,i,(.36,.29,.28),230,150*v+60,95,1.4,.40*v+.12)
            q=m((938,420));f.burst(q[0],q[1],t0,int(40*v)+10,90+i,(3.4,1.3,.3),420,700,.9,2.0)
    f.ash(170,2,150,110,(.30,.26,.27));f.embers(26,8,al=.8,life=5)
    f.text(['DENGAR','GENDANG ITU'],380,74,sm((s-1.35)/.7)*(1-sm((s-4.35)/.45)),sc=.97+.012*s);f.shake(9*b);f.rays=0;f.expo=1.15*sm(s/.12+.25);f.vig=.72
def s2(f,s):   # runtuhan kota
    dusk(f,sx=700,sy=900,hy=1130,cover=.62,mv=s*.05,size=.04);u=s*26;y=1120+18*s
    f.draw(lambda c:ridge(c,1120+6*s,60,3,u*.3),(.34,.21,.24),(.20,.13,.17),y=(1050,1300))
    f.fog((.60,.36,.32),.35,1130,120,s*.05,2)
    f.draw(lambda c:(city(c,470-u*.35,1165+8*s,1.0+.012*s,.42),birds(c,f.t,16,3,470,640,250)),(.085,.055,.085),(.17,.10,.13),y=(500,1200),rim=(.75,.36,.20),rw=7,tex=.5,ts=.03);f.draw(lambda c:ridge(c,1150+8*s,46,29,u*.4),(.13,.08,.105),(.19,.115,.14),y=(1100,1330),rim=(.35,.17,.1),rw=3,tex=.5)
    f.fog((.50,.30,.29),.62,1210,130,s*.08,5)
    def m(c):g=ridge(c,1330+14*s,70,8,u*.9);debris(c,g,4,13,190,u*.9)
    f.draw(m,(.040,.027,.043),(.02,.014,.024),y=(1250,1600),rim=(.62,.30,.18),rw=5,tex=.6,ts=.03);f.fog((.30,.18,.20),.42,1500,170,s*.12,7)
    def n(c):
        g=ridge(c,1640+26*s,60,12,u*2.2);debris(c,g,9,7,430,u*2.2,1700);c.save();c.translate(205-u*1.6,g(205-u*1.6)+10);c.scale(560,560);limb(c,(0,0),(.09,-1.32),.013,.011);flag(c,.09,-1.30,.62,.44,f.t*.7,1);c.restore()
    f.draw(n,DK,rim=(.55,.26,.16),rw=5,blur=1.6)
    f.ash(130,5,170,70,(.4,.28,.25));f.embers(26,18)
    f.text(['SEBUAH EMPAYAR','TELAH TUMBANG'],330,72,sm((s-.45)/.6)*(1-sm((s-4.3)/.4)),sc=.97+.012*s);f.shake(3.5*kick(f.t));f.rays=.55;f.zoom=1.03+.008*s;f.expo=1.0
KN=dict(lean=.62,tL=1.30,kL=1.42,tR=.10,kR=1.62,aL=.55,eL=.6,aR=1.02,eR=.55,w=.12);ST=dict(lean=.02,tL=.20,kL=.06,tR=-.20,kR=.04,aL=-.15,eL=.35,aR=1.25,eR=.7,w=2.85)
def swirl(T,s,u,side):
    g=np.random.default_rng(3);n=340;ph=g.random(n);L=1.8+1.2*g.random(n);a0=g.random(n)*6.28;q=.4+.8*g.random(n);v=.45+.65*g.random(n);rr=1.1+2.4*g.random(n)**2;p=(T/L+ph)%1
    def pos(p):a=a0+p*6;R=(360*(1-p)+70)*q;return 470+R*np.cos(a)*1.15,1560-p*1100*v+R*np.sin(a)*.22,np.sin(a)
    X,Y,z=pos(p);X0,Y0,_=pos(p-.012);al=sm(s/1.5)*(1-.7*u)*np.sin(pi*p)*(z*side>0)*(1 if side<0 else .6)
    return np.stack([X,Y,X0-X,Y0-Y,rr,2.4*al,.85*al,.2*al],1)
def s3(f,s):   # pahlawan bangkit dari abu
    dusk(f,sx=610,sy=880,hy=1250,cover=.7,size=.075,mv=s*.04,sun=(1.7,.75,.34),top=(.06,.05,.10));f.fog((.55,.29,.24),.45,1200,220,s*.1,3)
    f.draw(lambda c:debris(c,ridge(c,1330,50,31,s*12),6,16,170,s*12),(.12,.07,.09),(.05,.03,.05),y=(1200,1500),rim=(.6,.27,.15),rw=4);f.fog((.42,.22,.2),.5,1400,160,s*.14,9)
    f.draw(lambda c:ridge(c,1560,26,14),DK,rim=(.6,.28,.16),rw=5,tex=.5)
    u=sm((s-1.2)/2.3);u=u*u*(3-2*u);q=mix(KN,ST,u);k=kick(f.t)
    f.sparks(swirl(f.t,s,u,-1))
    o,_=f.rigged(lambda c,p:warrior(c,440,1570,1010,1,q,f.t*.8,'sword',False,.35+.25*u,True,p,1.1),(.020,.015,.024),(.010,.008,.013),y=(500,1600),rim=(1.15,.52,.24),rw=8,tex=.7,ts=.05)
    e=sm((s-2.0)/1.0);ey=(o[0]+44-6*u,o[1]-2);f.sparks([[ey[0],ey[1],-26*e,4,6,5*e,1.8*e,.4*e],[ey[0],ey[1],-60*e,10,16,.9*e,.25*e,.05*e]])
    f.sparks(swirl(f.t,s,u,1));f.draw(lambda c:ridge(c,1588,26,14),DK,tex=.5)
    f.dust(470,1560,9.69+1.8,14,5,(.36,.2,.17),380,260,170,2.8,.5);f.dust(470,1570,9.69,12,6,(.4,.22,.18),460,200,170,2.2,.5)
    f.draw(lambda c:debris(c,ridge(c,1730,34,55),13,5,360),(.006,.005,.009),blur=5);f.ash(120,6,130,40,(.4,.26,.22));f.embers(60,33,al=1.1)
    f.text(['NAMUN GENDANGNYA','BELUM MATI'],300,72,sm((s-.5)/.6)*(1-sm((s-2.75)/.4)),sc=.97+.012*s);f.shake(5*k);f.zoom=1.10-.018*s;f.rays=.75;f.fl=(.16*dec(s,0,.18),.08*dec(s,0,.18),.04*dec(s,0,.18))
def s4(f,s):   # barisan tentera menyala mata, satu baris setiap rentak
    dusk(f,sx=540,sy=760,hy=1010,cover=.72,top=(.035,.032,.075),mid=(.11,.09,.17),hor=(.34,.21,.25),sun=(.75,.42,.32),dark=(.035,.03,.055),size=.045,mv=s*.05)
    f.draw(lambda c:city(c,540,1010,.8,.42),(.07,.05,.085),(.13,.09,.12),y=(500,1050),rim=(.35,.2,.17),rw=5,tex=.4);f.fog((.24,.16,.2),.6,1040,110,s*.1,2)
    f.snap();cam=sm(s/4.8);R=random.Random(2)
    for i in range(7):
        z=i/6;h=95*(6.6**(z))*(1+.10*(1-cam)*(0+z));y=1045+ (z**1.75)*800+h*.10+60*(1-cam)*z;on=T0+14.4-14.49+.6*(6-i)+.0;a=sm((s-on)/.16);n=int(1300/(h*.50))+2;eyes=[]
        def m(c):
            c.rectangle(0,y-h*.03,W,H);c.fill()
            for j in range(-(n//2)-1,n//2+2):
                x=540+(j+(.5 if i%2 else 0))*h*.50+R.random()*h*.05;eyes.extend(guard(c,x,y+R.random()*h*.03,h*(.96+.08*R.random()),True,0,.25*a*exp(-max(0,s-on)/.25)))
        f.draw(m,tuple(lerp(v,w,z) for v,w in zip((.075,.052,.08),(.012,.010,.017))),tuple(lerp(v,w,z) for v,w in zip((.12,.08,.11),(.006,.005,.009))),y=(y-h,y),rim=tuple(v*(.55+.25*a) for v in(.60,.34,.26)),rw=2+5*z,tex=.6,ts=.06/(.4+z))
        g=max(0,a*(.75+1.8*exp(-max(0,s-on)/.22)))*(1 if s>=on else 0);rr=h*.0125
        if g>0:f.sparks([[x,yy,0,0,max(rr,1.3),4*g,1.35*g,.25*g] for x,yy in eyes]+[[x,yy,0,-rr*2,rr*3.6,.42*g,.10*g,.015*g] for x,yy in eyes])
        f.fog((.17,.115,.15),.42*(1-z*.55),y+h*.0,70+90*z,s*.16+i,10+i)
    f.embers(50,44);f.text(['SATU DEMI SATU','MEREKA BANGUN'],300,72,sm((s-.4)/.6)*(1-sm((s-4.05)/.45)),sc=.97+.012*s)
    f.shake(4*kick(f.t));f.rays=.4;f.expo=1.12*(1-sm((s-4.55)/.35)*.97);f.vig=.6
def s5(f,s):   # senyap: satu bara, kemudian mata menyala
    f.light=(540,900);a=1-sm((s-1.5)/.25);y=520+s*330;x=560+70*sin(s*2.2);fl=.7+.3*sin(s*23);pass
    on=1.70-.0;b=sm((s-on)/.12)
    r=.15*sm((s-.3)/1.2)*(1-b)+b*1.0
    if r>0:helmet(f,s,r,b)
    if a>0:f.sparks([[x,y,-30*cos(s*2.2),-26,4.5,5*a*fl,1.9*a*fl,.45*a*fl],[x,y,0,0,30,.35*a,.1*a,.02*a]])
    f.expo=1.2;f.vig=.4;f.zoom=1.02+.05*b*max(0,s-on);f.shake(10*b*max(0,(s-on))/.7);f.b=1.2
def helmet(f,s,r,b):
    X,Y,S=540,960,560
    def tr(c):c.translate(X,Y);c.scale(S,S)
    def shell(c):tr(c);blob(c,[(-.52,.10),(-.55,-.30),(-.40,-.66),(0,-.80),(.40,-.66),(.55,-.30),(.52,.10),(.50,.45),(.36,.86),(.16,1.02),(.10,.98),(-.10,.98),(-.16,1.02),(-.36,.86),(-.50,.45)])
    def should(c):tr(c);blob(c,[(-.35,.80),(-.85,.98),(-1.25,1.35),(-1.4,2.2),(1.4,2.2),(1.25,1.35),(.85,.98),(.35,.80)])
    def crest(c):
        tr(c)
        blob(c,[(-.075,-.62),(-.082,-.85),(-.066,-1.0),(0,-1.075),(.066,-1.0),(.082,-.85),(.075,-.62)])
    cc=(.030,.022,.028)
    for lt,g in(((-900,300),1.),((1980,300),1.)):
        pass
    for fn in(crest,should,shell):
        f.draw(fn,(.020,.016,.022),(.008,.006,.010),y=(300,1700),rim=tuple(v*r for v in(1.5,.62,.24)),rw=20 if fn is not crest else 5,tex=.9,ts=.03,light=(-1400,500));a,sf,c=f.mask();fn(c);sf.flush()
        # cahaya kedua dari kanan
        m2=np.zeros_like(a);d=22 if fn is not crest else 5;m2[:,:-d]=a[:,d:];ed=cv2.GaussianBlur(cv2.subtract(a,m2),(0,0),5);ed=cv2.bitwise_and(ed,a);E.addmask(f.cp,W,H,np.ascontiguousarray(ed).ctypes.data_as(up),fa([v*r for v in(.8,.30,.12)]))
    def lines(c):
        tr(c)
        for q in(1,-1):
            c.save();c.scale(q,1);taper(c,[(.03,-.78),(.055,-.45),(.05,-.20)],[.006,.010,.004]);taper(c,[(.08,-.26),(.25,-.34),(.44,-.22),(.50,-.02)],[.006,.012,.012,.004]);taper(c,[(.14,-.42),(.28,-.50),(.42,-.38)],[.003,.008,.003]);taper(c,[(.15,.14),(.145,.5),(.10,.95)],[.012,.008,.006]);[taper(c,[(k*.016,-.80),(k*.016,-.90),(k*.012+.002*sin(s*5+k),-1.03+.006*k*k)],[.001,.003,.001],5) for k in(.6,1.9,3.2)];taper(c,[(.42,.2),(.40,.55),(.27,.86)],[.003,.009,.003]);c.restore()
    f.glow(lines,tuple(v*r*.38 for v in(1,.45,.2)),0)
    def slit(c):
        tr(c)
        for q in(1,-1):
            c.save();c.scale(q,1);blob(c,[(.075,-.09),(.18,-.17),(.34,-.17),(.43,-.09),(.36,.02),(.22,.045),(.10,.01)]);c.restore()
        poly(c,[(-.045,.98),(-.06,.30),(-.13,.10),(-.09,.02),(-.045,.20),(.045,.20),(.09,.02),(.13,.10),(.06,.30),(.045,.98)])
    f.draw(slit,(.001,.001,.001))
    if b>0:
        def eye(k):
            def d(c):
                tr(c)
                for q in(1,-1):c.save();c.scale(q,1);taper(c,[(.15,-.035),(.25,-.075),(.37,-.095)],[.010*k,.026*k,.004*k]);c.restore()
            return d
        fl=b*(1+.25*sin(s*31));f.glow(eye(1),(6*fl,2.3*fl,.5*fl));f.glow(eye(2.2),(1.6*fl,.42*fl,.06*fl),24);f.glow(eye(5),(.7*fl,.16*fl,.02*fl),90)
def s6(f,s):   # DROP: tentera mara
    war(f,sy=960,sx=560,hy=1170,size=.23,mv=s*.10,scale=1.2);k=kick(f.t);u=s*60;T=f.t
    f.draw(lambda c:(ridge(c,1190,50,3,u*.2),),(.42,.12,.06),(.26,.07,.05),y=(1100,1350));f.fog((.9,.33,.13),.35,1190,110,s*.2,3)
    ph=2*pi*(T-T0)/1.2
    def row(n,h,yb,sd,sp,ban,amp=34,fill=True):
        def m(c):
            g=ridge(c,yb,amp,sd,u*sp,fill=fill);r=random.Random(sd);wr=W+h*1.6;L=wr/n
            for i in range(n):
                x=(i*L+r.random()*L*.25+s*h*.22)%wr-h*.8;b=i in ban;warrior(c,x,g(x)+h*.02,h*(.96+.08*r.random()),1,walk(ph+r.random()*.7),T+i,'banner' if b else 'spear',not b,.35,True)
            return g
        return m
    f.draw(row(26,165,1235,21,.4,(3,11,19)),(.17,.05,.04),(.10,.03,.03),y=(1000,1300),rim=(1.1,.36,.12),rw=3);f.fog((.75,.25,.10),.42,1270,90,s*.25,5)
    f.draw(row(13,330,1430,22,.8,(2,8)),(.05,.018,.018),(.03,.012,.014),y=(1050,1500),rim=(1.5,.52,.17),rw=5,tex=.5,ts=.05);f.fog((.5,.15,.07),.42,1490,120,s*.3,8)
    f.draw(row(5,720,1840,23,1.4,(1,),24,False),(.016,.008,.010),(.005,.004,.006),y=(1000,1900),rim=(1.6,.58,.2),rw=8,tex=.6,ts=.05);f.draw(lambda c:ridge(c,1836,24,23,u*1.4),(.012,.006,.008),tex=.5)
    for i in range(9):f.dust(120+i*120,1850,21.69+i*.6,7,i,(.45,.16,.08),420,170,170,1.6,.42)
    f.embers(150,61,wind=170,al=1.3,r=(1.4,5.5));a=sm(s/.10)*(1-sm((s-3.6)/.5))
    f.text([('BANGKIT',168)],400,168,a,'Cinzel900',.06,sc=1.0+.55*exp(-s/.09)+.014*s,col=((1.9,1.3,.7),(1.1,.45,.12)))
    q=dec(s,0,.20);f.fl=(.9*q,.45*q,.18*q);f.shake(20*dec(s,0,.35)+6*k);f.zoom=max(f.zoom,1.02+.012*s+.02*beat(T));f.rays=.8;f.ca=.0025+.03*q
def s7(f,s):   # serbuan kuda
    war(f,sy=1010,sx=760,hy=1130,size=.13,mv=s*.12,cover=.68);T=f.t;v=s*1150
    f.draw(lambda c:ridge(c,1130,60,7,v*.05),(.42,.13,.07),(.25,.07,.05),y=(1050,1300))
    f.draw(lambda c:city(c,300-v*.03,1140,.62,.42),(.26,.075,.05),(.36,.11,.06),y=(700,1150),rim=(.9,.3,.1),rw=4);f.draw(lambda c:ridge(c,1155,30,19,v*.08),(.24,.07,.045),(.3,.09,.05),y=(1100,1300));f.fog((.85,.30,.12),.45,1180,110,s*.4,3)
    def pack(n,L,yb,sd,off,per,amp,wp):
        def m(c):
            g=ridge(c,yb,amp,sd,v*per);r=random.Random(sd)
            for i in range(n):x=(i+.5*r.random())*(W+L*2)/n-L+off+40*sin(T*1.1+i*2);horse(c,x,g(x)+6,L*(.93+.14*r.random()),2*pi*T/.6+i*1.9,T+i,True,wp[i%len(wp)])
        return m
    f.draw(pack(8,150,1250,41,0,.35,26,('lance','banner','lance')),(.17,.05,.04),(.11,.032,.03),y=(1000,1300),rim=(1.2,.40,.13),rw=3)
    g=np.random.default_rng(4);f.puffs(np.stack([(g.random(16)*1500-v*.35+3000)%1500-200,1270-60*g.random(16),70+60*g.random(16)]+[np.full(16,q) for q in(.55,.19,.09)]+[np.full(16,.42),g.random(16)*40+T*.8],1))
    f.draw(pack(4,330,1430,42,60,.7,22,('banner','lance','lance')),(.055,.018,.018),(.03,.012,.014),y=(1050,1480),rim=(1.6,.56,.18),rw=5,tex=.4,ts=.05)
    f.puffs(np.stack([(g.random(18)*1700-v*.7+6000)%1700-300,1460-90*g.random(18),110+90*g.random(18)]+[np.full(18,q) for q in(.36,.12,.065)]+[np.full(18,.5),g.random(18)*40+T*.8],1))
    gx=lambda x:1790-20*ns(x+v*1.25,43);f.draw(lambda c:debris(c,ridge(c,1790,20,43,v*1.25),43,4,150,v*1.25,2600),(.010,.006,.009),rim=(.4,.13,.05),rw=3)
    x=350+45*sin(s*.9)-200*(1-sm(s/.9));ph=2*pi*T/.6
    f.rigged(lambda c,p:horse(c,x,1805,570,ph,T,True,'sword',p,1,.95,.42),(.018,.009,.012),(.006,.004,.006),y=(1000,1800),rim=(1.9,.70,.24),rw=8,tex=.6,ts=.05)
    n=26;p=((T*1.5+g.random(n))%1);f.puffs(np.stack([x+120-p*1000+200*(g.random(n)-.5),1800-130*p*g.random(n),50+190*p]+[np.full(n,q) for q in(.24,.085,.05)]+[.55*(1-p)*np.minimum(1,p*9),g.random(n)*40],1))
    for i in range(9):
        b0=26.49+i*.6;f.burst(x+190,1800,b0,34,i,(1.1,.42,.18),800,1500,.7,2.6,(-pi*.95,-pi*.45))
    f.embers(170,71,wind=-560,al=1.2,r=(1.2,4.6),life=3);f.shake(7+6*kick(T));f.zoom=max(f.zoom,1.04);f.rays=.65;f.rot-=.022;f.zoom+=.03
ARC=dict(lean=-.10,tL=.42,kL=.12,tR=-.35,kR=.10,aL=1.95,eL=.02,aR=1.9,eR=-3.55+1.2,w=0)
def archer(c,x,y,h,pull):
    q=dict(ARC);q['aR']=lerp(1.75,.95,pull);q['eR']=lerp(.2,2.2,pull);warrior(c,x,y,h,1,q,x,'none',False,.25,True)
    c.save();c.translate(x+.36*h,y-.92*h);c.rotate(-.38);c.scale(h,h);c.new_path();c.set_line_width(.018);c.arc(-.20,0,.34,-1.0,1.0);c.stroke();e=(-.20+.34*cos(1.0),.34*sin(1.0));c.set_line_width(.005);k=-.02-.27*pull;c.move_to(e[0],-e[1]);c.line_to(k,0);c.line_to(*e);c.stroke()
    if pull>.05:limb(c,(k,0),(.24,0),.006,.006)
    p=c.user_to_device(.24,0);c.restore();return p
def s8(f,s):   # hujan panah api
    war(f,top=(.018,.014,.035),mid=(.075,.03,.05),hor=(.55,.16,.07),sun=(1.2,.42,.14),dark=(.03,.018,.028),sx=800,sy=1060,hy=1160,size=0,cover=.7,mv=s*.08);T=f.t
    f.draw(lambda c:ridge(c,1175,40,5),(.17,.05,.045),y=(0,1));f.draw(lambda c:city(c,700,1185,.74,0,None,6),(.075,.028,.032),(.22,.07,.045),y=(550,1200),rim=(.9,.3,.1),rw=4,tex=.4);f.draw(lambda c:ridge(c,1190,24,37),(.10,.032,.032),(.2,.06,.04),y=(1150,1300),rim=(.6,.2,.07),rw=3)
    g=np.random.default_rng(9);n=26;p=(T*.45+g.random(n))%1;fx=g.choice([430,560,700,860,980],n);f.puffs(np.stack([fx+p*170,1110-p*640,40+150*p]+[.30*(1-p)+.05,.085*(1-p)+.03,.04+0*p]+[.5*(1-p)*np.minimum(1,p*6),g.random(n)*30],1))
    for q in(430,560,700,860,980):
        n=16;p=(T*1.7+g.random(n))%1;f.sparks(np.stack([q+(g.random(n)-.5)*60*(1-p),1140-p*110,0*p,18+0*p,11*(1-p)+3,1.7*(1-p),.40*(1-p),.05*(1-p)],1))
    f.fog((.40,.12,.06),.45,1200,100,s*.2,3);A=[];rel=[.0,1.2,2.4,3.6]
    for vi,r0 in enumerate(rel):
        t=s-r0
        if t<0 or t>2.6:continue
        G=np.random.default_rng(50+vi);n=130;dl=G.random(n)*.28;tt=np.clip(t-dl,0,9);d=G.random(n);x0=-260+700*G.random(n)-120*d;y0=1560+120*G.random(n);vx=330+330*G.random(n);vy=-(1330+330*G.random(n));gr=1050.
        X=x0+vx*tt;Y=y0+vy*tt+.5*gr*tt*tt;VX=vx;VY=vy+gr*tt;on=(t>dl)&(Y<1200+260*d+260*(tt<.8));z=(.55+.9*d)*on;fl=.8+.2*np.sin(T*40+d*50)
        A.append(np.stack([X,Y,-VX*.055,-VY*.055,3.4*z,3.6*fl*on,1.25*fl*on,.25*on],1));A.append(np.stack([X,Y,-VX*.20,-VY*.20,7*z,.20*on,.055*on,.01*on],1))
        A.append(np.stack([X,Y,0*X,0*X,15*z,.28*on,.08*on,.01*on],1))
        hit=(Y>=1200+260*d)&(tt>.8)
        if hit.any():gx=X[hit];hy=1200+260*d[hit];A.append(np.stack([gx,np.minimum(hy,1240),0*gx,-14+0*gx,9+4*np.sin(T*20+gx),.9+0*gx,.28+0*gx,.04+0*gx],1))
    if A:f.sparks(np.concatenate(A))
    f.fog((.18,.06,.05),.4,1420,130,s*.25,6);tips=[];pull=1-sm(((s)%1.2)/.10) if s%1.2<.12 else sm(((s%1.2)-.45)/.5);pull=0 if s>4.2 else pull
    def ar(n,h,yb,sd):
        def m(c):
            gg=ridge(c,yb,18,sd,fill=False)
            for i in range(n):x=(i+.3)*(W+100)/n-60;tips.append((archer(c,x,gg(x)+5,h,pull),h))
        return m
    f.snap();f.draw(lambda c:ridge(c,1497,18,61),(.024,.011,.014),(.012,.007,.010),y=(1480,1800),tex=.5);f.draw(ar(9,250,1500,61),(.030,.013,.017),(.018,.009,.012),y=(1200,1550),rim=(1.1,.38,.13),rw=4);f.draw(ar(4,560,1850,62),(.010,.006,.009),(.004,.003,.005),y=(1250,1900),rim=(1.4,.5,.17),rw=7,tex=.5,ts=.05);f.draw(lambda c:ridge(c,1846,18,62),(.006,.004,.006))
    if pull>.05:f.sparks([[p[0],p[1],0,-h*.03,h*.022*(1+.2*sin(T*30+i)),3*pull,1.1*pull,.2*pull] for i,(p,h) in enumerate(tips)]+[[p[0],p[1],0,0,h*.09,.35*pull,.10*pull,.015*pull] for p,h in tips])
    q=dec(s,0,.16);f.fl=(.6*q,.25*q,.08*q);f.embers(80,81,wind=120);f.shake(12*dec(s,0,.3)+5*kick(T));f.light=(700,1120);f.rays=.45;f.zoom=max(f.zoom,1.02+.01*s);f.expo=1.2
def s9(f,s):   # dua tentera bertembung, kemudian pedang bersilang
    T=f.t;HT=2.4
    if s<HT+.0:
        war(f,sy=980,hy=1160,size=.16,mv=s*.1,scale=1.1);f.draw(lambda c:ridge(c,1180,50,17),(.40,.12,.06),(.25,.07,.05),y=(1100,1300));f.fog((.9,.32,.12),.4,1200,100,s*.2,2)
        for n,h,yb,sd,c0,c1,rw in((11,190,1290,71,(.16,.047,.04),(.10,.03,.028),3),(6,390,1500,72,(.045,.016,.017),(.025,.011,.013),5),(3,760,1860,73,(.013,.007,.010),(.005,.004,.006),8)):
            def m(c):
                g=ridge(c,yb,18,sd,fill=n>3);r=random.Random(sd);front=lerp(600+h*.3,h*.16,sm(s/HT)**.9)
                for d in(-1,1):
                    for i in range(n):x=540-d*(front+i*h*.40+r.random()*h*.12);warrior(c,x,g(x)+4,h*(.95+.1*r.random()),d,run(2*pi*T/.6*.9+i*2.1+d),T+i,('sword','spear','sword')[i%3] if d>0 else ('spear','sword')[i%2],True,.6,d>0)
            f.draw(m,c0,c1,y=(yb-h,yb),rim=(1.6,.56,.18),rw=rw,tex=.4,ts=.05);f.fog((.6,.19,.08),.32 if n>3 else 0,yb+10,80,s*.3,sd)
        f.draw(lambda c:ridge(c,1856,18,73),(.010,.005,.007))
        g=np.random.default_rng(4);n=24;p=(T*1.3+g.random(n))%1;f.puffs(np.stack([g.random(n)*1080,1860-200*p,60+150*p]+[np.full(n,q) for q in(.32,.10,.05)]+[.4*(1-p),g.random(n)*40],1))
        f.embers(110,91,al=1.2);f.shake(4+7*sm(s/HT)+5*kick(T));f.zoom=max(f.zoom,1.02+.10*sm(s/HT));f.rays=.7
    else:
        u=s-HT;war(f,sy=960,hy=1500,size=0,mv=s*.2,cover=.75,mid=(.20,.05,.04),hor=(.55,.17,.07));f.fog((.35,.10,.05),.5,1300,400,s*.4,5);i=int(u/.6);v=u-i*.6;X,Y=540+(-1)**i*50,900+40*(i%2);rec=1-exp(-v/.10);sg=(-1)**i
        def bl(q,part):
            def d(c,side=0):
                ang=lerp(.0,.10,rec)*q;a=pi-q*(.72+ang+.06*sg);L=1350;o=(X-sin(a)*L*.62+q*rec*-34,Y-cos(a)*L*.62+rec*12);c.translate(*o);c.scale(L,L);
                if side==0:sword(c,(0,0),a,1.0,.040)
                else:
                    r=lambda k,z:(k*sin(a)+z*cos(a),k*cos(a)-z*sin(a));poly(c,[r(.065,0),r(.99,0),r(.9,side*.028),r(.065,side*.039)])
            return d
        for q,c0 in((1,(.10,.055,.045)),(-1,(.075,.05,.055))):
            f.draw(bl(q,0),c0,tuple(v*.35 for v in c0),y=(200,1600),rim=(1.8,.8,.35),rw=9,tex=.35,ts=.012,light=(X,Y));f.draw(lambda c:bl(q,0)(c,1),(.30,.15,.10),(.07,.03,.03),y=(300,1500),al=.8,tex=.35,ts=.008)
        for j in range(5):
            t0=36.09+HT+j*.6;xx,yy=540+(-1)**j*50,900+40*(j%2);f.burst(xx,yy,t0,260,j,(5,2.4,.8),1900,1500,.75,2.8);f.burst(xx,yy,t0,60,j+30,(3,1.2,.3),900,700,1.2,4.)
        q=exp(-v/.07);f.sparks([[X,Y,0,0,70,7*q,4*q,1.8*q],[X,Y,0,0,260,1.2*q,.5*q,.14*q],[X-420*q,Y,840*q,0,7,3*q,1.7*q,.7*q]]);f.embers(120,95,wind=200,al=1.3)
        f.light=(X,Y);f.rays=.6;f.shake(22*exp(-v/.13));f.zoom=max(f.zoom,1.05+.05*exp(-v/.1));f.ca=.0025+.03*exp(-v/.1);q=dec(u,0,.12);f.fl=(.9*q,.5*q,.25*q);f.expo=1.1
def bolt(c,a,b,sd,w=4,br=1):
    r=random.Random(sd);p=[a,b];amp=hypot(b[0]-a[0],b[1]-a[1])*.13
    for _ in range(6):
        q=[]
        for u,v in zip(p,p[1:]):q+=[u,((u[0]+v[0])/2+(r.random()-.5)*amp*2,(u[1]+v[1])/2+(r.random()-.5)*amp*.7)]
        p=q+[p[-1]];amp*=.52
    c.set_line_width(w);c.set_line_join(1);c.move_to(*p[0]);[c.line_to(*k) for k in p[1:]];c.stroke()
    for i in range(br):
        k=r.randrange(8,45);o=p[k];bolt(c,o,(o[0]+(r.random()-.5)*520,o[1]+160+260*r.random()),sd*7+i+1,w*.45,0)
def hero(c,x,y,h,t,up_=1.,part=None):
    """hero dari belakang, pedang dijulang"""
    part=part or (lambda n:None);c.save();c.translate(x,y);c.scale(h,h)
    for s in(-1,1):limb(c,(s*.06,-.47),(s*.115,-.25),.066,.05);limb(c,(s*.115,-.25),(s*.14,-.03),.048,.036);limb(c,(s*.14,-.02),(s*.17,-.005),.032,.022)
    part('kaki');sh=(.14,-.80);e=(lerp(.22,.25,up_),lerp(-.66,-.95,up_));hd=(lerp(.27,.205,up_),lerp(-.52,-1.13,up_));a=lerp(.35,pi-.10,up_);tip=sword(c,hd,a,.66,.024);limb(c,sh,e,.055,.045);limb(c,e,hd,.044,.034);c.arc(*hd,.036,0,2*pi);c.fill();part('lengan')
    limb(c,(-.14,-.79),(-.235,-.62),.055,.042);limb(c,(-.235,-.62),(-.25,-.47),.042,.034);c.arc(-.27,-.46,.155,0,2*pi);c.fill();part('perisai')
    blob(c,[(-.16,-.80),(0,-.85),(.16,-.80),(.13,-.6),(.09,-.46),(.12,-.36),(-.12,-.36),(-.09,-.46),(-.13,-.6)])
    n=9;A=[];B=[]
    for i in range(n):
        u=i/(n-1);w=sin(t*4-u*4)*.05*u;A.append((-.15-.10*u+w*.6,-.81+.70*u));B.append((.15+.36*u**1.4+w*1.6,-.81+.66*u-.05*u*sin(t*3)))
    z=[(lerp(A[-1][0],B[-1][0],k/11),lerp(A[-1][1],B[-1][1],k/11)+(.05 if k%2 else -.012)+.015*sin(t*6+k)) for k in range(1,11)];poly(c,A+z+B[::-1]);part('jubah')
    for q in(.25,.5,.75):
        L=[(lerp(A[i][0],B[i][0],q),lerp(A[i][1],B[i][1],q)) for i in range(1,n)];taper(c,L,[.001]+[.008]*(n-3)+[.002],4);part('lipat')
    for s in(-1,1):blob(c,[(s*.08,-.83),(s*.17,-.83),(s*.225,-.75),(s*.20,-.67),(s*.11,-.71)])
    part('bahu');limb(c,(0,-.84),(0,-.89),.05,.05);blob(c,[(-.074,-.87),(-.078,-.96),(-.045,-1.025),(0,-1.04),(.045,-1.025),(.078,-.96),(.074,-.87),(0,-.835)]);part('kepala')
    w=sin(t*5)*.02;blob(c,[(-.018,-1.02),(-.03,-1.11),(.0,-1.14),(.05,-1.11),(.12+w,-1.0),(.15+w*2,-.86),(.09+w,-.92),(.03,-1.0)]);part('jambul');o=c.user_to_device(*tip);c.restore();return o
def s10(f,s):  # naga muncul
    T=f.t;war(f,top=(.016,.012,.03),mid=(.085,.03,.05),hor=(.75,.22,.08),sun=(1.9,.66,.2),dark=(.028,.017,.028),sy=900,sx=560,hy=1330,size=.0,cover=.8,mv=s*.12,scale=1.2)
    g=np.random.default_rng(12);L=sum(dec(s,k,.10)*v for k,v in((0,1),(.12,.8),(1.2,.7),(2.4,.9),(2.55,.6),(3.6,.8)))
    if L>.03:
        j=int(s/1.2);f.glow(lambda c:bolt(c,(200+680*((j*37)%10)/10,-20),(300+480*((j*53)%10)/10,1250),j+5,5,3),(2.4*L,1.9*L,2.2*L));f.fl=(.10*L,.07*L,.10*L)
    f.draw(lambda c:city(c,540,1345,.62,.42),(.13,.045,.045),(.24,.075,.045),y=(1000,1350),rim=(.8,.27,.1),rw=4);f.draw(lambda c:ridge(c,1352,26,39),(.17,.055,.045),(.24,.075,.045),y=(1300,1450));f.fog((.55,.17,.07),.45,1360,110,s*.2,3)
    a=sm(s/1.3);S=lerp(300,545,a)+12*s;y=lerp(560,800,a)+22*sin(T*3.9);fp_=sin(T*2*pi/1.2+.6);jw=.15+.85*sm((s-2.0)/.35)*(1-sm((s-4.5)/.3))
    m,ey=f.rigged(lambda c,p:dragon(c,570,y,S,T,fp_,jw,p),(.022,.010,.014),(.040,.014,.014),y=(300,1300),rim=(1.7,.58,.19),rw=6,tex=1.1,ts=.035,light=(560,1050))
    f.sparks([[ey[0],ey[1],0,0,5,6,2.6,.5],[ey[0],ey[1],0,0,20,1.0,.3,.05]])
    fire=sm((s-2.35)/.2)*(1-sm((s-4.35)/.4))
    if fire>0:
        n=420;p=(T*2.0+g.random(n))%1;tx,ty=250,1480;dx,dy=tx-m[0],ty-m[1];sp=(g.random(n)-.5)*2;w=p*150*sp;x=m[0]+dx*p+w*.9;yy=m[1]+dy*p**1.12+w*-.35;k=fire*(1-p)**.7;f.sparks(np.stack([x,yy,-dx*.05+0*p,-dy*.05+0*p,8+42*p*(.4+g.random(n)),.42*k+.02,.135*k*(1-.55*p),.04*k*(1-p)],1))
        n=70;p=(T*1.2+g.random(n))%1;f.sparks(np.stack([tx+(g.random(n)-.5)*620*(.4+p),1500-190*p*g.random(n),0*p,26+0*p,20*(1-p)+5,.8*fire*(1-p),.25*fire*(1-p),.03*fire*(1-p)],1));f.fl=(f.fl[0]+.05*fire,f.fl[1]+.015*fire,f.fl[2])
    f.fog((.30,.09,.05),.4,1500,120,s*.3,6)
    def fr(c):
        gg=ridge(c,1600,30,83);r=random.Random(8)
        for i in range(13):x=(i+.5*r.random())*W/12-30;warrior(c,x,gg(x)+5,230*(.95+.1*r.random()),1 if x<560 else -1,dict(ST,aR=1.9+.2*sin(T*4+i),lean=-.08),T+i,('spear','sword')[i%2],True,.4)
    f.draw(fr,(.022,.010,.013),(.010,.006,.009),y=(1350,1650),rim=(1.3,.46,.16),rw=4)
    f.draw(lambda c:ridge(c,1790,36,84),(.006,.004,.006),tex=.4);f.embers(150,101,wind=140,al=1.3,r=(1.4,5))
    f.text(['LEGENDA','BERPERANG'],330,100,sm((s-.25)/.2)*(1-sm((s-2.0)/.3)),'Cinzel900',.10,sc=1+.3*exp(-max(0,s-.25)/.1)+.012*s,col=((1.9,1.3,.7),(1.1,.45,.12)))
    q=dec(s,0,.2);f.fl=(f.fl[0]+.7*q,f.fl[1]+.32*q,f.fl[2]+.14*q);f.shake(20*dec(s,0,.4)+9*fire+5*kick(T));f.zoom=max(f.zoom,1.02+.01*s);f.light=(560,1080);f.rays=.6;f.expo=1.12
def s11(f,s):  # hero menjulang pedang, kilat, naga berkecai
    T=f.t;ST_=2.4;hit=s>=ST_;ch=sm(s/ST_)
    war(f,top=(.014,.013,.035),mid=(.06,.032,.065),hor=(.60,.20,.10),sun=(1.7,.62,.22),dark=(.026,.019,.034),sy=1130,sx=540,hy=1400,size=0,cover=.85,mv=s*.14,scale=1.2)
    y=505+14*sin(T*3.9)-40*sm((s-ST_)/2);dis=sm((s-ST_-.35)/1.3)
    if dis<1:
        m,ey=f.rigged(lambda c,p:dragon(c,560,y,(500+14*s),T,sin(T*2*pi/1.2+.6),.9,p,.1),(.060,.030,.042),(.10,.040,.040),y=(200,1000),rim=(1.7+3*dec(s,ST_,.5),.60+2*dec(s,ST_,.5),.22+1.9*dec(s,ST_,.5)),rw=6,tex=.35,ts=.035,al=1-dis,light=(540,1150));k=1-dis;f.sparks([[ey[0],ey[1],0,0,5,6*k,2.6*k,.5*k],[ey[0],ey[1],0,0,20,k,.3*k,.05*k]])
    f.fog((.42,.17,.12),.30,1000,260,s*.25,8);f.fog((.38,.14,.10),.42,1440,150,s*.3,3)
    f.draw(lambda c:debris(c,ridge(c,1500,26,93),14,14,160),(.035,.015,.018),(.018,.009,.013),y=(1350,1600),rim=(1.1,.4,.15),rw=4)
    def rock(c):poly(c,[(150,1930),(230,1800),(330,1770),(390,1715),(520,1700),(640,1702),(730,1735),(800,1800),(900,1830),(980,1930)])
    f.draw(rock,(.016,.010,.014),(.005,.004,.007),y=(1690,1930),rim=(.5,.19,.08),rw=5,tex=.8,ts=.03)
    e=dec(s,ST_,.5);cr=(1.5+2.6*e,.56+2.6*e,.22+3.2*e)
    tip=f.rigged(lambda c,p:hero(c,545,1722,720,T,sm((s-.15)/1.1),p),(.020,.013,.020),(.008,.006,.010),y=(700,1750),rim=cr,rw=8,tex=.7,ts=.045,light=(560,1000) if not hit else (680,650))
    el=ch*(.6+.4*sin(T*37))
    if not hit:
        for i in range(3):f.glow(lambda c:bolt(c,tip,(tip[0]+120*sin(T*9+i*2),tip[1]+130*cos(T*7+i*2.4)),int(T*15)+i*31,2.4,0),(1.2*el,1.5*el,2.4*el))
        f.sparks([[*tip,0,0,14+20*ch,2*el,2.4*el,3.6*el]])
        for k in(1.2,1.8):
            q=dec(s,k,.09)
            if q>.03:f.glow(lambda c:bolt(c,(150 if k<1.5 else 930,-20),(90 if k<1.5 else 1000,1300),int(k*10),5,3),(1.8*q,1.8*q,2.6*q));f.fl=(.07*q,.07*q,.11*q)
    else:
        u=s-ST_;q=max(exp(-u/.45),.55*max(0,sin(T*40))*(u<1.0));
        if q>.02:
            for i in range(3):f.glow(lambda c:bolt(c,(tip[0]+(i-1)*190,-30),tip,int(T*18)+i*17,8-2*i,3),(2.6*q,2.9*q,4.2*q))
            f.glow(lambda c:bolt(c,tip,(560,y),int(T*18)+99,9,3),(2.6*q,2.7*q,3.8*q));f.sparks([[*tip,0,0,80,5*q,5.5*q,8*q]])
        f.burst(560,y,45.69+ST_,900,7,(4.2,1.5,.35),1500,160,2.3,3.4,drag=2.2);f.burst(560,y,45.69+ST_+.6,700,8,(3.6,1.2,.25),1000,60,2.2,3.,drag=1.8)
        for i in range(3):f.dust(560,y+60,45.69+ST_+.15+i*.25,16,i,(.55,.2,.11),460,380,230,2.3,.55)
        q=dec(u,0,.16);f.fl=(1.0*q,1.0*q,1.25*q);f.shake(30*exp(-u/.4))
    f.embers(150,111,wind=90,al=1.2,r=(1.4,5));f.shake(3+5*kick(T));f.light=(560,1100) if not hit else (560,y);f.rays=.45;f.zoom=max(f.zoom,1.10-.03*ch+.02*max(0,s-ST_));f.expo=1.15
def gold(f,**k):
    a=dict(top=(.13,.16,.30),mid=(.52,.36,.34),hor=(.95,.50,.24),sun=(1.5,.78,.32),dark=(.24,.17,.21),hy=1270,sx=540,sy=1010,size=.10,cover=.5,scale=1.,mv=f.t*.03);a.update(k);f.sky(**a)
KS=.76
def s12(f,s):  # kota bangkit semula
    T=f.t;R=sm(s/3.6);gold(f,sy=1130-170*R,sx=540);f.draw(lambda c:ridge(c,1260,60,3,s*10),(.72,.42,.27),(.5,.29,.22),y=(1180,1400));f.fog((.9,.48,.26),.35,1270,110,s*.08,3)
    rk=[1,3,0,2,4,3,0,2,1];gr=[]
    for i in range(9):u=(s-.6*rk[i])/.75;gr.append(0 if u<=0 else min(1.,1-(1-min(u,1))**3)*(1+.03*sin(min(u,1)*pi)))
    f.draw(lambda c:city(c,540,1300,KS,.42),(.20,.11,.12),(.42,.23,.17),y=(800,1320),rim=(1.1,.6,.28),rw=5,tex=.5,al=1-sm((s-3)/1))
    f.draw(lambda c:city(c,540,1300,KS,0,gr,5,T),(.10,.058,.075),(.40,.22,.16),y=(450,1320),rim=(1.5,.75,.3),rw=7,tex=.22,ts=.03)
    def win(c):
        r=random.Random(3)
        for i,(dx,w,h,sp) in enumerate(TW):
            if gr[i]>.98:
                for k in range(int(h/95)):
                    if r.random()<.75:c.rectangle(540+(dx+(r.random()-.5)*w*.5)*KS-3,1300-(120+k*82)*KS,6,15)
        c.fill()
    f.glow(win,(2.4,1.2,.4))
    for i in range(9):
        t0=50.49+.6*rk[i];f.dust(540+TW[i][0]*KS,1290,t0,8,i,(.85,.52,.33),130,190,110,1.7,.6)
    f.fog((.75,.38,.21),.5,1330,100,s*.12,5)
    def crowd(n,h,yb,sd,up_):
        def m(c):
            g=ridge(c,yb,16,sd);r=random.Random(sd)
            for i in range(n):x=(i+.4*r.random())*(W+80)/n-40;guard(c,x,g(x)+6,h*(.95+.1*r.random()),True,0,up_*max(0,beat(T-.03*r.random())))
        return m
    f.draw(crowd(22,130,1440,31,.8),(.16,.085,.08),(.09,.05,.055),y=(1300,1450),rim=(1.6,.85,.36),rw=3);f.fog((.7,.38,.24),.35,1470,80,s*.15,7);f.draw(crowd(10,300,1640,32,.8),(.045,.026,.032),(.02,.013,.018),y=(1330,1660),rim=(1.7,.9,.38),rw=5,tex=.5)
    f.fog((.36,.18,.14),.35,1690,90,s*.2,8)
    def ban(c):
        for x,d in((62,1),(1018,-1)):
            c.save();c.translate(x,1960);c.scale(900,900);limb(c,(0,0),(0,-1.28),.011,.010);poly(c,[(-.022,-1.27),(0,-1.39),(.022,-1.27)]);flag(c,0,-1.24,.235,.46,T*.9+x,d);c.restore()
    f.draw(ban,(.10,.018,.022),(.03,.008,.012),y=(700,1800),rim=(1.6,.8,.34),rw=6,tex=.6,ts=.02);f.draw(lambda c:birds(c,T,14,8,540,560,330,1.1),(.16,.10,.12))
    f.embers(90,121,(2.4,1.3,.45),wind=60);f.text(['DARI ABU','KITA KEMBALI'],235,84,sm((s-.8)/.5)*(1-sm((s-4.35)/.4)),sc=.97+.012*s,sh=.8)
    q=dec(s,0,.25);f.fl=(.9*q,.62*q,.36*q);f.shake(16*dec(s,0,.35)+5*kick(T));f.rays=.6;f.zoom=max(f.zoom,1.10-.016*s);f.expo=.92;f.vig=.45
def s13(f,s):  # gendang bersinar, tajuk
    T=f.t;k=kick(T);b=beat(T)*(1 if s<3.9 else 0);h=.9+.8*b;m=drumshot(f,1.16-.022*s+.008*b,540,1215,(1.05,.76,.56),h,0);f.light=(470,760)
    f.fog((.55,.33,.2),.28,1560,260,s*.1,4)
    for i in range(7):
        q=m((815,285));t0=55.29+i*.6;f.burst(q[0],q[1],t0,130,i,(2.2,1.2,.45),620,900,1.1,2.2,(-pi*.8,-pi*.2),1.2,300,75);f.dust(q[0],q[1]+8,t0,8,i,(.6,.4,.26),230,130,95,1.3,.35)
    f.embers(130,131,(2.8,1.3,.4),wind=50,al=1.1);a=sm((s-.05)/.25)
    z=1+.35*exp(-max(0,s-.05)/.12)+.008*s;G=((1.7,1.2,.68),(1.0,.46,.14))
    f.text([('RISE',190)],345,190,a,'Cinzel900',.10,sc=z,col=G,sh=.95);a2=sm((s-.65)/.25);f.text([('OF THE',52)],425,52,a2,'Cinzel700',.42,col=G);f.text([('FALLEN',128),('EMPIRE',128)],560,128,a2,'Cinzel900',.10,1.05,sc=1+.25*exp(-max(0,s-.65)/.12)+.006*s,col=G,sh=.95)
    f.text([('DAWNONSET7',38)],775,38,sm((s-1.8)/.6),'Cinzel500',.45,col=((.045,.025,.04),(.045,.025,.04)),sh=0)
    q=dec(s,0,.2);f.fl=(.6*q,.4*q,.2*q);f.shake(10*dec(s,0,.3)+5*k);f.rays=0;f.expo=1.12*(1-sm((s-4.05)/.85));f.vig=.7
SC=[(0,s1),(4.89,s2),(9.69,s3),(14.49,s4),(19.29,s5),(21.69,s6),(26.49,s7),(31.29,s8),(36.09,s9),(40.89,s10),(45.69,s11),(50.49,s12),(55.29,s13)]
ST0=[int(round(a*FPS)) for a,_ in SC]+[NF]
def frame(n):
    i=max(k for k in range(len(SC)) if ST0[k]<=n);t=n/FPS;f=F(t);SC[i][1](f,max(0.,t-SC[i][0]));return f.done()
if __name__=='__main__':
    cv2.setNumThreads(1)
    if sys.argv[1]=='sheet':
        o=[cv2.resize(frame(int(float(a)*FPS)),(540,960),interpolation=cv2.INTER_AREA) for a in sys.argv[3:]];c=min(4,len(o));o+=[o[0]*0]*(-len(o)%c)
        cv2.imwrite(sys.argv[2],cv2.cvtColor(np.vstack([np.hstack(o[i:i+c]) for i in range(0,len(o),c)]),cv2.COLOR_RGB2BGR),[1,90])
    elif sys.argv[1]=='list':print(len(SC))
    else:
        i=int(sys.argv[2]);out=sys.argv[3];p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','14M','-bufsize','28M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360',out+'.tmp.mp4'],stdin=subprocess.PIPE)
        for n in range(ST0[i],ST0[i+1]):p.stdin.write(frame(n).tobytes())
        p.stdin.close();sys.exit(1) if p.wait() else os.rename(out+'.tmp.mp4',out)
