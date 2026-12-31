import sys,glob,subprocess,numpy as np,soundfile as sf,sherpa_onnx as so
m=sys.argv[1];sr=44100
if m=='pisah':
    x,_=sf.read('full.wav',dtype='float32');k=int(sys.argv[2])*sr;a=max(0,k-sr)
    q=so.OfflineSourceSeparation(so.OfflineSourceSeparationConfig(model=so.OfflineSourceSeparationModelConfig(uvr=so.OfflineSourceSeparationUvrModelConfig(model='UVR-MDX-NET-Voc_FT.onnx'),num_threads=2)))
    z=q.process(sample_rate=sr,samples=np.ascontiguousarray(x[a:k+sr*9].T));n=min(sr*8,len(x)-k)
    sf.write(f'v{k//sr:04d}.wav',np.array(z.stems[0].data)[:,k-a:k-a+n].T,sr);sys.exit()
sf.write('voc.wav',np.concatenate([sf.read(p,dtype='float32')[0] for p in sorted(glob.glob('v[0-9]*.wav'))]),sr)
subprocess.run('ffmpeg -v error -y -i voc.wav -ar 16000 -ac 1 suara16.wav',shell=True,check=True)
y,_=sf.read('suara16.wav',dtype='float32');e=np.array([np.sqrt((y[i:i+400]**2).mean()) for i in range(0,len(y)-400,160)]);on=e>max(e.max()*.03,1e-4)
seg=[];s=None;q=0
for i,a in enumerate(on):
    if a:s=i if s is None else s;q=0
    elif s is not None:
        q+=1
        if q>=22:seg.append((s*.01,(i-q+1)*.01));s=None
if s is not None:seg.append((s*.01,len(on)*.01))
if sys.argv[2]=='w':
    W='sherpa-onnx-whisper-turbo/turbo-';R=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='ms',num_threads=2)
else:
    D=glob.glob('sherpa-onnx-omnilingual*ctc-int8*/')[0];R=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=D+'model.int8.onnx',tokens=D+'tokens.txt',num_threads=2)
def run(a,b):
    t=R.create_stream();t.accept_waveform(16000,np.concatenate([np.zeros(3200,'f4'),y[int(a*16000):int(b*16000)],np.zeros(4800,'f4')]));R.decode_stream(t);return t.result
T=len(y)/16000
if sys.argv[2]=='w':
    for k in range(0,int(T),20):print('PANJANG',k,run(k,min(k+27,T)).text,flush=True)
for a,b in seg:
    z=run(max(0,a-.05),b+.1)
    if sys.argv[2]=='w':print(f'{a:.2f}-{b:.2f}',z.text,flush=True);continue
    w=[]
    for tok,t in zip(z.tokens,z.timestamps):
        t+=max(0,a-.05)-.2
        if not tok.strip() or not w:w.append([t,tok.strip()])
        elif not w[-1][1]:w[-1]=[t,tok]
        else:w[-1][1]+=tok
    print(f'[{a:.2f}-{b:.2f}]',' '.join(f'{t:.2f}:{s}' for t,s in w),flush=True)
