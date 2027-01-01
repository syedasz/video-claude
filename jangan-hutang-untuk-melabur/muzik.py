"""Muzik latar lembut (disintesis sendiri, tiada hak cipta pihak lain). python3 muzik.py <saat> <out.wav>"""
import numpy as np,sys,soundfile as sf
D=float(sys.argv[1]);R=44100;n=int(D*R);o=np.zeros((n+R*6,2));f=lambda m:440*2**((m-69)/12)
def nota(t,m,v,pan,d=3.2):
    k=np.arange(int(d*R))/R;w=sum(a*np.sin(2*np.pi*f(m)*h*k)*np.exp(-k*(1.1+.9*h)) for h,a in((1,1),(2,.35),(3,.12),(4,.05)))*np.minimum(1,k/.006)*np.minimum(1,(d-k)/.3)
    i=int(t*R);o[i:i+len(w),0]+=w*v*(1-pan);o[i:i+len(w),1]+=w*v*pan
K=[(45,57,60,64),(41,57,60,65),(48,55,60,64),(43,55,59,62)];B=4.0
for b in range(int(D/B)):
    k=K[b%4] if b<8 else K[2];nota(b*B,k[0],.5,.5,4.4)
    for q,j in enumerate((1,2,3,2,1,3,2,3)):nota(b*B+q*.5,k[j]+12*(q in(3,5)),.2+.06*(q==0),.35+.3*(q%2))
    k2=np.arange(int(5*R))/R;env=np.minimum(1,k2/1.5)*np.clip((5-k2)/1.5,0,1);p=sum(np.sin(2*np.pi*f(m)*k2+m)+np.sin(2*np.pi*f(m)*1.003*k2) for m in k[1:])*env*.035;i=int(b*B*R);o[i:i+len(p)]+=p[:,None]
o=o[:n];sf.write(sys.argv[2],o/np.abs(o).max()*.7,R)
