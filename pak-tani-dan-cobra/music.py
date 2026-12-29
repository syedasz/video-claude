import numpy as np,wave
SR=44100;N=SR*30;out=np.zeros(N+SR*4);rng=np.random.default_rng(3)
def add(t,x,g):
    i=int(t*SR);out[i:i+len(x)]+=x[:len(out)-i]*g
def pn(m,d=3.2,b=1.):
    f=440*2**((m-69)/12);t=np.arange(int(d*SR))/SR
    x=sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.1+.75*k)*(f/260)**.35)/k**(2.1/b) for k in range(1,7))
    return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.1)
def pad(ns,d):
    t=np.arange(int(d*SR))/SR;x=sum(np.sin(2*np.pi*440*2**((n-69)/12)*(1+c)*t) for n in ns for c in(-.0015,.0015))
    return x*np.minimum(1,t/1.)*np.minimum(1,(d-t)/1.)
C=[(45,[57,60,64],[76,74]),(41,[57,60,65],[72,69]),(48,[60,64,67],[76,79]),(43,[59,62,67],[74,71]),(45,[57,60,64],[69,68]),(40,[56,59,64],[71,68]),(38,[57,62,65],[69,65]),(40,[56,59,64],[68,64]),(41,[57,60,65],[77,76]),(48,[60,64,67],[79,84])]
for i,(b,c,m) in enumerate(C):
    t=i*3;q=.5 if i in(4,5,6,7) else 1
    add(t,pn(b,4),.30*(1.1 if q<1 else 1));add(t,pad(c,3.9),.026 if q<1 else .016)
    for j,n in enumerate([c[0],c[1],c[2],c[1]]):add(t+.02+j*.75,pn(n),.15*q)
    add(t,pn(m[0]),.17*q);add(t+1.5,pn(m[1]),.15*q)
def bell(f,d=.7):
    t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*7)
def thud(f=120,k=45):
    t=np.arange(int(.12*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*k)

def nz(d):return rng.normal(size=int(d*SR))
def hiss(d):
    x=np.diff(nz(d),prepend=0);n=len(x);return x*np.sin(np.pi*np.arange(n)/n)**.7
for k in range(5):add(2.65+k*.28,thud(95),.18)
for t in(6,8.3,10):add(t,bell(1318),.09);add(t+.12,bell(1760),.09)
for t in(13.6,15.0,22.7):add(t,hiss(.8),.035)
for k in range(8):add(12.6+k*.62,thud(55,22),.28);add(12.8+k*.62,thud(50,22),.18)
add(18.45,hiss(.35),.09);add(18.74,thud(85,16),.9);add(18.74,thud(210,30),.5)
for k in range(3):add(25.9+k*.16,bell(2600+k*250,.2),.05)
for k,n in enumerate([84,88,91,96]):add(27.3+k*.09,pn(n,1.6),.09)
r=np.convolve(rng.normal(size=N),np.ones(5)/5,'same');env=np.interp(np.arange(N)/SR,[0,5.7,6.3,12,30],[.05,.05,.012,.006,.004]);out[:N]+=r*env
x=out[:N];d=int(.09*SR)
for g,k in((.22,1),(.14,2.3)):
    q=int(d*k);y=x.copy();y[q:]+=x[:-q]*g;x=y
f=np.ones(N);f[-SR:]=np.linspace(1,0,SR);x=x*f;x=x/np.abs(x).max()*.8
w=wave.open('music.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
