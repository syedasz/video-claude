"""Bandingkan calon ayat dengan bunyi sebenar (skor paling hampir 0 = paling sepadan).
Guna: python3 skor.py calon.json   ; calon.json = [[mula, tamat, ["ayat a","ayat b"]], ...], huruf kecil tanpa tanda baca"""
import sys,json
import numpy as np,soundfile as sf,onnxruntime as ort,glob
D=glob.glob('sherpa-onnx-omnilingual*ctc-int8*/')[0]
s=ort.InferenceSession(D+'model.int8.onnx');
tk={}
for l in open(D+'tokens.txt',encoding='utf8'):
    l=l.rstrip('\n');a,b=l.rsplit(' ',1);tk[a if a else ' ']=int(b)
blank=0
def lp(y):
    y=(y-y.mean())/np.sqrt(y.var()+1e-7);o=s.run(None,{s.get_inputs()[0].name:y[None].astype('f4')})[0][0]
    return o-np.logaddexp.reduce(o,axis=1,keepdims=True)
def ctc(L,txt):
    ids=[tk[c] for c in txt];z=[blank]
    for i in ids:z+=[i,blank]
    n=len(z);a=np.full(n,-1e9);a[0]=L[0,blank];a[1]=L[0,z[1]]
    for t in range(1,len(L)):
        b=a.copy();b[1:]=np.logaddexp(b[1:],a[:-1])
        for j in range(2,n):
            if z[j]!=blank and z[j]!=z[j-2]:b[j]=np.logaddexp(b[j],a[j-2])
        a=b+L[t,z]
    return np.logaddexp(a[-1],a[-2])
T={(a,b):h for a,b,h in json.load(open(sys.argv[1]))}
for w in('suara16.wav','mix16.wav'):
    y,_=sf.read(w,dtype='float32')
    for (a,b),H in T.items():
        x=np.concatenate([np.zeros(3200),y[int(a*16000):int(b*16000)],np.zeros(3200)]);L=lp(x)
        print(w,a,b,' | '.join(f'{v:.1f} {h}' for v,h in sorted(((ctc(L,h),h) for h in H),reverse=True)[:7]),flush=True)
