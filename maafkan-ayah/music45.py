import numpy as np,wave,sys
ep=int(sys.argv[1]);SR=44100;D=45;N=SR*D;out=np.zeros(N+SR*6);rng=np.random.default_rng(ep)
def add(t,x,g):
    i=int(t*SR);out[i:i+len(x)]+=x[:max(0,len(out)-i)]*g
def pn(m,d=3.2):
    f=440*2**((m-69)/12);t=np.arange(int(d*SR))/SR
    x=sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.1+.75*k)*(f/260)**.35)/k**2.1 for k in range(1,7))
    return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.1)
def pad(ns,d):
    t=np.arange(int(d*SR))/SR;x=sum(np.sin(2*np.pi*440*2**((n-69)/12)*(1+c)*t) for n in ns for c in(-.0015,.0015))
    return x*np.minimum(1,t/1.)*np.minimum(1,(d-t)/1.)
CH={'C':(48,[60,64,67]),'G':(43,[59,62,67]),'Am':(45,[57,60,64]),'F':(41,[57,60,65]),'Em':(40,[55,59,64]),'Dm':(38,[57,62,65])}
P={2:(0,"C Am F G C Em Am F Dm F C G F G C"),3:(-3,"Am F C G Am Em F Am Dm F C G F G C"),4:(2,"C G Am Em F C Am Dm F C G Am F G C"),5:(-1,"C F G Am F Am Am Dm F C F G F G C"),6:(1,"C F C Am F G Am F G C F G F G C")}[ep]
tr,pr=P[0],P[1].split()
for i,c in enumerate(pr):
    b,ch=CH[c];b+=tr;ch=[x+tr for x in ch];t=i*3;q=.6 if 6<=i<9 else 1
    add(t,pn(b,4),.30*q);add(t,pad(ch,3.9),.018)
    pat=[0,1,2,1] if q==1 else [0,2]
    for j,k in enumerate(pat):add(t+.02+j*3/len(pat),pn(ch[k]),.15*q)
    m=[ch[2]+12,ch[1]+12] if i%2==0 else [ch[1]+12,ch[0]+12]
    add(t+.02,pn(m[0]),.17*q);add(t+1.5,pn(m[1]),.14*q)
    if i>=12:add(t+2.25,pn(m[0]+(0 if i%2 else -12)),.10)
def tone(f,d,k):
    t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*k)
bell=lambda t,f,g:add(t,tone(f,.7,7),g)
step=lambda t,n,dt,g=.18:[add(t+i*dt,tone(110,.12,45),g) for i in range(n)]
tick=lambda t,n:[add(t+i*.5,tone(1900 if i%2 else 1500,.06,130),.045) for i in range(n)]
spark=lambda t:[add(t+i*.09,pn(n+tr,1.6),.09) for i,n in enumerate([84,88,91,96])]
if ep==2:
    step(.15,6,.22);add(2.8,tone(900,.3,18),.10);bell(10.5,1318,.07);bell(10.62,1760,.07);tick(18.5,14)
    for t in(29.3,30.5):add(t,tone(170,.2,28),.3)
    spark(39.4)
if ep==3:
    for k in range(3):
        for j in range(8):bell(9.4+k*1.6+j*.07,[1046,1318][j%2],.045)
    tick(18.5,16);[bell(28.4+k*.45,440,.05) for k in range(3)];step(36.1,6,.18);spark(39)
if ep==4:
    step(9,26,.35,.12);tick(18.5,14);step(23,5,.25,.14);step(27.1,6,.22,.15);add(32.2,tone(1200,.3,20),.07);spark(38.8)
if ep==5:
    step(.3,8,.33);add(3.75,rng.normal(size=int(.35*SR))*np.exp(-np.arange(int(.35*SR))/SR*12),.10);add(3.8,tone(700,.3,20),.14);add(9.4,tone(70,.8,6),.35);tick(20,12);step(27.1,5,.28,.15);spark(39.3)
if ep==6:
    step(.2,5,.24);add(5.75,tone(800,.15,30),.16)
    for j in range(14):add(9.2+j*.075,tone([1480,1760][j%2],.25,16),.045)
    add(21.9,tone(700,.2,26),.12);spark(22.7);add(29.4,tone(170,.2,28),.2);step(27.1,5,.22,.12);spark(39)
if ep not in(3,6):out[:N]+=np.convolve(rng.normal(size=N),np.ones(9)/9,'same')*.008
x=out[:N];d=int(.09*SR)
for g,k in((.22,1),(.14,2.3)):
    q=int(d*k);y=x.copy();y[q:]+=x[:-q]*g;x=y
f=np.ones(N);f[-int(1.5*SR):]=np.linspace(1,0,int(1.5*SR));x=x*f;x=x/np.abs(x).max()*.8
w=wave.open(f'out/m{ep}.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
