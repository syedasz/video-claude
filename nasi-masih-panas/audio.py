# Letak suara pada babak: (mula, tamat, letak pada saat) -> out/vo2.wav
import subprocess
S=[[0.12, 2.5, 1.55], [2.84, 4.9, 4.3], [4.99, 6.8, 6.5], [7.07, 9.11, 9.6], [9.25, 12.06, 12.9], [12.32, 13.74, 18.6], [14.0, 16.2, 21.0], [16.34, 19.63, 27.6], [19.76, 20.86, 33.6], [21.04, 22.95, 36.7], [23.03, 25.52, 39.2]]
fc=[f"[0]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-.06:.2f}:d=0.06,adelay={int(t*1000)}[s{i}]" for i,(a,b,t) in enumerate(S)]
fc.append("".join(f"[s{i}]" for i in range(len(S)))+f"amix=inputs={len(S)}:normalize=0,loudnorm=I=-16:TP=-2,aresample=44100,apad,atrim=0:45[o]")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","suara/imran.mp3","-filter_complex",";".join(fc),"-map","[o]","-ac","1","out/vo2.wav"],check=True)
