"""Watak dan objek siluet: pahlawan, kuda, naga, kota. Semua dilukis dengan cairo ke topeng A8."""
import cairocffi as C, numpy as np, random
from math import sin,cos,pi,hypot,atan2,radians
def lerp(a,b,u):return a+(b-a)*u
def cl(x):return 0. if x<0 else 1. if x>1 else x
def sm(x):x=cl(x);return x*x*(3-2*x)
def P(p,a,L):return (p[0]+L*sin(a),p[1]+L*cos(a))      # 0 = ke bawah, + = ke depan
def limb(c,a,b,ra,rb):
    t=atan2(b[1]-a[1],b[0]-a[0]);c.new_path();c.arc(a[0],a[1],ra,t+pi/2,t+3*pi/2);c.arc(b[0],b[1],rb,t-pi/2,t+pi/2);c.close_path();c.fill()
def poly(c,p):
    c.new_path();c.move_to(*p[0])
    for q in p[1:]:c.line_to(*q)
    c.close_path();c.fill()
def curve(c,p,closed=True,start=True):
    n=len(p)
    if start:c.move_to(*p[0])
    for i in range(n if closed else n-1):
        g=(lambda k:p[k%n]) if closed else (lambda k:p[min(max(k,0),n-1)])
        a,b,d,e=g(i-1),g(i),g(i+1),g(i+2)
        c.curve_to(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])
def blob(c,p):c.new_path();curve(c,p);c.close_path();c.fill()
def taper(c,p,w,k=8):
    n=len(p);S=[]
    for i in range(n-1):
        a,b,d,e=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,n-1)]
        for j in range(k+(i==n-2)):
            u=j/k;f=lambda q:.5*(2*b[q]+(d[q]-a[q])*u+(2*a[q]-5*b[q]+4*d[q]-e[q])*u*u+(3*b[q]-a[q]-3*d[q]+e[q])*u**3)
            S.append((f(0),f(1),lerp(w[i],w[i+1],u)))
    L=[];R=[]
    for i,(x,y,r) in enumerate(S):
        x0,y0,_=S[max(i-1,0)];x1,y1,_=S[min(i+1,len(S)-1)];d=hypot(x1-x0,y1-y0)+1e-9;nx,ny=-(y1-y0)/d*r,(x1-x0)/d*r
        L.append((x+nx,y+ny));R.append((x-nx,y-ny))
    poly(c,L+R[::-1]);c.arc(S[0][0],S[0][1],S[0][2],0,2*pi);c.fill();return S
def sword(c,p,a,L,w=.022):
    """p = genggaman, a = arah bilah"""
    q=lambda s,o:(p[0]+s*sin(a)+o*cos(a),p[1]+s*cos(a)-o*sin(a))
    limb(c,q(-.075,0),q(.05,0),.011,.011);c.arc(*q(-.09,0),.02,0,2*pi);c.fill()
    limb(c,q(.055,-.075),q(.055,.075),.011,.011)
    poly(c,[q(.06,-w),q(L*.9,-w*.72),q(L,0),q(L*.9,w*.72),q(.06,w)]);return q(L,0)
def flag(c,x,y,L,h,t,s=1,torn=True):
    """bendera dari tiang (x,y) berkibar ke arah s"""
    T=[];B=[];n=9
    for i in range(n+1):
        u=i/n;w=sin(t*5-u*5.5)*.075*L*u**.7;T.append((x+s*L*u,y+w+.10*L*u));B.append((x+s*L*u*(.97),y+h*(1-.12*u)+w*1.1+.10*L*u))
    if torn:
        T[-1]=(T[-1][0]+.05*L*s,T[-1][1]);m=(x+s*L*.70,(T[-2][1]+B[-2][1])/2);poly(c,T+[m]+B[::-1])
    else:poly(c,T+B[::-1])
def helm(c,x,y,r,a=0,plume=True,t=0):
    c.save();c.translate(x,y);c.rotate(a)
    blob(c,[(-r*.95,r*.1),(-r*.8,-r*.75),(0,-r*1.12),(r*.8,-r*.72),(r*1.02,-.05*r),(r*.98,r*.5),(r*.72,r*1.15),(r*.25,r*1.05),(-r*.3,r*1.1),(-r*1.15,r*1.25)])
    limb(c,(r*.85,-r*.1),(r*1.12,r*.45),r*.12,r*.08)
    if plume:
        w=sin(t*4)*.15*r
        blob(c,[(r*.55,-r*1.05),(r*.35,-r*1.75),(-r*.5,-r*2.0),(-r*1.45,-r*1.35+w),(-r*2.0,r*.1+w*2),(-r*2.15,r*1.2+w*3),(-r*1.45,r*.35+w),(-r*.95,-r*.6),(0,-r*1.1)])
    c.restore()
def walk(p):
    a=.45*sin(p);b=.45*sin(p+pi);return dict(lean=.07,tL=a,kL=.12+.6*max(0,cos(p)),tR=b,kR=.12+.6*max(0,cos(p+pi)),aL=-.35*sin(p),eL=.5,aR=.35,eR=1.15,w=pi-.08)
def run(p,A=.85):
    a=A*sin(p)+.15;b=A*sin(p+pi)+.15;return dict(lean=.33,tL=a,kL=.3+1.2*max(0,cos(p)),tR=b,kR=.3+1.2*max(0,cos(p+pi)),aL=.9,eL=1.0,aR=2.0+.35*sin(p),eR=.7,w=2.3+.2*sin(p))
def mix(a,b,u):return {k:lerp(a[k],b[k],u) for k in a}
def warrior(c,x,y,h,d,q,t=0,weapon='spear',shield=True,cape=.5,plume=True,part=None,wind=1.):
    """part(nama) dipanggil selepas setiap bahagian supaya watak besar boleh dicahaya berlapis"""
    part=part or (lambda n:None)
    hip=(0,0);l=q['lean'];nk=(.30*sin(l),-.30*cos(l));sh=(.25*sin(l),-.25*cos(l))
    def leg(T,K):k=P(hip,T,.25);return k,P(k,T-K,.25)
    kL,fL=leg(q['tL'],q['kL']);kR,fR=leg(q['tR'],q['kR']);g=max(fL[1],fR[1])+.02
    c.save();c.translate(x,y);c.scale(h*d,h);c.translate(0,-g)
    def dl(k,f,T,K):
        limb(c,hip,k,.062,.043);limb(c,k,f,.044,.030);a=T-K
        limb(c,(f[0]-.01,f[1]),(f[0]+.075*cos(a*.6),f[1]+.008-.075*sin(a*.6)*-.0),.026,.017);c.arc(k[0],k[1],.05,0,2*pi);c.fill()
    # lengan belakang + perisai
    e1=P(sh,q['aL'],.17);h1=P(e1,q['aL']+q['eL'],.16)
    dl(kL,fL,q['tL'],q['kL']);limb(c,sh,e1,.045,.036);limb(c,e1,h1,.036,.027);part('belakang')
    if cape:
        n=7;A=[];B=[]
        for i in range(n):
            u=i/(n-1);w=sin(t*4.2*wind-u*4)*.07*u*wind;ang=-(.10+cape*u*.55)
            px=sh[0]-.05+(-.06-cape*.62*u)*u**.8+w*.4;py=sh[1]-.02+.56*u*(1-.45*cape*u)+w
            A.append((px,py));B.append((px+.10+.16*u,py+.015+.05*u))
        zz=[(lerp(A[-1][0],B[-1][0],k/6),lerp(A[-1][1],B[-1][1],k/6)+(.035 if k%2 else -.01)) for k in range(1,6)]
        poly(c,A+zz+B[::-1]);part('jubah')
    dl(kR,fR,q['tR'],q['kR']);part('kaki')
    c.save();c.rotate(l)
    blob(c,[(-.085,-.29),(.02,-.315),(.10,-.27),(.115,-.18),(.075,-.05),(.085,.02),(-.075,.02),(-.07,-.06),(-.10,-.17)])
    c.restore()
    m=(q['tL']+q['tR'])*.18
    poly(c,[(-.085,-.05),(.09,-.05),(.135+m+abs(q['tL'])*.05,.15),(.07+m,.17),(.02+m,.145),(-.03+m,.175),(-.115+m-abs(q['tR'])*.03,.145)])
    limb(c,nk,(nk[0]+.02,nk[1]-.05),.035,.035);part('badan')
    hd=(nk[0]+.035+.05*sin(l),nk[1]-.095);helm(c,*hd,.066,l*.35,plume,t);part('kepala')
    e2=P(sh,q['aR'],.17);h2=P(e2,q['aR']+q['eR'],.16);tip=None
    if weapon=='sword':tip=sword(c,h2,q['w'],.62)
    elif weapon in('spear','lance'):
        a=q['w'];b=P(h2,a,.95);limb(c,P(h2,a+pi,.55),b,.010,.009);poly(c,[P(b,a+pi/2,.026),P(b,a,.15),P(b,a-pi/2,.026),P(b,a+pi,.03)])
    elif weapon=='banner':
        a=q['w'];b=P(h2,a,1.25);limb(c,P(h2,a+pi,.5),b,.013,.011);poly(c,[P(b,a+pi/2,.03),P(b,a,.13),P(b,a-pi/2,.03)]);flag(c,b[0],b[1]+.03,.62,.42,t*1.2+x*.01,-1)
    limb(c,sh,e2,.048,.038);limb(c,e2,h2,.038,.030);c.arc(*h2,.034,0,2*pi);c.fill()
    blob(c,[(sh[0]-.075,sh[1]+.05),(sh[0]-.06,sh[1]-.05),(sh[0]+.02,sh[1]-.075),(sh[0]+.085,sh[1]-.02),(sh[0]+.08,sh[1]+.06),(sh[0],sh[1]+.045)]);part('lengan')
    if shield:
        s=lerp(sh[0],h1[0],.8)+.03,lerp(sh[1],h1[1],.75);c.save();c.translate(*s);c.scale(.62,1);c.arc(0,0,.165,0,2*pi);c.fill();c.restore();part('perisai')
    o=c.user_to_device(*hd);tp=c.user_to_device(*tip) if tip else None;c.restore();return o,tp
def guard(c,x,y,h,wep=True,t=0,up=0,seed=0):
    """pengawal menghadap kamera; pulangkan kedudukan mata"""
    c.save();c.translate(x,y);c.scale(h,h)
    for s in(-1,1):limb(c,(s*.055,-.45),(s*.085,-.24),.06,.045);limb(c,(s*.085,-.24),(s*.09,-.02),.045,.034);limb(c,(s*.09,-.015),(s*.115,-.012),.03,.024)
    poly(c,[(-.17,-.78),(.17,-.78),(.24,-.12),(.17,-.16),(.12,-.10),(-.12,-.10),(-.17,-.16),(-.24,-.12)])
    blob(c,[(-.15,-.80),(0,-.835),(.15,-.80),(.13,-.62),(.095,-.46),(.13,-.30),(-.13,-.30),(-.095,-.46),(-.13,-.62)])
    for s in(-1,1):blob(c,[(s*.09,-.82),(s*.17,-.81),(s*.215,-.72),(s*.19,-.66),(s*.11,-.70)]);limb(c,(s*.18,-.72),(s*.2,-.55),.045,.036)
    if wep:
        k=up*.22;limb(c,(.2,-.55),(.225,-.60-k),.036,.03);limb(c,(.235,.0-k),(.235,-1.28-k),.0095,.0085);poly(c,[(.208,-1.27-k),(.235,-1.43-k),(.262,-1.27-k),(.235,-1.24-k)])
    limb(c,(0,-.83),(0,-.88),.045,.045)
    blob(c,[(-.066,-.88),(-.07,-.96),(-.04,-1.015),(0,-1.028),(.04,-1.015),(.07,-.96),(.066,-.88),(.045,-.835),(0,-.822),(-.045,-.835)])
    blob(c,[(-.014,-1.0),(-.02,-1.10),(0,-1.125),(.02,-1.10),(.014,-1.0)])
    c.arc(-.10,-.52,.155,0,2*pi);c.fill()
    e=[c.user_to_device(s*.026,-.925) for s in(-1,1)];c.restore();return e
def horse(c,x,y,L,p,t=0,rider=True,weapon='lance',part=None,d=1,cape=.8,lean=.35,rear=0):
    """kuda berlari; p = fasa langkah"""
    part=part or (lambda n:None);b=.035*sin(p+.6);c.save();c.translate(x,y);c.scale(L*d,L);c.translate(0,-.74+b);c.rotate(-.05*sin(p)-rear)
    def fl(ph,far):
        a=.95*sin(ph)+.12;k=.15+1.5*max(0,cos(ph))**1.3;s=(.33,.03);u=P(s,a,.27);v=P(u,a-k,.25);w=P(v,a-k-.35-.5*max(0,cos(ph)),.09)
        limb(c,s,u,.085,.043);limb(c,u,v,.040,.024);limb(c,v,w,.025,.034)
    def hl(ph):
        a=.85*sin(ph)-.05;s=(-.37,.0);u=P(s,a+.45,.29);v=P(u,a-.75-.55*max(0,cos(ph)),.24);w0=a-.05-.35*max(0,cos(ph));z=P(v,w0,.24);w=P(z,w0-.45,.08)
        limb(c,s,u,.125,.062);limb(c,u,v,.055,.033);limb(c,v,z,.030,.023);limb(c,z,w,.024,.033)
    fl(p+.75,1);hl(p+3.6+.6);part('jauh')
    w=sin(t*7)*.05
    taper(c,[(-.50,-.12),(-.66,-.20+w*.5),(-.86,-.13+w),(-1.05,.02-w)],[.035,.07,.065,.008])
    blob(c,[(-.52,-.02),(-.47,-.16),(-.30,-.20),(-.08,-.155),(.14,-.185),(.30,-.25),(.47,-.18),(.50,.02),(.38,.15),(.12,.17),(-.12,.13),(-.30,.10),(-.46,.12)])
    n=.06*sin(p+1)
    blob(c,[(.20,-.20),(.36,-.38),(.52,-.56+n),(.63,-.665+n),(.70,-.65+n),(.70,-.52+n),(.62,-.40+n),(.55,-.22),(.50,-.02),(.34,.02)])
    blob(c,[(.60,-.66+n),(.66,-.70+n),(.76,-.655+n),(.92,-.52+n),(.975,-.46+n),(.965,-.40+n),(.90,-.385+n),(.80,-.44+n),(.70,-.47+n),(.62,-.52+n)])
    poly(c,[(.615,-.66+n),(.625,-.775+n),(.68,-.68+n)])
    blob(c,[(.64,-.70+n),(.50,-.68+n+w*.5),(.34,-.56+w),(.18,-.42+w),(.16,-.30),(.34,-.36),(.50,-.52+n)]);part('kuda')
    fl(p,0);hl(p+3.6);part('dekat')
    if rider:
        c.translate(-.02,-.17);l=lean;sh=(.33*sin(l),-.33*cos(l))
        if cape:
            A=[];B=[]
            for i in range(8):
                u=i/7;ww=sin(t*7-u*4.5)*.07*u;A.append((sh[0]-.04-cape*.75*u,sh[1]-.03+.18*u+ww));B.append((sh[0]-.02-cape*.68*u,sh[1]+.16+.30*u**.8+ww*1.2))
            poly(c,A+B[::-1]);part('jubah')
        limb(c,(0,0),(.17,.13),.07,.05);limb(c,(.17,.13),(.10,.34),.045,.032);limb(c,(.10,.35),(.17,.36),.027,.018)
        c.save();c.rotate(l);blob(c,[(-.09,-.34),(.02,-.37),(.11,-.32),(.12,-.2),(.085,.02),(-.085,.02),(-.10,-.2)]);c.restore()
        helm(c,sh[0]+.08,sh[1]-.13,.072,l*.3,True,t);part('penunggang')
        a=1.15;e=P(sh,a-.9,.17);hh=P(e,a+.5,.16);wa={'lance':1.72,'sword':2.55,'banner':3.0}[weapon]
        if weapon=='sword':sword(c,P(P(sh,2.1,.18),2.7,.16),2.35+.15*sin(p),.66);limb(c,sh,P(sh,2.1,.18),.05,.04);limb(c,P(sh,2.1,.18),P(P(sh,2.1,.18),2.7,.16),.04,.03)
        else:
            q=P(hh,wa,1.05 if weapon=='lance' else 1.0);limb(c,P(hh,wa+pi,.55),q,.013,.011);poly(c,[P(q,wa+pi/2,.028),P(q,wa,.16),P(q,wa-pi/2,.028)])
            if weapon=='banner':flag(c,q[0],q[1]+.02,.75,.42,t*1.6,-1)
            limb(c,sh,e,.05,.04);limb(c,e,hh,.04,.03)
        part('lengan')
    c.restore()
def dragon(c,x,y,S,t,f,jaw=.5,part=None,look=0.):
    """naga berapungan menghadap kamera, kepala ke kiri bawah. f = kepakan -1..1. Pulangkan (mulut, mata)"""
    part=part or (lambda n:None);c.save();c.translate(x,y);c.scale(S,S);tipsall=[]
    for s in(-1,1):
        sp=(.10,-.13);A=radians(38+30*f);e=(sp[0]+.33*cos(A),sp[1]-.33*sin(A));B=radians(28+30*f-8);w=(e[0]+.36*cos(B),e[1]-.36*sin(B)*.9)
        tp=[];an0=radians(18+22*f)
        for L,o in((.70,0),(.72,34),(.62,62),(.52,90)):a=an0-radians(o*(1-.12*f));tp.append((w[0]+L*cos(a)*.78,w[1]-L*sin(a)))
        c.save();c.scale(s,1);c.new_path();c.move_to(*sp);c.line_to(*e);c.line_to(*w);c.line_to(*tp[0])
        q=tp+[(.30,.20+.05*f),(.07,.16)]
        for a,b in zip(q,q[1:]):
            m=((a[0]+b[0])/2,(a[1]+b[1])/2);k=.30;m=(lerp(m[0],w[0] if b[0]>.35 else e[0],k),lerp(m[1],w[1] if b[0]>.35 else e[1],k));c.curve_to(lerp(a[0],m[0],.75),lerp(a[1],m[1],.75),lerp(b[0],m[0],.75),lerp(b[1],m[1],.75),*b)
        c.close_path();c.fill();c.restore();part('selaput')
        c.save();c.scale(s,1);limb(c,sp,e,.045,.030);limb(c,e,w,.030,.019)
        for a in tp:taper(c,[w,((w[0]+a[0])/2+.01,(w[1]+a[1])/2-.02),a],[.014,.010,.002],5)
        taper(c,[w,(w[0]+.02,w[1]-.06),(w[0]+.07,w[1]-.10)],[.014,.010,.001],5);c.restore();part('tulang')
    sw=.05*sin(t*2.1)
    taper(c,[(0,.12),(.03,.32),(.13+sw,.52),(.10+sw*2,.72),(-.08+sw*2.5,.84),(-.24+sw*3,.80)],[.085,.065,.045,.030,.017,.006]);tx,ty=-.24+sw*3,.80
    poly(c,[(tx+.03,ty-.0),(tx-.03,ty-.06),(tx-.13,ty-.01),(tx-.02,ty+.035)]);part('ekor')
    for s in(-1,1):
        k=(s*.15,.27);z=(s*.12,.40+.01*sin(t*3+s));limb(c,(s*.06,.13),k,.062,.040);limb(c,k,z,.034,.020)
        for o in(-.045,0,.045):taper(c,[z,(z[0]+o*.8,z[1]+.035),(z[0]+o*1.1,z[1]+.075)],[.014,.011,.002],4)
    part('kaki')
    blob(c,[(-.11,-.16),(0,-.20),(.11,-.16),(.135,-.05),(.10,.08),(.08,.18),(0,.21),(-.08,.18),(-.10,.08),(-.135,-.05)]);part('badan')
    b=.012*sin(t*2.6);H=(-.17+look*.1,-.37+b)
    N=taper(c,[(0,-.12),(.07,-.25),(.05,-.38+b),(-.05,-.445+b),H],[.095,.068,.052,.046,.042])
    for i in range(3,len(N)-3,3):
        X,Y,r=N[i];X2,Y2,_=N[i+1];d=hypot(X2-X,Y2-Y)+1e-6;nx,ny=(Y2-Y)/d*-1,(X2-X)/d
        poly(c,[(X-(X2-X)/d*.022-nx*r*.9,Y-(Y2-Y)/d*.022-ny*r*.9),(X-(X2-X)/d*.03-nx*(r+.05),Y-(Y2-Y)/d*.03-ny*(r+.05)),(X+(X2-X)/d*.022-nx*r*.9,Y+(Y2-Y)/d*.022-ny*r*.9)])
    c.save();c.translate(*H);c.rotate(-.62+look)
    blob(c,[(.06,-.045),(.0,-.062),(-.07,-.05),(-.14,-.028),(-.205,-.018),(-.222,.006),(-.20,.018),(-.12,.014),(-.03,.022),(.05,.04)])
    for a0 in(0,):
        for sx in(0,.035):taper(c,[(.02+sx,-.045),(.10+sx,-.095),(.20+sx,-.105),(.265+sx,-.075)],[.017,.014,.009,.001])
    taper(c,[(.05,.02),(.10,.05),(.14,.045)],[.016,.010,.001],4)
    for k in range(5):poly(c,[(-.19+k*.028,.012),(-.182+k*.028,.036),(-.174+k*.028,.012)])
    c.translate(.02,.02);c.rotate(-jaw*.62);blob(c,[(.04,-.01),(-.04,.0),(-.12,.0),(-.185,-.004),(-.195,.010),(-.13,.030),(-.04,.045),(.04,.035)])
    for k in range(4):poly(c,[(-.17+k*.028,.004),(-.162+k*.028,-.018),(-.154+k*.028,.004)])
    c.rotate(jaw*.62);c.translate(-.02,-.02);m=c.user_to_device(-.16,.03+.04*jaw);ey=c.user_to_device(-.075,-.022);c.restore();part('kepala');c.restore();return m,ey
def tower(c,x,y,w,h,ruin=0,spire=1,seed=0):
    r=random.Random(seed);T=y-h
    if ruin:
        n=7;p=[(x-w/2*1.08,y),(x-w/2,T+h*.15)]
        for i in range(n+1):p.append((x-w/2+w*i/n,T+h*ruin*(r.random()*.55+.45*abs(i/n-r.random()*.3))))
        poly(c,p+[(x+w/2*1.08,y)]);return
    poly(c,[(x-w*.54,y),(x-w/2,T),(x+w/2,T),(x+w*.54,y)]);k=w*.62;poly(c,[(x-k,T),(x-k,T-w*.16),(x+k,T-w*.16),(x+k,T),(x+w/2,T+w*.18),(x-w/2,T+w*.18)])
    n=5;s=2*k/(2*n-1)
    for i in range(n):c.rectangle(x-k+2*i*s,T-w*.34,s,w*.2)
    c.fill()
    if spire:poly(c,[(x-w*.42,T-w*.15),(x,T-w*(1.5+spire*.5)),(x+w*.42,T-w*.15)]);limb(c,(x,T-w*(1.4+spire*.5)),(x,T-w*(1.85+spire*.5)),w*.02,w*.012)
