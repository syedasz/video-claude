#!/bin/bash
# Letak suara Imran  dan Endun  pada babak, kemudian campur dengan muzik
set -e
python3 - <<'P'
import subprocess
S=[(0,0,2.55,.5),(0,2.86,5.3,3.26),(1,0,1.72,6.25),(0,5.68,8.55,9.66),(0,8.88,10.0,18.66),(0,10.32,12.7,21.16),(0,12.98,16.0,27.56),(0,16.29,17.8,30.86),(1,2.03,3.7,32.91),(0,18.13,20.2,36.66),(0,20.34,23.6,38.96)]
fc=[];l=''
for i,(k,a,b,t) in enumerate(S):
    fc.append(f"[{k}]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,{'volume=1.0' if k==0 else 'volume=IGAIN'},afade=t=in:d=0.03,afade=t=out:st={b-a-.06:.2f}:d=0.06,adelay={int(t*1000)}[s{i}]");l+=f'[s{i}]'
def lufs(f):
    r=subprocess.run(['ffmpeg','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(r.rsplit('I:',1)[1].split('LUFS')[0])
g=lufs('suara/imran.mp3')-lufs('suara/endun.mp3');print('selaras suara dB',round(g,1))
f=';'.join(fc).replace('IGAIN',f'{g:.2f}dB')+f";{l}amix=inputs={len(S)}:normalize=0,loudnorm=I=-16:TP=-2,aresample=44100,apad,atrim=0:45[o]"
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','suara/imran.mp3','-i','suara/endun.mp3','-filter_complex',f,'-map','[o]','-ac','1','out/vo6.wav'],check=True)
P
