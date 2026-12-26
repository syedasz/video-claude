"""Hentakan gendang (30-150 Hz) daripada lagu -> env.json. Guna: python3 analisis.py full.wav"""
import sys,json,numpy as np,scipy.io.wavfile as w,scipy.signal as s
sr,x=w.read(sys.argv[1]);x=x.astype('f4').mean(1)/32768;H=441
f,t,Z=s.stft(x,sr,nperseg=2048,noverlap=2048-H);lo=np.log1p(1000*np.abs(Z)[(f>=30)&(f<150)].mean(0));d=np.r_[0,np.maximum(np.diff(lo),0)];d=np.convolve(d,np.ones(4)/4,'same')
p,q=s.find_peaks(d,height=np.percentile(d,86),distance=18);h=[(round(float(a/100),2),round(min(1.,float(v)*1.3),2)) for a,v in zip(p,q['peak_heights'])]
k=[round(max([v*np.exp(-(n/30-a+.02)/.17) for a,v in h if a-.03<=n/30<a+1.5]+[0]),3) for n in range(1810)];json.dump(dict(hits=h,kick=k),open('env.json','w'));print(len(h),h[:14])
