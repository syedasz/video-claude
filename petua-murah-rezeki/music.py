"""Latar lembut bernada Islamik (petikan gambus, pad, rebana perlahan) dan SFX EP10. Hasil: music.wav"""
import numpy as np,wave
SR=44100;N=SR*30;out=np.zeros(N+SR*5);rng=np.random.default_rng(7)
hz=lambda m:440*2**((m-69)/12)
def add(t,x,g):
    i=int(t*SR);out[i:i+len(x)]+=x[:len(out)-i]*g
def gambus(m,d=2.6):
    f=hz(m);t=np.arange(int(d*SR))/SR
    x=sum(np.sin(2*np.pi*f*k*(1+.00025*k*k)*t+k)*np.exp(-t*(1.5+.8*k))*abs(np.sin(np.pi*k*.22))/k**.9 for k in range(1,11))
    return x*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.1)
def pad(ns,d):
    t=np.arange(int(d*SR))/SR;v=1+.003*np.sin(2*np.pi*4.6*t)
    x=sum((np.sin(2*np.pi*hz(n)*(1+c)*t)+.25*np.sin(4*np.pi*hz(n)*(1+c)*t)) for n in ns for c in(-.0018,.0018))*v
    return x*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)
def rebana(f=92,k=11,s=.25):
    t=np.arange(int(.5*SR))/SR;return np.sin(2*np.pi*f*t*(1+.25*np.exp(-t*40)))*np.exp(-t*k)+s*rng.normal(size=len(t))*np.exp(-t*70)
# D minor harmonik (nahawand), berakhir pada F major yang lapang
C=[(38,[57,62,65]),(43,[58,62,67]),(45,[57,61,64]),(38,[57,62,65]),(46,[58,62,65]),(43,[58,62,67]),(41,[57,60,65]),(48,[55,60,64]),(46,[58,62,65]),(41,[57,60,65])]
M=[[74,77,76,74],[70,74,72,70],[73,76,74,73],[69,74,77,76],[74,None,72,None],[70,None,69,None],[72,77,81,79],[76,79,77,76],[74,77,82,81],[77,81,84,None]]
for i,(b,c) in enumerate(C):
    t=i*3;q=.55 if i in(4,5) else 1
    add(t,gambus(b+12,3),.13*q);add(t,pad([b+12]+c,4.2),.024)
    for j,n in enumerate(M[i]):
        if n:add(t+j*.75,gambus(n),.13*q);
        if n and j%2:add(t+j*.75+.375,gambus(c[j%3]),.055*q)
    if q==1:
        add(t,rebana(),.16);add(t+1.125,rebana(180,24,.4),.06);add(t+1.5,rebana(100,13),.11);add(t+2.25,rebana(180,24,.4),.07)
def tick(f):
    t=np.arange(int(.06*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*110)
def tone(f,d):
    t=np.arange(int(d*SR))/SR;return sum(np.sin(2*np.pi*x*t) for x in f)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.03)
for k in range(4):add(1.55+k*.3,rebana(120,40,.1),.10)      # tapak kaki Alia
for k in range(11):add(6.5+k*.21,tick(2300),.05)            # kalkulator
for k in range(3):add(9.0+k*.13,tone([1318+k*160],.11),.05) # notifikasi
for k in range(12):add(12+k*.5,tick(1900 if k%2 else 1500),.09) # detik jam
for t in(18.08,18.42):add(t,tone([620,780],.24),.045)       # nada panggilan
for k in range(3):add(21.65+k,tone([2637],.05),.05);add(21.72+k,tone([3136],.16),.035) # syiling
for t in(24.15,24.5,25.9,27.9,28.2,29.0):                    # burung
    d=.16;x=np.arange(int(d*SR))/SR;add(t,np.sin(2*np.pi*(2900*x+3800*x*x))*np.sin(np.pi*x/d),.035)
r=np.convolve(rng.normal(size=N),np.ones(9)/9,'same');out[:N]+=r*np.interp(np.arange(N)/SR,[0,11.5,12.2,30],[.012,.012,.002,.001])
x=out[:N];d=int(.09*SR)
for g,k in((.25,1),(.17,2.3),(.1,4.1)):
    q=int(d*k);y=x.copy();y[q:]+=x[:-q]*g;x=y
f=np.ones(N);f[:SR//4]=np.linspace(0,1,SR//4);f[-int(1.3*SR):]=np.linspace(1,0,int(1.3*SR));x=x*f;x=x/np.abs(x).max()*.8
w=wave.open('music.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
