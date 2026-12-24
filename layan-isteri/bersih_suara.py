"""Buang muzik dan nyanyian latar. python3 bersih_suara.py masuk.mp3 keluar.wav
Perlu: pip install sherpa-onnx soundfile numpy, ffmpeg, dan dua model (letak dalam folder MODELS):
https://github.com/k2-fsa/sherpa-onnx/releases/tag/source-separation-models
  1. UVR-MDX-NET-Voc_FT.onnx   -> buang alat muzik
  2. UVR_MDXNET_KARA_2.onnx    -> kesan penyanyi latar, kemudian ditolak daripada suara
Diproses 8 saat sekali supaya jimat memori."""
import os,sys,subprocess,tempfile,numpy as np,soundfile as sf
M=os.environ.get('MODELS','models')
def stem0(x,r,model):
    import sherpa_onnx as s
    c=s.OfflineSourceSeparationConfig(model=s.OfflineSourceSeparationModelConfig(uvr=s.OfflineSourceSeparationUvrModelConfig(model=model),num_threads=1))
    return np.array(s.OfflineSourceSeparation(c).process(sample_rate=r,samples=np.ascontiguousarray(x.T)).stems[0].data).T
def run(x,r,model):
    """setiap potongan dijalankan dalam proses sendiri, bertindih 1.5s dengan crossfade"""
    C,Q,f=8*r,int(1.5*r),r//2;o=np.zeros_like(x);w=np.zeros((len(x),1),'float32')
    with tempfile.TemporaryDirectory() as d:
        for a in range(0,len(x),C):
            b=max(0,a-Q);np.save(d+'/i.npy',x[b:a+C+Q]);subprocess.run([sys.executable,__file__,'--part',d,str(r),model],check=True)
            y=np.load(d+'/o.npy');n=min(len(y),len(x)-b);e=np.ones((n,1),'float32')
            if a:e[:r]=0;e[r:r+f,0]=np.linspace(0,1,f)
            if a+C+Q<len(x):e[-r:]=0;e[-r-f:-r,0]=np.linspace(1,0,f)
            o[b:b+n]+=y[:n]*e;w[b:b+n]+=e
    return o/np.maximum(w,1e-3)
if sys.argv[1]=='--part':
    d,r,m=sys.argv[2:];np.save(d+'/o.npy',stem0(np.load(d+'/i.npy'),int(r),m))
else:
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-ar','44100','-ac','2',d+'/a.wav'],check=True);x,r=sf.read(d+'/a.wav',dtype='float32',always_2d=True)
    v=run(x,r,M+'/UVR-MDX-NET-Voc_FT.onnx');sf.write(sys.argv[2],v-run(v,r,M+'/UVR_MDXNET_KARA_2.onnx'),r)
