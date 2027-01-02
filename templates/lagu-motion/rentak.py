"""BPM, grid beat, frasa vokal dan aras lagu setiap saat.
Guna dalam folder kerja selepas templates/motivasi-motion/pasang.sh: pip install librosa; python3 rentak.py (perlu full.wav, suara16.wav)"""
import librosa,numpy as np,soundfile as sf
y,sr=librosa.load('full.wav',sr=22050)
tp,b=librosa.beat.beat_track(y=y,sr=sr,units='time');b=np.array(b)
n=np.round((b-b[0])/np.median(np.diff(b)));BT,T0=np.polyfit(n,b,1)
print(f'GRID T0={T0:.3f} BT={BT:.5f} (saat setiap beat), 8 beat={8*BT:.2f}s')
print('BPM',np.round(tp,1),'median',round(60/np.median(np.diff(b)),1));print('BEAT',*np.round(b,2))
v,s=sf.read('suara16.wav');h=160;e=np.array([np.sqrt((v[i:i+400]**2).mean()) for i in range(0,len(v)-400,h)]);e=np.convolve(e,np.ones(5)/5,'same');on=e>e.max()*.07
seg=[];st=None;q=0
for i,a in enumerate(on):
    if a:st=i if st is None else st;q=0
    elif st is not None:
        q+=1
        if q>14:seg.append((st/100,(i-q)/100));st=None
print('VOKAL',*[f'{a:.2f}-{c:.2f}' for a,c in seg if c-a>.12])
o=librosa.onset.onset_detect(y=librosa.resample(v.astype('f4'),orig_sr=16000,target_sr=22050),sr=22050,units='time');print('ONSET',*np.round(o,2))
r=librosa.feature.rms(y=y,frame_length=22050,hop_length=22050)[0];print('ARAS/s',*np.round(r/r.max(),2))
