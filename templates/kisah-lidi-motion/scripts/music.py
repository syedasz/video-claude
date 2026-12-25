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
C=[(48,[60,64,67],[76,79]),(43,[59,62,67],[74,71]),(45,[57,60,64],[72,71]),(41,[57,60,65],[69,72]),(45,[57,60,64],[64,69]),(41,[53,57,60],[65,60]),(48,[60,64,67],[67,72]),(43,[59,62,67],[74,79]),(41,[57,60,65],[77,76]),(48,[60,64,67],[79,84])]
for i,(b,c,m) in enumerate(C):
    t=i*3;q=.55 if i in(4,5) else 1
    add(t,pn(b,4),.30*q);add(t,pad(c,3.9),.016)
    for j,n in enumerate([c[0],c[1],c[2],c[1]]):add(t+.02+j*.75,pn(n),.15*q)
    add(t,pn(m[0]),.17*q);add(t+1.5,pn(m[1]),.15*q)
def bell(f,d=.7):
    t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*7)
for t in(.25,7.3):add(t,bell(1318),.10);add(t+.12,bell(1760),.10)
def thud(f=120,k=45):
    t=np.arange(int(.12*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*k)
for k in range(5):add(.05+k*.2,thud(),.22)
for k in range(5):add(14.7+k*.63,thud(95),.16)
for k in range(12):add(12.1+k*.5,thud(1900 if k%2 else 1500,130),.05)
add(19.4,thud(150,30),.35)
for k,n in enumerate([84,88,91,96]):add(27.65+k*.09,pn(n,1.6),.09)
r=np.convolve(rng.normal(size=N),np.ones(9)/9,'same');out[:N]+=r*.010
x=out[:N];d=int(.09*SR)
for g,k in((.22,1),(.14,2.3)):
    q=int(d*k);y=x.copy();y[q:]+=x[:-q]*g;x=y
f=np.ones(N);f[-SR:]=np.linspace(1,0,SR);x=x*f;x=x/np.abs(x).max()*.8
w=wave.open('music.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
