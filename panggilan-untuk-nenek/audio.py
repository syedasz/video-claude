# Letak suara pada babak: (mula, tamat, letak pada saat) -> out/vo3.wav
import subprocess
S=[[0, 3.39, 0.5], [3.76, 4.84, 9.6], [5.15, 7.14, 11.6], [7.16, 8.26, 14.6], [8.74, 10.3, 18.6], [10.49, 12.36, 21.1], [12.64, 13.54, 27.6], [13.53, 14.71, 28.7], [14.93, 16.68, 32.6], [16.95, 20.29, 36.9]]
fc=[f"[0]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-.06:.2f}:d=0.06,adelay={int(t*1000)}[s{i}]" for i,(a,b,t) in enumerate(S)]
fc.append("".join(f"[s{i}]" for i in range(len(S)))+f"amix=inputs={len(S)}:normalize=0,loudnorm=I=-16:TP=-2,aresample=44100,apad,atrim=0:45[o]")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","suara/imran.mp3","-filter_complex",";".join(fc),"-map","[o]","-ac","1","out/vo3.wav"],check=True)
