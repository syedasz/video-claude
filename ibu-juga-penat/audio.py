# Letak suara pada babak: (mula, tamat, letak pada saat) -> out/vo4.wav
import subprocess
S=[[0, 1.46, 0.6], [1.6, 2.72, 2.4], [3.1, 4.71, 4.6], [5.39, 8.69, 9.6], [9.11, 10.41, 15.2], [10.79, 13.65, 18.8], [13.99, 15.11, 23.4], [15.54, 16.47, 27.6], [16.51, 17.6, 28.7], [17.86, 20.28, 32.0], [20.53, 23.97, 39.0]]
fc=[f"[0]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b-a-.06:.2f}:d=0.06,adelay={int(t*1000)}[s{i}]" for i,(a,b,t) in enumerate(S)]
fc.append("".join(f"[s{i}]" for i in range(len(S)))+f"amix=inputs={len(S)}:normalize=0,loudnorm=I=-16:TP=-2,aresample=44100,apad,atrim=0:45[o]")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i","suara/imran.mp3","-filter_complex",";".join(fc),"-map","[o]","-ac","1","out/vo4.wav"],check=True)
